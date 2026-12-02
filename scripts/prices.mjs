// List-price value tests: mock OpenCode feed + the built service.
//
// Checks what a settled step is worth at its model's published price: each rung
// of the lookup ladder (exact, subscription route, bare model name, no price),
// the cache-price fallback, a retried step counted once, a subagent's own value
// in the tree, and the totals surviving a restart.
//
// Run: node scripts/prices.mjs  (from the package root, after `bun run build`)
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import { spawn } from 'node:child_process';
import { once } from 'node:events';

const SERVICE_TOKEN = 'prices-test-token';
const STATE_FILE = path.join(os.tmpdir(), `gauge-prices-state-${process.pid}.json`);
fs.rmSync(STATE_FILE, { force: true });
fs.rmSync(`${STATE_FILE}.timelines.json`, { force: true });

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
let failures = 0;
const check = (name, cond, extra = '') => {
  if (cond) console.log(`ok   ${name}`);
  else {
    failures += 1;
    console.log(`FAIL ${name} ${extra}`);
  }
};
const close = (a, b, eps = 1e-9) => a !== null && b !== null && Math.abs(a - b) <= eps;

// --- the mock feed --------------------------------------------------------------
const clients = new Set();
const feed = http.createServer((req, res) => {
  if ((req.url ?? '').split('?')[0] === '/api/event') {
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' });
    res.flushHeaders();
    clients.add(res);
    req.on('close', () => clients.delete(res));
    return;
  }
  res.writeHead(404).end();
});
await new Promise((resolve) => feed.listen(0, '127.0.0.1', resolve));
const FEED_URL = `http://127.0.0.1:${feed.address().port}`;
const emit = (type, data) => {
  const frame = `data: ${JSON.stringify({ id: 'e', created: Date.now(), type, data })}\n\n`;
  for (const client of clients) client.write(frame);
};

// --- the service ----------------------------------------------------------------
let service = null;
let servicePort = 0;
const openPort = async () => {
  const holder = http.createServer((req, res) => res.end());
  await new Promise((resolve) => holder.listen(0, '127.0.0.1', resolve));
  const port = holder.address().port;
  await new Promise((resolve) => holder.close(resolve));
  return port;
};
const api = async (route, init = {}) => {
  const response = await fetch(`http://127.0.0.1:${servicePort}${route}`, {
    ...init,
    headers: { Authorization: `Bearer ${SERVICE_TOKEN}`, 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(5_000),
  });
  assert.equal(response.status, 200, `${route} answered ${response.status}`);
  return response.json();
};
const startService = async () => {
  service = spawn(process.execPath, ['service/main.js'], {
    env: {
      ...process.env,
      OPENCHAMBER_SERVICE_PORT: String(servicePort),
      OPENCHAMBER_SERVICE_TOKEN: SERVICE_TOKEN,
      OPENCHAMBER_GAUGE_STATE: STATE_FILE,
      OPENCHAMBER_OPENCODE_URL: FEED_URL,
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  service.stderr.on('data', (chunk) => process.stderr.write(`[service] ${chunk}`));
  for (let i = 0; i < 60; i += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${servicePort}/health`, { headers: { Authorization: `Bearer ${SERVICE_TOKEN}` } });
      if (response.ok) return;
    } catch { /* not up yet */ }
    await sleep(100);
  }
  throw new Error('service did not start');
};
const stopService = async () => {
  if (!service || service.exitCode !== null) return;
  const exited = once(service, 'exit');
  service.kill();
  await exited;
  service = null;
};

/** One settled step on `sessionID`, under a model and provider as the feed names them. */
const settledStep = async (sessionID, messageID, { provider, model, tokens, cost = 0 }) => {
  emit('session.execution.started', { sessionID });
  emit('session.step.started', { sessionID, assistantMessageID: messageID, started: Date.now(), model: { id: model, providerID: provider } });
  emit('session.step.ended', { sessionID, assistantMessageID: messageID, tokens, cost });
  await sleep(250);
};
const tokensOf = ({ input = 0, output = 0, reasoning = 0, read = 0, write = 0 }) => ({
  input, output, reasoning, cache: { read, write },
});

try {
  servicePort = await openPort();
  await startService();

  // 1. Exact route, a cache-write price the catalogue does not list.
  //    gpt-5.5: in 5, out 30, read 0.5, write none (so write bills at input, 5).
  //    1000 in, 2000 read, 1000 write, 500 out: 5000 + 1000 + 5000 + 15000 = 26000 /1e6.
  const exact = 'ses_price_exact';
  await api(`/watch`, { method: 'POST', body: JSON.stringify({ sessionId: exact }) });
  await settledStep(exact, 'msg_exact', { provider: 'openai', model: 'gpt-5.5', tokens: tokensOf({ input: 1000, output: 500, read: 2000, write: 1000 }), cost: 0.12 });
  let rate = await api(`/rate?sessionId=${exact}`);
  check('the exact route values its tokens at the list price, cache write at the input price',
    close(rate.cache?.value, 0.026), JSON.stringify(rate.cache));
  check('the billed cost stays apart from the value', close(rate.cache?.cost, 0.12, 1e-9), JSON.stringify(rate.cache));
  check('every counted step had a price', rate.cache?.unpriced === 0 && rate.cache?.unvalued === 0, JSON.stringify(rate.cache));

  // 2. A subscription route: billed $0, valued at the native provider's price.
  //    minimax M3.1-Flash: in 0.15, out 0.6. 1000 in, 1000 out: 150 + 600 = 750 /1e6.
  const plan = 'ses_price_plan';
  await api(`/watch`, { method: 'POST', body: JSON.stringify({ sessionId: plan }) });
  await settledStep(plan, 'msg_plan', { provider: 'minimax-coding-plan', model: 'MiniMax-M3.1-Flash', tokens: tokensOf({ input: 1000, output: 1000 }), cost: 0 });
  rate = await api(`/rate?sessionId=${plan}`);
  check('a subscription route is valued at its native provider, not at its own zero',
    close(rate.cache?.value, 0.00075), JSON.stringify(rate.cache));
  check('a subscription bills nothing and still has a value', rate.cache?.cost === 0 && rate.cache?.value > 0);

  // 3. A bare model name: the route is not in the book, the model is.
  //    gpt-5.5 without a provider match: in 5, out 30. 1000 in, 500 out: 5000 + 15000 = 20000 /1e6.
  const bare = 'ses_price_bare';
  await api(`/watch`, { method: 'POST', body: JSON.stringify({ sessionId: bare }) });
  await settledStep(bare, 'msg_bare', { provider: 'azure', model: 'gpt-5.5', tokens: tokensOf({ input: 1000, output: 500 }) });
  rate = await api(`/rate?sessionId=${bare}`);
  check('a bare model name takes the first native provider that lists it', close(rate.cache?.value, 0.02), JSON.stringify(rate.cache));

  // 4. No published price: a local engine's model. It says so, and does not invent a value.
  const local = 'ses_price_local';
  await api(`/watch`, { method: 'POST', body: JSON.stringify({ sessionId: local }) });
  await settledStep(local, 'msg_local', { provider: 'splash', model: 'Qwen3.8-Flash-Next-GSQ-RCO-GGUF', tokens: tokensOf({ input: 900, output: 300 }) });
  rate = await api(`/rate?sessionId=${local}`);
  check('a model with no published price reads null and counts as unpriced',
    rate.cache?.value === null && rate.cache?.unpriced === 1, JSON.stringify(rate.cache));

  // 5. A retried step counts once: the second attempt replaces the first.
  //    First attempt 1000 in, 100 out: 5000 + 3000 = 8000. Second: 1000 in, 500 out: 20000.
  const retry = 'ses_price_retry';
  await api(`/watch`, { method: 'POST', body: JSON.stringify({ sessionId: retry }) });
  await settledStep(retry, 'msg_retry', { provider: 'openai', model: 'gpt-5.5', tokens: tokensOf({ input: 1000, output: 100 }) });
  emit('session.step.started', { sessionID: retry, assistantMessageID: 'msg_retry', started: Date.now(), model: { id: 'gpt-5.5', providerID: 'openai' } });
  emit('session.step.ended', { sessionID: retry, assistantMessageID: 'msg_retry', tokens: tokensOf({ input: 1000, output: 500 }), cost: 0 });
  await sleep(250);
  rate = await api(`/rate?sessionId=${retry}`);
  check('a retried step is counted once, at its last attempt', close(rate.cache?.value, 0.02) && rate.cache?.steps === 1,
    JSON.stringify(rate.cache));

  // 6. A subagent's own value shows on its member of the tree.
  //    Child on openai gpt-5.5, 1000 in, 500 out: 0.02, still busy under the root.
  const root = 'ses_price_root';
  const child = 'ses_price_child';
  await api(`/watch`, { method: 'POST', body: JSON.stringify({ sessionId: root }) });
  emit('session.created', { sessionID: child, parentID: root });
  await sleep(100);
  await settledStep(child, 'msg_child', { provider: 'openai', model: 'gpt-5.5', tokens: tokensOf({ input: 1000, output: 500 }) });
  rate = await api(`/rate?sessionId=${root}`);
  const member = rate.tree?.members?.find((m) => m.id === child);
  check('a busy subagent carries its own list value in the tree', member && close(member.value, 0.02), JSON.stringify(rate.tree));

  // 7. Totals survive a restart: the value is persisted with the chat's cache.
  emit('session.execution.succeeded', { sessionID: exact });
  await sleep(300);
  await stopService();
  await startService();
  rate = await api(`/rate?sessionId=${exact}`);
  check('the value survives a restart', close(rate.cache?.value, 0.026), JSON.stringify(rate.cache));
} catch (error) {
  failures += 1;
  console.log(`FAIL prices harness: ${error instanceof Error ? error.message : String(error)}`);
} finally {
  await stopService().catch(() => undefined);
  feed.close();
  fs.rmSync(STATE_FILE, { force: true });
  fs.rmSync(`${STATE_FILE}.timelines.json`, { force: true });
}

console.log(failures === 0 ? '\nALL PRICE TESTS PASSED' : `\n${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
