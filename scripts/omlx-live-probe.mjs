// Is Gauge's reading real? (development only, never shipped, reads only)
//
// Sends its own long-prompt requests to the live oMLX engine and, beside them,
// runs Gauge's own bridge code — `observeStream`, `createLivePoller`,
// `parseOmlxRows` — against the same request, so what the engine says and what
// Gauge makes of it are recorded side by side:
//
//   * every SSE frame (progress, content, usage) with its time,
//   * every poll of `/admin/api/stats` and `/api/status` with the rows Gauge saw,
//   * what Gauge's poller actually wrote to its store,
//   * what `noteRead`/`takeReadMs` make of those entries, and what `parseUsage`
//     makes of the closing chunk.
//
//   bun scripts/omlx-live-probe.mjs [--probes 5] [--chars 45000] [--interval 400]
//
// Nothing here writes to Gauge's own cache directory, and the engine's key is
// read from ~/.omlx/settings.json without ever being printed.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { observeStream, parseProgress, parseTimings, parseUsage } from '../bridge/opencode/stream.js';
import { createLivePoller, parseOmlxRows, parseOmlxStatus, resolveEngine, omlxRequestID } from '../bridge/opencode/live.js';
import { key } from '../bridge/opencode/store.js';
import { noteRead, takeReadMs } from '../service/gauge.ts';

const BASE = 'http://127.0.0.1:18181';
const MODEL = process.env.PROBE_MODEL || 'ISTA-DASLab/Qwen3.8-Flash-Next-GSQ-RCO-GGUF';
const arg = (name, fallback) => {
  const at = process.argv.indexOf(name);
  return process.argv[at + 1] ? process.argv[at + 1] : fallback;
};
const PROBES = Number(arg('--probes', '5'));
const CHARS = Number(arg('--chars', '45000'));
const POLL_MS = Number(arg('--poll', '150'));
const TICK_MS = Number(arg('--interval', '400'));
const WITH_TOOLS = process.argv.includes('--tools');
const TOOLS = [{
  type: 'function',
  function: {
    name: 'read_note',
    description: 'Read one numbered note from the depot ledger.',
    parameters: { type: 'object', properties: { index: { type: 'number' } }, required: ['index'] },
  },
}];

const omlxKey = JSON.parse(fs.readFileSync(path.join(os.homedir(), '.omlx', 'settings.json'), 'utf8'))?.auth?.api_key;
const headers = { Authorization: `Bearer ${omlxKey}`, 'content-type': 'application/json' };

// OpenChamber's own key for the splash provider, compared without printing it.
let sameKeyAsOpenChamber = null;
try {
  const raw = fs.readFileSync(path.join(os.homedir(), '.config', 'opencode', 'opencode.json'), 'utf8');
  const found = /"splash"\s*:\s*\{[\s\S]{0,400}?"apiKey"\s*:\s*"([^"]+)"/.exec(raw);
  sameKeyAsOpenChamber = found ? found[1] === omlxKey : 'not found';
} catch { sameKeyAsOpenChamber = 'unreadable'; }

const filler = (n) => {
  const block = (i) => `Item ${i}. The depot at Ashcombe lists wagons by axle load, and the clerk keeps the ledger in three columns: `
    + `arrivals, departures and the weight that left on the scale. Note ${i} records the difference between the two, `
    + `which the auditors read as evidence of a missed weighing rather than a careless hand.\n`;
  let out = '';
  for (let i = 1; out.length < n; i += 1) out += block(i);
  return out;
};

const classify = (data) => {
  if (data === '[DONE]') return { kind: 'done' };
  let body;
  try { body = JSON.parse(data); } catch { return { kind: 'other' }; }
  if (body.prompt_progress) return { kind: 'progress', body: body.prompt_progress };
  if (body.usage) return { kind: 'usage', body: body.usage };
  const delta = body.choices?.[0]?.delta;
  const text = delta?.content ?? body.choices?.[0]?.text ?? '';
  if (typeof text === 'string' && text.length) return { kind: 'content', text };
  if (Array.isArray(delta?.tool_calls) && delta.tool_calls.length) return { kind: 'content', text: '(tool call)' };
  if (body.choices?.[0]?.finish_reason) return { kind: 'finish', reason: body.choices[0].finish_reason };
  return { kind: 'keepalive' };
};

const probe = async (index) => {
  const t0 = Date.now();
  const at = () => Date.now() - t0;
  const tail = WITH_TOOLS
    ? `Read note 7 from the depot ledger: call the read_note tool with index 7.`
    : `Probe ${index}: answer with the single word READY.`;
  const body = {
    model: MODEL,
    messages: [{ role: 'system', content: filler(CHARS) }, { role: 'user', content: tail }],
    stream: true,
    max_tokens: 48,
    temperature: 0,
    return_progress: true,
    stream_options: { include_usage: true },
    ...(WITH_TOOLS ? { tools: TOOLS } : {}),
  };

  const sessionID = `probe-${index}`;
  const metadata = {
    requestID: `probe-${index}`, sessionKey: key('session', sessionID), providerID: 'splash',
    endpointKey: key('endpoint', BASE), modelKey: key('model', MODEL), kind: 'primary',
  };

  const storeWrites = [];
  const store = {
    update(entry, ttl) { storeWrites.push({ at: at(), ttl, entry }); },
    remove(id) { storeWrites.push({ at: at(), removed: id }); },
    flush() {},
  };

  // Gauge's own poller, at Gauge's own interval, against the live engine.
  const stopPoller = createLivePoller({ origin: BASE, headers, model: MODEL, store, metadata, intervalMs: TICK_MS });

  // Raw polls: the shapes Gauge's parser is handed, at a faster rate.
  const raw = [];
  let polling = true;
  const poll = async () => {
    while (polling) {
      const started = at();
      let stats = null, status = null;
      try {
        const r = await fetch(`${BASE}/admin/api/stats`, { headers: { Authorization: headers.Authorization }, signal: AbortSignal.timeout(2000) });
        stats = { code: r.status, body: r.ok ? await r.json() : null };
      } catch (e) { stats = { code: String(e?.name) }; }
      try {
        const r = await fetch(`${BASE}/api/status`, { headers: { Authorization: headers.Authorization }, signal: AbortSignal.timeout(2000) });
        status = { code: r.status, body: r.ok ? await r.json() : null };
      } catch (e) { status = { code: String(e?.name) }; }
      const models = Array.isArray(stats?.body?.active_models?.models) ? stats.body.active_models.models : null;
      const rows = parseOmlxRows(stats?.body);
      const counters = parseOmlxStatus(status?.body);
      raw.push({
        at: started,
        code: stats?.code,
        models: models === null ? null : models.length,
        active: status?.body?.active_requests ?? null,
        totalCompletion: status?.body?.total_completion_tokens ?? null,
        rows: rows === null ? null : rows.map((row) => row.phase === 'prefill'
          ? { phase: 'prefill', processed: row.processed, total: row.total, elapsed: row.elapsed, requestId: row.requestId }
          : { phase: 'generate', tokens: row.tokens, tps: row.tps, requestId: row.requestId }),
        counterTokens: counters?.tokens ?? null,
        wait: status?.body?.waiting_requests ?? null,
      });
      await new Promise((resolve) => setTimeout(resolve, POLL_MS));
    }
  };
  const poller = poll();

  const started = at();
  const response = await fetch(`${BASE}/v1/chat/completions`, {
    method: 'POST', headers, body: JSON.stringify(body), signal: AbortSignal.timeout(180_000),
  });
  const headersAt = at(); const engineRequestID = omlxRequestID(response);
  const wrapped = observeStream(response, {
    metadata, store,
    live: { origin: BASE, headers, model: MODEL, engineRequestID },
  });
  const reader = wrapped.body.getReader();
  let buffer = '';
  const frames = [];
  const usage = { frames: 0, firstContent: null, lastContent: null, progress: [], usageBody: null, other: 0, done: null };
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += new TextDecoder().decode(value, { stream: true });
    let cut;
    while ((cut = buffer.indexOf('\n\n')) >= 0) {
      const chunk = buffer.slice(0, cut); buffer = buffer.slice(cut + 2);
      for (const line of chunk.split('\n')) {
        if (!line.startsWith('data:')) continue;
        const data = line.slice(5).replace(/^ /, '');
        const kind = classify(data);
        if (kind.kind === 'progress') usage.progress.push({ at: at(), ...kind.body });
        else if (kind.kind === 'usage') usage.usageBody = kind.body;
        else if (kind.kind === 'content') { usage.frames += 1; if (usage.firstContent === null) usage.firstContent = at(); usage.lastContent = at(); }
        else if (kind.kind === 'done') usage.done = at();
        else usage.other += 1;
      }
    }
  }
  const ended = at();
  polling = false; await poller; stopPoller();

  const ticks = raw;
  const prefillTicks = ticks.filter((t) => t.rows?.some((r) => r.phase === 'prefill'));
  const generateTicks = ticks.filter((t) => t.rows?.some((r) => r.phase === 'generate'));
  const multiRow = ticks.filter((t) => (t.rows?.length ?? 0) > 1); const oursTicks = ticks.filter((t) => t.rows?.some((r) => r.requestId === engineRequestID)); const maxActive = Math.max(0, ...ticks.map((t) => t.active ?? 0));
  const progressWrites = storeWrites.filter((w) => w.entry && w.entry.total !== undefined);
  const liveWrites = storeWrites.filter((w) => w.entry?.kind === 'live');
  const doneWrites = storeWrites.filter((w) => w.entry?.done);
  // Feed what the poller wrote through Gauge's receipt ledger, as `progressEntries`
  // would have: the same `noteRead` a page's reading or the prefill claim runs.
  for (const w of progressWrites) {
    noteRead({
      sessionKey: metadata.sessionKey, kind: 'primary', total: w.entry.total, cache: w.entry.cache,
      processed: w.entry.processed, timeMs: w.entry.timeMs, observedAt: t0 + w.at,
    });
  }
  const readMs = takeReadMs([sessionID]);
  const parsedUsage = parseUsage(usage.usageBody);
  const parsedTimings = parseTimings(usage.usageBody?.timings);

  console.log(`\n=== probe ${index} ===`);
  console.log(`request: +${started}ms sent, headers +${headersAt}ms, first content +${usage.firstContent}ms, [DONE] +${usage.done}ms, closed +${ended}ms`);
  console.log(`oMLX usage chunk: ${usage.usageBody ? JSON.stringify(usage.usageBody) : 'none'}`);
  console.log(`Gauge parses usage -> ${JSON.stringify(parsedUsage)}  timings -> ${JSON.stringify(parsedTimings)}`);
  console.log(`frames: content ${usage.frames}  progress ${usage.progress.length}  other ${usage.other}`);
  if (usage.progress.length) {
    const f = usage.progress[0], l = usage.progress[usage.progress.length - 1];
    console.log(`progress frames: first +${f.at}ms {total:${f.total}, cache:${f.cache}, processed:${f.processed}, time_ms:${f.time_ms}}`);
    console.log(`                 last  +${l.at}ms {total:${l.total}, cache:${l.cache}, processed:${l.processed}, time_ms:${l.time_ms}}`);
    console.log(`                 processed series: ${usage.progress.map((p) => p.processed).join(' ')}`);
    console.log(`                 time_ms series:   ${usage.progress.map((p) => p.time_ms).join(' ')}`);
  }
  console.log(`poll ticks: ${ticks.length}  prefill ticks ${prefillTicks.length}  generating ticks ${generateTicks.length}  ticks with >1 row ${multiRow.length}  ticks carrying this request's own row ${oursTicks.length}  requests in flight (max) ${maxActive}`);
  const show = (t) => `${t.at}ms code=${t.code} active=${t.active} rows=${t.rows === null ? 'null' : t.rows.map((r) => r.phase === 'prefill' ? `pre ${r.processed}/${r.total}@${r.elapsed}s` : `gen ${r.tokens}@${r.tps}`).join(' + ')}`;
  const pick = [0, 1, 2, 3, 4, Math.floor(ticks.length / 2), ticks.length - 5, ticks.length - 4, ticks.length - 3, ticks.length - 2, ticks.length - 1]
    .filter((i, seen, arr) => i >= 0 && i < ticks.length && arr.indexOf(i) === seen);
  for (const i of pick) console.log(`   ${show(ticks[i])}`);
  console.log(`Gauge's poller wrote: progress ${progressWrites.length}  live-rate ${liveWrites.length}  done ${doneWrites.length}`);
  if (progressWrites.length) {
    const f = progressWrites[0], l = progressWrites[progressWrites.length - 1];
    console.log(`   progress writes: first +${f.at}ms ${JSON.stringify({ total: f.entry.total, cache: f.entry.cache, processed: f.entry.processed, timeMs: f.entry.timeMs })}`);
    console.log(`                    last  +${l.at}ms ${JSON.stringify({ total: l.entry.total, cache: l.entry.cache, processed: l.entry.processed, timeMs: l.entry.timeMs })}`);
  }
  if (liveWrites.length) console.log(`   live writes: ${liveWrites.map((w) => `+${w.at}ms ${w.entry.tps}tok/s ${w.entry.tokens}t`).join(', ')}`);
  if (doneWrites.length) console.log(`   done write: ${JSON.stringify(doneWrites[0].entry.done)}`);
  console.log(`readMs from Gauge's ledger (noteRead+takeReadMs): ${readMs}`);
  console.log(`MATCH oMLX vs Gauge: gen tps ${parsedUsage?.tps ?? '-'} vs done ${doneWrites[0]?.entry.done?.tps ?? '-'}  prompt ms ${parsedUsage?.prefillMs ?? '-'} vs readMs ${readMs}  gen tokens ${parsedUsage?.tokens ?? '-'} vs done ${doneWrites[0]?.entry.done?.tokens ?? '-'}`);
  return { index, usage, ticks, progressWrites, liveWrites, doneWrites, readMs, parsedUsage, engineRequestID, oursTicks: oursTicks.length, multiRow: multiRow.length, maxActive };
}

const engine = await resolveEngine(BASE, headers, MODEL);
console.log(`engine resolveEngine() finds: ${JSON.stringify(engine)}  oMLX key matches OpenChamber's provider key: ${sameKeyAsOpenChamber}`);
const results = [];
for (let i = 1; i <= PROBES; i += 1) {
  try { results.push(await probe(i)); } catch (error) { console.log(`probe ${i} failed: ${error?.message}`); }
  await new Promise((resolve) => setTimeout(resolve, 1_500));
}
console.log('\n=== summary ===');
for (const r of results) {
  const u = r.usage.usageBody ?? {};
  console.log(`probe ${r.index}: prompt ${u.prompt_tokens ?? '?'} (cached ${u.prompt_tokens_details?.cached_tokens ?? '?'}) out ${u.completion_tokens ?? '?'}`
    + ` | oMLX gen ${u.generation_tokens_per_second ?? '?'} tok/s over ${u.generation_duration ?? '?'}s, prefill ${u.prompt_tokens_per_second ?? '?'} tok/s, ttft ${u.time_to_first_token ?? '?'}`
    + ` | Gauge progressWrites ${r.progressWrites.length} liveWrites ${r.liveWrites.length} done ${r.doneWrites.length} readMs ${r.readMs}`
    + ` | Gauge's figure ${r.parsedUsage ? `${r.parsedUsage.tps} tok/s` : 'none'}`
    + ` | card: ticks ${r.ticks.length}, >1 row ${r.multiRow}, carrying this request ${r.oursTicks}, in flight max ${r.maxActive}, id ${r.engineRequestID ?? 'none'}`);
}
