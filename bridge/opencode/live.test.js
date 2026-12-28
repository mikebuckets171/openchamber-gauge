import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseSplashMetrics, parseLlamaSlots, parseOmlxStatus, parseOmlxRows, omlxRequestID, resolveEngine, createLivePoller } from './live.js';

const metrics = (steps, tokens, decoding = 1) => [
  '# TYPE splash_scheduler_decode_b1_total counter',
  `splash_scheduler_decode_b1_total ${steps}`,
  ...(tokens === null ? [] : [`splash_decode_output_tokens_total ${tokens}`]),
  '# TYPE splash_scheduler_decoding gauge',
  `splash_scheduler_decoding ${decoding}`,
].join('\n');

test('Splash speculative decoding can write several output tokens per step', () => {
  assert.deepEqual(parseSplashMetrics(metrics(53_498, 144_174)), { tokens: 144_174, decoding: 1 });
  assert.deepEqual(parseSplashMetrics(metrics(0, 0, 0)), { tokens: 0, decoding: 0 });
  for (const tokens of [null, -1, 'NaN', '1.5', '99999999999999999']) {
    assert.equal(parseSplashMetrics(metrics(42, tokens)), null);
  }
});

test('a missing decoding gauge is not a zero', () => {
  const text = 'splash_decode_output_tokens_total 5\n';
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

test('the Splash rate and live token total exclude shared and missing samples', async () => {
  const readings = [
    metrics(53_498, 144_174), metrics(53_566, 144_332),
    metrics(53_600, 144_500, 2), metrics(53_650, 144_640),
    metrics(53_680, null), metrics(53_700, 144_810), metrics(53_760, 144_990),
    metrics(1, 3), metrics(45, 131), metrics(46, 134, 0),
  ];
  let tick = 0;
  let finish;
  const done = new Promise((resolve) => { finish = resolve; });
  const writes = [];
  const removals = [];
  const store = { update: (entry, ttl) => writes.push({ entry, ttl }), remove: id => removals.push([id, tick]) };
  const fetchImpl = async (url) => {
    if (url.endsWith('/status')) {
      return new Response(JSON.stringify({ schema_version: 8, ready: true }), { headers: { 'content-type': 'application/json' } });
    }
    if (url.endsWith('/metrics')) {
      if (tick === readings.length) finish();
      return new Response(readings[tick++]);
    }
    return new Response('{}', { status: 404, headers: { 'content-type': 'application/json' } });
  };
  const stop = createLivePoller({
    origin: 'http://127.0.0.1:18301', headers: {}, model: 'm', store,
    metadata: { requestID: 'r1', sessionKey: 's1', modelKey: 'k1' },
    fetchImpl, now: () => tick * 4_000, intervalMs: 1,
  });
  await done;
  stop();
  const live = writes.filter((write) => write.entry.kind === 'live');
  assert.deepEqual(live.map(({ entry }) => [entry.tps, entry.tokens]), [[39.5, 158], [45, 180], [32, 128]]);
  assert.deepEqual(removals, [3, 5, 8, 10].map(n => ['r1:live', n]));
  assert.equal(live.at(-1).ttl, 2_000);
});

test('oMLX rows are read from its active-models card, with the engine\'s own request id', () => {
  const prefill = { active_models: { models: [{ id: 'm', prefilling: [{ request_id: 'a', processed: 32, total: 1000, speed: 40, eta: 24, elapsed: 0.7, detail: null }], generating: [] }] } };
  assert.deepEqual(parseOmlxRows(prefill), [{ phase: 'prefill', processed: 32, total: 1000, elapsed: 0.7, requestId: 'a' }]);
  const generate = { active_models: { models: [{ id: 'm', prefilling: [], generating: [{ request_id: 'a', generated_tokens: 40, tokens_per_second: 52.43, prompt_tokens: 900 }] }] } };
  assert.deepEqual(parseOmlxRows(generate), [{ phase: 'generate', tokens: 40, tps: 52.43, requestId: 'a' }]);
  // A card listing a model that is loaded but serving nothing carries the
  // placeholders oMLX really writes (`pre 0/0@…`), not a reading.
  assert.deepEqual(parseOmlxRows({ active_models: { models: [{ id: 'm', prefilling: [{ request_id: 'a', processed: 0, total: 0, elapsed: 0 }], generating: [] }] } }),
    [{ phase: 'prefill', processed: 0, total: 0, elapsed: 0, requestId: 'a' }]);
  assert.deepEqual(parseOmlxRows({ active_models: { models: [{ id: 'm' }] } }), []);
  assert.equal(parseOmlxRows(null), null);
  assert.equal(parseOmlxRows({ status: 'ok' }), null);
});

test('the id oMLX names a request by comes from its own response headers', () => {
  const response = new Response('data: [DONE]\n\n', {
    headers: { 'content-type': 'text/event-stream', 'X-oMLX-Request-ID': '0196e0f1-8a2f-7000-88f2-9d0f1a2b3c4d' },
  });
  assert.equal(omlxRequestID(response), '0196e0f1-8a2f-7000-88f2-9d0f1a2b3c4d');
  assert.equal(omlxRequestID(new Response('', { headers: { 'content-type': 'text/event-stream' } })), null);
  // A header that is not an id (an engine that puts something else there) is not used.
  assert.equal(omlxRequestID(new Response('', { headers: { 'X-oMLX-Request-ID': 'not an id!' } })), null);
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

// The card lists every request the pool is serving. With the id oMLX gave this
// request, the row carrying it is this reply's whichever else is running; the
// rule that counted rows could only work while one chat was in flight, and on a
// Mac with two chats open it wrote nothing, or someone else's prompt.
test('with the request id, a reply reads its own row while other chats are in flight', async () => {
  const writes = [];
  const store = { update: (entry, ttl) => writes.push({ entry, ttl }) };
  const json = value => new Response(JSON.stringify(value), { headers: { 'content-type': 'application/json' } });
  const fetchImpl = async (url) => {
    if (url.endsWith('/api/status')) return json({ status: 'ok', version: '0.8.6rc1', active_requests: 3, total_completion_tokens: 8_100 });
    if (url.endsWith('/admin/api/stats')) {
      return json({ active_models: { models: [
        { id: 'other-a', prefilling: [], generating: [{ request_id: 'other-a', generated_tokens: 900, tokens_per_second: 44.4 }] },
        { id: 'mine', prefilling: [{ request_id: 'mine', processed: 60_544, total: 63_009, elapsed: 7.492 }], generating: [] },
        { id: 'other-b', prefilling: [{ request_id: 'other-b', processed: 0, total: 0, elapsed: 0 }], generating: [] },
      ] } });
    }
    return json({});
  };
  const stop = createLivePoller({
    origin: 'http://127.0.0.1:18181', headers: { Authorization: 'Bearer k' }, model: 'm', store,
    metadata: { requestID: 'r7', sessionKey: 's7', modelKey: 'k7' },
    fetchImpl, now: () => 1_000, intervalMs: 1, engineRequestID: 'mine',
  });
  await new Promise((resolve) => setTimeout(resolve, 40));
  stop();
  const reading = writes.filter((write) => write.entry.total === 63_009);
  assert.ok(reading.length >= 1, 'this reply reads its own row out of a pool serving three requests');
  assert.equal(reading[0].entry.processed, 60_544);
  assert.equal(reading[0].entry.timeMs, 7_492);
  assert.equal(reading[0].ttl, 1_500);
  // None of the other chats' figures land in this chat's store.
  assert.ok(writes.every((write) => write.entry.tokens !== 900 && write.entry.tps !== 44.4),
    JSON.stringify(writes.map((write) => write.entry)));
});

test('a row carrying another chat\'s request id is never written as this chat\'s reading', async () => {
  const writes = [];
  const store = { update: (entry, ttl) => writes.push({ entry, ttl }) };
  const json = value => new Response(JSON.stringify(value), { headers: { 'content-type': 'application/json' } });
  const fetchImpl = async (url) => {
    if (url.endsWith('/api/status')) return json({ status: 'ok', version: '0.8.6rc1', active_requests: 2, total_completion_tokens: 73_856 });
    // Exactly one row on the card, and it belongs to the other chat: the shape
    // that let Gauge write another chat's 76,670-token prompt under this session.
    if (url.endsWith('/admin/api/stats')) {
      return json({ active_models: { models: [{
        id: 'other', prefilling: [{ request_id: 'other-chat', processed: 73_856, total: 76_670, elapsed: 7.492 }], generating: [],
      }] } });
    }
    return json({});
  };
  const stop = createLivePoller({
    origin: 'http://127.0.0.1:18181', headers: { Authorization: 'Bearer k' }, model: 'm', store,
    metadata: { requestID: 'r8', sessionKey: 's8', modelKey: 'k8' },
    fetchImpl, now: () => 1_000, intervalMs: 1, engineRequestID: 'mine',
  });
  await new Promise((resolve) => setTimeout(resolve, 40));
  stop();
  assert.deepEqual(writes, []);
});

test('when no row carries the id yet, the pool totals still answer for a single request', async () => {
  let clock = 1_000, tokens = 100;
  const writes = [];
  const store = { update: (entry, ttl) => writes.push({ entry, ttl }) };
  const json = value => new Response(JSON.stringify(value), { headers: { 'content-type': 'application/json' } });
  const fetchImpl = async (url) => {
    if (url.endsWith('/api/status')) return json({ status: 'ok', version: '0.8.6rc1', active_requests: 1, total_completion_tokens: tokens });
    if (url.endsWith('/admin/api/stats')) {
      return json({ active_models: { models: [{ id: 'm', prefilling: [], generating: [{ request_id: 'not-mine', generated_tokens: 40, tokens_per_second: 52.43 }] }] } });
    }
    return json({});
  };
  const stop = createLivePoller({
    origin: 'http://127.0.0.1:18181', headers: { Authorization: 'Bearer k' }, model: 'm', store,
    metadata: { requestID: 'r9', sessionKey: 's9', modelKey: 'k9' },
    fetchImpl, now: () => clock, intervalMs: 1, engineRequestID: 'mine',
  });
  await new Promise((resolve) => setTimeout(resolve, 20));
  tokens += 120; clock += 2_000;
  await new Promise((resolve) => setTimeout(resolve, 20));
  stop();
  const live = writes.filter((write) => write.entry.kind === 'live');
  assert.ok(live.length >= 1, 'the counters took over when no row was ours');
  assert.equal(live.at(-1).entry.tokens, 120);
});

test('an engine too busy to answer the first probes is not given up on', async () => {
  let probes = 0;
  const writes = [];
  const store = { update: (entry, ttl) => writes.push({ entry, ttl }) };
  const json = value => new Response(JSON.stringify(value), { headers: { 'content-type': 'application/json' } });
  const fetchImpl = async (url) => {
    if (url.endsWith('/api/status')) {
      // Mid-prefill the engine does not answer the first few lookups.
      probes += 1;
      if (probes <= 4) throw new Error('engine busy');
      return json({ status: 'ok', version: '0.8.6rc1', active_requests: 1, total_completion_tokens: 0 });
    }
    if (url.endsWith('/admin/api/stats')) {
      return json({ active_models: { models: [{ id: 'm', prefilling: [{ request_id: 'mine', processed: 4_000, total: 9_290, elapsed: 1.2 }], generating: [] }] } });
    }
    return json({});
  };
  const stop = createLivePoller({
    origin: 'http://127.0.0.1:18181', headers: { Authorization: 'Bearer k' }, model: 'm', store,
    metadata: { requestID: 'r10', sessionKey: 's10', modelKey: 'k10' },
    fetchImpl, now: () => 1_000, intervalMs: 1, engineRequestID: 'mine',
  });
  await new Promise((resolve) => setTimeout(resolve, 80));
  stop();
  const reading = writes.find((write) => write.entry.total === 9_290);
  assert.ok(reading, 'the reply kept asking, and the engine answered');
  assert.equal(reading.entry.processed, 4_000);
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
