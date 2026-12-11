// Dev monitor (reads only): what Gauge's helper writes and what Gauge's receipts end up saying.
//
// Watches ~/.cache/gauge/prompt-progress (the helper's store, 15 s TTL) and Gauge's
// state.json together, so a finished turn can be matched with the entries its request
// left behind: a `done` figure that no receipt ever claimed, a progress row written for
// a session that is not the one reading, a live rate that never appears.
//
//   node scripts/gauge-claim-monitor.mjs [--minutes 12]
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createHash } from 'node:crypto';

const DIR = path.join(os.homedir(), '.cache', 'gauge', 'prompt-progress');
const STATE = path.join(os.homedir(), '.config', 'openchamber', 'guest-data', 'gauge', 'state.json');
const MINUTES = Number(process.argv.includes('--minutes') ? process.argv[process.argv.indexOf('--minutes') + 1] : 12);
const hash = (kind, v) => createHash('sha256').update(`gauge-${kind}-v1\0${v}`).digest('hex');
const clock = () => new Date().toLocaleTimeString('en-GB');

const seen = new Map();          // requestID+kind -> first seen
const turns = new Map();         // sessionId -> last endedAt seen
const known = new Set();         // session hashes we already printed a mapping for
const lines = [];
const log = (line) => { lines.push(line); process.stdout.write(line + '\n'); };

const idFor = (sessionKey) => {
  if (!fs.existsSync(STATE)) return '?';
  const state = JSON.parse(fs.readFileSync(STATE, 'utf8'));
  for (const id of Object.keys(state.sessions ?? {})) if (hash('session', id) === sessionKey) return id.slice(-8);
  return '?';
};

const deadline = Date.now() + MINUTES * 60_000;
let stats = { prefill: 0, live: 0, done: 0, turns: 0, turnsEngine: 0, turnsTokens: 0, readMsNonZero: 0 };

while (Date.now() < deadline) {
  const now = Date.now();
  let names = [];
  try { names = fs.readdirSync(DIR).filter((n) => n.endsWith('.json')); } catch { /* nothing yet */ }
  for (const name of names) {
    let doc;
    try { doc = JSON.parse(fs.readFileSync(path.join(DIR, name), 'utf8')); } catch { continue; }
    for (const e of doc.entries ?? []) {
      const isDone = e.requestID.endsWith(':done');
      const isLive = e.kind === 'live';
      const id = `${name.slice(0, 4)}:${e.requestID}:${isDone ? 'done' : isLive ? 'live' : 'pre'}`;
      if (seen.has(id)) continue;
      seen.set(id, now);
      const who = idFor(e.sessionKey);
      if (!known.has(e.sessionKey)) { known.add(e.sessionKey); log(`${clock()} session ${who} = ${e.sessionKey.slice(0, 12)}`); }
      if (isDone) {
        stats.done += 1;
        log(`${clock()} DONE  chat=${who} modelKey=${(e.modelKey ?? '').slice(0, 8)} kind=${e.kind} tps=${e.done?.tps} tokens=${e.done?.tokens} ms=${e.done?.ms} prefillMs=${e.done?.prefillMs ?? '-'}`);
      } else if (isLive) {
        stats.live += 1;
        if (stats.live % 10 === 1) log(`${clock()} LIVE  chat=${who} tps=${e.tps} tokens=${e.tokens}`);
      } else {
        stats.prefill += 1;
        if (stats.prefill % 10 === 1) log(`${clock()} PRE   chat=${who} total=${e.total} cache=${e.cache} processed=${e.processed} timeMs=${e.timeMs}`);
      }
    }
  }
  if (fs.existsSync(STATE)) {
    let state;
    try { state = JSON.parse(fs.readFileSync(STATE, 'utf8')); } catch { state = null; }
    for (const [id, record] of Object.entries(state?.sessions ?? {})) {
      const turn = record?.lastTurn;
      if (!turn?.endedAt || turns.get(id) === turn.endedAt) continue;
      turns.set(id, turn.endedAt);
      if (turn.endedAt < now - 120_000) continue;  // older than this watch
      stats.turns += 1;
      if (turn.lastStep?.source === 'engine') stats.turnsEngine += 1; else stats.turnsTokens += 1;
      if (turn.split?.readMs) stats.readMsNonZero += 1;
      log(`${clock()} TURN  chat=${id.slice(-8)} src=${turn.lastStep?.source ?? '-'} step=${turn.lastStep?.tps ?? '-'} avg=${turn.tokensPerSecond?.toFixed?.(1)} src=${turn.source} tokens=${turn.tokens} activeMs=${turn.activeMs} ttft=${turn.ttftMs?.toFixed?.(0)} readMs=${turn.split?.readMs} waitMs=${turn.split?.waitMs} writeMs=${turn.split?.writeMs} toolMs=${turn.split?.toolMs}`);
    }
  }
  await new Promise((resolve) => setTimeout(resolve, 250));
}
log(`summary: helper entries prefill=${stats.prefill} live=${stats.live} done=${stats.done} | finalized turns=${stats.turns} engine=${stats.turnsEngine} notEngine=${stats.turnsTokens} readMs>0=${stats.readMsNonZero}`);
fs.writeFileSync(path.join(os.tmpdir(), 'gauge-monitor.log'), lines.join('\n'));
