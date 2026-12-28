// The local engine's own live counters, read while a reply streams.
//
// Gauge's headline used to be an estimate: characters over a learned ratio.
// A local engine already knows how many tokens it has decoded, so this reads
// that number instead. Splash reports output tokens in `/metrics`;
// llama.cpp reports them per slot in `/slots`. oMLX, which fronts one
// Splash engine per model, is asked differently: its stats endpoint answers
// with the same per-request rows its own dashboard shows — prefill progress
// while the prompt is read, then the generated tokens with the rate over
// oMLX's own 3 s window — so Gauge can show exactly the figures oMLX shows.
// The pool's totals in `/api/status` remain the fallback when those rows are
// not there. Each figure is used only while exactly one request is active, so
// it belongs to this reply and not to another chat sharing the engine.
//
// Nothing here starts inference, changes a request or keeps a prompt. The
// counters are server-wide; the poller subtracts its own baseline and writes
// only the reply's own figures to the helper's store.

const LOOPBACK = new Set(['127.0.0.1', 'localhost', '[::1]']);
const MAX_RATE = 5_000;
const DEFAULT_INTERVAL_MS = 400;
const LIVE_TTL_MS = 2_000;
const PREFILL_TTL_MS = 1_500;
const PROBE_TIMEOUT_MS = 1_500;
/** How many times one reply keeps asking an engine that has not answered yet. */
const MAX_RESOLVE_ATTEMPTS = 12;
// oMLX's own live-rate window: `DECODE_RATE_WINDOW_S` in omlx/request.py.
const RATE_WINDOW_MS = 3_000;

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
 * Speculative decoding can emit several tokens in one scheduler step. Without
 * the output counter, leave the live estimate to the character sampler.
 */
export function parseSplashMetrics(text) {
  if (typeof text !== 'string') return null;
  const tokens = Number(/^splash_decode_output_tokens_total[ \t]+(\d+)[ \t]*\r?$/m.exec(text)?.[1]);
  if (!Number.isSafeInteger(tokens)) return null;
  const active = /^splash_scheduler_decoding[ \t]+(\d+)[ \t]*\r?$/m.exec(text);
  return { tokens, decoding: active ? Number(active[1]) : null };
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

/**
 * The active-models rows of oMLX's `/admin/api/stats`: the per-request rows
 * its own dashboard shows. A Splash-hosted model reports them from the engine
 * itself — prefill progress while its prompt is read, then its generated
 * tokens and the rate over oMLX's 3 s window. A malformed body is null; a
 * pool serving nothing is the empty list.
 *
 * Each row carries the engine's own `request_id`, which is the same id oMLX
 * answers the request's own response headers with (`X-oMLX-Request-ID`). That
 * is what tells one chat's row from another's: the card lists every request
 * the pool is serving, and on a Mac with two chats open both are in it at once.
 */
export function parseOmlxRows(value) {
  const models = value !== null && typeof value === 'object'
    && value.active_models !== null && typeof value.active_models === 'object'
    ? value.active_models.models : null;
  if (!Array.isArray(models)) return null;
  const rows = [];
  for (const model of models) {
    if (model === null || typeof model !== 'object') continue;
    for (const row of Array.isArray(model.prefilling) ? model.prefilling : []) {
      if (row !== null && typeof row === 'object') rows.push({
        phase: 'prefill', processed: row.processed, total: row.total, elapsed: row.elapsed,
        requestId: typeof row.request_id === 'string' ? row.request_id : null,
      });
    }
    for (const row of Array.isArray(model.generating) ? model.generating : []) {
      if (row !== null && typeof row === 'object') rows.push({
        phase: 'generate', tokens: row.generated_tokens, tps: row.tokens_per_second,
        requestId: typeof row.request_id === 'string' ? row.request_id : null,
      });
    }
  }
  return rows;
}

/** The id oMLX names this very request by, from its own response headers. */
export const omlxRequestID = (response) => {
  const value = response?.headers?.get?.('x-omlx-request-id');
  return typeof value === 'string' && /^[A-Za-z0-9-]{1,64}$/.test(value) ? value : null;
};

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
 * Tokens per second over the engine's own window: the reply's token movement,
 * capped at the last `windowMs`. A reply younger than the window is measured
 * from its first tokens; an older one over the window alone. This is oMLX's
 * rule (`live_decode_rate`), applied to the pool-total fallback as well so
 * Gauge's live number and oMLX's move together.
 */
const windowedTps = (samples, windowMs) => {
  if (samples.length < 2) return null;
  const last = samples[samples.length - 1], first = samples[0];
  let start = first;
  for (let i = 1; i < samples.length; i += 1) {
    if (samples[i].tokens > first.tokens) { start = samples[i - 1]; break; }
  }
  for (let i = samples.length - 1; i > 0; i -= 1) {
    if (samples[i].at <= last.at - windowMs && samples[i].at >= start.at) { start = samples[i]; break; }
  }
  const ms = last.at - start.at;
  if (ms <= 0 || last.tokens <= start.tokens) return null;
  return (last.tokens - start.tokens) / (ms / 1000);
};

/**
 * Poll the engine's own counters while a reply streams and write this reply's
 * figures to the helper's store. Returns a stop function; it never throws.
 *
 * oMLX is read from its own rows first — the same figures its dashboard and
 * chat window show — and from the pool's totals only when no row of ours is
 * there. `engineRequestID` is the id oMLX named this request by in its response
 * headers: the card lists every request the pool is serving, so with the id the
 * row that carries it is this reply's whatever else is running, and a row that
 * carries someone else's id is never written to this chat's store. Without an
 * id (an engine that names nothing) Gauge keeps the old rule, which is that a
 * pool serving exactly one request can say the row is ours.
 * `progressAllowed` lets a frame's own `prompt_progress` win: once one has been
 * written the poller stops writing progress of its own.
 */
export function createLivePoller({
  origin, headers, model, store, metadata,
  fetchImpl = fetch, now = Date.now, intervalMs = DEFAULT_INTERVAL_MS,
  progressAllowed = () => true, engineRequestID = null,
}) {
  let stopped = false;
  let timer = null;
  let engine = null;
  let baseline = null;
  let samples = [];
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

  const writeCounter = (reading) => {
    if (stopped) return;
    // A shared interval cannot be attributed even after the other chat
    // finishes. Start a fresh window when we can trust the counter again.
    if (engine.kind === 'splash' && (reading?.decoding !== 1 || reading.tokens < samples.at(-1)?.tokens)) {
      // Retire the old single-request rate immediately, even if its two
      // second expiry has not arrived yet.
      if (samples.length) store.remove?.(`${metadata.requestID}:live`);
      samples = [];
      baseline = null;
      if (reading?.decoding !== 1) return;
    }
    if (!reading) return;
    const active = engine.kind === 'splash' ? reading.decoding
      : engine.kind === 'omlx' ? reading.active : reading.processing;
    const at = now();
    if (baseline === null) baseline = reading.tokens;
    const last = samples[samples.length - 1];
    // A tick that saw nothing new carries no new rate: the window stays as it is.
    if (last && last.at === at && last.tokens === reading.tokens) return;
    samples.push({ at, tokens: reading.tokens });
    // Keep everything inside the window plus the newest sample at or before
    // its start: that sample is where a longer reply's window begins.
    const windowStart = at - RATE_WINDOW_MS;
    while (samples.length > 1 && samples[1].at <= windowStart) samples.shift();
    // Only one request decoding: the rate is this reply's, not another chat's.
    if (active === 1) {
      const tokens = reading.tokens - baseline;
      const tps = windowedTps(samples, RATE_WINDOW_MS);
      if (tokens > 0 && tps !== null && tps > 0 && tps <= MAX_RATE) {
        store.update({
          ...metadata,
          requestID: `${metadata.requestID}:live`,
          kind: 'live',
          tps: Math.round(tps * 10) / 10,
          tokens,
        }, LIVE_TTL_MS);
      }
    }
  };

  // oMLX's row is the reply itself: prefill progress while the prompt is
  // read, then its generated tokens and oMLX's own windowed rate. Answers
  // whether anything was written for it.
  const writeRow = (row) => {
    if (row.phase === 'prefill') {
      if (!progressAllowed()) return false;
      if (!Number.isSafeInteger(row.total) || row.total <= 0
        || !Number.isSafeInteger(row.processed) || row.processed < 0 || row.processed > row.total) return false;
      const elapsed = typeof row.elapsed === 'number' && Number.isFinite(row.elapsed) && row.elapsed >= 0 ? row.elapsed : 0;
      store.update({ ...metadata, total: row.total, cache: 0, processed: row.processed, timeMs: Math.round(elapsed * 1000) }, PREFILL_TTL_MS);
      return true;
    }
    if (!Number.isSafeInteger(row.tokens) || row.tokens <= 0
      || typeof row.tps !== 'number' || !Number.isFinite(row.tps) || row.tps <= 0 || row.tps > MAX_RATE) return false;
    store.update({
      ...metadata,
      requestID: `${metadata.requestID}:live`,
      kind: 'live',
      tps: Math.round(row.tps * 10) / 10,
      tokens: row.tokens,
    }, LIVE_TTL_MS);
    return true;
  };

  const tick = async () => {
    if (stopped) return;
    try {
      if (!engine) {
        resolving ??= resolveEngine(origin, headers, model, { fetchImpl }).catch(() => null);
        engine = await resolving;
        resolving = null;
        if (!engine) {
          // A probe that failed once may be a cold engine, or an engine too busy
          // mid-prefill to answer: keep asking while the reply is open, just
          // less often. Giving up early lost the whole reply's reading.
          resolveAttempts += 1;
          if (resolveAttempts >= MAX_RESOLVE_ATTEMPTS) { stop(); return; }
          if (!stopped) timer = setTimeout(() => void tick(), resolveAttempts >= 3 ? Math.min(intervalMs * 5, 2_000) : intervalMs);
          return;
        }
      }
      if (engine.kind === 'omlx') {
        const body = await fetchImpl(`${engine.base}/admin/api/stats`, { headers, signal: AbortSignal.timeout(PROBE_TIMEOUT_MS) })
          .then(json).catch(() => null);
        const rows = parseOmlxRows(body);
        // Whose rows are this reply's. With the id oMLX gave this request, it is
        // the rows carrying that id — whichever else the pool is serving. Without
        // an id, only a pool serving exactly one request can say the row is ours.
        const mine = rows === null ? []
          : engineRequestID !== null ? rows.filter((row) => row.requestId === engineRequestID)
          : rows.length === 1 ? rows : [];
        let written = false;
        for (const row of mine) written = writeRow(row) || written;
        // Nothing of ours to read from the card: fall back to the pool's totals,
        // which the counters only use while exactly one request is active.
        if (!written) writeCounter(await sample());
      } else {
        writeCounter(await sample());
      }
    } catch { /* a counter that cannot be read is not a failure of the reply */ }
    if (!stopped) timer = setTimeout(() => void tick(), intervalMs);
  };

  void tick();
  return stop;
}
