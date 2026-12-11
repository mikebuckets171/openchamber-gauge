import { createLivePoller } from './live.js';

const MAX_FRAME_BYTES = 65_536;
const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const count = value => Number.isSafeInteger(value) && value >= 0;

export function parseProgress(value, previous) {
  if (!object(value) || !count(value.total) || value.total === 0 || !count(value.cache) || !count(value.processed)
    || value.cache > value.processed || value.processed > value.total
    || typeof value.time_ms !== 'number' || !Number.isFinite(value.time_ms) || value.time_ms < 0) return null;
  if (previous && (value.total !== previous.total || value.cache !== previous.cache
    || value.processed <= previous.processed || value.time_ms < previous.timeMs)) return null;
  return { total: value.total, cache: value.cache, processed: value.processed, timeMs: value.time_ms };
}

const outputStarted = body => {
  if (body.error || ['response.completed', 'response.failed', 'response.cancelled', 'message_stop', 'content_block_start', 'content_block_delta'].includes(body.type)) return true;
  if (typeof body.type === 'string' && (body.type.startsWith('response.output_') || body.type.startsWith('response.reasoning_'))) return true;
  return Array.isArray(body.choices) && body.choices.some(choice => object(choice) && (choice.finish_reason != null
    || (typeof choice.text === 'string' && choice.text.length > 0)
    || (object(choice.delta) && Object.entries(choice.delta).some(([name, value]) => name !== 'role' && value != null && value !== '' && (!Array.isArray(value) || value.length > 0)))));
};

/** A duration the engine reported, in its own unit, turned into milliseconds; null when it is not there. */
const toMs = (value, unit) => {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) return null;
  const ms = unit === 's' ? Math.round(value * 1000) : Math.round(value);
  return ms >= 0 && ms <= 3_600_000 ? ms : null;
};

/**
 * The engine's own figures for the reply it just wrote, from the `timings`
 * object llama.cpp's server (and Splash, which copies its shape) puts in the
 * last frame of a streamed reply: tokens written, the time from the first token
 * to the last, and the rate the engine itself worked out from them.
 * `prompt_ms` rides along as the engine's own reading time for the prompt.
 */
export function parseTimings(value) {
  if (!object(value)) return null;
  const tokens = value.predicted_n, ms = value.predicted_ms, tps = value.predicted_per_second;
  if (!Number.isSafeInteger(tokens) || tokens <= 0) return null;
  if (typeof ms !== 'number' || !Number.isFinite(ms) || ms <= 0) return null;
  if (typeof tps !== 'number' || !Number.isFinite(tps) || tps <= 0 || tps > 5_000) return null;
  const prefillMs = toMs(value.prompt_ms, 'ms');
  return { tokens, ms, tps, ...(prefillMs !== null ? { prefillMs } : {}) };
}

/**
 * The same figures as oMLX hands them. It writes no `timings`; its final
 * `usage` chunk — asked for with `stream_options: { include_usage: true }` —
 * carries the completion tokens, the generation seconds and the rate it
 * worked out, and its own chat window shows that same rate when the reply
 * lands. `prompt_eval_duration` is oMLX's own reading time for the prompt, and
 * `prompt_tokens_details.cached_tokens` how much of it came from the cache.
 */
export function parseUsage(value) {
  if (!object(value)) return null;
  const tokens = value.completion_tokens ?? value.output_tokens;
  const tps = value.generation_tokens_per_second;
  const seconds = value.generation_duration;
  if (!Number.isSafeInteger(tokens) || tokens <= 0) return null;
  if (typeof tps !== 'number' || !Number.isFinite(tps) || tps <= 0 || tps > 5_000) return null;
  const ms = typeof seconds === 'number' && Number.isFinite(seconds) && seconds > 0
    ? Math.round(seconds * 1000) : Math.round((tokens / tps) * 1000);
  const prefillMs = toMs(value.prompt_eval_duration, 's');
  const promptTokens = Number.isSafeInteger(value.prompt_tokens) && value.prompt_tokens > 0 ? value.prompt_tokens : null;
  const cached = Number.isSafeInteger(value.prompt_tokens_details?.cached_tokens) ? value.prompt_tokens_details.cached_tokens : null;
  return {
    tokens, ms, tps,
    ...(prefillMs !== null ? { prefillMs } : {}),
    ...(promptTokens !== null ? { promptTokens } : {}),
    ...(cached !== null && cached >= 0 ? { cached } : {}),
  };
}

// This parser sees bytes already requested by the downstream consumer. It never
// starts a second reader/tee, buffers a whole reply, or changes a response byte.
//
// Until the reply starts it reads the prompt's progress. After that it only
// looks for the engine's closing figures — its `timings`, or oMLX's `usage` —
// and parses no frame that does not name them.
export function observeStream(response, { metadata, store, signal, live = null, onClose = () => {}, onObserver = () => {} }) {
  if (!response.body || !response.ok || !response.headers.get('content-type')?.toLowerCase().includes('text/event-stream')) return response;
  const reader = response.body.getReader(), decoder = new TextDecoder();
  let buffer = '', frame = [], frameSize = 0, previous, responseModelKey, ended = false, writing = false, progressFrame = false, stopLive = null;
  const finish = () => {
    if (ended) return;
    ended = true; buffer = ''; frame = []; frameSize = 0;
    stopLive?.(); stopLive = null;
    store.remove(metadata.requestID); signal?.removeEventListener('abort', finish); onClose();
  };
  const startWriting = () => {
    // The prompt is read: its progress goes, and the observer stays for the end.
    writing = true; previous = undefined; store.remove(metadata.requestID);
  };
  const closing = body => {
    // Chat completions and Anthropic's messages carry them at the top of the
    // closing frame; the Responses API inside the finished response. oMLX
    // names them in its closing `usage` chunk instead.
    const timings = parseTimings(body.timings ?? (object(body.response) ? body.response.timings : undefined))
      ?? parseUsage(body.usage ?? (object(body.response) ? body.response.usage : undefined));
    if (!timings) return false;
    // Kept under its own id so the end of the stream does not take it away: the
    // service claims it for the step that asked, and it expires on its own.
    store.update({ ...metadata, ...(responseModelKey ? { responseModelKey } : {}), requestID: `${metadata.requestID}:done`, done: timings, endedAtMs: Date.now() });
    void store.flush?.().catch?.(() => {});
    finish();
    return true;
  };
  const event = () => {
    if (ended || !frame.length) { frame = []; frameSize = 0; return; }
    const data = frame.join('\n'); frame = []; frameSize = 0;
    if (data === '[DONE]') { finish(); return; }
    if (writing && !data.includes('"timings"') && !data.includes('"usage"')) return;
    let body;
    try { body = JSON.parse(data); } catch { finish(); return; }
    if (!object(body)) return;
    if (typeof body.model === 'string' && body.model.length > 0 && body.model.length <= 1024) {
      const model = key('model', body.model);
      if (responseModelKey && responseModelKey !== model) { finish(); return; }
      responseModelKey = model;
    }
    if (closing(body)) return;
    if (writing) return;
    if (outputStarted(body)) { startWriting(); return; }
    if (!Object.hasOwn(body, 'prompt_progress')) return;
    const progress = parseProgress(body.prompt_progress, previous);
    if (!progress) { finish(); return; }
    progressFrame = true;
    previous = progress; store.update({ ...metadata, ...(responseModelKey ? { responseModelKey } : {}), ...progress });
  };
  const feed = bytes => {
    if (ended) return;
    if (bytes.byteLength > MAX_FRAME_BYTES) { finish(); return; }
    buffer += decoder.decode(bytes, { stream: true });
    // Process CRLF and LF, including a CR/LF pair split across byte chunks.
    let newline;
    while (!ended && (newline = buffer.indexOf('\n')) >= 0) {
      let line = buffer.slice(0, newline); buffer = buffer.slice(newline + 1);
      if (line.endsWith('\r')) line = line.slice(0, -1);
      if (line === '') { event(); continue; }
      if (!line.startsWith('data:')) continue;
      const value = line.slice(5).replace(/^ /, '');
      frameSize += value.length;
      if (frameSize > MAX_FRAME_BYTES) { finish(); return; }
      frame.push(value);
    }
    if (buffer.length + frameSize > MAX_FRAME_BYTES) finish();
  };
  // The engine's counters are read from the first byte: oMLX reports the
  // prompt it is reading there too, before any frame names its progress. A
  // frame's own progress wins once one appears, and the poller keeps to the
  // rate after that.
  if (live) stopLive = createLivePoller({ ...live, store, metadata, progressAllowed: () => !progressFrame });
  onObserver(finish);
  signal?.addEventListener('abort', finish, { once: true });
  if (signal?.aborted) finish();
  const body = new ReadableStream({
    async pull(controller) {
      try {
        const result = await reader.read();
        if (result.done) { finish(); controller.close(); reader.releaseLock(); return; }
        try { feed(result.value); } catch { finish(); }
        controller.enqueue(result.value);
      } catch (error) { finish(); controller.error(error); }
    },
    async cancel(reason) { finish(); try { await reader.cancel(reason); } finally { reader.releaseLock(); } },
  }, { highWaterMark: 0 });
  return new Response(body, { status: response.status, statusText: response.statusText, headers: response.headers });
}
import { key } from './store.js';
