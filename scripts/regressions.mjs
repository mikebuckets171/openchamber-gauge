// Plumbing regressions for 1.0: who the service may talk to, where it keeps its
// numbers, and what it does when the connection wobbles.
//
// Run: node scripts/regressions.mjs  (from the package root, after `bun run build`)
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path'
import { execFileSync, spawn } from 'node:child_process';
import { once } from 'node:events';

const TOKEN = 'regression-token';
const LEGACY_SESSION = 'ses_legacy_state';
const root = fs.mkdtempSync(path.join(os.tmpdir(), 'gauge-regressions-'));
const servers = [];
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
let failures = 0;
const check = (name, cond, extra = '') => {
  if (cond) console.log(`ok   ${name}`);
  else {
    failures += 1;
    console.log(`FAIL ${name} ${extra}`);
  }
};
/** Every service this script starts, so a failure cannot leave one running. */
const started = [];
{
  const log = path.join(root, 'mixed.log'), state = path.join(root, 'mixed.json');
  fs.writeFileSync(log, [
    '2026-12-24T23:59:58 server', '23:59:59 Done · 42.1 tok/s',
    '00:00:01 Done · 51.2 tok/s', '2026-12-27 00:00:02 Done · 63.4 tok/s',
  ].join('\n'));
  const sessions = [42.1, 51.2, 63.4].map((tps, i) => ({ lastTurn: {
    endedAt: new Date(['2026-12-24T23:59:59', '2026-12-25T00:00:01', '2026-12-27T00:00:02'][i]).getTime(),
    lastStep: { source: 'engine', tps },
  } }));
  fs.writeFileSync(state, JSON.stringify({ sessions }));
  const output = execFileSync(process.execPath, ['scripts/against-engine-log.mjs', '--log', log, '--state', state], { encoding: 'utf8' });
  check('mixed Splash log dates and midnight rollover', output.includes('3 of 3 engine figures'));
}
process.on('exit', () => { for (const child of started) try { child.kill(); } catch { /* already gone */ } });

const listen = async (handler) => {
  const server = http.createServer(handler);
  servers.push(server);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  return { server, port: server.address().port, origin: `http://127.0.0.1:${server.address().port}` };
};

/** A feed that answers as the approved connection does, and remembers each dial. */
const makeFeed = async () => {
  const clients = new Set();
  const dials = [];
  const activeDials = [];
  const state = { refuse: null, running: null };
  const server = await listen((req, res) => {
    const url = (req.url ?? '').split('?')[0];
    if (url === '/api/session/active') {
      // OpenCode's own answer to "which sessions are running right now": a map,
      // and an id that is absent from it is idle.
      activeDials.push({ at: Date.now(), authorization: req.headers.authorization ?? null });
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ data: Object.fromEntries((state.running ?? []).map((id) => [id, { type: 'running' }])) }));
      return;
    }
    if (url !== '/api/event') {
      res.writeHead(404).end();
      return;
    }
    dials.push({ at: Date.now(), authorization: req.headers.authorization ?? null, types: (req.url ?? '').includes('types=') });
    if (state.refuse !== null) {
      res.writeHead(state.refuse, { 'Content-Type': 'application/json' }).end('{"error":{"message":"no"}}');
      return;
    }
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' });
    res.flushHeaders();
    clients.add(res);
    req.on('close', () => clients.delete(res));
  });
  return {
    ...server,
    dials,
    activeDials,
    clients,
    running: (ids) => { state.running = ids; },
    refuse: (status) => { state.refuse = status; },
    allow: () => { state.refuse = null; },
    cut: () => { for (const res of clients) res.destroy(); clients.clear(); },
    emit: (type, data) => {
      const frame = `data: ${JSON.stringify({ id: 'e', created: Date.now(), type, data })}\n\n`;
      for (const res of clients) res.write(frame);
    },
  };
};

/** A stand-in for OpenChamber's callback listener: what `emit` posts to. */
const makeCallback = async (status = 200) => {
  const calls = [];
  const server = await listen((req, res) => {
    let body = '';
    req.on('data', (chunk) => { body += chunk; });
    req.on('end', () => {
      if (req.url !== '/service/call') { res.writeHead(404).end(); return; }
      let parsed = null;
      try { parsed = JSON.parse(body); } catch { /* not a call */ }
      calls.push(parsed);
      res.writeHead(status, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(status === 200 ? { result: { delivered: true } } : { error: { code: 'TOO_MANY_EVENTS', message: 'no' } }));
    });
  });
  return { ...server, calls, emits: () => calls.filter((call) => call?.method === 'panels.emit') };
};

const startService = async ({ port, dataDir, stateFile, feedUrl, callbackUrl, env = {} }) => {
  const child = spawn(process.execPath, ['service/main.js'], {
    env: {
      ...process.env,
      PATH: process.env.PATH,
      HOME: process.env.HOME,
      TMPDIR: process.env.TMPDIR,
      OPENCHAMBER_SERVICE_PORT: String(port),
      OPENCHAMBER_SERVICE_TOKEN: TOKEN,
      ...(dataDir ? { OPENCHAMBER_SERVICE_DATA_DIR: dataDir } : {}),
      ...(stateFile ? { OPENCHAMBER_GAUGE_STATE: stateFile } : {}),
      ...(feedUrl ? { OPENCHAMBER_OPENCODE_URL: feedUrl } : {}),
      ...(callbackUrl ? { OPENCHAMBER_HOST_CALLBACK_URL: callbackUrl } : {}),
      ...env,
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  started.push(child);
  child.stderr.on('data', (chunk) => process.stderr.write(`[service] ${chunk}`));
  const call = (route, init) => fetch(`http://127.0.0.1:${port}${route}`, {
    ...init,
    headers: { Authorization: `Bearer ${TOKEN}`, ...(init?.headers ?? {}) },
    signal: AbortSignal.timeout(5_000),
  });
  let ready = false;
  for (let i = 0; i < 50 && !ready; i += 1) {
    try { ready = (await call('/health')).ok; } catch { /* not up yet */ }
    if (!ready) await sleep(100);
  }
  check(`service starts (port ${port})`, ready);
  const rate = async (sessionId) => (await (await call(sessionId ? `/rate?sessionId=${encodeURIComponent(sessionId)}` : '/rate')).json());
  const watch = async (body) => {
    const response = await call('/watch', { method: 'POST', body: JSON.stringify(body) });
    return { status: response.status, body: await response.json().catch(() => null) };
  };
  const stop = async () => { child.kill(); await once(child, 'exit'); };
  /** The stream must be attached before events are worth sending. */
  const live = async () => {
    for (let i = 0; i < 60; i += 1) {
      if ((await rate(null)).connection === 'live') return true;
      await sleep(100);
    }
    return false;
  };
  return { call, rate, watch, stop, live };
};

// Ask the OS for a free port rather than guessing one: a run that was cut off
// must not collide with the service it left behind.
const freePort = async () => {
  const holder = http.createServer((req, res) => res.writeHead(200).end());
  await new Promise((resolve) => holder.listen(0, '127.0.0.1', resolve));
  const taken = holder.address().port;
  await new Promise((resolve) => holder.close(resolve));
  return taken;
};

// --- the numbers land in the folder OpenChamber keeps for this extension -----
// Before 1.0 the service wrote beside itself, inside the installed package: a
// write there can make the host reload the extension, and removing the extension
// left the numbers behind.
{
  const feed = await makeFeed();
  const dataDir = path.join(root, 'service-data');
  const insidePackage = path.join('service', '.gauge-state.json');
  const fallback = path.join(os.tmpdir(), 'openchamber-gauge-state.json');
  fs.rmSync(insidePackage, { force: true });
  fs.rmSync(fallback, { force: true });
  const svc = await startService({ port: await freePort(), dataDir, feedUrl: feed.origin });
  await svc.watch({ sessionId: 'ses_in_data_dir' });
  check('the stream attaches before anything is measured', await svc.live());
  feed.emit('session.execution.started', { sessionID: 'ses_in_data_dir' });
  feed.emit('session.step.started', { sessionID: 'ses_in_data_dir', assistantMessageID: 'msg1' });
  feed.emit('session.text.delta', { sessionID: 'ses_in_data_dir', assistantMessageID: 'msg1', ordinal: 0, delta: 'x'.repeat(120) });
  await sleep(200); // a reply that begins and ends in the same millisecond measures nothing
  feed.emit('session.step.ended', {
    sessionID: 'ses_in_data_dir', assistantMessageID: 'msg1',
    tokens: { input: 10, output: 20, reasoning: 0, cache: { read: 100, write: 0 } }, cost: 0,
  });
  feed.emit('session.execution.succeeded', { sessionID: 'ses_in_data_dir' });
  await sleep(2_200); // past the persistence debounce
  const saved = path.join(dataDir, 'state.json');
  check('the service writes in its own data dir', fs.existsSync(saved), saved);
  const payload = fs.existsSync(saved) ? JSON.parse(fs.readFileSync(saved, 'utf8')) : null;
  check('and the numbers it wrote are the ones it measured',
    payload?.sessions?.ses_in_data_dir?.lastTurn?.tokens === 20,
    JSON.stringify(payload?.sessions?.ses_in_data_dir?.lastTurn));
  check('nothing is written inside the package', !fs.existsSync(insidePackage) && !fs.existsSync(`${insidePackage}.tmp`));
  check('and it did not fall back to the temp file', !fs.existsSync(fallback));
  await svc.stop();
  feed.cut();
  feed.server.close();
}

// --- the file 0.x wrote beside the service is read once, then gone ----------
// Michael's install has one; the calibration factors and last turns in it are
// worth keeping, and keeping them must not leave a stale copy behind.
{
  const feed = await makeFeed();
  const dataDir = path.join(root, 'legacy-data');
  const legacy = path.join('service', '.gauge-state.json');
  const endedAt = Date.now() - 60_000;
  fs.writeFileSync(legacy, JSON.stringify({
    version: 1,
    savedAt: endedAt,
    models: { 'legacy-model': 1.08 },
    sessions: {
      [LEGACY_SESSION]: {
        lastTurn: { tokensPerSecond: 40, source: 'tokens', tokens: 80, activeMs: 2_000, wallMs: 4_000, ttftMs: 300, hasReasoning: false, endedAt },
        cache: { startedAt: endedAt, steps: 2, sessions: [LEGACY_SESSION], hit: 100, miss: 10, write: 0, input: 10, output: 80, reasoning: 0, cost: 0, last: null, prevHitRate: null, turnBase: null },
        turns: [{ tps: 40, at: endedAt }],
      },
    },
  }));
  const svc = await startService({ port: await freePort(), dataDir, feedUrl: feed.origin });
  await svc.watch({ sessionId: LEGACY_SESSION });
  check('a service reading a legacy file still attaches', await svc.live());
  const cold = await svc.rate(LEGACY_SESSION);
  check('a pre-1.0 state file is read', cold.lastTurn?.tokensPerSecond === 40, JSON.stringify(cold.lastTurn));
  feed.emit('session.execution.started', { sessionID: LEGACY_SESSION });
  feed.emit('session.step.started', { sessionID: LEGACY_SESSION, assistantMessageID: 'msg2' });
  feed.emit('session.text.delta', { sessionID: LEGACY_SESSION, assistantMessageID: 'msg2', ordinal: 0, delta: 'x'.repeat(80) });
  await sleep(200);
  feed.emit('session.step.ended', {
    sessionID: LEGACY_SESSION, assistantMessageID: 'msg2',
    tokens: { input: 5, output: 10, reasoning: 0, cache: { read: 50, write: 0 } }, cost: 0,
  });
  feed.emit('session.execution.succeeded', { sessionID: LEGACY_SESSION });
  await sleep(2_200);
  check('the migrated numbers are written in the new place', fs.existsSync(path.join(dataDir, 'state.json')));
  check('the copy inside the package is removed once it is safe', !fs.existsSync(legacy));
  const warm = await svc.rate(LEGACY_SESSION);
  check('the migrated cache keeps counting', warm.cache?.hit === 150, JSON.stringify(warm.cache));
  await svc.stop();
  feed.cut();
  feed.server.close();
  fs.rmSync(legacy, { force: true });
}

// --- no borrowed key, no port scanning --------------------------------------
// 0.x read OpenChamber's own settings to find a port and a token. The service may
// now talk to one address, with the credential OpenChamber gave it.
{
  const feed = await makeFeed();
  const snoopedHits = [];
  const snooped = await listen((req, res) => { snoopedHits.push({ url: req.url, authorization: req.headers.authorization ?? null }); res.writeHead(200).end(); });
  const openChamberDir = path.join(root, 'openchamber-settings');
  fs.mkdirSync(openChamberDir, { recursive: true });
  fs.writeFileSync(path.join(openChamberDir, 'settings.json'), JSON.stringify({
    desktopLocalPort: snooped.port,
    desktopLocalClientToken: 'a borrowed client token',
    uiPassword: 'a UI password',
  }));
  const svc = await startService({
    port: await freePort(),
    dataDir: path.join(root, 'no-borrow-data'),
    feedUrl: feed.origin,
    env: { OPENCHAMBER_DATA_DIR: openChamberDir },
  });
  await svc.watch({ sessionId: 'ses_no_borrow' });
  await sleep(800);
  const answered = await svc.rate('ses_no_borrow');
  check('the approved feed is used', answered.connection === 'live', JSON.stringify({ connection: answered.connection, error: answered.error }));
  check('nothing on the port named in OpenChamber settings was dialled', snoopedHits.length === 0, JSON.stringify(snoopedHits.slice(0, 2)));
  check('every dial carries only the service token',
    feed.dials.length > 0 && feed.dials.every((dial) => dial.authorization === `Bearer ${TOKEN}`),
    JSON.stringify(feed.dials.slice(0, 2)));
  await svc.stop();
  feed.cut();
  feed.server.close();
  snooped.server.close();
}

// --- a refused feed backs off, and the panel stays alive ---------------------
{
  const feed = await makeFeed();
  feed.refuse(503);
  const svc = await startService({ port: await freePort(), dataDir: path.join(root, 'backoff-data'), feedUrl: feed.origin });
  await sleep(3_000);
  const attempts = feed.dials.length;
  check('a refused feed is retried', attempts >= 2, `dials=${attempts}`);
  check('and retried slowly, not hammered', attempts <= 5, `dials=${attempts}`);
  const answering = await svc.call('/health');
  check('the service itself stays reachable while the feed is down', answering.ok);
  const rate = await svc.rate(null);
  check('a refused feed is reported as an HTTP failure', rate.connection === 'error' && rate.errorKind === 'http', JSON.stringify({ connection: rate.connection, errorKind: rate.errorKind }));
  feed.allow();
  let live = null;
  for (let i = 0; i < 60 && live?.connection !== 'live'; i += 1) {
    await sleep(100);
    live = await svc.rate(null);
  }
  check('it reconnects on its own once the feed answers', live?.connection === 'live', JSON.stringify({ connection: live?.connection, error: live?.error }));
  await svc.stop();
  feed.cut();
  feed.server.close();
}

// --- a gap long enough to have missed the end of a turn clears it ------------
// Without this, a section that was asleep while a reply finished would keep
// showing "writing" forever.
{
  const feed = await makeFeed();
  const svc = await startService({ port: await freePort(), dataDir: path.join(root, 'gap-data'), feedUrl: feed.origin });
  await svc.watch({ sessionId: 'ses_gap' });
  feed.emit('session.execution.started', { sessionID: 'ses_gap' });
  feed.emit('session.step.started', { sessionID: 'ses_gap', assistantMessageID: 'msgGap' });
  feed.emit('session.text.delta', { sessionID: 'ses_gap', assistantMessageID: 'msgGap', ordinal: 0, delta: 'a'.repeat(400) });
  await sleep(300);
  const midTurn = await svc.rate('ses_gap');
  check('the turn is live before the outage', midTurn.busy === true && midTurn.turn.active === true, JSON.stringify({ busy: midTurn.busy, turn: midTurn.turn }));
  feed.cut();
  feed.refuse(503);
  await sleep(16_500); // past the gap that may have carried a turn's closing events
  feed.allow();
  let after = null;
  // The backoff had grown during the outage, so reconnecting takes its time.
  for (let i = 0; i < 220 && after?.connection !== 'live'; i += 1) {
    await sleep(100);
    after = await svc.rate('ses_gap');
  }
  check('after a long outage the stream is live again', after?.connection === 'live', JSON.stringify({ connection: after?.connection }));
  check('and a turn that may have ended unseen is not held open',
    after?.busy === false && after?.turn?.active === false,
    JSON.stringify({ busy: after?.busy, turn: after?.turn }));
  // The next turn measures normally.
  feed.emit('session.execution.started', { sessionID: 'ses_gap' });
  feed.emit('session.step.started', { sessionID: 'ses_gap', assistantMessageID: 'msgAfter' });
  feed.emit('session.text.delta', { sessionID: 'ses_gap', assistantMessageID: 'msgAfter', ordinal: 0, delta: 'b'.repeat(400) });
  await sleep(200);
  const busy = await svc.rate('ses_gap');
  check('measuring works again after the gap', busy.busy === true && busy.live.tps > 0, JSON.stringify({ busy: busy.busy, live: busy.live }));
  feed.emit('session.step.ended', { sessionID: 'ses_gap', assistantMessageID: 'msgAfter', tokens: { input: 0, output: 100, reasoning: 0 }, cost: 0 });
  feed.emit('session.execution.succeeded', { sessionID: 'ses_gap' });
  await sleep(200);
  const settled = await svc.rate('ses_gap');
  check('and the next turn settles', settled.lastTurn?.tokens === 100, JSON.stringify(settled.lastTurn));
  await svc.stop();
  feed.cut();
  feed.server.close();
}

// --- a short cut that swallowed the end of a turn ---------------------------
// The stream ended after a reply's closing events had been published, so they
// are gone for good. Guessing from the length of the gap kept 0.5 honest and
// left 1.0 showing "writing" on a chat that had finished: so the service asks
// OpenCode which sessions it is really running, and a turn it no longer has is
// recorded from what was measured before the cut.
{
  const feed = await makeFeed();
  const svc = await startService({ port: await freePort(), dataDir: path.join(root, 'short-cut-data'), feedUrl: feed.origin });
  await svc.watch({ sessionId: 'ses_short' });
  check('the short-cut feed attaches', await svc.live());
  feed.running(['ses_short']);
  feed.emit('session.execution.started', { sessionID: 'ses_short' });
  feed.emit('session.step.started', { sessionID: 'ses_short', assistantMessageID: 'msgShort' });
  // Words arriving over a second, as a reply's do: one burst in one instant is
  // not a rate anyone could have measured, and is rightly not recorded as one.
  for (let i = 0; i < 5; i += 1) {
    feed.emit('session.text.delta', { sessionID: 'ses_short', assistantMessageID: 'msgShort', ordinal: 0, delta: 'c'.repeat(80) });
    await sleep(200);
  }
  const midTurn = await svc.rate('ses_short');
  check('the turn is live before the cut', midTurn.busy === true && midTurn.turn.active === true, JSON.stringify({ busy: midTurn.busy, turn: midTurn.turn }));
  const cutAt = Date.now();
  feed.cut();
  feed.refuse(503); // keep the stream down while the closing events go by unseen
  feed.running([]);
  feed.emit('session.step.ended', {
    sessionID: 'ses_short', assistantMessageID: 'msgShort',
    tokens: { input: 10, output: 120, reasoning: 0, cache: { read: 100, write: 0 } }, cost: 0,
  });
  feed.emit('session.execution.succeeded', { sessionID: 'ses_short' });
  await sleep(1_200);
  feed.allow();
  let after = null;
  for (let i = 0; i < 80 && after?.connection !== 'live'; i += 1) {
    await sleep(100);
    after = await svc.rate('ses_short');
  }
  check('the stream is live again after a cut of a couple of seconds', after?.connection === 'live', JSON.stringify({ connection: after?.connection }));
  // The question to OpenCode goes out once the stream is back, so its answer
  // can land a moment after `live`: on a slow CI runner it had not yet, and
  // this check failed on a service that was right (Nov 13, twice).
  for (let i = 0; i < 30 && (after?.busy !== false || feed.activeDials.length === 0); i += 1) {
    await sleep(100);
    after = await svc.rate('ses_short');
  }
  check('and a turn whose ending went unseen is not held open',
    after?.busy === false && after?.turn?.active === false,
    JSON.stringify({ busy: after?.busy, turn: after?.turn }));
  check('it was settled by asking OpenCode what it is running', feed.activeDials.length > 0, `dials=${feed.activeDials.length}`);
  const settled = await svc.rate('ses_short');
  check('the reply is kept as what was measured, ending at the cut and not at the reconnect',
    settled.lastTurn !== null && settled.lastTurn.endedAt <= cutAt + 200 && settled.lastTurn.split.totalMs < 4_000,
    JSON.stringify({ endedAt: settled.lastTurn?.endedAt, cutAt, split: settled.lastTurn?.split }));

  // A turn OpenCode still has is left alone: a cut costs it nothing.
  feed.running(['ses_short']);
  feed.emit('session.execution.started', { sessionID: 'ses_short' });
  feed.emit('session.step.started', { sessionID: 'ses_short', assistantMessageID: 'msgLive' });
  feed.emit('session.text.delta', { sessionID: 'ses_short', assistantMessageID: 'msgLive', ordinal: 0, delta: 'd'.repeat(400) });
  await sleep(300);
  feed.cut();
  feed.refuse(503);
  await sleep(1_200);
  feed.allow();
  for (let i = 0; i < 80 && (await svc.rate('ses_short')).connection !== 'live'; i += 1) await sleep(100);
  const kept = await svc.rate('ses_short');
  check('a turn OpenCode still holds keeps its measurement across the cut',
    kept.busy === true && kept.turn?.active === true,
    JSON.stringify({ busy: kept.busy, turn: kept.turn }));
  feed.emit('session.step.ended', {
    sessionID: 'ses_short', assistantMessageID: 'msgLive',
    tokens: { input: 10, output: 130, reasoning: 0, cache: { read: 100, write: 0 } }, cost: 0,
  });
  feed.emit('session.execution.succeeded', { sessionID: 'ses_short' });
  await sleep(300);
  const done = await svc.rate('ses_short');
  check('and it settles normally afterwards', done.lastTurn?.tokens === 130, JSON.stringify(done.lastTurn));
  await svc.stop();
  feed.cut();
  feed.server.close();
}

// --- more pages open than one push tick can carry ---------------------------
// Six is the per-tick budget, not the number of sections Gauge serves: with
// eight open, every one of them has to be reached.
{
  const feed = await makeFeed();
  const callback = await makeCallback();
  const svc = await startService({
    port: await freePort(),
    dataDir: path.join(root, 'eight-page-data'),
    feedUrl: feed.origin,
    callbackUrl: callback.origin,
  });
  const sessions = Array.from({ length: 8 }, (_, i) => `ses_many_${i}`);
  for (const session of sessions) await svc.watch({ sessionId: session });
  for (const session of sessions) {
    feed.emit('session.execution.started', { sessionID: session });
    feed.emit('session.step.started', { sessionID: session, assistantMessageID: `msg_${session}` });
    feed.emit('session.text.delta', { sessionID: session, assistantMessageID: `msg_${session}`, ordinal: 0, delta: 'x'.repeat(120) });
  }
  const startedAt = Date.now();
  const seconds = 2.5;
  while (Date.now() - startedAt < seconds * 1_000) {
    for (const session of sessions) {
      feed.emit('session.text.delta', { sessionID: session, assistantMessageID: `msg_${session}`, ordinal: 0, delta: 'y'.repeat(120) });
    }
    await sleep(150);
  }
  const emits = callback.emits();
  const pushed = new Set(emits.map((call) => call?.input?.data?.session));
  check('every watched session gets its turn of the push',
    sessions.every((session) => pushed.has(session)),
    JSON.stringify(sessions.filter((session) => !pushed.has(session))));
  const perSecond = emits.length / seconds;
  check('and the budget still stays under the host limit of 30 events a second', perSecond <= 30, `emits/s=${perSecond.toFixed(1)} of 30`);
  await svc.stop();
  feed.cut();
  feed.server.close();
  callback.server.close();
}

// --- two services sharing one data dir both keep their sessions -------------
{
  const feed = await makeFeed();
  const dataDir = path.join(root, 'shared-data');
  fs.mkdirSync(dataDir, { recursive: true });
  const file = path.join(dataDir, 'state.json');
  const other = {};
  for (let i = 0; i < 20; i += 1) other[`ses_other_${i}`] = { lastTurn: null, cache: null };
  fs.writeFileSync(file, JSON.stringify({ version: 1, savedAt: Date.now(), sessions: other, models: {} }));
  const svc = await startService({ port: await freePort(), dataDir, feedUrl: feed.origin });
  const own = Array.from({ length: 20 }, (_, i) => `ses_own_${i}`);
  for (const session of own) await svc.watch({ sessionId: session });
  check('the shared-file service attaches', await svc.live());
  // One settled turn is what makes it write; a watch on its own changes nothing.
  feed.emit('session.execution.started', { sessionID: own[0] });
  feed.emit('session.step.started', { sessionID: own[0], assistantMessageID: 'msg_own' });
  feed.emit('session.text.delta', { sessionID: own[0], assistantMessageID: 'msg_own', ordinal: 0, delta: 'z'.repeat(200) });
  await sleep(200);
  feed.emit('session.step.ended', {
    sessionID: own[0], assistantMessageID: 'msg_own',
    tokens: { input: 4, output: 20, reasoning: 0, cache: { read: 10, write: 0 } }, cost: 0,
  });
  feed.emit('session.execution.succeeded', { sessionID: own[0] });
  await sleep(2_200); // past the persistence debounce
  const ids = new Set(Object.keys(JSON.parse(fs.readFileSync(file, 'utf8')).sessions ?? {}));
  const missing = [...own, ...Object.keys(other)].filter((id) => !ids.has(id));
  check('a service at its cap does not erase the other instance\'s sessions',
    missing.length === 0, JSON.stringify(missing.slice(0, 4)));
  check('and the shared file stays bounded', ids.size <= 40, `sessions=${ids.size}`);
  await svc.stop();
  feed.cut();
  feed.server.close();
}

// --- a legacy file this service never read is not thrown away --------------
// The normal migration reads it and removes it. This is the case where the
// extension's own file is already newer than the copy beside the service: the
// newer numbers must not be deleted unread.
{
  const feed = await makeFeed();
  const dataDir = path.join(root, 'keep-legacy-data');
  fs.mkdirSync(dataDir, { recursive: true });
  const endedAt = Date.now() - 30_000;
  fs.writeFileSync(path.join(dataDir, 'state.json'), JSON.stringify({
    version: 1, savedAt: endedAt,
    sessions: { ses_from_data: { lastTurn: { tokensPerSecond: 20, source: 'estimate', tokens: 40, activeMs: 2_000, ttftMs: 100, hasReasoning: false, endedAt }, cache: null } },
    models: {},
  }));
  const legacy = path.join('service', '.gauge-state.json');
  fs.rmSync(legacy, { force: true });
  fs.writeFileSync(legacy, JSON.stringify({
    version: 1, savedAt: endedAt,
    sessions: { ses_from_legacy: { lastTurn: { tokensPerSecond: 60, source: 'estimate', tokens: 90, activeMs: 1_500, ttftMs: 100, hasReasoning: false, endedAt }, cache: null } },
    models: {},
  }));
  const svc = await startService({ port: await freePort(), dataDir, feedUrl: feed.origin });
  await svc.watch({ sessionId: 'ses_from_data' });
  await sleep(200);
  const read = await svc.rate('ses_from_data');
  check('the extension\'s own file is the one it reads', read.lastTurn?.tokens === 40, JSON.stringify(read.lastTurn));
  await sleep(2_200);
  check('a legacy file it did not read is left where it is', fs.existsSync(legacy));
  await svc.stop();
  feed.cut();
  feed.server.close();
  fs.rmSync(legacy, { force: true });
}

// --- time a question sat open is the person's, not the tool's ---------------
// The question tool is an open tool call for as long as the form waits. That
// stretch used to be counted as tools running, and never as a wait.
{
  const feed = await makeFeed();
  const svc = await startService({ port: await freePort(), dataDir: path.join(root, 'ask-data'), feedUrl: feed.origin });
  await svc.watch({ sessionId: 'ses_ask' });
  check('the ask feed attaches', await svc.live());
  feed.emit('session.execution.started', { sessionID: 'ses_ask' });
  feed.emit('session.step.started', { sessionID: 'ses_ask', assistantMessageID: 'msgAsk' });
  feed.emit('session.text.delta', { sessionID: 'ses_ask', assistantMessageID: 'msgAsk', ordinal: 0, delta: 'q'.repeat(200) });
  await sleep(200);
  feed.emit('session.tool.called', { sessionID: 'ses_ask', assistantMessageID: 'msgAsk', id: 'toolAsk' });
  feed.emit('form.created', { form: { id: 'form1', sessionID: 'ses_ask' } });
  await sleep(1_500);
  feed.emit('form.replied', { sessionID: 'ses_ask', id: 'form1' });
  feed.emit('session.tool.success', { sessionID: 'ses_ask', assistantMessageID: 'msgAsk', id: 'toolAsk' });
  feed.emit('session.step.ended', { sessionID: 'ses_ask', assistantMessageID: 'msgAsk', tokens: { input: 5, output: 50, reasoning: 0 }, cost: 0 });
  feed.emit('session.execution.succeeded', { sessionID: 'ses_ask' });
  await sleep(300);
  const turn = (await svc.rate('ses_ask')).lastTurn;
  check('the wait on the person is timed', turn?.askMs >= 1_300 && turn?.askMs <= 2_500, JSON.stringify(turn));
  check('and is neither tool time nor part of the reply', turn?.split?.toolMs < 300 && turn?.split?.totalMs < 1_000, JSON.stringify(turn?.split));
  await svc.stop();
  feed.cut();
  feed.server.close();
}

// --- what a page may name in a watch -----------------------------------------
{
  const feed = await makeFeed();
  const svc = await startService({ port: await freePort(), dataDir: path.join(root, 'watch-data'), feedUrl: feed.origin });
  const long = await svc.watch({ sessionId: 'ses_'.repeat(200) });
  check('an absurd session id is refused', long.status === 400, `status=${long.status}`);
  const legacyPage = await svc.watch({ sessionId: 'ses_watch_ok', origin: 'http://127.0.0.1:27777' });
  check('a 0.x page still sending an origin is not turned away', legacyPage.status === 200, `status=${legacyPage.status}`);
  const longModel = await svc.watch({ sessionId: 'ses_watch_ok', model: 'm'.repeat(4_000) });
  check('an absurd model name is ignored rather than trusted', longModel.status === 200, `status=${longModel.status}`);
  const unnamed = await svc.rate('ses_watch_ok');
  check('and nothing is reported as the model in play', unnamed.gauge?.chatModel == null, JSON.stringify(unnamed.gauge?.chatModel));
  const named = await svc.watch({ sessionId: 'ses_watch_ok', model: 'Qwen3.8-Flash-Next' });
  check('a normal watch names the model in play', named.status === 200, JSON.stringify(named));
  const shown = await svc.rate('ses_watch_ok');
  check('and the reading carries it', shown.gauge?.chatModel?.id === 'Qwen3.8-Flash-Next', JSON.stringify(shown.gauge?.chatModel));
  await svc.stop();
  feed.cut();
  feed.server.close();
}

// --- two pages watching, inside the host's event budget ---------------------
// The host takes at most 30 events a second from one service. Two sections on
// two chats must not exceed that, and each must still get its own numbers.
{
  const feed = await makeFeed();
  const callback = await makeCallback();
  const svc = await startService({
    port: await freePort(),
    dataDir: path.join(root, 'two-page-data'),
    feedUrl: feed.origin,
    callbackUrl: callback.origin,
  });
  await svc.watch({ sessionId: 'ses_page_a' });
  await svc.watch({ sessionId: 'ses_page_b' });
  for (const session of ['ses_page_a', 'ses_page_b']) {
    feed.emit('session.execution.started', { sessionID: session });
    feed.emit('session.step.started', { sessionID: session, assistantMessageID: `msg_${session}` });
  }
  const started = Date.now();
  while (Date.now() - started < 3_000) {
    for (const session of ['ses_page_a', 'ses_page_b']) {
      feed.emit('session.text.delta', { sessionID: session, assistantMessageID: `msg_${session}`, ordinal: 0, delta: 'x'.repeat(120) });
      await sleep(120);
    }
  }
  for (const session of ['ses_page_a', 'ses_page_b']) {
    feed.emit('session.step.ended', { sessionID: session, assistantMessageID: `msg_${session}`, tokens: { input: 0, output: 60, reasoning: 0 }, cost: 0 });
    feed.emit('session.execution.succeeded', { sessionID: session });
  }
  const emits = callback.emits();
  const perSecond = emits.length / 3;
  check('two watched sessions both get pushed',
    new Set(emits.map((call) => call?.input?.data?.session)).size === 2,
    JSON.stringify([...new Set(emits.map((call) => call?.input?.data?.session))]));
  check('and stay under the host limit of 30 events a second', perSecond <= 30, `emits/s=${perSecond.toFixed(1)} of 30`);
  const a = await svc.rate('ses_page_a');
  const b = await svc.rate('ses_page_b');
  check('each page reads its own last turn', a.lastTurn?.tokens === 60 && b.lastTurn?.tokens === 60, JSON.stringify({ a: a.lastTurn?.tokens, b: b.lastTurn?.tokens }));
  await svc.stop();
  feed.cut();
  feed.server.close();
  callback.server.close();
}

// A newer copy of the service on disk: the running one leaves, so the host
// starts the new one instead of an old service answering a new page.
{
  const dir = path.join(root, 'own-file');
  fs.mkdirSync(dir, { recursive: true });
  const copy = path.join(dir, 'main.js');
  fs.copyFileSync('service/main.js', copy);
  const port = await freePort();
  const child = spawn(process.execPath, [copy], {
    env: { ...process.env, OPENCHAMBER_SERVICE_PORT: String(port), OPENCHAMBER_SERVICE_TOKEN: TOKEN, OPENCHAMBER_SERVICE_DATA_DIR: dir },
    stdio: 'ignore',
  });
  started.push(child);
  const exited = once(child, 'exit');
  let leftAt = 0;
  child.once('exit', () => { leftAt = Date.now(); });
  let up = false;
  for (let i = 0; i < 50 && !up; i += 1) {
    try {
      up = (await fetch(`http://127.0.0.1:${port}/health`, { headers: { Authorization: `Bearer ${TOKEN}` }, signal: AbortSignal.timeout(2_000) })).ok;
    } catch { /* not up yet */ }
    if (!up) await sleep(100);
  }
  check('a copied service starts', up);
  // Left alone, it stays: a file that did not change is not a new version.
  await sleep(5_000);
  check('an unchanged file keeps the service running', child.exitCode === null && child.signalCode === null);
  // A file still being written is not a new version yet: a writer that pauses
  // for a second between writes must not have the service leave half-way.
  let lastWriteAt = 0;
  for (let part = 0; part < 4; part += 1) {
    fs.appendFileSync(copy, `\n// a newer build, part ${part}\n`);
    lastWriteAt = Date.now();
    await sleep(1_000);
  }
  const result = await Promise.race([exited, sleep(12_000).then(() => null)]);
  check('a changed file ends the service cleanly', result !== null && result[0] === 0, JSON.stringify(result));
  check('it leaves only once the file has stopped changing', leftAt - lastWriteAt >= 1_800, `${leftAt - lastWriteAt} ms after the last write`);
}

// --- the window between sending and the first word --------------------------
// The stretch a reader sees as "reading": from this step's start (the step that
// follows a tool call starts with its request) to its first word. The page gets
// that window from every engine; the share and the count of new tokens come only
// from an engine that reports progress, and nothing at all is shown while a tool
// runs or the words are arriving.
{
  const progressDir = path.join(root, 'reading-progress');
  fs.mkdirSync(progressDir, { recursive: true });
  const helperKey = (sessionId) => createHash('sha256').update(`gauge-session-v1\0${sessionId}`).digest('hex');
  /** One row of the helper's progress store, as the bridge writes it. */
  const writeRow = (row) => {
    const now = Date.now();
    fs.writeFileSync(path.join(progressDir, 'reader.json'), JSON.stringify({
      schemaVersion: 1, writerID: 'reading-test', updatedAtMs: now, expiresAtMs: now + 60_000,
      entries: [{
        requestID: row.requestID, sessionKey: helperKey('ses_reading'), providerID: 'splash',
        endpointKey: 'chat.completions', modelKey: 'm', kind: 'primary',
        total: row.total, cache: row.cache, processed: row.processed, timeMs: row.timeMs,
        observedAtMs: now, expiresAtMs: now + 15_000,
      }],
    }));
  };
  const feed = await makeFeed();
  const svc = await startService({
    port: await freePort(), dataDir: path.join(root, 'reading-data'), feedUrl: feed.origin,
    env: { GAUGE_PROGRESS_DIR: progressDir },
  });
  await svc.watch({ sessionId: 'ses_reading' });
  check('the reading-window feed attaches', await svc.live());
  feed.running(['ses_reading']);
  const startedAt = Date.now();
  feed.emit('session.execution.started', { sessionID: 'ses_reading' });
  feed.emit('session.step.started', {
    sessionID: 'ses_reading', assistantMessageID: 'msgRead', started: startedAt,
    model: { id: 'read-model', providerID: 'splash' },
  });
  const waiting = await svc.rate('ses_reading');
  const beforeWord = waiting.gauge?.reading;
  check('a chat mid-request has a reading window before its first word, with no invented share',
    Number.isFinite(beforeWord?.since) && beforeWord.share === null && beforeWord.newTokens === null,
    JSON.stringify(beforeWord));
  check('and it is anchored at this step, not at some older reading',
    beforeWord.since >= startedAt - 1_000 && beforeWord.since <= Date.now() + 1_000,
    JSON.stringify({ since: beforeWord?.since, startedAt }));

  // The engine's own row for this request: its share and its count of new tokens.
  writeRow({ requestID: 'req-read', total: 1000, cache: 400, processed: 600, timeMs: 900 });
  let withEngine = waiting;
  for (let i = 0; i < 40 && withEngine.gauge?.reading?.share === null; i += 1) {
    await sleep(150);
    withEngine = await svc.rate('ses_reading');
  }
  const reported = withEngine.gauge?.reading;
  check('the engine\'s own progress becomes the share and the count of new tokens',
    reported?.share === 0.6 && reported?.newTokens === 600, JSON.stringify(reported));

  // A tool executing is not the chat reading.
  feed.emit('session.tool.called', { sessionID: 'ses_reading', assistantMessageID: 'msgRead', id: 'toolRead' });
  await sleep(400);
  const during = await svc.rate('ses_reading');
  check('a running tool is not a reading window', during.gauge?.reading === null, JSON.stringify(during.gauge?.reading));
  const toolDoneAt = Date.now();
  feed.emit('session.tool.success', { sessionID: 'ses_reading', assistantMessageID: 'msgRead', id: 'toolRead' });
  await sleep(400);
  const afterTool = await svc.rate('ses_reading');
  check('the window reopens the moment the tool returns, before the next step exists',
    afterTool.gauge?.reading !== null, JSON.stringify(afterTool.gauge?.reading));

  // The first word ends it.
  feed.emit('session.text.delta', {
    sessionID: 'ses_reading', assistantMessageID: 'msgRead', ordinal: 0, delta: 'x'.repeat(80),
  });
  await sleep(400);
  const writing = await svc.rate('ses_reading');
  check('the window closes at the first word', writing.gauge?.reading === null, JSON.stringify(writing.gauge?.reading));
  feed.emit('session.step.ended', {
    sessionID: 'ses_reading', assistantMessageID: 'msgRead',
    tokens: { input: 1000, output: 120, reasoning: 0, cache: { read: 400, write: 0 } }, cost: 0,
  });
  feed.emit('session.execution.succeeded', { sessionID: 'ses_reading' });
  await sleep(400);
  const idle = await svc.rate('ses_reading');
  check('a finished turn has no reading window', idle.gauge?.reading === null, JSON.stringify(idle.gauge?.reading));
  // The reading time the engine reported for the prompt is the receipt's slice.
  const receipt = idle.lastTurn?.split;
  // The engine said 900 ms for this prompt: the slice is that, less whatever the
  // overlap rules shave so the slices still add up to the turn.
  check('the turn\'s receipt carries the reading the engine reported',
    receipt !== undefined && receipt.readMs >= 800 && receipt.readMs <= 900, JSON.stringify(receipt));
  check('the tool that ran is still its own slice', (receipt?.toolMs ?? 0) >= 300 && (receipt?.totalMs ?? 0) >= 1_000,
    JSON.stringify({ toolMs: receipt?.toolMs, totalMs: receipt?.totalMs, toolDoneAt }));
  await svc.stop();
  feed.server.close();
}

for (const server of servers) {
  server.closeAllConnections();
  server.close();
}
fs.rmSync(root, { recursive: true, force: true });
console.log(failures === 0 ? '\nALL REGRESSION TESTS PASSED' : `\n${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
