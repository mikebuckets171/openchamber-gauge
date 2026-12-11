import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseSplashMetrics, parseLlamaSlots, parseOmlxStatus, resolveEngine, createLivePoller } from './live.js';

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
