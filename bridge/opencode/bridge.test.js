import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readdir, readFile, realpath, rm, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { makePlugin } from './index.js';
import { createStore, key, MAX_ENTRIES, TTL_MS } from './store.js';
import { observeStream, parseProgress } from './stream.js';

const encode = text => new TextEncoder().encode(text);
const progress = (processed = 32, extra = {}) => `data: ${JSON.stringify({ model: 'canonical/model', choices: [{ delta: {} }], prompt_progress: { total: 100, cache: 20, processed, time_ms: processed / 2 }, ...extra })}\r\n\r\n`;
const metadata = { requestID: 'request-opaque', sessionKey: key('session', 'ses_private'), providerID: 'splish', endpointKey: key('endpoint', 'http://127.0.0.1:8000'), modelKey: key('model', 'alias/model'), kind: 'primary' };
const memory = () => {
  const entries = new Map(); let closed = false;
  return { entries, update: item => entries.set(item.requestID, item), remove: id => entries.delete(id), close: async () => { closed = true; entries.clear(); }, get closed() { return closed; } };
};
function source(parts) {
  let reads = 0, cancelled;
  return { response: new Response(new ReadableStream({ pull(c) { reads++; if (parts.length) c.enqueue(parts.shift()); else c.close(); }, cancel(reason) { cancelled = reason; } }, { highWaterMark: 0 }), { headers: { 'content-type': 'text/event-stream', 'x-test': 'preserved' } }), get reads() { return reads; }, get cancelled() { return cancelled; } };
}
const event = (extra = {}) => ({ sessionID: 'ses_private', kind: 'primary', model: { providerID: 'splish', id: 'alias/model' }, request: new Request('http://127.0.0.1:8000/v1/chat/completions', { method: 'POST', headers: { 'content-type': 'application/json', 'x-opencode-session-id': 'ses_private', authorization: 'Bearer secret-token' }, body: JSON.stringify({ stream: true, messages: [{ role: 'user', content: 'PRIVATE PROMPT' }] }) }), ...extra });
const refusing = async () => new Response('{}', { status: 404, headers: { 'content-type': 'application/json' } });
async function setup(store = memory(), shared = {}, version = '2.0.25', fetchImpl = refusing) {
  const hooks = new Map(), options = [];
  const dispose = await makePlugin({ storeFactory: () => store, shared, fetchImpl })
    .setup({ app: { version }, session: { hook: async (name, callback, filter) => { hooks.set(name, callback); options.push(filter); } } });
  return { hooks, options, store, dispose };
}

for (const version of ['2.0.25', '2.0.27', '2.0.28', '2.0.29', '2.0.32', '2.0.33']) test(`http hooks opt in only the same Splash request on ${version}`, async () => {
  const plugin = await setup(memory(), {}, version), input = event(); const original = await input.request.clone().json();
  await plugin.hooks.get('http.request')(input);
  assert.equal(input.request.url, 'http://127.0.0.1:8000/v1/chat/completions');
  assert.equal(input.request.headers.get('authorization'), 'Bearer secret-token');
  assert.deepEqual(await input.request.clone().json(), { ...original, return_progress: true });
  assert.deepEqual(plugin.options, [{ providerID: 'splish' }, { providerID: 'splish' }]);
  const upstream = source([encode(progress()), encode('data: [DONE]\n\n')]); input.response = upstream.response;
  plugin.hooks.get('http.response')(input);
  const reader = input.response.body.getReader(); await reader.read();
  const saved = [...plugin.store.entries.values()][0];
  assert.equal(saved.sessionKey, key('session', 'ses_private')); assert.equal(saved.responseModelKey, key('model', 'canonical/model'));
  assert.equal(saved.processed / saved.total, 0.32); assert.equal(saved.cache, 20);
  assert.ok(!JSON.stringify(saved).match(/PRIVATE|secret-token|ses_private|canonical\/model|alias\/model/));
  await reader.read(); assert.equal(plugin.store.entries.size, 0); await reader.cancel(); await plugin.dispose();
});

// A llama.cpp prefill, as its server writes it: a chunk carrying no content and
// the four documented counters, one per prompt chunk. These numbers are the ones
// llama.cpp's own progress report measured on a 22,056 token prompt.
const llamaCppChunk = (processed, time_ms) => `data: ${JSON.stringify({
  id: 'chatcmpl-1', object: 'chat.completion.chunk', created: 1, model: 'qwen', choices: [],
  prompt_progress: { total: 22056, cache: 0, processed, time_ms },
})}\r\n\r\n`;

test('a llama.cpp prefill is read as its server writes it', async () => {
  const plugin = await setup(memory());
  const input = event();
  await plugin.hooks.get('http.request')(input);
  input.response = source([encode(llamaCppChunk(8192, 3728)), encode(llamaCppChunk(16384, 5731)),
    encode(`data: ${JSON.stringify({ id: 'chatcmpl-1', object: 'chat.completion.chunk', model: 'qwen', choices: [{ index: 0, delta: { content: 'Hi' } }] })}\r\n\r\n`),
    encode('data: [DONE]\n\n')]).response;
  plugin.hooks.get('http.response')(input);
  const reader = input.response.body.getReader();
  await reader.read(); await reader.read();
  const saved = [...plugin.store.entries.values()][0];
  assert.equal(saved.total, 22056);
  assert.equal(saved.processed, 16384);
  assert.equal(saved.cache, 0);
  assert.equal(saved.timeMs, 5731);
  await reader.read(); await reader.read();
  assert.equal(plugin.store.entries.size, 0, 'output started, so the reading was released');
  await plugin.dispose();
});

// The end of a Splash 1.6.1 reply, frame for frame as its OpenAI dialect writes
// it (`server/dialects/openai.py`): text, the closing chunk with the finish
// reason and llama-server `timings`, the usage chunk, and `[DONE]`. The figures
// are a real `Done` line from Splash's log: 2,894 tokens at 49.9 tok/s.
const splashTail = [
  { id: 'chatcmpl-7', object: 'chat.completion.chunk', created: 1, model: 'canonical/model', choices: [{ index: 0, delta: { content: 'Done.' }, finish_reason: null }] },
  { id: 'chatcmpl-7', object: 'chat.completion.chunk', created: 1, model: 'canonical/model', choices: [{ index: 0, delta: {}, finish_reason: 'stop' }],
    timings: { prompt_n: 102378, prompt_ms: 14999.1, prompt_per_second: 785.6, predicted_n: 2894, predicted_ms: 57950.2, predicted_per_second: 49.9, cache_n: 90624, draft_n: 3100, draft_n_accepted: 1800 } },
  { id: 'chatcmpl-7', object: 'chat.completion.chunk', created: 1, model: 'canonical/model', choices: [], usage: { prompt_tokens: 102378, completion_tokens: 2894, total_tokens: 105272 } },
].map(body => `data: ${JSON.stringify(body)}\n\n`);

test('the engine\'s own figures for the reply are kept from its closing frame, bytes untouched', async () => {
  const plugin = await setup(memory());
  const input = event();
  await plugin.hooks.get('http.request')(input);
  const parts = [progress(), ...splashTail, 'data: [DONE]\n\n'].map(encode);
  const originals = [...parts];
  input.response = source(parts).response;
  plugin.hooks.get('http.response')(input);
  const reader = input.response.body.getReader();
  for (const original of originals) assert.equal((await reader.read()).value, original);
  const saved = [...plugin.store.entries.values()];
  assert.equal(saved.length, 1, 'only the closing figures stay; the prompt reading went when the reply started');
  assert.deepEqual(saved[0].done, { tokens: 2894, ms: 57950.2, tps: 49.9, prefillMs: 14_999 });
  assert.equal(saved[0].sessionKey, key('session', 'ses_private'));
  assert.equal(saved[0].requestID.endsWith(':done'), true);
  assert.equal(typeof saved[0].endedAtMs, 'number');
  assert.ok(!JSON.stringify(saved).match(/PRIVATE|secret-token|ses_private|canonical\/model|alias\/model/));
  assert.equal((await reader.read()).done, true);
  await plugin.dispose();
});

// The same figures as Splash 1.6.1's other two dialects write them: Anthropic's
// messages put `timings` at the top of `message_delta`
// (`server/dialects/anthropic.py`), the Responses API inside the finished
// response of `response.completed` (`server/dialects/responses.py`).
test('the closing figures are read from the Anthropic and Responses dialects too', async () => {
  const timings = { predicted_n: 412, predicted_ms: 8240, predicted_per_second: 50 };
  const tails = {
    anthropic: [
      `event: content_block_start\ndata: ${JSON.stringify({ type: 'content_block_start', index: 0, content_block: { type: 'text', text: '' } })}\n\n`,
      `event: content_block_delta\ndata: ${JSON.stringify({ type: 'content_block_delta', index: 0, delta: { type: 'text_delta', text: 'Done.' } })}\n\n`,
      `event: message_delta\ndata: ${JSON.stringify({ type: 'message_delta', delta: { stop_reason: 'end_turn', stop_sequence: null }, usage: { output_tokens: 412 }, timings })}\n\n`,
      `event: message_stop\ndata: ${JSON.stringify({ type: 'message_stop' })}\n\n`,
    ],
    responses: [
      `event: response.output_text.delta\ndata: ${JSON.stringify({ type: 'response.output_text.delta', delta: 'Done.' })}\n\n`,
      `event: response.completed\ndata: ${JSON.stringify({ type: 'response.completed', response: { id: 'resp_1', object: 'response', status: 'completed', model: 'canonical/model', output: [], usage: { output_tokens: 412 }, timings } })}\n\n`,
    ],
  };
  for (const [dialect, tail] of Object.entries(tails)) {
    const store = memory();
    const parts = [progress(), ...tail].map(encode);
    const originals = [...parts];
    const reader = observeStream(source(parts).response, { metadata, store }).body.getReader();
    for (const original of originals) assert.equal((await reader.read()).value, original, dialect);
    const saved = [...store.entries.values()];
    assert.equal(saved.length, 1, dialect);
    assert.deepEqual(saved[0].done, { tokens: 412, ms: 8240, tps: 50 }, dialect);
    assert.equal((await reader.read()).done, true, dialect);
  }
});

// oMLX's usage chunk, as its server writes it — the figures its own chat
// window shows when the reply lands (measured against a live oMLX 0.8.6).
const omlxUsage = { prompt_tokens: 58, completion_tokens: 24, total_tokens: 82, input_tokens: 58, output_tokens: 24,
  prompt_tokens_details: { cached_tokens: 32 }, completion_tokens_details: { reasoning_tokens: 24 },
  time_to_first_token: 0.09, total_time: 0.43, prompt_eval_duration: 0.09, generation_duration: 0.33,
  prompt_tokens_per_second: 274.33, generation_tokens_per_second: 72.63 };

test('an oMLX reply lands on its usage chunk with no timings frame at all', async () => {
  const store = memory();
  const parts = [
    encode(`data: ${JSON.stringify({ model: 'canonical/model', choices: [{ index: 0, delta: { content: 'Hi' } }] })}\n\n`),
    encode(`data: ${JSON.stringify({ model: 'canonical/model', choices: [{ index: 0, delta: {}, finish_reason: 'stop' }] })}\n\n`),
    encode(`data: ${JSON.stringify({ model: 'canonical/model', choices: [], usage: omlxUsage })}\n\n`),
    encode('data: [DONE]\n\n'),
  ];
  const reader = observeStream(source(parts).response, { metadata, store }).body.getReader();
  const total = parts.length; // source() shifts `parts` as it enqueues them
  for (let i = 0; i < total; i += 1) await reader.read();
  const saved = [...store.entries.values()];
  assert.equal(saved.length, 1);
  // What oMLX named in that chunk, kept: its own reading time for the prompt,
  // its prompt tokens, and how many of them came from the cache.
  assert.deepEqual(saved[0].done, { tokens: 24, ms: 330, tps: 72.63, prefillMs: 90, promptTokens: 58, cached: 32 });
  assert.equal(saved[0].requestID.endsWith(':done'), true);
  assert.ok(!JSON.stringify(saved).match(/canonical\/model/));
});

test('a usage chunk without a rate leaves nothing behind', async () => {
  const store = memory();
  const parts = [
    encode(`data: ${JSON.stringify({ choices: [{ delta: { content: 'x' } }] })}\n\n`),
    encode(`data: ${JSON.stringify({ choices: [{ delta: {}, finish_reason: 'stop' }] })}\n\n`),
    encode(`data: ${JSON.stringify({ choices: [], usage: { completion_tokens: 24 } })}\n\n`),
    encode('data: [DONE]\n\n'),
  ];
  const reader = observeStream(source(parts).response, { metadata, store }).body.getReader();
  const total = parts.length;
  for (let i = 0; i < total; i += 1) await reader.read();
  assert.equal(store.entries.size, 0);
});

test('an oMLX origin is also asked for its usage chunk', async () => {
  const plugin = await setup(memory(), {}, '2.0.25', async (url) =>
    url.endsWith('/api/status')
      ? new Response(JSON.stringify({ status: 'ok', version: '0.8.6rc1', active_requests: 0, total_completion_tokens: 0 }), { headers: { 'content-type': 'application/json' } })
      : refusing(url));
  for (const round of [1, 2]) {
    const input = event();
    await plugin.hooks.get('http.request')(input);
    assert.deepEqual(await input.request.clone().json(), { stream: true, messages: [{ role: 'user', content: 'PRIVATE PROMPT' }], return_progress: true, stream_options: { include_usage: true } }, `round ${round}`);
  }
  await plugin.dispose();
  // Engines that are not oMLX get only `return_progress: true` — asserted by
  // every version case above, whose fetches all refuse.
});

test('an origin that answers slowly is not waited for', async () => {
  const plugin = await setup(memory(), {}, '2.0.25', async () => {
    // A ref'd timer: like a real socket, the slow probe itself keeps the loop
    // alive while the plugin's own race timers stay unref'd.
    await new Promise(resolve => setTimeout(resolve, 2_000));
    return refusing('http://127.0.0.1:8000');
  });
  const started = Date.now(), input = event();
  await plugin.hooks.get('http.request')(input);
  assert.ok(Date.now() - started < 3_000, 'the request went on its own way');
  assert.deepEqual(await input.request.clone().json(), { stream: true, messages: [{ role: 'user', content: 'PRIVATE PROMPT' }], return_progress: true });
  await plugin.dispose();
});

test('a reply without timings, or with nonsense ones, leaves nothing behind', async () => {
  for (const timings of [undefined, { predicted_n: 0, predicted_ms: 10, predicted_per_second: 1 }, { predicted_n: 10, predicted_ms: -1, predicted_per_second: 1 }, { predicted_n: 10, predicted_ms: 10, predicted_per_second: Infinity }, 'fast']) {
    const store = memory();
    const parts = [progress(), `data: ${JSON.stringify({ choices: [{ delta: { content: 'x' } }] })}\n\n`, `data: ${JSON.stringify({ choices: [{ delta: {}, finish_reason: 'stop' }], ...(timings === undefined ? {} : { timings }) })}\n\n`, 'data: [DONE]\n\n'].map(encode);
    const reader = observeStream(source(parts).response, { metadata, store }).body.getReader();
    for (let i = 0; i < parts.length; i += 1) await reader.read();
    assert.equal(store.entries.size, 0, JSON.stringify(timings));
    await reader.cancel();
  }
});

test('versions outside the accepted OpenCode 2 releases never install prompt request mutation or alter a request', async () => {
  for (const version of ['2.0.24', '3.0.0', '2.0.25-custom', undefined]) {
    const plugin = await setup(memory(), {}, version ?? 'unknown'), input = event(), original = input.request;
    assert.equal(plugin.hooks.size, 0);
    assert.equal(input.request, original);
    assert.equal((await input.request.json()).return_progress, undefined);
    await plugin.dispose();
  }
});

test('other providers, nonloopback routes, auxiliary wrong session headers and nonstreaming bodies are untouched', async () => {
  const plugin = await setup();
  const requests = [event({ model: { providerID: 'omlx', id: 'model' } }), event({ request: new Request('https://example.com/v1/chat/completions', event().request) }), event({ sessionID: 'different' }), event({ kind: 'unknown' })];
  const unstreamed = event(); unstreamed.request = new Request(unstreamed.request, { body: JSON.stringify({ stream: false, messages: [] }) }); requests.push(unstreamed);
  for (const input of requests) { const original = input.request; await plugin.hooks.get('http.request')(input); assert.equal(input.request, original); }
  assert.equal(plugin.store.entries.size, 0); await plugin.dispose();
});

test('response bytes, chunk boundaries, headers and backpressure are preserved', async () => {
  const bytes = encode(progress()); const chunks = [bytes.slice(0, 1), bytes.slice(1, 27), bytes.slice(27, -1), bytes.slice(-1)];
  const originals = [...chunks], upstream = source(chunks), store = memory();
  const response = observeStream(upstream.response, { metadata, store });
  assert.equal(upstream.reads, 0); assert.equal(response.headers.get('x-test'), 'preserved');
  const reader = response.body.getReader();
  for (const original of originals) { const next = await reader.read(); assert.equal(next.value, original); }
  assert.equal(upstream.reads, 4); assert.equal(store.entries.size, 1);
  await reader.cancel('user stopped'); assert.equal(upstream.cancelled, 'user stopped'); assert.equal(store.entries.size, 0);
});

test('every SSE byte split, CRLF boundary and UTF8 split preserves the same progress', async () => {
  const bytes = encode(progress(40, { ignored: '🙂' }));
  for (let split = 1; split < bytes.length; split++) {
    const store = memory(), upstream = source([bytes.slice(0, split), bytes.slice(split)]);
    const reader = observeStream(upstream.response, { metadata, store }).body.getReader();
    await reader.read(); await reader.read(); assert.equal([...store.entries.values()][0].processed, 40); await reader.cancel();
  }
});

test('first generation/finish/error frame clears progress without altering reply bytes', async () => {
  for (const body of [{ choices: [{ delta: { content: 'text' } }] }, { choices: [{ delta: { reasoning_content: 'thinking' } }] }, { choices: [{ delta: { tool_calls: [{ id: 'call' }] } }] }, { choices: [{ finish_reason: 'stop' }] }, { type: 'response.output_text.delta', delta: 'text' }, { type: 'content_block_start' }, { error: { message: 'failed' } }]) {
    const store = memory(), parts = [encode(progress()), encode(`data: ${JSON.stringify(body)}\n\n`)];
    const reader = observeStream(source(parts).response, { metadata, store }).body.getReader();
    await reader.read(); assert.equal(store.entries.size, 1); await reader.read(); assert.equal(store.entries.size, 0); await reader.cancel();
  }
});

test('stream EOF, error and request abort clear progress', async () => {
  for (const end of ['eof', 'error', 'abort']) {
    let controller; const upstream = new ReadableStream({ start(c) { controller = c; c.enqueue(encode(progress())); } });
    const store = memory(), signal = new AbortController();
    const reader = observeStream(new Response(upstream, { headers: { 'content-type': 'text/event-stream' } }), { metadata, store, signal: signal.signal }).body.getReader();
    await reader.read(); assert.equal(store.entries.size, 1);
    if (end === 'eof') { controller.close(); await reader.read(); }
    if (end === 'error') { controller.error(new Error('upstream failed')); await assert.rejects(reader.read(), /upstream failed/); }
    if (end === 'abort') { signal.abort(); assert.equal(store.entries.size, 0); await reader.cancel(); }
    assert.equal(store.entries.size, 0);
  }
});

test('invalid counts, cache bounds, rollback and changed totals cannot create or retain percentages', async () => {
  for (const candidate of [{ total: 0, cache: 0, processed: 0, time_ms: 0 }, { total: 100, cache: 60, processed: 50, time_ms: 1 }, { total: true, cache: 0, processed: 1, time_ms: 1 }, { total: 100, cache: 0, processed: 1.5, time_ms: 1 }, { total: 100, cache: 0, processed: 101, time_ms: 1 }, { total: 100, cache: 0, processed: 1, time_ms: Infinity }]) assert.equal(parseProgress(candidate), null);
  const previous = { total: 100, cache: 20, processed: 50, timeMs: 25 };
  for (const candidate of [{ total: 100, cache: 20, processed: 40, time_ms: 26 }, { total: 101, cache: 20, processed: 60, time_ms: 26 }, { total: 100, cache: 21, processed: 60, time_ms: 26 }, { total: 100, cache: 20, processed: 60, time_ms: 24 }]) assert.equal(parseProgress(candidate, previous), null);
  const store = memory(), reader = observeStream(source([encode(progress(50)), encode(progress(40)), encode(progress(60))]).response, { metadata, store }).body.getReader();
  await reader.read(); assert.equal(store.entries.size, 1); await reader.read(); await reader.read(); assert.equal(store.entries.size, 0); await reader.cancel();
});

test('oversized or malformed telemetry abandons observation while continuing byte passthrough', async () => {
  for (const invalid of ['data: {bad json}\n\n', 'data: ' + 'x'.repeat(70_000) + '\n\n']) {
    const store = memory(), original = encode(invalid), reader = observeStream(source([encode(progress()), original]).response, { metadata, store }).body.getReader();
    await reader.read(); assert.equal((await reader.read()).value, original); assert.equal(store.entries.size, 0); await reader.cancel();
  }
});

test('Responses and Messages protocol progress uses the same validated counters', async () => {
  for (const protocol of ['response.in_progress', 'ping']) {
    const store = memory(), body = { type: protocol, prompt_progress: { total: 50, cache: 10, processed: 25, time_ms: 10.5 } };
    const reader = observeStream(source([encode(`event: ${protocol}\ndata: ${JSON.stringify(body)}\n\n`)]).response, { metadata, store }).body.getReader();
    await reader.read(); assert.equal([...store.entries.values()][0].processed / 50, 0.5); await reader.cancel();
  }
});

test('process-shared plugin store survives one location unloading', async () => {
  const shared = {}, store = memory(), first = await setup(store, shared), second = await setup(store, shared);
  await first.dispose(); assert.equal(store.closed, false); await second.dispose(); assert.equal(store.closed, true);
});

test('location unload disables its observers while another location keeps the shared store alive', async () => {
  const shared = {}, store = memory(), first = await setup(store, shared), second = await setup(store, shared), input = event();
  await first.hooks.get('http.request')(input); input.response = source([encode(progress()), encode(progress(50))]).response;
  first.hooks.get('http.response')(input); const reader = input.response.body.getReader(); await reader.read();
  assert.equal(store.entries.size, 1); await first.dispose(); await reader.read(); assert.equal(store.entries.size, 0);
  await reader.cancel(); await second.dispose();
});

test('atomic per-writer files have bounded entries, private permissions, TTL and lifecycle cleanup', async () => {
  const directory = await realpath(await mkdtemp(join(tmpdir(), 'gauge-bridge-test-'))); let now = 100_000;
  const store = createStore({ directory, now: () => now, intervalMs: 0 });
  try {
    for (let i = 0; i < MAX_ENTRIES + 3; i++) store.update({ ...metadata, requestID: `id-${i}`, total: 100, cache: 20, processed: 30, timeMs: 1 });
    await store.flush();
    const parsed = JSON.parse(await readFile(store.file, 'utf8'));
    assert.equal(parsed.schemaVersion, 1); assert.equal(parsed.entries.length, MAX_ENTRIES);
    assert.equal((await stat(store.file)).mode & 0o777, 0o600); assert.equal((await stat(directory)).mode & 0o777, 0o700);
    assert.deepEqual(await readdir(directory), [`${store.writerID}.json`]);
    now += TTL_MS; await store.flush(); assert.deepEqual(await readdir(directory), []);
    store.update({ ...metadata, total: 100, cache: 20, processed: 40, timeMs: 2 }); await store.flush(); assert.equal((await readdir(directory)).length, 1);
    await store.close(); assert.deepEqual(await readdir(directory), []);
  } finally { await store.close(); await rm(directory, { recursive: true, force: true }); }
});

test('independent writers never overwrite or delete each other', async () => {
  const directory = await realpath(await mkdtemp(join(tmpdir(), 'gauge-bridge-test-')));
  const first = createStore({ directory, intervalMs: 0 }), second = createStore({ directory, intervalMs: 0 });
  try {
    for (const store of [first, second]) { store.update({ ...metadata, total: 100, cache: 20, processed: 30, timeMs: 1 }); await store.flush(); }
    assert.equal((await readdir(directory)).length, 2); await first.close(); assert.deepEqual(await readdir(directory), [`${second.writerID}.json`]);
  } finally { await first.close(); await second.close(); await rm(directory, { recursive: true, force: true }); }
});

test('cache failures do not reject generation or emit sensitive warning data', async () => {
  const messages = [], store = createStore({ directory: '/dev/null/gauge-cache', warn: value => messages.push(value), intervalMs: 0 });
  store.update({ ...metadata, total: 100, cache: 20, processed: 30, timeMs: 1 }); await store.flush(); await store.close();
  assert.equal(messages.length, 1); assert.ok(!messages[0].includes('ses_private'));
});
