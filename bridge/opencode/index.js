// Gauge's OpenCode helper: prompt progress and engine figures from a local engine.
//
// Ported from MLX Scope 6.0's helper (bridge/opencode, MIT) with its chat-delivery
// observer removed. On a streaming request to a local engine it adds the engine's
// own documented options — `return_progress: true`, and for oMLX also
// `stream_options: { include_usage: true }` — watches the same response for
// `prompt_progress` frames until output starts, and writes `{ total, cache,
// processed }` per request to ~/.cache/gauge/prompt-progress. It then watches on to
// the reply's last frame for the engine's own figures: llama.cpp's `timings`
// (tokens, time, rate) or oMLX's closing `usage`, whose rate is the number oMLX
// itself displays. Gauge's service reads that file. Which engines may be asked is
// `providers.js`'s question: a name that says llama.cpp or Splash, or an engine
// whose own `/props` says so. No prompt, reply, header, key or raw session id is
// saved.
import { randomUUID } from 'node:crypto';
import { createStore, key } from './store.js';
import { observeStream } from './stream.js';
import { omlxRequestID, resolveEngine } from './live.js';
import { createProgressLookup, progressEndpoint } from './providers.js';

const SHARED = Symbol.for('gauge.prompt-progress.1');
const PATHS = new Set(['/v1/chat/completions', '/v1/responses', '/v1/messages']);
const KINDS = new Set(['primary', 'compaction', 'title', 'generate']);
const MAX_REQUEST_BYTES = 16 * 1024 * 1024;

/** OpenCode 2 releases from 2.0.25 keep the session hook contract this reads; a new major is not assumed. */
export const acceptsRuntime = version => {
  if (typeof version !== 'string') return false;
  if (version === '2.1.1-compaction.1') return true;
  const match = /^2\.(0|[1-9]\d{0,3})\.(0|[1-9]\d{0,3})$/.exec(version);
  return !!match && (match[1] !== '0' || Number(match[2]) >= 25);
};

function eligible(event, config) {
  if (event.model?.providerID !== config.providerID || !KINDS.has(event.kind)
    || typeof event.sessionID !== 'string' || event.sessionID.length === 0 || event.sessionID.length > 256
    || typeof event.model.id !== 'string' || event.model.id.length > 1024) return false;
  const request = event.request;
  try {
    const url = new URL(request.url);
    return request.method === 'POST' && url.origin === config.origin && PATHS.has(url.pathname.replace(/\/+$/, ''))
      && !url.search && !url.hash && !url.username && !url.password
      && request.headers.get('x-opencode-session-id') === event.sessionID
      && request.headers.get('content-type')?.toLowerCase().includes('application/json');
  } catch { return false; }
}

async function jsonBody(request) {
  if (Number(request.headers.get('content-length')) > MAX_REQUEST_BYTES) return null;
  const reader = request.clone().body?.getReader();
  if (!reader) return null;
  let length = 0; const chunks = [];
  try {
    while (true) {
      const { value, done } = await reader.read(); if (done) break;
      length += value.byteLength;
      if (length > MAX_REQUEST_BYTES) { void reader.cancel().catch(() => {}); return null; }
      chunks.push(value);
    }
    const bytes = new Uint8Array(length); let offset = 0;
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
    const body = JSON.parse(new TextDecoder().decode(bytes));
    return body && typeof body === 'object' && !Array.isArray(body) ? body : null;
  } catch { return null; } finally { reader.releaseLock(); }
}

export function makePlugin({ storeFactory = createStore, shared = globalThis, warn = message => console.warn(message), probe, fetchImpl = fetch } = {}) {
  return {
    id: 'gauge-prompt-progress',
    async setup(ctx) {
      const active = new Map(), prepared = new WeakMap(), registrations = [];
      if (!acceptsRuntime(ctx.app?.version) || ctx.options?.promptProgress === false) return async () => {};
      if (typeof ctx.session?.hook !== 'function') { warn('Gauge prompt progress is unavailable: no session hooks.'); return async () => {}; }
      // OpenChamber lists the plugin without options, so Splash is found from OpenCode's own provider list as
      // requests arrive. A copy added by hand with `providerID` and `baseURL` uses exactly those.
      let config = null, lookup = null;
      const named = ctx.options?.providerID !== undefined || ctx.options?.baseURL !== undefined;
      if (!named && typeof ctx.provider?.list === 'function') {
        lookup = createProgressLookup({ probe, list: async () => {
          const value = await ctx.provider.list();
          return Array.isArray(value) ? value : Array.isArray(value?.data) ? value.data : [];
        } });
      } else {
        // A copy added by hand names its engine, so it is asked at once.
        try { config = { ...progressEndpoint(ctx.options), named: true, progress: true }; }
        catch { warn('Gauge prompt progress options are not a loopback /v1 endpoint.'); return async () => {}; }
      }
      const holder = shared[SHARED] ??= { store: storeFactory({ warn }), refs: 0 };
      holder.refs += 1;
      const store = holder.store;
      let released = false;
      const teardown = async () => {
        if (released) return; released = true;
        for (const registration of registrations) try { await registration?.dispose?.(); } catch { /* passive cleanup */ }
        for (const close of active.values()) try { close(); } catch { /* passive cleanup */ }
        if (--holder.refs === 0) {
          if (shared[SHARED] === holder) delete shared[SHARED];
          await store.close();
        }
      };
      const hook = async (...args) => { registrations.push(await ctx.session.hook(...args)); };
      // Which engine sits at a provider's origin: asked once per origin, since
      // the answer decides which option Gauge adds to the request. A request
      // never waits for a slow engine — the answer arrives for the next one.
      const KIND_TTL_MS = 60_000, FIRST_LOOK_MS = 1_000, engineKinds = new Map();
      // The last kind an origin answered with, kept however long it took. An
      // engine that has answered once keeps the options Gauge adds for it: a
      // slow answer must not send the next request out without them.
      const knownKinds = new Map();
      const engineKind = async (target, event) => {
        const hit = engineKinds.get(target.origin);
        const known = knownKinds.get(target.origin) ?? null;
        const entry = hit && Date.now() - hit.at < KIND_TTL_MS ? hit
          : { at: Date.now(), known, value: resolveEngine(target.origin, event.request.headers, event.model.id, { fetchImpl })
            .then(found => { const kind = found?.kind ?? null; if (kind) knownKinds.set(target.origin, kind); return kind; }, () => null) };
        engineKinds.set(target.origin, entry);
        const soon = new Promise(resolve => { const timer = setTimeout(() => resolve(null), FIRST_LOOK_MS); timer.unref?.(); });
        const asked = await Promise.race([entry.value, soon]);
        // No answer within the request's own patience is not "no engine": what
        // this origin said last time is the better guess than nothing.
        return asked ?? entry.known ?? null;
      };
      try {
        const filter = config ? [{ providerID: config.providerID }] : [];
        await hook('http.request', async event => {
          if (released) return;
          const target = config ?? await lookup(event.model?.providerID);
          if (!target?.progress || !eligible(event, target) || event.request.signal.aborted) return;
          const body = await jsonBody(event.request);
          if (!body || body.stream !== true || event.request.signal.aborted) return;
          const headers = new Headers(event.request.headers); headers.delete('content-length');
          const additions = { return_progress: true };
          // oMLX answers no progress frames and no `timings` for a Splash-hosted
          // model, but its usage chunk carries the very figures its own chat
          // window shows; asking for it is what makes Gauge's landed number match.
          if (await engineKind(target, event) === 'omlx') {
            const asked = body.stream_options !== null && typeof body.stream_options === 'object' && !Array.isArray(body.stream_options)
              ? body.stream_options : {};
            additions.stream_options = { ...asked, include_usage: true };
          }
          event.request = new Request(event.request, { headers, body: JSON.stringify({ ...body, ...additions }) });
          prepared.set(event.request, target);
        }, ...filter);
        await hook('http.response', event => {
          if (released) return;
          const target = prepared.get(event.request);
          if (!target?.progress || !eligible(event, target)) return;
          const requestID = randomUUID();
          const metadata = { requestID, sessionKey: key('session', event.sessionID), providerID: target.providerID,
            endpointKey: target.endpointKey, modelKey: key('model', event.model.id), kind: event.kind };
          // oMLX names every request it serves, in this response's own headers and
          // in each row of its active-models card. That id is how the poller picks
          // this reply's row out of a pool serving several chats at once.
          event.response = observeStream(event.response, { metadata, store, signal: event.request.signal,
            live: { origin: target.origin, headers: event.request.headers, model: event.model.id, fetchImpl,
              engineRequestID: omlxRequestID(event.response) },
            onObserver: finish => active.set(requestID, finish), onClose: () => active.delete(requestID) });
        }, ...filter);
        return teardown;
      } catch {
        await teardown().catch(() => {});
        warn('Gauge prompt progress is unavailable: OpenCode refused its hooks.');
        return async () => {};
      }
    },
  };
}

export default makePlugin();
