// Mount the built guests in the same srcdoc bridge the phone uses. Only
// the host and the readings are fixtures; the graph, controls, and transitions
// are the extension. Nothing connects to the installed service.
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { applyEvent, createCollector, noteEngineFigure, snapshot } from '../service/src/collector.js';
import { PRICE_BOOK } from '../shared/meter-book.js';

const session = 'ses_preview';
const local = 'Qwen3.8-Flash-Next-GSQ-RCO';
const cloud = 'gpt-6.3-astra';
const child = 'ses_preview_child';
const phases = { read: 'Read (no %)', readpct: 'Read (%)', prompt: 'Read prompt', cloud: 'Cloud start', slow: 'Slow start', think: 'Think', reasoning: 'Thinking speed', silent: 'Still writing', estimate: 'Cloud speed', write: 'Write', tool: 'Run tool', compact: 'Compact', done: 'Finish', render: 'Render', replay: 'Replay' };
const theme = { mode: 'dark', tokens: {
  background: '#151618', elevated: '#1d1f22', foreground: '#eeeeef', muted: '#a3a4a8', subtle: '#2a2c30',
  border: '#36383c', hover: '#292b2e', active: '#32353a', selection: '#424751', selectionForeground: '#fff',
  primary: '#83adf4', primaryForeground: '#12151b', primaryText: '#adcafa', focus: '#83adf4',
  success: '#8cae8a', warning: '#ddad62', error: '#df8381', info: '#87afec',
  successText: '#99bf97', warningText: '#e9bd7a', errorText: '#e79794', infoText: '#92b8f6',
  font: '-apple-system, BlinkMacSystemFont, system-ui, sans-serif', mono: 'ui-monospace, monospace', radius: '8px',
} };
const lightTheme = { mode: 'light', tokens: { ...theme.tokens,
  background: '#fff', elevated: '#f6f7f8', foreground: '#1c2126', muted: '#565f68', subtle: '#ebedf0',
  border: '#ccd2d8', hover: '#eceff2', active: '#e5e9ec', selection: '#dee8f6', selectionForeground: '#1c2126',
  primary: '#2468b3', primaryForeground: '#fff', primaryText: '#235c98', focus: '#2468b3',
  success: '#238051', warning: '#936100', error: '#bd3c39', info: '#6145b8',
  successText: '#1d693e', warningText: '#805200', errorText: '#a93131', infoText: '#6145b8',
} };

// Price and count these example steps with the same collector as /state.
function finishedStep(member, model, at, n) {
  const data = { sessionID: member.id, assistantMessageID: `msg_${member.id}_${n}` };
  const emit = (type, created, fields) => applyEvent(member, { type, created, data: { ...data, ...fields } });
  const ms = 2300 + (n % 4) * 670;
  emit('session.step.started', at - ms, { started: at - ms, model: { id: model, providerID: model === cloud ? 'openai' : 'splash' } });
  emit('session.step.first-token', at - ms + 420);
  emit('session.text.delta', at - ms + 420, { ordinal: 0, delta: 'A sample reply.' });
  emit('session.step.streamed', at);
  emit('session.step.ended', at, {
    tokens: { input: 1250, output: 100 + n * 7, reasoning: 40, cache: { read: 4200, write: 0 } },
    cost: model === cloud ? 0.011 : 0,
  });
  // A local engine's step takes its own figure from the engine, as the service does.
  if (model !== cloud) noteEngineFigure(member, data.assistantMessageID, n === 14 ? 47.8 : 40 + (n % 5) * 1.5);
}

export function example(phase, now = Date.now(), phaseAt = now, openedAt = phaseAt) {
  const ended = phase === 'replay' ? phaseAt - 900_000 : phaseAt;
  const root = createCollector(session);
  const sub = createCollector(child);
  sub.title = 'Check the totals';
  const historyEnd = phase === 'replay' ? ended : openedAt;
  for (let i = 0; i < 14; i++) finishedStep(i % 3 === 0 ? sub : root, i % 3 === 0 ? cloud : local, historyEnd - (14 - i) * 4500, i);
  if (phase === 'done') finishedStep(root, local, ended, 14);
  root.turnStartedAt = ended - 65_000;
  const onCloud = ['cloud', 'slow', 'think', 'reasoning', 'silent', 'estimate'].includes(phase);
  const producing = ['write', 'reasoning', 'estimate'].includes(phase);
  if (onCloud) {
    root.model = cloud;
    root.provider = 'openai';
  }
  root.turnActive = onCloud || ['read', 'readpct', 'prompt', 'write', 'tool', 'compact'].includes(phase);
  root.status = phase === 'tool' ? 'tool' : root.turnActive ? 'streaming' : 'idle';
  // A shell call that has been running for twelve seconds, as the service reads it.
  if (phase === 'tool') {
    const call = { sessionID: session, id: 'call_preview' };
    applyEvent(root, { type: 'session.tool.input.started', created: phaseAt - 12_000, data: { ...call, name: 'shell' } });
    applyEvent(root, { type: 'session.tool.called', created: phaseAt - 12_000, data: call });
  }
  root.historyAt = sub.historyAt = now;
  // Keep timestamps across polls, as a real recording does: only a working
  // session gains samples. A saved example ends at the same point on both pages.
  const clock = Math.floor((root.turnActive ? now : ended) / 250) * 250;
  const elapsed = Math.floor((clock - ended) / 250);
  const values = Array.from({ length: 240 }, (_, index) => {
    const i = index + elapsed;
    const writing = i > 26 && i < 136 || i > 154 && i < 204 || i > 210 && producing;
    return writing ? Math.round((39 + 7 * Math.sin(i / 12) + 4 * Math.cos(i / 4)) * 10) / 10 : 0;
  });
  root.series = values.map((v, i) => ({ v, t: clock - (239 - i) * 250 }));
  root.seriesLong = Array.from({ length: 300 }, (_, i) => ({ t: ended - (299 - i) * 1000, sum: values[i % 240], n: 1 }));
  root.seriesWide = Array.from({ length: 360 }, (_, i) => ({ t: ended - (359 - i) * 10_000, sum: values[i % 240], n: 1 }));
  const answer = snapshot(root, now, [root, sub], PRICE_BOOK);
  answer.live.estimated = onCloud;
  if (onCloud) {
    answer.live.start = { usualMs: 1900, slowMs: 4300 };
    if (phase === 'think' || phase === 'reasoning') answer.live.thinkingSince = phaseAt;
    if (phase === 'silent') answer.live.silentSince = phaseAt - 2000;
    answer.cost = { ...answer.cost, total: 13.63, mode: 'api', lowerBound: false,
      coverage: 1, turnLowerBound: false, billed: { ...answer.cost.billed, total: 0 }, unpriced: [],
      drift: null, priceNote: 'noBilledCost' };
  }
  if (phase === 'compact') answer.doing = { kind: 'compaction', ms: 40_000 };
  answer.live.charsPerSecond = producing ? 168 : 0;
  answer.recording = { state: root.turnActive ? 'live' : 'saved', endedAt: root.turnActive ? null : ended };
  answer.stream = { state: 'open' };
  answer.gauge = {
    prompt: phase === 'prompt' ? { kind: 'primary', total: 20_000, processed: 12_400, timeMs: 3400 } : null,
    // The service's own reading window: every engine gets one, and only an
    // engine that reports progress gets a share. A reading with no share counts
    // its own seconds, so its window starts at the phase the page selected and
    // keeps growing, the way a real one does.
    reading: phase === 'read' ? { since: phaseAt - 4_000, newTokens: null, share: null }
      : phase === 'cloud' || phase === 'slow' ? { since: phaseAt - (phase === 'slow' ? 5000 : 0), newTokens: null, share: null }
      : phase === 'readpct' ? { since: now - 3_400, newTokens: 18_000, share: .62 }
        : null,
    lastStepLocal: answer.live.lastStep?.provider === 'splash',
    engineTps: root.turnActive ? null : 47.8,
    bands: [[ended - 57_000, ended - 53_000], [ended - 27_000, ended - 24_000],
      ...(phase === 'prompt' ? [[ended - 3400, now]] : [])],
    lastTurn: {
      split: { totalMs: 48_000, readMs: 5400, waitMs: 3600, writeMs: 29_000, toolMs: 10_000 },
      endedAt: root.turnActive ? ended - 65_000 : ended,
      askMs: 0, tokensPerSecond: 45.9, tokens: 1331, source: 'tokens', ttftMs: 420,
      lastStep: { source: 'engine', tps: root.turnActive ? 43.6 : 47.8 },
    },
    mac: { usedBytes: 39.6 * 2 ** 30, totalBytes: 48 * 2 ** 30, swapUsedBytes: 2 ** 29, pressure: phase === 'render' ? 'warning' : 'normal' },
    chatModel: onCloud ? { id: `openai/${cloud}`, name: cloud, local: false } : { id: `splash/${local}`, name: local, local: true },
    model: { name: local, id: `${local}:IQ3_XXS`, quant: 'IQ3_XXS' },
    render: phase === 'render' ? { state: 'running', startedAt: now - 32_000, step: { value: 8, max: 20 }, queued: 1 } : null,
  };
  return answer;
}

const guest = surface => {
  const dir = new URL(`../${surface}/`, import.meta.url);
  return readFileSync(new URL('index.html', dir), 'utf8')
    .replace('<script src="main.js"></script>', () => `<script>${readFileSync(new URL('main.js', dir), 'utf8').replace(/<\/script/gi, '<\\/script')}</script>`);
};
const scriptLiteral = value => JSON.stringify(value).replaceAll('<', '\\u003c');
function page(full, light) {
  const colors = light ? lightTheme : theme;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Gauge · branch preview</title><link rel="icon" href="data:,"><style>
  :root{color-scheme:${colors.mode}}*{box-sizing:border-box}body{margin:0;background:${colors.tokens.elevated};color:${colors.tokens.foreground};font:14px/1.45 -apple-system,BlinkMacSystemFont,system-ui,sans-serif}
  main{max-width:910px;margin:auto;padding:18px 14px}header{display:flex;align-items:baseline;justify-content:space-between;gap:12px;flex-wrap:wrap}
  h1{font-size:18px;margin:0}small,dt,footer{color:${colors.tokens.muted}}nav{display:flex;align-items:center;gap:4px;flex-wrap:wrap;margin:14px 0 20px}
  button{appearance:none;background:${colors.tokens.elevated};color:inherit;border:1px solid transparent;border-radius:6px;padding:6px 10px;font:inherit;cursor:pointer}
  button[aria-pressed=true]{background:${colors.tokens.selection};border-color:${colors.tokens.border}}button:focus-visible{outline:2px solid ${colors.tokens.focus}}
  nav a{margin-inline-start:8px;color:${colors.tokens.primaryText}}
  #play{min-width:6rem}
  .panes{display:grid;grid-template-columns:minmax(0,355px) minmax(0,420px);gap:18px;align-items:start;justify-content:center}
  section{min-width:0;background:${colors.tokens.background};border:1px solid ${colors.tokens.border};border-radius:9px;overflow:hidden}
  h2{font-size:14px;margin:0;padding:12px 15px;background:${colors.tokens.elevated};border-bottom:1px solid ${colors.tokens.border}}
  article{padding:11px 14px;border-bottom:1px solid ${colors.tokens.border}}article:last-child{border:0}h3{margin:0 0 7px;font-size:13px;font-weight:600}
  dl{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;font-size:12px;margin:0}dd{text-align:right;margin:0}
  .bar{display:inline-block;vertical-align:middle;width:36%;height:4px;margin-right:8px;background:linear-gradient(to right,#8cae8a 39%,#313439 39%);border-radius:2px}
   iframe{display:block;background:transparent;width:100%;border:0}#status{height:246px}#panel{height:680px}
   main.full{max-width:1160px}.full #panel{height:max(640px, calc(100dvh - 155px))}
  footer{margin-top:15px;font-size:12px} @media(max-width:690px){.panes{grid-template-columns:minmax(0,420px)}main{padding:12px 8px}}
   </style></head><body><main class="${full ? 'full' : ''}"><header><h1>Gauge</h1><small>Branch preview · sample reply</small></header>
   <nav aria-label="Sample reply state"><button type="button" id="play">Play reply</button>${Object.entries(phases).map(([k,v]) => `<button type="button" data-phase="${k}" aria-pressed="${k === 'prompt'}">${v}</button>`).join('')}
   <a href="${full ? '/' : '/full'}${light ? '?theme=light' : ''}">${full ? 'Rail preview' : 'Full-screen preview'}</a>
   <a href="${full ? '/full' : '/'}${light ? '' : '?theme=light'}">${light ? 'Dark preview' : 'Light preview'}</a></nav>
   ${full ? '<section><h2>Gauge · full-screen page</h2><iframe id="panel" title="Gauge full-screen page"></iframe></section>' : `<div class="panes"><section><h2>Work Status</h2><article><h3>Session</h3><dl><dt>Project</dt><dd>Gauge</dd><dt>Model</dt><dd>Qwen3.8 Flash Next</dd></dl></article>
  <article><h3>Usage</h3><dl><dt>Context</dt><dd><span class="bar"></span>39%</dd></dl></article>
  <article><h3>Gauge</h3><iframe id="status" title="Gauge Work Status strip"></iframe></article>
  <article><h3>Resources</h3><dl><dt>Memory</dt><dd>39.6 / 48 GiB</dd></dl></article></section>
   <section><h2>Gauge · rail panel</h2><iframe id="panel" title="Gauge rail panel"></iframe></section></div>`}
     <footer>Tap the dial for the graph and reply details. Use each chart’s range control, or scroll over it to zoom.</footer></main>
  <script>
  const frames = [...document.querySelectorAll('iframe')], buttons = [...document.querySelectorAll('[data-phase]')];
   const openedAt = Date.now();
   let phase = 'prompt', phaseAt = openedAt, playback = [];
  const play = document.querySelector('#play');
  function selectPhase(key) {
    phase = key;
    phaseAt = Date.now();
    for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.phase === key));
  }
  function stopPlayback() {
    for (const timer of playback) clearTimeout(timer);
    playback = [];
    play.textContent = 'Play reply';
  }
  play.addEventListener('click', () => {
    if (playback.length) { stopPlayback(); return; }
    selectPhase('read');
    play.textContent = 'Pause';
    playback = [[1800,'readpct'],[3600,'write'],[5600,'tool'],[7600,'cloud'],[9200,'reasoning'],[11400,'silent'],[13600,'estimate'],[16000,'done']].map(([ms,key]) => setTimeout(() => {
      selectPhase(key);
      if (key === 'done') stopPlayback();
    }, ms));
  });
  for (const button of buttons) button.addEventListener('click', () => {
    stopPlayback(); selectPhase(button.dataset.phase);
  });
   const theme = ${scriptLiteral(colors)};
   const device = {
     formFactor: innerWidth < 560 ? 'phone' : 'desktop',
     pointer: matchMedia('(pointer: coarse)').matches ? 'coarse' : 'fine',
     insets: { top: 0, right: 0, bottom: 0, left: 0 },
   };
  const session = {id:'${session}',model:'splash/${local}',title:'Sample reply'};
  const store = new Map();
  window.addEventListener('message', async event => {
    const message = event.data, frame = frames.find(f => f.contentWindow === event.source);
    if (!frame || message?.channel !== 'openchamber.sdk') return;
    const send = payload => frame.contentWindow.postMessage({channel:'openchamber.sdk',v:1,...payload}, '*');
    if (message.type === 'hello') {
       const surface = frame.id === 'panel' && ${full} ? 'page' : frame.id;
       send({type:'ready',payload:{session,surface,device,features:{openSessionAnchor:true},connection:{connected:true,account:null},settings:{},locale:'en',theme}}); return;
    }
    if (message.type === 'resize' && frame.id === 'status') frame.style.height = message.payload.height + 'px';
    let payload;
    if (message.type === 'service-request') {
       const response = await fetch('/sample?phase=' + phase + '&since=' + phaseAt + '&opened=' + openedAt);
      const state = await response.json();
      if (message.payload.query?.surface === 'status' || String(state.stepsSeq) === message.payload.query?.steps) delete state.steps;
      payload = {status:200,body:JSON.stringify(state)};
    } else if (message.type === 'open-session') {
      document.querySelector('footer').textContent = 'Opened ' + message.payload.sessionId + ' at ' + message.payload.messageId;
    } else if (message.type === 'storage') {
      const {op,key,value} = message.payload;
      if (op === 'set') store.set(key,value);
      if (op === 'delete') store.delete(key);
      payload = {storage:true,op,found:store.has(key),value:store.get(key) ?? null};
    } else if (message.type === 'clipboard-write') {
      try { await navigator.clipboard.writeText(message.payload.text); }
      catch { send({type:'result',id:message.id,ok:false,error:{code:'HOST_REJECTED',message:'Clipboard unavailable in this preview.'}}); return; }
    }
    send({type:'result',id:message.id,ok:true,payload});
  });
  const pages = ${scriptLiteral({ status: guest('status'), panel: guest('panel') })};
  for (const f of frames) f.srcdoc = pages[f.id];
  </script></body></html>`;
}

export async function startPreview(port = 0) {
  const server = createServer((req, res) => {
    const url = new URL(req.url, 'http://127.0.0.1');
    if (url.pathname === '/sample') {
      res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
      const now = Date.now();
      const since = Number(url.searchParams.get('since'));
      const phaseAt = since > 0 && since <= now ? since : now;
      const opened = Number(url.searchParams.get('opened'));
      res.end(JSON.stringify(example(url.searchParams.get('phase'), now, phaseAt, opened > 0 && opened <= phaseAt ? opened : phaseAt)));
    } else if (url.pathname === '/' || url.pathname === '/full') {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(page(url.pathname === '/full', url.searchParams.get('theme') === 'light'));
    } else { res.writeHead(404).end(); }
  });
  await new Promise((resolve, reject) => server.once('error', reject).listen(port, '127.0.0.1', resolve));
  return { server, url: `http://127.0.0.1:${server.address().port}/` };
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { url } = await startPreview(Number(process.env.PORT || 4176));
  console.log(`Gauge branch preview: ${url}`);
}
