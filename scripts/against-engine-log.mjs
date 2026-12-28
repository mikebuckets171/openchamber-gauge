// Is Gauge still telling the truth? (development only, never shipped, reads only)
//
// Every reply Gauge closed on a local engine's own figure is looked up in that
// engine's log: Splash writes `HH:MM:SS Done · … · 48.2 tok/s` for each call,
// and the figure Gauge kept must be one of those lines, to the decimal.
//
//   node scripts/against-engine-log.mjs [--state state.json] [--log engine.log]
//
// Defaults: Gauge's own data folder, and llama-swap's log, where Splash's lines
// land on a Mac that runs it behind llama-swap. Exits 1 on a figure the log
// does not have.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const arg = (name, fallback) => {
  const at = process.argv.indexOf(name);
  return at > 0 && process.argv[at + 1] ? process.argv[at + 1] : fallback;
};
const stateFile = arg('--state', path.join(os.homedir(), '.config/openchamber/guest-data/gauge/state.json'));
const logFile = arg('--log', path.join(os.homedir(), 'Library/Logs/llama-swap/stdout.log'));
/** A reply's last engine call can end long before the reply does: its tools run after it. */
const BEFORE_MS = 60 * 60_000;
const AFTER_MS = 5_000;

for (const file of [stateFile, logFile]) {
  if (!fs.existsSync(file)) {
    console.error(`not found: ${file}`);
    process.exit(2);
  }
}

// Splash 1.9.3 stamps its own dates. Older lines inherit the surrounding
// log's date, advancing a day if the clock rolls past midnight.
const done = [];
let day = null;
let lastClock = '';
for (const line of fs.readFileSync(logFile, 'utf8').split('\n')) {
  const dated = /^(\d{4})-(\d\d)-(\d\d)T(\d\d:\d\d:\d\d)/.exec(line);
  if (dated) {
    day = new Date(Number(dated[1]), Number(dated[2]) - 1, Number(dated[3]));
    lastClock = dated[4];
    continue;
  }
  const date = /^(\d{4})-(\d\d)-(\d\d) /.exec(line);
  if (date) {
    day = new Date(Number(date[1]), Number(date[2]) - 1, Number(date[3]));
    lastClock = '';
  }
  const hit = /^(\d\d):(\d\d):(\d\d) Done\b.*?([\d.]+) tok\/s/.exec(date ? line.slice(date[0].length) : line);
  if (!hit || !day) continue;
  const clock = `${hit[1]}:${hit[2]}:${hit[3]}`;
  if (clock < lastClock && lastClock.startsWith('23') && clock.startsWith('00')) {
    day = new Date(day.getFullYear(), day.getMonth(), day.getDate() + 1);
  }
  lastClock = clock;
  const at = new Date(day.getFullYear(), day.getMonth(), day.getDate(), Number(hit[1]), Number(hit[2]), Number(hit[3])).getTime();
  done.push({ at, tps: Number(hit[4]) });
}

const sessions = JSON.parse(fs.readFileSync(stateFile, 'utf8')).sessions ?? {};
const stamp = (ms) => new Date(ms).toLocaleString('sv-SE').slice(5, 19);
let checked = 0;
let missing = 0;
const rows = Object.entries(sessions)
  .map(([id, record]) => ({ id, turn: record?.lastTurn }))
  .filter(({ turn }) => turn?.lastStep?.source === 'engine' && Number.isFinite(turn.endedAt))
  .sort((a, b) => a.turn.endedAt - b.turn.endedAt);

for (const { id, turn } of rows) {
  if (done.length === 0 || turn.endedAt < done[0].at) continue; // older than the log
  checked += 1;
  const kept = turn.lastStep.tps;
  const line = done
    .filter((entry) => entry.at >= turn.endedAt - BEFORE_MS && entry.at <= turn.endedAt + AFTER_MS)
    .filter((entry) => Math.abs(entry.tps - kept) < 0.051)
    .sort((a, b) => Math.abs(a.at - turn.endedAt) - Math.abs(b.at - turn.endedAt))[0];
  if (!line) missing += 1;
  console.log(`${line ? 'ok  ' : 'MISS'} ${stamp(turn.endedAt)}  …${id.slice(-8)}  Gauge ${kept.toFixed(1)} tok/s  ${line ? `log ${line.tps.toFixed(1)} at ${stamp(line.at).slice(6)}` : 'no such line in the log'}`);
}

console.log(checked === 0
  ? `\nNo reply in ${path.basename(stateFile)} ended on an engine figure inside the log's span (${done.length} Done lines).`
  : `\n${checked - missing} of ${checked} engine figures are in the log.`);
process.exit(missing === 0 ? 0 : 1);
