// Scratch harness (development only, never shipped): mount the real built page
// in frames of a fake host, so a headless browser photographs what the section
// really paints. The copied page and this page share one directory, which is
// what lets the frames answer each other and paint.
//
//   node scripts/mount-preview.mjs [outDir]
//
// Writes `index.html` (individual states), `photo.html` (README photograph)
// and `reply.html` (one mounted section receiving a sequence of readings).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const OUT_DIR = process.argv[2] || path.join(os.tmpdir(), 'gauge-mount');

const NOW = Date.now();
const GB = 1024 ** 3;
const MODEL = { name: 'Qwen3.8-Flash-Next-GSQ-RCO', quant: 'IQ3_XXS', id: 'ISTA-DASLab/Qwen3.8-Flash-Next-GSQ-RCO-GGUF:IQ3_XXS', at: NOW };
const CHAT = { id: 'ISTA-DASLab/Qwen3.8-Flash-Next-GSQ-RCO-GGUF', name: 'Qwen3.8-Flash-Next-GSQ-RCO' };
const CLOUD = { id: 'minimax-coding-plan/MiniMax-M3.1-Flash', name: 'MiniMax-M3.1-Flash' };
const CURVE = [0, 0, 2, 18, 24, 21, 26, 22, 25, 23, 27, 24, 26, 22, 25, 24, 23, 26, 24, 25, 24, 23, 25, 24];
const ZEROS = new Array(24).fill(0);
const LAST_TURN = {
  tokensPerSecond: 38.2, source: 'tokens', tokens: 4780, activeMs: 92_000,
  ttftMs: 6_100, hasReasoning: true, endedAt: NOW - 90_000,
  split: { totalMs: 125_000, readMs: 18_000, waitMs: 6_000, writeMs: 92_000, toolMs: 9_000 },
};
// A cloud reply has no `reading` slice: that time is inside `waiting`.
const CLOUD_TURN = {
  tokensPerSecond: 38.2, source: 'tokens', tokens: 1830, activeMs: 39_000,
  ttftMs: 6_100, hasReasoning: true, endedAt: NOW - 90_000,
  split: { totalMs: 48_000, readMs: 0, waitMs: 6_000, writeMs: 33_000, toolMs: 9_000 },
};
const CACHE = {
  startedAt: NOW - 600_000, steps: 8, sessions: 2, hit: 192_000, miss: 38_000, hitRate: 83.5,
  write: 0, output: 110, reasoning: 0, cost: 0.4234,
  // What the same tokens cost at published list prices: more than the billed
  // $0.42, and every counted step has a price.
  value: 1.1876, unpriced: 0, unvalued: 0,
  last: { at: NOW, sessionId: 'ses_mount', messageID: 'm', hit: 1600, miss: 100, hitRate: 94.1, delta: 1.2 },
  prevHitRate: 92.9,
};
// A local engine bills nothing, so its chat has no cost to show.
// A local engine bills nothing and has no published price either.
const LOCAL_CACHE = { ...CACHE, cost: 0, value: null, unpriced: 8, unvalued: 0 };
const mac = (pressure, used, swap = 0) => ({ pressure, usedBytes: used * GB, totalBytes: 48 * GB, swapUsedBytes: swap * GB, at: NOW });
const base = (over) => ({
  connection: 'live', error: null, errorKind: null, sessionId: 'ses_mount', busy: false, waiting: null,
  toolActive: false, live: { tps: 0 },
  running: null, curve: ZEROS, curveStart: NOW - 30_000, curveStep: 1250, curveAt: NOW,
  turn: { active: false, ttftMs: null }, lastTurn: LAST_TURN, cache: CACHE,
  gauge: { mac: mac('normal', 41.2), prompt: null, render: null, model: MODEL, chatModel: CHAT },
  ...over,
});

// What the kept record looks like when it comes back: the same numbers the
// service answers from its timeline file. `END` is a chat that stopped 21
// minutes ago; the hour fixture replays this machine's own afternoon.
const END = NOW - 1_250_000;
const REPLAY_SLICE = {
  sessionId: 'ses_mount', window: 30, stepMs: 1000,
  until: END + 7_500, startAt: END - 22_500, at: END + 7_500,
  rates: [14, 22, 26, 24, 27, 25, 26, 24, 25, 26, 23, 19, 0, 0, 0, 0],
  firstAt: END - 15_000, lastAt: END,
};
const hourRates = new Array(3_600).fill(0);
for (let s = 1_100; s < 1_500; s += 1) {
  const v = s < 1_260 ? 20 + 10 * Math.sin((s - 1_100) / 40)
    : s < 1_360 ? 0
      : 30 + 8 * Math.sin((s - 1_360) / 30);
  hourRates[s] = Math.round(Math.max(0, v) * 10) / 10;
}
const HOUR_SLICE = {
  sessionId: 'ses_mount', window: 3_600, stepMs: 1000,
  until: END, startAt: END - 3_600_000, at: END,
  rates: hourRates, firstAt: END - 2_500_000, lastAt: END,
};

const CASES = {
  // Exactly what the service answers when a watched chat has gone quiet.
  // The local engine holds its model while the chat is on a cloud one.
  idle: base({
    lastTurn: CLOUD_TURN,
    gauge: { mac: mac('normal', 41.2), prompt: null, render: null, model: MODEL, chatModel: CLOUD },
  }),
  writing: base({
    busy: true, live: { tps: 41.6 },
    running: { tps: 38.6, source: 'estimate', tokens: 0, durationMs: 1000 },
    turn: { active: true, ttftMs: 2400 }, lastTurn: null, curve: CURVE, cache: LOCAL_CACHE,
    gauge: { mac: mac('warning', 44.8, 1.5), prompt: null, render: null, model: MODEL, chatModel: CHAT },
  }),
  // A llama.cpp engine's own prefill counters, mid-prompt: 1.6 draws this
  // reading on the clock (a flat plateau at the read rate) instead of a bar.
  reading: base({
    busy: true, curve: [0, 0, 0, 0, 0, 0, 0, 0, 0, 340, 345, 338, 342, 340, 344, 339], curveStart: NOW - 20_000, curveStep: 1250,
    cache: LOCAL_CACHE,
    gauge: { mac: mac('normal', 41.2), render: null, model: MODEL, chatModel: CHAT, prompt: { kind: 'primary', total: 22056, cache: 8192, processed: 12000, timeMs: 5200, observedAt: NOW } },
  }),
  compacting: base({
    gauge: { mac: null, render: null, model: MODEL, chatModel: CHAT, prompt: { kind: 'compaction', total: 24000, cache: 8000, processed: 9600, timeMs: 4000, observedAt: NOW } },
  }),
  empty: base({
    lastTurn: null, cache: null,
    gauge: { mac: mac('normal', 30), prompt: null, render: null, model: null, chatModel: CLOUD },
  }),
  // Any machine that is not a Mac: there is no memory reading, so no line.
  offmac: base({
    gauge: { macSupported: false, mac: null, prompt: null, render: null, model: null, chatModel: CLOUD },
  }),
  denied: { rejected: { code: 'NO_SERVICE', error: 'The local service is not allowed for this extension' } },
  unreachable: base({ connection: 'error', error: null, errorKind: 'network', curve: CURVE }),
  // The approval that lets Gauge read sessions is missing: its own wording.
  noaccess: base({ connection: 'error', error: null, errorKind: 'access', curve: ZEROS }),
};

// One chat throughout the replay: an old trace at prefill, real speed
// buckets through a tool pause, and the engine's final figure on the receipt.
const words = { ...CASES.writing, gauge: { ...CASES.writing.gauge, mac: mac('normal', 41.2) } };
const paused = CURVE.slice(3).concat([0, 0, 0]);
const job = { state: 'running', startedAt: NOW, queued: 1, step: { value: 8, max: 20, at: NOW } };
Object.assign(CASES, {
  start: { ...CASES.reading, busy: true, turn: { active: true, ttftMs: null }, curve: CURVE },
  words,
  tool: { ...words, toolActive: true, live: { tps: 0 }, curve: paused },
  again: { ...words, curve: paused.slice(1).concat([41]), running: { tps: 41, source: 'estimate' } },
  finished: base({ curve: CURVE, lastTurn: { ...LAST_TURN, endedAt: NOW, lastStep: { tps: 41, source: 'engine' } } }),
  overlap: { ...words, gauge: { ...words.gauge, render: job } },
  rendering: base({ gauge: { ...words.gauge, render: job } }),
  permission: { ...words, waiting: 'permission', gauge: { ...words.gauge, render: job } },
  cloud: { ...words, running: null, curve: ZEROS, lastTurn: CLOUD_TURN, gauge: CASES.idle.gauge },
  // The kept windows from 1.6: a quiet chat whose record still answers.
  replay: base({
    curve: ZEROS,
    lastTurn: { ...LAST_TURN, endedAt: END, lastStep: { tps: 41, source: 'engine' } },
    gauge: CASES.idle.gauge,
    timeline: REPLAY_SLICE,
  }),
  // The chat waits on its subagent call while two subagents write: the sum is
  // the headline, live, and the Subagents line says what it is made of.
  subagents: base({
    busy: true, toolActive: true, live: { tps: 0 },
    running: { tps: 38.6, source: 'engine', tokens: 1200, durationMs: 30_000 },
    turn: { active: true, ttftMs: 2400 }, lastTurn: null,
    curve: CURVE, cache: LOCAL_CACHE,
    tree: { total: 96.4, members: [{ id: 'ses_c1', tps: 31.2, tokens: 820 }, { id: 'ses_c2', tps: 26.6, tokens: 1400 }] },
    gauge: { mac: mac('warning', 44.8, 1.5), prompt: null, render: null, model: MODEL, chatModel: CHAT },
  }),
  wide: base({
    curve: ZEROS,
    lastTurn: { ...LAST_TURN, endedAt: END, lastStep: { tps: 41, source: 'engine' } },
    gauge: CASES.idle.gauge,
    timeline: HOUR_SLICE,
  }),
});

const THEME = JSON.stringify({ mode: 'dark', tokens: { background: '#101114', elevated: '#1b1d21', foreground: '#f4f4f5', muted: '#9a9aa0', subtle: '#2a2c31', border: '#3a3d42', hover: '#3a3a3a', active: '#4a4a4a', selection: '#555', selectionForeground: '#fff', focus: '#6af', primary: '#6af', primaryForeground: '#08111a', primaryText: '#cfe3ff', successText: '#4ade80', warningText: '#eab308', errorText: '#f87171', infoText: '#60a5fa', success: '#4ade80', warning: '#eab308', error: '#f87171', info: '#60a5fa', font: 'system-ui', mono: 'ui-monospace', radius: '9px' } });

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.copyFileSync(path.join(ROOT, 'status/main.js'), path.join(OUT_DIR, 'main.js'));
const sectionHtml = fs.readFileSync(path.join(ROOT, 'status/index.html'), 'utf8');
fs.writeFileSync(path.join(OUT_DIR, 'section.html'), sectionHtml);

/**
 * A copy of the page with a tap in it, for a photograph that has to show what
 * sits behind a line. The shipped page is not touched: this is the harness's
 * own copy, and the tap is one a person would make.
 */
const tappedPage = (label, { unfold = true, touch = false, cycle = 0 } = {}) => {
  const file = `section-${String(label ?? 'none').replace(/[^a-z]/gi, '').toLowerCase()}${unfold ? '-open' : ''}${touch ? '-touch' : ''}${cycle ? `-cycle${cycle}` : ''}.html`;
  const taps = Array.from({ length: cycle }, () => "document.querySelector('.sparkrow')?.click();").join('\n  ');
  const tap = `<script>/* harness only: tap the headline, then "${label}", the way a person does */
addEventListener('load', () => setTimeout(() => {
  ${touch ? "document.documentElement.setAttribute('data-pointer', 'coarse');" : ''}
  ${unfold ? "document.querySelector('.hero')?.click();" : ''}
  const button = [...document.querySelectorAll('.row .line')]
    .find((line) => line.querySelector('.k')?.textContent === ${JSON.stringify(label)});
  button?.click();
  ${taps}
}, 600));</script>`;
  fs.writeFileSync(path.join(OUT_DIR, file), sectionHtml.replace('</body>', `${tap}</body>`));
  return file;
};

/**
 * One mounted section. `unfold` taps the headline so the three lines show;
 * `open` then names a line to tap, so its detail shows too; `touch` marks the
 * frame the way a phone host does; `cycle` taps the clock row that many times.
 */
const panel = (name, title, { width, open, unfold, touch, cycle } = {}) => `
  <figure class="shot"><figcaption>${title}</figcaption>
  <div class="surface"><iframe style="width:${width}px" src="${open || unfold || touch || cycle ? tappedPage(open ?? null, { unfold: !!(unfold || open), touch: !!touch, cycle: cycle ?? 0 }) : 'section.html'}" data-case="${name}" loading="eager"></iframe></div></figure>`;

// What a host does: answer hello, answer the service's routes, and take the
// section's height report and size the frame to it.
const HOST_SCRIPT = `
const CASES = ${JSON.stringify(CASES)};
const THEME = ${THEME};
window.addEventListener('message', (event) => {
  const data = event.data;
  if (!data || data.channel !== 'openchamber.sdk') return;
  const frame = [...document.querySelectorAll('iframe')].find((f) => f.contentWindow === event.source);
  if (!frame) return;
  const fixture = CASES[frame.dataset.case];
  const send = (payload) => event.source.postMessage({ channel: 'openchamber.sdk', v: 1, ...payload }, '*');
  if (data.type === 'hello') {
    send({ type: 'ready', payload: { session: { id: 'ses_mount', title: 'mount', busy: false, model: 'x' }, surface: 'status', connection: { connected: true, account: null }, settings: {}, locale: 'en', theme: THEME } });
    return;
  }
  if (data.type === 'resize') {
    frame.style.height = \`\${data.payload.height}px\`;
    send({ type: 'result', id: data.id, ok: true });
    return;
  }
  if (data.type !== 'service-request') return;
  if (fixture.rejected) {
    send({ type: 'result', id: data.id, ok: false, code: fixture.rejected.code, error: fixture.rejected.error });
    return;
  }
  const route = String(data.payload?.path ?? '');
  if (route.startsWith('/timeline')) {
    // The kept record: what 1.6's longer windows and replays read from.
    const now = Date.now();
    const blank = { sessionId: 'ses_mount', window: 30, stepMs: 1000, until: now, startAt: now - 30_000, at: now, rates: new Array(30).fill(0), firstAt: null, lastAt: null };
    send({ type: 'result', id: data.id, ok: true, payload: { status: 200, body: JSON.stringify(fixture.timeline ?? blank) } });
    return;
  }
  const body = route === '/watch' ? { ok: true, connection: 'live', sessionId: 'ses_mount', push: true } : fixture;
  send({ type: 'result', id: data.id, ok: true, payload: { status: 200, body: JSON.stringify(body) } });
});
`;

const page = (title, body) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title><style>
body{margin:0;padding:14px;background:#0b0c0e;color:#f4f4f5;font-family:system-ui}
h2{font:500 .78rem/1.3 system-ui;color:#9a9aa0;margin:14px 0 6px}
.grid{display:flex;gap:14px;flex-wrap:wrap;align-items:flex-start}
.shot{margin:0;min-width:0;max-width:100%;display:flex;flex-direction:column;gap:6px}
.shot figcaption{font:500 .72rem/1.3 system-ui;color:#9a9aa0}
.surface{box-sizing:border-box;width:max-content;max-width:100%;padding:4px 10px;border-radius:9px;background:#101114}
.shot iframe{display:block;max-width:100%;height:150px;border:0;background:transparent}
</style></head><body>
${body}
<script>${HOST_SCRIPT}</script></body></html>`;

const checks = page('Gauge mounted', `
<h2>300 px wide, folded</h2>
<div class="grid">${panel('idle', 'idle: one line', { width: 300 })}${panel('writing', 'writing: amber memory shows itself', { width: 300 })}${panel('empty', 'a chat with no reply yet', { width: 300 })}</div>
<h2>300 px wide, opened</h2>
<div class="grid">${panel('idle', 'idle, headline tapped', { width: 300, unfold: true })}${panel('idle', 'Took tapped', { width: 300, open: 'Took' })}${panel('idle', 'Model tapped', { width: 300, open: 'Model' })}${panel('writing', 'writing, Memory tapped', { width: 300, open: 'Memory' })}</div>
<h2>a phone, 360 px, for a finger</h2>
<div class="grid">${panel('idle', 'folded', { width: 360, touch: true })}${panel('idle', 'opened', { width: 360, touch: true, unfold: true })}</div>
<h2>the kept windows</h2>
<div class="grid">${panel('idle', 'settled: the clock rests at zero', { width: 300 })}${panel('replay', 'replay: opened 21 minutes after the chat ended', { width: 300 })}${panel('wide', 'the same chat over one hour', { width: 300, cycle: 2 })}${panel('idle', 'the clock row on a phone', { width: 360, touch: true })}</div>
<h2>subagents working</h2>
<div class="grid">${panel('subagents', 'two subagents writing, headline summed', { width: 300, unfold: true })}${panel('subagents', 'Subagents tapped', { width: 300, open: 'Subagents' })}</div>
<h2>470 px wide</h2>
<div class="grid">${panel('reading', 'a llama.cpp engine reading the prompt', { width: 470 })}${panel('compacting', 'a prompt being compacted', { width: 470 })}${panel('offmac', 'a machine with no memory reading', { width: 470 })}</div>
<h2>the refusals</h2>
<div class="grid">${panel('denied', 'the service was never allowed', { width: 470 })}${panel('unreachable', 'the stream cannot be reached', { width: 470 })}${panel('noaccess', 'reading sessions was not allowed', { width: 470 })}</div>
`);

// The README's picture: three real states, each as tall as the section says it is.
const photo = page('Gauge', `
<div class="grid">${panel('idle', 'After a cloud reply', { width: 300, unfold: true })}${panel('writing', 'Writing · memory warning', { width: 300 })}${panel('reading', 'Reading a prompt', { width: 360 })}</div>
`);

const moments = { start: 'Read prompt', words: 'Write', tool: 'Tool', again: 'Write again', finished: 'Finish',
  overlap: 'Chat + render', rendering: 'Render alone', permission: 'Permission', cloud: 'Cloud, no new speed' };
const replay = page('Gauge · replay a reply', `
<style>.controls{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 14px}button{font:inherit;color:inherit;background:#202126;padding:8px 12px;border:0;border-radius:6px;cursor:pointer}button[aria-pressed=true]{outline:1px solid #6af}.shot iframe{max-width:100%}</style>
<div class="controls"><button id="play">Play reply</button>${Object.entries(moments).map(([key, label]) => `<button data-moment="${key}">${label}</button>`).join('')}</div>
${panel('start', 'Same chat, same section', { width: 360 })}
<script>
const frame = document.querySelector('iframe');
const buttons = [...document.querySelectorAll('[data-moment]')];
function setMoment(key) {
  frame.dataset.case = key;
  frame.contentWindow.postMessage({ channel: 'openchamber.sdk', v: 1, type: 'service-event', payload: {
    topic: 'rate', data: { session: 'ses_mount', rate: CASES[key] }
  } }, '*');
  buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.moment === key)));
}
let timer;
buttons.forEach(b => b.onclick = () => { clearTimeout(timer); setMoment(b.dataset.moment) });
buttons[0].setAttribute('aria-pressed','true');
document.querySelector('#play').onclick = () => {
  clearTimeout(timer);
  const phases = ['start','words','tool','again','finished'];
  const step = i => { setMoment(phases[i]); if (i + 1 < phases.length) timer = setTimeout(() => step(i + 1), 950) };
  step(0);
};
</script>`);

const written = Object.entries({ 'index.html': checks, 'photo.html': photo, 'reply.html': replay }).map(([name, contents]) => {
  const file = path.join(OUT_DIR, name);
  fs.writeFileSync(file, contents);
  return file;
});
console.log(written.join('\n'));
