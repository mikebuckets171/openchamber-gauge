import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseSplashMetrics, parseLlamaSlots, parseOmlxStatus, parseOmlxRows, resolveEngine, createLivePoller } from './live.js';

const metrics = (b1, b2, b3, b4, decoding) => [
  '# TYPE splash_scheduler_decode_b1_total counter',
  `splash_scheduler_decode_b1_total ${b1}`,
  '# TYPE splash_scheduler_decode_b2_total counter',
  `splash_scheduler_decode_b2_total ${b2}`,
  '# TYPE splash_scheduler_decode_b3_total counter',
  `splash_scheduler_decode_b3_total ${b3}`,
  '# TYPE splash_scheduler_decode_b4_total counter',
  `splash_scheduler_decode_b4_total ${b4}`,
  '# TYPE splash_scheduler_decoding gauge',
  `splash_scheduler_decoding ${decoding}`,
].join('\n');

test('Splash decode batches become a token total', () => {
  // 100 batches of one lane, 10 of two, 2 of three: 100 + 20 + 6 tokens.
  assert.deepEqual(parseSplashMetrics(metrics(100, 10, 2, 0, 1)), { tokens: 126, decoding: 1 });
});

test('a missing decoding gauge is not a zero', () => {
  const text = 'splash_scheduler_decode_b1_total 5\n';
  assert.deepEqual(parseSplashMetrics(text), { tokens: 5, decoding: null });
});

test('llama.cpp slots count only the processing ones', () => {
  const slots = [
    { is_processing: true, n_decoded: 42 },
    { is_processing: false, n_decoded: 900 },
    { is_processing: true, n_decoded: 8 },
  ];
  assert.deepEqual(parseLlamaSlots(slots), { tokens: 50, processing: 2 });
});

test('a malformed slots body is refused', () => {
  assert.equal(parseLlamaSlots({ slots: [] }), null);
  assert.equal(parseLlamaSlots(null), null);
});

test('oMLX pool totals become a token total and an active count', () => {
  assert.deepEqual(parseOmlxStatus({ status: 'ok', version: '0.8.6rc1', active_requests: 1, total_completion_tokens: 126 }), { tokens: 126, active: 1 });
  assert.equal(parseOmlxStatus({ status: 'ok', version: '0.8.6rc1', active_requests: 1 }), null);
  assert.equal(parseOmlxStatus({ status: 'error', version: '0.8.6rc1', active_requests: 1, total_completion_tokens: 1 }), null);
  assert.equal(parseOmlxStatus(null), null);
});

test('oMLX is recognised by its own status when the llama endpoints are absent', async () => {
  const fetchImpl = async (url) => {
    if (url.endsWith('/api/status')) {
      return new Response(JSON.stringify({ status: 'ok', version: '0.8.6rc1', active_requests: 0, total_completion_tokens: 10 }), { headers: { 'content-type': 'application/json' } });
    }
    return new Response('{}', { status: 404, headers: { 'content-type': 'application/json' } });
  };
  assert.deepEqual(await resolveEngine('http://127.0.0.1:18181', { Authorization: 'Bearer k' }, 'm', { fetchImpl }),
    { kind: 'omlx', base: 'http://127.0.0.1:18181' });
});

test('a direct Splash origin is recognised without llama-swap', async () => {
  const fetchImpl = async (url) => {
    if (url.endsWith('/status')) {
      return new Response(JSON.stringify({ schema_version: 8, ready: true }), { headers: { 'content-type': 'application/json' } });
    }
    return new Response('{}', { status: 404, headers: { 'content-type': 'application/json' } });
  };
  assert.deepEqual(await resolveEngine('http://127.0.0.1:18301', {}, 'm', { fetchImpl }), { kind: 'splash', base: 'http://127.0.0.1:18301' });
});

test('llama-swap names the upstream it spawned', async () => {
  const fetchImpl = async (url) => {
    if (url.endsWith('/running')) {
      return new Response(JSON.stringify({ running: [{ model: 'm', proxy: 'http://localhost:18301' }] }), { headers: { 'content-type': 'application/json' } });
    }
    if (url === 'http://127.0.0.1:18301/status') {
      return new Response(JSON.stringify({ schema_version: 8, ready: true }), { headers: { 'content-type': 'application/json' } });
    }
    return new Response('{}', { status: 404, headers: { 'content-type': 'application/json' } });
  };
  assert.deepEqual(await resolveEngine('http://127.0.0.1:18181', {}, 'm', { fetchImpl }), { kind: 'splash', base: 'http://127.0.0.1:18301' });
});

test('the poller writes the engine rate only while one request decodes', async () => {
  let clock = 1_000;
  let b1 = 100;
  const writes = [];
  const store = { update: (entry, ttl) => writes.push({ entry, ttl }) };
  const fetchImpl = async (url) => {
    if (url.endsWith('/status')) {
      return new Response(JSON.stringify({ schema_version: 8, ready: true }), { headers: { 'content-type': 'application/json' } });
    }
    if (url.endsWith('/metrics')) {
      return new Response(metrics(b1, 0, 0, 0, 1), { headers: { 'content-type': 'text/plain' } });
    }
    return new Response('{}', { status: 404, headers: { 'content-type': 'application/json' } });
  };
  const stop = createLivePoller({
    origin: 'http://127.0.0.1:18301', headers: {}, model: 'm', store,
    metadata: { requestID: 'r1', sessionKey: 's1', modelKey: 'k1' },
    fetchImpl, now: () => clock, intervalMs: 1,
  });
  // First tick establishes the baseline; the second, 500 ms later with 25 more
  // tokens, is 50 tok/s.
  await new Promise((resolve) => setTimeout(resolve, 20));
  b1 += 25;
  clock += 500;
  await new Promise((resolve) => setTimeout(resolve, 20));
  stop();
  const live = writes.filter((write) => write.entry.kind === 'live');
  assert.ok(live.length >= 1);
  assert.equal(live.at(-1).entry.tps, 50);
  assert.equal(live.at(-1).entry.tokens, 25);
  assert.equal(live.at(-1).ttl, 2_000);
});

test('oMLX rows are read from its active-models card', () => {
  const prefill = { active_models: { models: [{ id: 'm', prefilling: [{ request_id: 'a', processed: 32, total: 1000, speed: 40, eta: 24, elapsed: 0.7, detail: null }], generating: [] }] } };
  assert.deepEqual(parseOmlxRows(prefill), [{ phase: 'prefill', processed: 32, total: 1000, elapsed: 0.7 }]);
  const generate = { active_models: { models: [{ id: 'm', prefilling: [], generating: [{ request_id: 'a', generated_tokens: 40, tokens_per_second: 52.43, prompt_tokens: 900 }] }] } };
  assert.deepEqual(parseOmlxRows(generate), [{ phase: 'generate', tokens: 40, tps: 52.43 }]);
  assert.deepEqual(parseOmlxRows({ active_models: { models: [{ id: 'm' }] } }), []);
  assert.equal(parseOmlxRows(null), null);
  assert.equal(parseOmlxRows({ status: 'ok' }), null);
});

test('the poller reads oMLX\'s own rows: prefill progress, then the row\'s rate', async () => {
  let phase = 'prefill';
  const writes = [];
  const store = { update: (entry, ttl) => writes.push({ entry, ttl }) };
  const json = value => new Response(JSON.stringify(value), { headers: { 'content-type': 'application/json' } });
  const fetchImpl = async (url) => {
    if (url.endsWith('/api/status')) return json({ status: 'ok', version: '0.8.6rc1', active_requests: 1, total_completion_tokens: 0 });
    if (url.endsWith('/admin/api/stats')) {
      return json({ active_models: { models: [{ id: 'm',
        prefilling: phase === 'prefill' ? [{ processed: 32, total: 1000, elapsed: 0.7 }] : [],
        generating: phase === 'generate' ? [{ generated_tokens: 40, tokens_per_second: 52.43 }] : [] }] } });
    }
    return json({});
  };
  const stop = createLivePoller({
    origin: 'http://127.0.0.1:18181', headers: { Authorization: 'Bearer k' }, model: 'm', store,
    metadata: { requestID: 'r3', sessionKey: 's3', modelKey: 'k3' },
    fetchImpl, now: () => 1_000, intervalMs: 1,
  });
  await new Promise((resolve) => setTimeout(resolve, 30));
  phase = 'generate';
  await new Promise((resolve) => setTimeout(resolve, 30));
  stop();
  const reading = writes.find((write) => write.entry.total === 1000);
  assert.ok(reading, 'the prefill row became a prompt reading');
  assert.equal(reading.entry.processed, 32);
  assert.equal(reading.entry.cache, 0);
  assert.equal(reading.entry.timeMs, 700);
  assert.equal(reading.ttl, 1_500);
  const live = writes.filter((write) => write.entry.kind === 'live');
  assert.ok(live.length >= 1);
  // The rate the row itself shows — total_completion_tokens never moved, so
  // only the row could have produced it.
  assert.equal(live.at(-1).entry.tps, 52.4);
  assert.equal(live.at(-1).entry.tokens, 40);
});

test('a reply sharing the pool with another row leaves Gauge silent', async () => {
  const writes = [];
  const store = { update: (entry, ttl) => writes.push({ entry, ttl }) };
  const json = value => new Response(JSON.stringify(value), { headers: { 'content-type': 'application/json' } });
  const fetchImpl = async (url) => {
    if (url.endsWith('/api/status')) return json({ status: 'ok', version: '0.8.6rc1', active_requests: 2, total_completion_tokens: 100 });
    if (url.endsWith('/admin/api/stats')) {
      return json({ active_models: { models: [
        { id: 'a', prefilling: [], generating: [{ generated_tokens: 20, tokens_per_second: 50 }] },
        { id: 'b', prefilling: [{ processed: 10, total: 500, elapsed: 1 }], generating: [] },
      ] } });
    }
    return json({});
  };
  const stop = createLivePoller({
    origin: 'http://127.0.0.1:18181', headers: { Authorization: 'Bearer k' }, model: 'm', store,
    metadata: { requestID: 'r4', sessionKey: 's4', modelKey: 'k4' },
    fetchImpl, now: () => 1_000, intervalMs: 1,
  });
  await new Promise((resolve) => setTimeout(resolve, 30));
  stop();
  assert.deepEqual(writes, []);
});

test('a frame\'s own progress outranks the poller\'s rows', async () => {
  const writes = [];
  const store = { update: (entry, ttl) => writes.push({ entry, ttl }) };
  const json = value => new Response(JSON.stringify(value), { headers: { 'content-type': 'application/json' } });
  const fetchImpl = async (url) => {
    if (url.endsWith('/api/status')) return json({ status: 'ok', version: '0.8.6rc1', active_requests: 1, total_completion_tokens: 0 });
    if (url.endsWith('/admin/api/stats')) return json({ active_models: { models: [{ id: 'm', prefilling: [{ processed: 32, total: 1000, elapsed: 0.7 }], generating: [] }] } });
    return json({});
  };
  const stop = createLivePoller({
    origin: 'http://127.0.0.1:18181', headers: { Authorization: 'Bearer k' }, model: 'm', store,
    metadata: { requestID: 'r5', sessionKey: 's5', modelKey: 'k5' },
    fetchImpl, now: () => 1_000, intervalMs: 1, progressAllowed: () => false,
  });
  await new Promise((resolve) => setTimeout(resolve, 30));
  stop();
  assert.deepEqual(writes, []);
});

test('the pool-total fallback reports oMLX\'s window, not the last interval', async () => {
  let clock = 1_000, tokens = 100;
  const writes = [];
  const store = { update: (entry, ttl) => writes.push({ entry, ttl }) };
  const json = value => new Response(JSON.stringify(value), { headers: { 'content-type': 'application/json' } });
  const fetchImpl = async (url) => {
    if (url.endsWith('/api/status')) return json({ status: 'ok', version: '0.8.6rc1', active_requests: 1, total_completion_tokens: tokens });
    // The rows are refused: the pool totals take over.
    return new Response('{}', { status: 404, headers: { 'content-type': 'application/json' } });
  };
  const stop = createLivePoller({
    origin: 'http://127.0.0.1:18181', headers: { Authorization: 'Bearer k' }, model: 'm', store,
    metadata: { requestID: 'r6', sessionKey: 's6', modelKey: 'k6' },
    fetchImpl, now: () => clock, intervalMs: 1,
  });
  await new Promise((resolve) => setTimeout(resolve, 20));
  tokens += 120; clock += 2_000; await new Promise((resolve) => setTimeout(resolve, 20));
  tokens += 8; clock += 2_000; await new Promise((resolve) => setTimeout(resolve, 20));
  stop();
  const live = writes.filter((write) => write.entry.kind === 'live');
  assert.ok(live.length >= 1);
  // 128 tokens moved in 4 s, and the window reaches back to the first
  // movement: 32 tok/s. The last interval alone would have said 4.
  assert.equal(live.at(-1).entry.tps, 32);
  assert.equal(live.at(-1).entry.tokens, 128);
});

test('the poller reads oMLX pool totals while one request is active', async () => {
  let clock = 1_000;
  let tokens = 100;
  let active = 1;
  const writes = [];
  const store = { update: (entry, ttl) => writes.push({ entry, ttl }) };
  const fetchImpl = async (url) => {
    if (url.endsWith('/api/status')) {
      return new Response(JSON.stringify({ status: 'ok', version: '0.8.6rc1', active_requests: active, total_completion_tokens: tokens }), { headers: { 'content-type': 'application/json' } });
    }
    return new Response('{}', { status: 404, headers: { 'content-type': 'application/json' } });
  };
  const stop = createLivePoller({
    origin: 'http://127.0.0.1:18181', headers: { Authorization: 'Bearer k' }, model: 'm', store,
    metadata: { requestID: 'r2', sessionKey: 's2', modelKey: 'k2' },
    fetchImpl, now: () => clock, intervalMs: 1,
  });
  await new Promise((resolve) => setTimeout(resolve, 20));
  tokens += 25;
  clock += 500;
  await new Promise((resolve) => setTimeout(resolve, 20));
  // A second request sharing the pool is not this reply's rate.
  active = 2;
  tokens += 25;
  clock += 500;
  await new Promise((resolve) => setTimeout(resolve, 20));
  stop();
  const live = writes.filter((write) => write.entry.kind === 'live');
  assert.equal(live.length, 1);
  assert.equal(live[0].entry.tps, 50);
  assert.equal(live[0].entry.tokens, 25);
});
