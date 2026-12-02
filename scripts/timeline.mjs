// Timeline recorder tests: mock OpenCode feed + the built service.
//
// Covers what the recorder keeps (per-second buckets stamped with what the
// headline said), the `GET /timeline` windows (30 s default, clamped, anchored
// with `until` for a replay), per-session isolation, the hashed on-disk form
// (the file never names a session), persistence across a restart, and the
// 50-session cap evicting the oldest record.
//
// Run: node scripts/timeline.mjs  (from the package root, after `bun run build`)
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import { createHash } from 'node:crypto';
import { spawn } from 'node:child_process';
import { once } from 'node:events';

const ROOT = 'ses_timeline_root';
const CHILD = 'ses_timeline_child';
const GRAND = 'ses_timeline_grand';
const PREFILL = 'ses_timeline_prefill';
const SERVICE_TOKEN = 'timeline-test-token';
const STATE_FILE = path.join(os.tmpdir(), `gauge-timeline-state-${process.pid}.json`);
const TIMELINE_FILE = `${STATE_FILE}.timelines.json`;
const PROGRESS_DIR = path.join(os.tmpdir(), `gauge-timeline-progress-${process.pid}`);
fs.rmSync(STATE_FILE, { force: true });
fs.rmSync(TIMELINE_FILE, { force: true });
fs.rmSync(PROGRESS_DIR, { recursive: true, force: true });
fs.mkdirSync(PROGRESS_DIR, { recursive: true, mode: 0o700 });

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
let failures = 0;
const check = (name, cond, extra = '') => {
  if (cond) console.log(`ok   ${name}`);
  else {
    failures += 1;
    console.log(`FAIL ${name} ${extra}`);
  }
};

// --- the mock feed -------------------------------------------------------------
const clients = new Set();
const sseServer = http.createServer((req, res) => {
  if ((req.url ?? '').split('?')[0] === '/api/event') {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    });
    res.flushHeaders();
    clients.add(res);
    req.on('close', () => clients.delete(res));
    return;
  }
  res.writeHead(404).end();
});
await new Promise((resolve) => sseServer.listen(0, '127.0.0.1', resolve));
const FEED_URL = `http://127.0.0.1:${sseServer.address().port}`;

const emit = (type, data) => {
  const frame = `data: ${JSON.stringify({ id: 'e', created: Date.now(), type, data })}\n\n`;
  for (const client of clients) client.write(frame);
};

// --- service lifecycle ---------------------------------------------------------
let service = null;
let servicePort = 0;
const openPort = async () => {
  const holder = http.createServer((req, res) => res.end());
  await new Promise((resolve) => holder.listen(0, '127.0.0.1', resolve));
  const port = holder.address().port;
  await new Promise((resolve) => holder.close(resolve));
  return port;
};
const request = async (route) => {
  const response = await fetch(`http://127.0.0.1:${servicePort}${route}`, {
    headers: { Authorization: `Bearer ${SERVICE_TOKEN}`, 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(5_000),
  });
  assert.equal(response.status, 200);
  return response.json();
};
const watch = async (sessionId) => {
  const response = await fetch(`http://127.0.0.1:${servicePort}/watch`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${SERVICE_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ sessionId }),
    signal: AbortSignal.timeout(5_000),
  });
  assert.equal(response.status, 200);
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
      GAUGE_PROGRESS_DIR: PROGRESS_DIR,
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  service.stderr.on('data', (chunk) => process.stderr.write(`[service] ${chunk}`));
  let ready = false;
  for (let i = 0; i < 60 && !ready; i += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${servicePort}/health`, {
        headers: { Authorization: `Bearer ${SERVICE_TOKEN}` },
      });
      ready = response.ok;
    } catch { /* not up yet */ }
    if (!ready) await sleep(100);
  }
  check('service becomes ready', ready);
  if (!ready) throw new Error('service did not start');
};
const stopService = async () => {
  if (!service || service.exitCode !== null) return;
  const exited = once(service, 'exit');
  service.kill();
  const timer = setTimeout(() => service.kill('SIGKILL'), 2_000);
  await exited;
  clearTimeout(timer);
  service = null;
};
const until = async (condition) => {
  for (let i = 0; i < 80; i += 1) {
    try {
      const value = await condition();
      if (value) return value;
    } catch { /* keep polling */ }
    await sleep(100);
  }
  throw new Error('Timed out waiting for service state');
};

/** Stream a turn: `ticks` of ~80-character deltas a tenth of a second apart. */
const streamTurn = async (sessionID, messageID, ticks) => {
  emit('session.execution.started', { sessionID });
  emit('session.step.started', { sessionID, assistantMessageID: messageID });
  for (let i = 0; i < ticks; i += 1) {
    emit('session.text.delta', { sessionID, assistantMessageID: messageID, ordinal: 0, delta: 'x'.repeat(80) });
    await sleep(100);
  }
  emit('session.step.ended', {
    sessionID,
    assistantMessageID: messageID,
    tokens: { input: 100, output: ticks * 20, reasoning: 0, cache: { read: 0, write: 0 } },
    cost: 0,
  });
  emit('session.execution.succeeded', { sessionID });
};

/**
 * A turn whose samples follow a settled step: the settled figure is what
 * stamps them, the way a second turn in a chat is stamped by the first.
 */
const streamStampedTurn = async (sessionID, messageID, ticks) => {
  emit('session.execution.started', { sessionID });
  emit('session.step.started', { sessionID, assistantMessageID: messageID });
  for (let i = 0; i < 3; i += 1) {
    emit('session.text.delta', { sessionID, assistantMessageID: messageID, ordinal: 0, delta: 'x'.repeat(80) });
    await sleep(100);
  }
  emit('session.step.ended', {
    sessionID,
    assistantMessageID: messageID,
    tokens: { input: 100, output: 60, reasoning: 0, cache: { read: 0, write: 0 } },
    cost: 0,
  });
  for (let i = 0; i < ticks; i += 1) {
    emit('session.text.delta', { sessionID, assistantMessageID: messageID, ordinal: 1, delta: 'x'.repeat(80) });
    await sleep(100);
  }
  emit('session.execution.succeeded', { sessionID });
};

try {
  servicePort = await openPort();
  await startService();
  await watch(ROOT);
  await until(async () => (await request('/rate')).connection === 'live');

  // --- before any activity ----------------------------------------------------
  let slice = await request(`/timeline?sessionId=${ROOT}&window=30`);
  check('a fresh session answers a full zero window', slice.rates.length === 30 && slice.rates.every((v) => v === 0));
  check('the window is 1-second buckets on an aligned edge',
    slice.stepMs === 1000 && slice.at % 1000 === 0 && slice.startAt + 30_000 === slice.at,
    JSON.stringify({ at: slice.at, startAt: slice.startAt }));
  check('a session that never streamed has no times to hang on', slice.lastAt === null && slice.firstAt === null);

  // --- a turn with a settled predecessor --------------------------------------
  await streamTurn(ROOT, 'msg_first', 3);
  await until(async () => (await request('/rate')).lastTurn !== null);

  await streamTurn(ROOT, 'msg_second', 22);

  // Let every streamed second complete its bucket: buckets are only drawn
  // once their second has fully passed, so querying mid-second cannot see one.
  await sleep(2_400);
  slice = await request(`/timeline?sessionId=${ROOT}&window=30`);
  const nonzero = slice.rates.filter((v) => v > 0).length;
  check('the streamed turn left one marked bucket per active second', nonzero >= 2, `buckets>0=${nonzero}`);
  check('the recorded rate is the headline scale, not a character count',
    slice.rates.every((v) => v === 0 || (v > 0 && v < 10_000)),
    JSON.stringify(slice.rates.filter((v) => v > 0).slice(0, 4)));
  check('the record knows when the session last worked',
    typeof slice.lastAt === 'number' && Date.now() - slice.lastAt < 6_000, JSON.stringify(slice.lastAt));
  check('the record reaches back to the first turn', typeof slice.firstAt === 'number' && slice.firstAt < slice.lastAt);

  // --- silence reads as zero ---------------------------------------------------
  // Same slice: the settle already left the last completed second unmarked.
  check('a completed silent second is 0, not a held rate', slice.rates[slice.rates.length - 1] === 0,
    JSON.stringify(slice.rates.slice(-3)));

  // --- until anchors a replay window on the session's end ---------------------
  const lastAt = slice.lastAt;
  const anchored = await request(`/timeline?sessionId=${ROOT}&window=30&until=${lastAt}`);
  check('an anchored window ends at the requested edge', anchored.at === Math.floor(lastAt / 1000) * 1000,
    JSON.stringify(anchored.at));
  check('the anchored window holds the turn\'s shape', anchored.rates.filter((v) => v > 0).length >= 2,
    JSON.stringify(anchored.rates.slice(-4)));

  // --- window clamps ------------------------------------------------------------
  slice = await request(`/timeline?sessionId=${ROOT}&window=5`);
  check('a window below 30 s is clamped up', slice.window === 30 && slice.rates.length === 30);
  slice = await request(`/timeline?sessionId=${ROOT}&window=360000`);
  check('a window past the hour is clamped to the hour', slice.window === 3600 && slice.rates.length === 3600);

  // --- a session nobody streams for stays blank ---------------------------------
  slice = await request('/timeline?sessionId=ses_never_seen&window=30');
  check('an unknown session answers all zeros and no times',
    slice.rates.every((v) => v === 0) && slice.lastAt === null);

  // --- a subagent keeps its own record -------------------------------------------
  // A pause first: the root's own activity must fall outside the 3-second tail
  // the isolation check reads.
  await sleep(4_200);
  emit('session.created', { sessionID: CHILD, parentID: ROOT });
  await sleep(100);
  await streamStampedTurn(CHILD, 'msg_child', 6);
  await sleep(2_400);
  const childSlice = await request(`/timeline?sessionId=${CHILD}&window=30`);
  check('the child session\'s own seconds are recorded', childSlice.rates.filter((v) => v > 0).length >= 1,
    JSON.stringify(childSlice.rates.slice(-4)));
  const rootSlice = await request(`/timeline?sessionId=${ROOT}&window=30&until=${childSlice.lastAt + 1_500}`);
  const rootTail = rootSlice.rates.slice(-4);
  check('the root\'s record folds the subagent sum while it writes',
    rootTail.some((v) => v > 0), JSON.stringify(rootTail));

  // --- prompt reading stamps the record too --------------------------------------
  // The helper's progress files, written the way bridge/opencode/store.js
  // writes them: an engine reading 8 000 tokens in 2 s reads as 4 000 tok/s
  // on the same scale the headline uses for writing.
  const helperKey = (id) => createHash('sha256').update(`gauge-session-v1\0${id}`).digest('hex');
  const progressFile = path.join(PROGRESS_DIR, 'test-writer.json');
  const writeProgress = (processed, timeMs) => {
    const at = Date.now();
    fs.writeFileSync(progressFile, JSON.stringify({
      schemaVersion: 1, writerID: 'test-writer', updatedAtMs: at, expiresAtMs: at + 15_000,
      entries: [{
        requestID: 'req-1', sessionKey: helperKey(PREFILL), kind: 'primary',
        total: 22_000, cache: 1_000, processed, timeMs,
        observedAtMs: at, expiresAtMs: at + 15_000,
      }],
    }), 'utf8');
  };
  await watch(PREFILL);
  emit('session.execution.started', { sessionID: PREFILL });
  writeProgress(4_000, 1_000);
  await sleep(1_200);
  writeProgress(12_000, 3_000);
  await sleep(1_600);
  let prefillSlice = await request(`/timeline?sessionId=${PREFILL}&window=30`);
  const readRates = prefillSlice.rates.filter((v) => v > 0);
  check('the read seconds land on the kept record', readRates.length >= 1, JSON.stringify(readRates));
  check('the read rate is tokens per second on the headline scale',
    readRates.every((v) => v > 3_000 && v < 5_000), JSON.stringify(readRates));
  const rateBody = await request('/rate');
  check('the live 30 s glance draws the reading too',
    (rateBody.curve ?? []).some((v) => v > 3_000), JSON.stringify((rateBody.curve ?? []).filter((v) => v > 0)));
  // A second prompt in the same chat starts its counters over, and it is
  // smaller than the first. Its readings must still land: the reset itself is
  // no rate, the stretch after it is measured.
  const writeSecond = (processed, timeMs) => {
    const at = Date.now();
    fs.writeFileSync(progressFile, JSON.stringify({
      schemaVersion: 1, writerID: 'test-writer', updatedAtMs: at, expiresAtMs: at + 15_000,
      entries: [{
        requestID: 'req-2', sessionKey: helperKey(PREFILL), kind: 'primary',
        total: 22_000, cache: 1_000, processed, timeMs,
        observedAtMs: at, expiresAtMs: at + 15_000,
      }],
    }), 'utf8');
  };
  writeSecond(3_000, 500);
  await sleep(1_200);
  writeSecond(9_000, 2_500);
  await sleep(1_600);
  prefillSlice = await request(`/timeline?sessionId=${PREFILL}&window=30`);
  check('a second, smaller prompt in the same chat still lands on the record',
    prefillSlice.rates.some((v) => v > 2_500 && v < 3_500), JSON.stringify(prefillSlice.rates.filter((v) => v > 0)));
  emit('session.execution.succeeded', { sessionID: PREFILL });
  fs.rmSync(progressFile, { force: true });

  // --- a grandchild is part of the tree ----------------------------------------
  // A subagent's own subagent streams under the chat: the chat's reading lists
  // it as a member and sums its speed in while it writes (its step has ended,
  // so it has a speed of its own).
  emit('session.created', { sessionID: GRAND, parentID: CHILD });
  await sleep(100);
  const grandDone = streamStampedTurn(GRAND, 'msg_grand', 8);
  await sleep(700);
  const tree = await request(`/rate?sessionId=${ROOT}`);
  check('a grandchild below the chat is a member of its tree',
    tree.tree !== null && tree.tree.members.some((member) => member.id === GRAND),
    JSON.stringify(tree.tree));
  check('the tree sums the streaming members into one total',
    tree.tree !== null && typeof tree.tree.total === 'number' && tree.tree.total > 0,
    JSON.stringify(tree.tree));
  await grandDone;

  // --- disk: hashed ids, pairs, no plaintext session name ------------------------
  // Force a write: the recorder flushes at most every 15 s; wait past one interval.
  const wroteIn = Date.now();
  let raw = null;
  while (Date.now() - wroteIn < 20_000) {
    try {
      raw = fs.readFileSync(TIMELINE_FILE, 'utf8');
      if (raw.includes('"last"')) break;
    } catch { /* not yet */ }
    await sleep(500);
  }
  check('the timeline file was written', raw !== null && raw.length > 0);
  if (raw) {
    check('the file never names a session in the clear', !raw.includes(ROOT) && !raw.includes(CHILD));
    const stored = JSON.parse(raw);
    check('the file carries its own version', stored.version === 1);
    const hashes = Object.keys(stored.sessions ?? {});
    check('sessions are keyed by a 16-character hash', hashes.length >= 2 && hashes.every((k) => /^[0-9a-f]{16}$/.test(k)),
      JSON.stringify(hashes.slice(0, 3)));
    const entry = hashes.map((h) => stored.sessions[h]).find((e) => Array.isArray(e.r) && e.r.length >= 2);
    check('buckets are stored as sparse [second, rate] pairs',
      !!entry && entry.r.every((pair) => Array.isArray(pair) && pair.length === 2
        && Number.isInteger(pair[0]) && pair[0] > 1_000_000_000 && pair[1] > 0),
      JSON.stringify(entry?.r?.slice(0, 2)));
  }

  // --- restart: the record reads back ---------------------------------------------
  await stopService();
  await startService();
  await watch(ROOT);
  await until(async () => (await request('/rate')).connection === 'live');
  const after = await request(`/timeline?sessionId=${ROOT}&window=30&until=${lastAt}`);
  check('after a restart the same window answers from disk',
    after.rates.filter((v) => v > 0).length >= 2
      && after.lastAt !== null && after.lastAt >= lastAt,
    JSON.stringify({ nonzero: after.rates.filter((v) => v > 0).length, want: lastAt, got: after.lastAt }));
  const childAfter = await request(`/timeline?sessionId=${CHILD}&window=30&until=${childSlice.lastAt + 15_000}`);
  check('the child\'s record reads back too', childAfter.rates.filter((v) => v > 0).length >= 1,
    JSON.stringify(childAfter.rates.slice(-4)));

  // --- the 50-session cap evicts the oldest record ---------------------------------
  // Seed the file with 50 foreign records of staggered ages (keyed by the real
  // hash of their ids, the way a second service would leave them), restart,
  // then record one more session: the oldest record must make room.
  await stopService();
  const hashOf = (id) => createHash('sha256').update(`gauge-timeline-v1\0${id}`).digest('hex').slice(0, 16);
  const nowSec = Math.floor(Date.now() / 1000);
  const foreign = {};
  for (let i = 1; i <= 50; i += 1) {
    const last = nowSec - i * 60; // 60 s .. 3000 s old: all inside the hour
    foreign[hashOf(`ses_seed_${i}`)] = { last, r: [[last - 1, 12.5], [last, 11]] };
  }
  fs.writeFileSync(TIMELINE_FILE, JSON.stringify({ version: 1, savedAt: Date.now(), sessions: foreign }), 'utf8');
  await startService();
  await watch(ROOT);
  await until(async () => (await request('/rate')).connection === 'live');

  const seededNewest = await request('/timeline?sessionId=ses_seed_1&window=30');
  check('a seeded record is answerable by its session id', seededNewest.lastAt !== null,
    JSON.stringify(seededNewest.lastAt));
  const seededShape = await request(`/timeline?sessionId=ses_seed_1&window=30&until=${seededNewest.lastAt + 15_000}`);
  check('a seeded record keeps its shape', seededShape.rates.some((v) => v > 0),
    JSON.stringify(seededShape.rates.slice(-4)));

  await watch('ses_timeline_cap');
  await streamStampedTurn('ses_timeline_cap', 'msg_cap', 6);
  await sleep(2_400);
  const newest = await request('/timeline?sessionId=ses_timeline_cap&window=30');
  check('a 51st session gets a record', newest.rates.filter((v) => v > 0).length >= 1);
  const seededOldest = await request('/timeline?sessionId=ses_seed_50&window=30');
  check('the oldest kept record gave way to the newcomer',
    seededOldest.rates.every((v) => v === 0) && seededOldest.lastAt === null,
    JSON.stringify({ lastAt: seededOldest.lastAt }));
  const seededKept = await request('/timeline?sessionId=ses_seed_40&window=30');
  check('a younger seeded record stays answerable', seededKept.lastAt !== null,
    JSON.stringify(seededKept.lastAt));
} catch (error) {
  failures += 1;
  console.log(`FAIL timeline harness: ${error instanceof Error ? error.message : String(error)}`);
} finally {
  await stopService().catch(() => undefined);
  sseServer.close();
  fs.rmSync(STATE_FILE, { force: true });
  fs.rmSync(TIMELINE_FILE, { force: true });
  fs.rmSync(PROGRESS_DIR, { recursive: true, force: true });
}

console.log(failures === 0 ? '\nALL TIMELINE TESTS PASSED' : `\n${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
