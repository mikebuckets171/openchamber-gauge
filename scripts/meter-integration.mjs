// One real branch service, two surfaces and one authenticated fixture feed.
// Replay the same local step through prompt progress, output and engine
// completion, alongside a historical subscription subagent. Restart to verify
// the step association and recording, not just the in-memory numbers.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

const dir = await mkdtemp(path.join(os.tmpdir(), 'gauge-meter-'));
const progress = path.join(dir, 'progress');
await mkdir(progress);
const root = 'ses_meter_integration', child = 'ses_meter_child', message = 'msg_local';
const token = 'gauge-integration-test';
const model = { id: 'fixture/fixture-local-model', providerID: 'splash' };
const plan = { id: 'gpt-5.5', providerID: 'openai' };
const use = { input: 900, output: 240, reasoning: 60, cache: { read: 60, write: 0 } };
const planUse = { input: 1000, output: 100, reasoning: 0, cache: { read: 0, write: 0 } };
const before = Date.now() - 10_000;
const messages = new Map([[child, [{ id: 'msg_child', type: 'assistant', model: plan,
  tokens: planUse, cost: 0, time: { created: before, streamed: before + 1000 } }]], [root, []]]);
const records = new Map([[root, { id: root, model }], [child, { id: child, parentID: root, model: plan, tokens: planUse, cost: 0 }]]);
const feeds = new Set();
let connections = 0;
const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://127.0.0.1');
  if (url.pathname === '/api/jobs') {
    res.setHeader('content-type', 'application/json');
    return res.end(JSON.stringify({ jobs: [{ id: 'queued-job', status: 'pending' }] }));
  }
  if (req.headers.authorization !== `Bearer ${token}`) return res.writeHead(401).end();
  if (url.pathname === '/api/event') {
    ++connections;
    res.writeHead(200, { 'Content-Type': 'text/event-stream' });
    res.flushHeaders();
    feeds.add(res);
    req.on('close', () => feeds.delete(res));
    return;
  }
  let data;
  if (url.pathname === '/api/session') {
    data = [...records.values()].filter(r => !url.searchParams.has('parentID') || r.parentID === url.searchParams.get('parentID'));
  } else {
    const [, , , id, resource] = url.pathname.split('/');
    if (!records.has(id)) return res.writeHead(404).end();
    data = resource === 'message' ? (url.searchParams.get('type') === 'assistant' ? messages.get(id) : []) : records.get(id);
  }
  res.setHeader('content-type', 'application/json');
  res.end(JSON.stringify({ data }));
});
const listen = svc => new Promise(resolve => svc.listen(0, '127.0.0.1', () => resolve(`http://127.0.0.1:${svc.address().port}`)));
const upstream = await listen(server);
const portHolder = http.createServer();
const origin = await listen(portHolder);
await new Promise(resolve => portHolder.close(resolve));
let service;
async function until(get, label) {
  const deadline = Date.now() + 6_000;
  while (Date.now() < deadline) {
    const value = await get();
    if (value) return value;
    await delay(70);
  }
  throw new Error(`Timed out: ${label}`);
}
async function start() {
  service = spawn(process.execPath, ['service/main.js'], {
    env: { ...process.env, OPENCHAMBER_SERVICE_PORT: new URL(origin).port, OPENCHAMBER_SERVICE_TOKEN: token,
      OPENCHAMBER_OPENCODE_URL: upstream, OPENCHAMBER_SERVICE_DATA_DIR: dir, OPENCHAMBER_GAUGE_STATE: path.join(dir, 'state.json'),
      GAUGE_PROGRESS_DIR: progress, GAUGE_SPLASH_RUNTIME_DIR: dir, GAUGE_COMFY_URL: upstream },
    stdio: ['ignore', 'ignore', 'inherit'],
  });
  await until(() => feeds.size === 1, 'event feed');
}
async function stop() {
  if (!service || service.exitCode !== null) return;
  const exit = once(service, 'exit');
  service.kill('SIGTERM');
  await exit;
}
const ask = async (query = '') => {
  const response = await fetch(`${origin}/state?session=${root}${query}`, { headers: { authorization: `Bearer ${token}` } });
  assert.equal(response.status, 200);
  return response.json();
};
function emit(type, fields = {}, created = Date.now()) {
  const event = { created, type, data: { sessionID: root, assistantMessageID: message, ...fields } };
  for (const feed of feeds) feed.write(`data: ${JSON.stringify(event)}\n\n`);
}
const key = createHash('sha256').update(`gauge-session-v1\0${root}`).digest('hex');
async function frame(fields) {
  const at = Date.now();
  await writeFile(path.join(progress, 'engine.json'), JSON.stringify({
    schemaVersion: 1, expiresAtMs: at + 15_000, entries: [{ sessionKey: key, requestID: 'request-local',
      kind: 'primary', observedAtMs: at, expiresAtMs: at + 15_000, ...fields }],
  }));
}
try {
  await start();
  assert.equal((await fetch(`${origin}/state?session=${root}`)).status, 401);
  await Promise.all([ask(), ask('&surface=status')]);
  await until(async () => (await ask()).steps.length === 1, 'historical subagent');
  const started = Date.now();
  emit('session.execution.started', { started });
  emit('session.step.started', { started, model });
  await frame({ total: 1000, cache: 50, processed: 120, timeMs: 120 });
  await until(async () => (await ask()).gauge.prompt?.processed === 120, 'first prompt frame');
  await frame({ total: 1000, cache: 50, processed: 620, timeMs: 420 });
  const reading = await until(async () => {
    const state = await ask('&surface=status');
    return state.gauge.prompt?.processed === 620 && state.gauge.bands.length && state;
  }, 'prompt and time band');
  assert.equal(reading.live.tps, 0);
  assert.equal(reading.gauge.chatModel.id, model.id);
  assert.equal(reading.gauge.chatModel.local, true, 'an organization in a model ID is not a provider');
  assert.ok(reading.series.v.every(v => v === 0));
  assert.equal(reading.totals.generated, 100);
  assert.equal(reading.gauge.render?.queued, 1);
  assert.equal(reading.steps, undefined);
  console.log('PASS both pages share one stream; 62% prefill leaves output, graph and totals untouched');

  for (let i = 0; i < 4; i++) {
    emit('session.text.delta', { ordinal: 0, delta: 'a'.repeat(80) });
    await delay(120);
  }
  await until(async () => (await ask()).live.tps > 0, 'streamed text on graph');
  await frame({ kind: 'live', tps: 39.5, tokens: 158, observedAtMs: started - 10 });
  await delay(320);
  assert.equal((await ask()).live.estimated, true, 'ignore a previous step’s live record');
  await frame({ kind: 'live', tps: 39.5, tokens: 158 });
  await until(async () => (await ask()).live.estimated === false, 'live engine sample');
  for (const state of await Promise.all([ask(), ask('&surface=status')])) {
    assert.equal(state.live.tps, 39.5);
    assert.equal(state.series.v.at(-1), 39.5);
  }
  console.log('PASS strip, rail and graph use the same 39.5 tok/s engine reading');
  await frame({ endedAtMs: Date.now(), done: { tps: 47.8, tokens: 300 } });
  emit('session.step.ended', { tokens: use, cost: 0.12 });
  emit('session.usage.updated', { tokens: use, cost: 0.12 });
  emit('session.execution.succeeded');
  const finished = await until(async () => {
    const state = await ask();
    return state.gauge.engineTps === 47.8 && state.recording.state === 'saved' && state;
  }, 'exact local step and recording');
  const split = finished.gauge.lastTurn.split;
  assert.equal(split.totalMs, split.readMs + split.waitMs + split.writeMs + split.toolMs);
  assert.equal(finished.totals.generated, 400);
  assert.equal(finished.gauge.chatModel.local, true);
  assert.equal(finished.steps.length, 2);
  assert.deepEqual(finished.steps.map(s => [s.id, s.sub]), [['msg_child', child], [message, undefined]]);
  assert.equal(finished.cost.billed.total, 0.12);
  assert.equal(finished.cost.total, 0.008);
  assert.equal(finished.cost.lastTurn, null);
  assert.equal(finished.cost.lowerBound, true);
  assert.equal(finished.cost.unpriced[0].model, model.id);
  const compact = await ask('&surface=status&window=30');
  assert.equal(compact.live.lastStep.id, finished.live.lastStep.id);
  assert.equal(compact.gauge.engineTps, finished.gauge.engineTps);
  assert.equal(compact.cost.billed.total, finished.cost.billed.total);
  assert.equal(compact.cost.total, finished.cost.total);
  assert.equal(compact.cost.lowerBound, finished.cost.lowerBound);
  assert.equal(compact.subagents.running, finished.subagents.running);
  assert.equal(compact.steps, undefined);
  assert.equal(compact.seriesWide, undefined);
  assert.equal(finished.series.v.at(-1), 0);
  assert.ok(finished.series.v.some(v => v > 0));
  assert.equal((await ask(`&steps=${finished.stepsSeq}`)).steps, undefined);
  assert.equal(connections, 1);
  console.log('PASS exact 47.8 t/s, receipt, step history and deduplicated subagent totals; list and bill separate');

  messages.set(root, [{ type: 'assistant', id: message, model, tokens: use, cost: 0.12, time: { created: started, streamed: Date.now() } }]);
  records.set(root, { id: root, model, tokens: use, cost: 0.12, time: { idle: Date.now(), updated: Date.now() } });
  await stop();
  const disk = await readFile(path.join(dir, 'graphs.json'), 'utf8');
  assert.ok(!disk.includes(root) && !disk.includes(child));
  await rm(path.join(progress, 'engine.json'));
  await start();
  const restored = await until(async () => { const s = await ask(); return s.steps.length === 2 && s; }, 'restart');
  assert.equal(restored.gauge.engineTps, 47.8);
  assert.equal(restored.gauge.lastStepLocal, true);
  assert.equal(restored.gauge.chatModel.id, model.id);
  assert.equal(restored.gauge.chatModel.local, true);
  assert.equal((await ask('&model=openai/gpt-5.5')).gauge.chatModel.local, false);
  assert.equal((await ask('&model=')).gauge.chatModel.local, true);
  console.log('PASS local model with a slash and no host selection, live, settled and after restart');
  assert.deepEqual(restored.series, finished.series);
  assert.deepEqual(restored.gauge.bands, finished.gauge.bands);
  assert.equal(restored.totals.generated, finished.totals.generated);
  const cloudAt = Date.now();
  emit('session.execution.started');
  emit('session.step.started', { assistantMessageID: 'msg_cloud', model: plan, started: cloudAt - 80 });
  emit('session.reasoning.started', { assistantMessageID: 'msg_cloud', ordinal: 0 });
  await until(async () => {
    const s = await ask('&surface=status');
    return s.live.thinkingSince >= cloudAt && !s.gauge.reading && !s.live.writing;
  }, 'silent cloud reasoning');
  emit('session.reasoning.ended', { assistantMessageID: 'msg_cloud', ordinal: 0 });
  emit('session.text.started', { assistantMessageID: 'msg_cloud', ordinal: 1 });
  await until(async () => {
    const s = await ask();
    return s.live.writing && s.live.thinkingSince === null && !s.gauge.reading;
  }, 'text start before first delta');
  emit('session.text.delta', { assistantMessageID: 'msg_cloud', ordinal: 1, delta: 'The answer' });
  emit('session.step.ended', { assistantMessageID: 'msg_cloud', tokens: planUse, cost: 0 });
  const switched = await until(async () => { const s = await ask(); return s.live.lastStep?.id === 'msg_cloud' && s; }, 'model switch');
  assert.equal(switched.gauge.engineTps, null);
  assert.equal(switched.gauge.chatModel.local, false);
  await stop();
  messages.get(root).push({ type: 'assistant', id: 'msg_cloud', model: plan, tokens: planUse,
    cost: 0, time: { created: cloudAt - 80, streamed: cloudAt } });
  const reloadedTokens = { ...use, input: use.input + planUse.input, output: use.output + planUse.output };
  records.set(root, { ...records.get(root), model: plan, tokens: reloadedTokens, time: { idle: cloudAt, updated: cloudAt } });
  await start();
  const reloaded = await until(async () => { const s = await ask(); return s.steps.length === 3 && s; }, 'newer history step');
  assert.equal(reloaded.live.lastStep.id, 'msg_cloud');
  assert.equal(reloaded.live.lastStep.ms, 80);
  assert.equal(reloaded.live.lastStep.tps, null);
  assert.equal(reloaded.gauge.engineTps, null);
  assert.equal(reloaded.gauge.lastStepLocal, false);
  console.log('PASS saved output replay, prompt band and receipt survive restart; an 80 ms cloud step never inherits the engine rate, live or after reload');
  await stop();
  const astra = { providerID: 'openai', id: 'gpt-6.3-astra' };
  messages.get(root).push(...[800, 1900, 2100, 1200, 4300].map((wait, i) => {
    const created = before - (6 - i) * 6500;
    const streamed = created + wait + 800;
    return { type: 'assistant', id: `msg_prior_${i}`, model: astra, tokens: planUse, cost: 0,
      time: { created, streamed }, content: [{ type: 'reasoning', time: { created: created + wait, completed: streamed } }] };
  }));
  await start();
  await until(async () => (await ask()).steps.length === 8, 'mixed model history');
  emit('session.execution.started', { started: Date.now() });
  const route = '&surface=status&model=openai/gpt-6.3-astra';
  const initial = await until(async () => {
    const s = await ask(route);
    return s.turn.active && s.gauge.reading && s;
  }, 'prompt before step.started');
  assert.deepEqual(initial.live.start, { usualMs: 1900, slowMs: 4300 });
  assert.equal(initial.gauge.chatModel.local, false);
  const changed = await ask('&model=splash-qwen/local');
  assert.equal(changed.live.start, undefined);
  assert.equal(changed.gauge.chatModel.local, true);
  emit('session.step.started', { assistantMessageID: 'msg_delayed', model: astra, started: Date.now() - 2000 });
  emit('session.reasoning.started', { assistantMessageID: 'msg_delayed' });
  await until(async () => (await ask(route)).live.thinkingSince, 'reasoning took over the start hint');
  assert.equal((await ask(route)).live.start, undefined);
  console.log('PASS selected cloud wait before delayed step start, local model switch and timed silent reasoning');
  emit('session.execution.interrupted');
  // One batch on the wire, but a two-second wait and ten-second generation
  // in the server's own time. A delayed tool end must not dilute either rate.
  const at = Date.now() - 14_000, m = { assistantMessageID: 'msg_batched' };
  emit('session.execution.started', { started: at }, at);
  emit('session.step.started', { ...m, started: at, model: astra }, at + 2_000);
  emit('session.step.first-token', m, at + 2_000);
  emit('session.step.streamed', m, at + 12_000);
  emit('session.step.ended', { ...m, tokens: { ...planUse, output: 500 } }, at + 14_000);
  emit('session.execution.succeeded');
  const timed = await until(async () => {
    const s = await ask(route);
    return s.live.lastStep?.id === m.assistantMessageID && !s.turn.active && s;
  }, 'batched cloud timestamps');
  for (const reading of [timed, await ask()]) {
    assert.equal(reading.gauge.lastTurn.tokensPerSecond, 50);
    assert.equal(reading.live.lastStep.tps, 50);
    assert.equal(reading.gauge.lastTurn.ttftMs, 2_000);
    assert.equal(reading.live.ttftMs, 2_000);
  }
  console.log('PASS batched first token and stream end: both surfaces read 50 tok/s, 2 s TTFT');
  for (const [id, duration, expected] of [['visible', 4_000, 50], ['tiny', 80, null]]) {
    const start = Date.now() - duration, msg = { assistantMessageID: `msg_${id}` };
    emit('session.execution.started', { started: start }, start);
    emit('session.step.started', { ...msg, started: start, model: astra }, start);
    emit('session.text.started', msg, start + duration / 2);
    emit('session.step.streamed', msg, start + duration);
    emit('session.step.ended', { ...msg, tokens: planUse }, start + duration);
    emit('session.execution.succeeded');
    const next = await until(async () => {
      const s = await ask(route);
      return s.live.lastStep?.id === msg.assistantMessageID && !s.turn.active && s;
    }, 'fallback to visible part');
    assert.equal(next.live.lastStep.tps, expected);
    assert.equal(next.gauge.lastTurn.tokensPerSecond, expected);
    assert.equal(next.gauge.lastTurn.ttftMs, duration / 2);
    assert.equal(next.gauge.lastStepLocal, false);
  }
  console.log('PASS without first-token: first visible part to stream end, 80 ms stays unrated');
  // A step can lack its own engine reading while the reply still has an
  // average. The model selected for the next call is a third, independent fact.
  const mixedAt = Date.now() - 9000;
  const first = { assistantMessageID: 'msg_rated_cloud' };
  const final = { assistantMessageID: 'msg_unrated_local' };
  emit('session.execution.started', { started: mixedAt }, mixedAt);
  emit('session.step.started', { ...first, started: mixedAt, model: astra }, mixedAt);
  emit('session.step.first-token', first, mixedAt + 2000);
  emit('session.step.streamed', first, mixedAt + 4000);
  emit('session.step.ended', { ...first, tokens: planUse }, mixedAt + 4000);
  emit('session.step.started', { ...final, started: mixedAt + 4000, model }, mixedAt + 4000);
  emit('session.step.streamed', final, mixedAt + 9000);
  emit('session.step.ended', { ...final, tokens: use }, mixedAt + 9000);
  emit('session.execution.succeeded');
  const mixed = await until(async () => {
    const s = await ask(route);
    return s.live.lastStep?.id === final.assistantMessageID && !s.turn.active && s;
  }, 'rated cloud step followed by unrated local step');
  assert.equal(mixed.gauge.chatModel.local, false);
  assert.equal(mixed.gauge.lastStepLocal, true);
  assert.equal(mixed.live.lastStep.tps, null);
  assert.equal(mixed.gauge.lastTurn.tokensPerSecond, 50);
  assert.equal(mixed.gauge.lastTurn.tokens, 400);
  console.log('PASS a missing final engine reading preserves the earlier 50 tok/s and all 400 tokens');
  const missing = { assistantMessageID: 'msg_no_engine' };
  emit('session.execution.started');
  emit('session.step.started', { ...missing, started: Date.now() - 5000, model });
  emit('session.step.ended', { ...missing, tokens: use });
  emit('session.execution.succeeded');
  const unmeasured = await until(async () => {
    const s = await ask();
    return s.live.lastStep?.id === missing.assistantMessageID && !s.turn.active && s;
  }, 'local step without closing rate');
  assert.equal(unmeasured.gauge.lastTurn.tokensPerSecond, null);
  assert.equal(unmeasured.gauge.lastStepLocal, true);
  assert.equal(unmeasured.live.lastStep.tps, null);
  assert.equal(unmeasured.gauge.lastTurn.tokens, 300);
  const endedAtMs = Date.now();
  await frame({ requestID: 'late-local', endedAtMs, done: { tps: 51.4, tokens: 300 } });
  await until(async () => {
    const s = await ask();
    return s.gauge.lastTurn.tokensPerSecond === 51.4 && s.live.lastStep.tps === 51.4;
  }, 'late engine rate applied to the reply and step');
  console.log('PASS missing Splash speed stays blank until the engine supplies 51.4 tok/s');
} finally {
  await stop();
  await new Promise(resolve => server.close(resolve));
  await rm(dir, { recursive: true, force: true });
}
