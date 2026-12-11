// The local engine's own live counters, read while a reply streams.
//
// Gauge's headline used to be an estimate: characters over a learned ratio.
// A local engine already knows how many tokens it has decoded, so this reads
// that number instead. Splash reports it in `/metrics` as decode batches by
// width; llama.cpp reports it per slot in `/slots`. oMLX, which fronts one
// Splash engine per model, reports the pool's own totals in `/api/status`.
// Each is read only while exactly one request is decoding, so the rate belongs
// to this reply and not to another chat sharing the engine.
//
// Nothing here starts inference, changes a request or keeps a prompt. The
// counters are server-wide; the poller subtracts its own baseline and writes
// only the reply's own rate to the helper's store.

const LOOPBACK = new Set(['127.0.0.1', 'localhost', '[::1]']);
const MAX_RATE = 5_000;
const DEFAULT_INTERVAL_MS = 400;
const LIVE_TTL_MS = 2_000;
const PROBE_TIMEOUT_MS = 1_500;

const loopback = (url) => {
  try {
    const parsed = new URL(url);
    return ['http:', 'https:'].includes(parsed.protocol) && LOOPBACK.has(parsed.hostname)
      && !parsed.username && !parsed.password;
  } catch { return false; }
};

const canonical = (url) => {
  const parsed = new URL(url);
  if (parsed.hostname === 'localhost') parsed.hostname = '127.0.0.1';
  return parsed.origin;
};

/**
 * Splash's decode counters, as Prometheus text.
 *
 * `splash_scheduler_decode_bN_total` counts batches of width N, and each batch
 * decodes one token per lane, so the token total is Σ N × batches. `decoding`
 * is how many requests are decoding right now: one means the rate is this
 * reply's.
 */
export function parseSplashMetrics(text) {
  if (typeof text !== 'string') return null;
  let tokens = 0;
  let decoding = null;
  for (const match of text.matchAll(/^splash_scheduler_decode_b([1-4])_total\s+(\d+)\s*$/gm)) {
    tokens += Number(match[1]) * Number(match[2]);
  }
  const active = /^splash_scheduler_decoding\s+(\d+)\s*$/m.exec(text);
  if (active) decoding = Number(active[1]);
  return { tokens, decoding };
}

/**
 * llama.cpp's `/slots`: the processing slots and the tokens each has decoded.
 * `n_decoded` is per request, so one processing slot is this reply.
 */
export function parseLlamaSlots(value) {
  if (!Array.isArray(value)) return null;
  let tokens = 0;
  let processing = 0;
  for (const slot of value) {
    if (!slot || typeof slot !== 'object' || slot.is_processing !== true) continue;
    processing += 1;
    if (Number.isSafeInteger(slot.n_decoded) && slot.n_decoded >= 0) tokens += slot.n_decoded;
  }
  return { tokens, processing };
}

const json = async (response) => {
  if (!response.ok) return null;
  const type = (response.headers.get('content-type') ?? '').toLowerCase();
  if (!type.includes('json')) return null;
  try { return await response.json(); } catch { return null; }
};

const text = async (response) => {
  if (!response.ok) return null;
  try { return await response.text(); } catch { return null; }
};

const isSplashStatus = (value) => value !== null && typeof value === 'object'
  && typeof value.schema_version === 'number' && typeof value.ready === 'boolean';

/**
 * oMLX's `/api/status`: the pool's counters, not one engine's. `active_requests`
 * is every request the pool is serving, and `total_completion_tokens` is the
 * pool's running total, so a delta is this reply's only while one is active.
 */
const isOmlxStatus = (value) => value !== null && typeof value === 'object'
  && value.status === 'ok' && typeof value.version === 'string'
  && Number.isSafeInteger(value.active_requests) && value.active_requests >= 0
  && Number.isSafeInteger(value.total_completion_tokens) && value.total_completion_tokens >= 0;

export function parseOmlxStatus(value) {
  if (!isOmlxStatus(value)) return null;
  return { tokens: value.total_completion_tokens, active: value.active_requests };
}

const isLlamaProps = (value) => value !== null && typeof value === 'object' && !Array.isArray(value)
  && typeof value.src !== 'string' && (value.error === null || typeof value.error !== 'object')
  && (typeof value.total_slots === 'number' || Array.isArray(value.slots)
    || (value.default_generation_settings !== null && typeof value.default_generation_settings === 'object'));

/**
 * The engine behind a provider's `/v1` origin.
 *
 * A provider may point at the engine itself (Splash or llama.cpp), at oMLX in
 * front of Splash, or at llama-swap in front of either. oMLX answers its own
 * `/api/status` with the provider's key; llama-swap's `/running` names the
 * upstream it spawned, and the request's own headers carry the key it needs.
 */
export async function resolveEngine(origin, headers, model, { fetchImpl = fetch, timeoutMs = PROBE_TIMEOUT_MS } = {}) {
  const get = (url, requestHeaders) => fetchImpl(url, {
    headers: requestHeaders, signal: AbortSignal.timeout(timeoutMs), redirect: 'manual',
  }).then(json).catch(() => null);
  const direct = await get(`${origin}/status`, { Accept: 'application/json' });
  if (isSplashStatus(direct)) return { kind: 'splash', base: origin };
  const props = await get(`${origin}/props`, { Accept: 'application/json' });
  if (isLlamaProps(props)) return { kind: 'llama', base: origin };
  const omlx = await get(`${origin}/api/status`, headers);
  if (isOmlxStatus(omlx)) return { kind: 'omlx', base: origin };
  const running = await get(`${origin}/running`, headers);
  const rows = Array.isArray(running?.running) ? running.running : [];
  const row = rows.find((item) => item && (item.model === model || item.name === model)) ?? rows[0];
  if (!row) return null;
  let base = null;
  if (typeof row.proxy === 'string' && loopback(row.proxy)) base = canonical(row.proxy);
  else {
    const port = /--port\s+'?(\d+)'?/.exec(typeof row.cmd === 'string' ? row.cmd : '');
    if (port) base = `http://127.0.0.1:${port[1]}`;
  }
  if (!base) return null;
  const status = await get(`${base}/status`, { Accept: 'application/json' });
  if (isSplashStatus(status)) return { kind: 'splash', base };
  const upstreamProps = await get(`${base}/props`, { Accept: 'application/json' });
  if (isLlamaProps(upstreamProps)) return { kind: 'llama', base };
  return null;
}

/**
 * Poll the engine's own counters while a reply streams and write its rate to
 * the helper's store. Returns a stop function; it never throws.
 */
export function createLivePoller({
  origin, headers, model, store, metadata,
  fetchImpl = fetch, now = Date.now, intervalMs = DEFAULT_INTERVAL_MS,
}) {
  let stopped = false;
  let timer = null;
  let engine = null;
  let baseline = null;
  let last = null;
  let resolving = null;
  let resolveAttempts = 0;

  const stop = () => {
    stopped = true;
    if (timer) { clearTimeout(timer); timer = null; }
  };

  const sample = async () => {
    if (engine.kind === 'splash') {
      const body = await fetchImpl(`${engine.base}/metrics`, { headers: { Accept: 'text/plain' }, signal: AbortSignal.timeout(PROBE_TIMEOUT_MS) })
        .then(text).catch(() => null);
      return body === null ? null : parseSplashMetrics(body);
    }
    if (engine.kind === 'omlx') {
      const body = await fetchImpl(`${engine.base}/api/status`, { headers, signal: AbortSignal.timeout(PROBE_TIMEOUT_MS) })
        .then(json).catch(() => null);
      return body === null ? null : parseOmlxStatus(body);
    }
    const body = await fetchImpl(`${engine.base}/slots`, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(PROBE_TIMEOUT_MS) })
      .then(json).catch(() => null);
    return body === null ? null : parseLlamaSlots(body);
  };

  const tick = async () => {
    if (stopped) return;
    try {
      if (!engine) {
        resolving ??= resolveEngine(origin, headers, model, { fetchImpl }).catch(() => null);
        engine = await resolving;
        resolving = null;
        if (!engine) {
          // A probe that failed once may be a cold engine; try a couple more
          // times before giving up on this reply.
          resolveAttempts += 1;
          if (resolveAttempts >= 3) { stop(); return; }
          if (!stopped) timer = setTimeout(() => void tick(), intervalMs);
          return;
        }
      }
      const reading = await sample();
      if (stopped) return;
      if (reading) {
        const active = engine.kind === 'splash' ? reading.decoding
          : engine.kind === 'omlx' ? reading.active : reading.processing;
        const at = now();
        if (baseline === null) baseline = reading.tokens;
        // Only one request decoding: the rate is this reply's, not another chat's.
        if (active === 1 && last && at > last.at) {
          const tokens = reading.tokens - baseline;
          const tps = (reading.tokens - last.tokens) / ((at - last.at) / 1000);
          if (tokens > 0 && Number.isFinite(tps) && tps > 0 && tps <= MAX_RATE) {
            store.update({
              ...metadata,
              requestID: `${metadata.requestID}:live`,
              kind: 'live',
              tps: Math.round(tps * 10) / 10,
              tokens,
            }, LIVE_TTL_MS);
          }
        }
        last = { tokens: reading.tokens, at };
      }
    } catch { /* a counter that cannot be read is not a failure of the reply */ }
    if (!stopped) timer = setTimeout(() => void tick(), intervalMs);
  };

  void tick();
  return stop;
}
