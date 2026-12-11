// Dev probe (reads only): what Gauge's engine lookup costs while the engine is busy,
// and whether the engine names the request Gauge is watching.
//   bun scripts/omlx-cause-probe.mjs
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { resolveEngine, parseOmlxRows } from '../bridge/opencode/live.js';

const BASE = 'http://127.0.0.1:18181';
const MODEL = process.env.PROBE_MODEL || 'ISTA-DASLab/Qwen3.8-Flash-Next-GSQ-RCO-GGUF';
const key = JSON.parse(fs.readFileSync(path.join(os.homedir(), '.omlx', 'settings.json'), 'utf8')).auth.api_key;
const headers = { Authorization: `Bearer ${key}`, 'content-type': 'application/json' };

const resolveTiming = async (label) => {
  const times = [];
  for (let i = 0; i < 3; i += 1) {
    const t = Date.now();
    const found = await resolveEngine(BASE, headers, MODEL, { timeoutMs: 5_000 });
    times.push(`${Date.now() - t}ms/${found?.kind ?? 'null'}`);
  }
  console.log(`resolveEngine ${label}: ${times.join('  ')}`);
};

await resolveTiming('idle');

const block = (i) => `Item ${i}. The depot at Ashcombe lists wagons by axle load, and the clerk keeps the ledger in three columns: arrivals, departures and the weight that left on the scale. Note ${i} records the difference between the two, read by the auditors as a missed weighing rather than a careless hand.\n`;
let filler = '';
for (let i = 1; filler.length < 60_000; i += 1) filler += block(i);

const t0 = Date.now();
const response = await fetch(`${BASE}/v1/chat/completions`, {
  method: 'POST', headers, signal: AbortSignal.timeout(180_000),
  body: JSON.stringify({
    model: MODEL,
    messages: [{ role: 'system', content: filler }, { role: 'user', content: 'Answer with the single word READY.' }],
    stream: true, max_tokens: 24, temperature: 0, return_progress: true,
    stream_options: { include_usage: true },
  }),
});
const headerNames = [...response.headers.keys()];
const requestId = response.headers.get('x-omlx-request-id');
console.log(`(+${Date.now() - t0}ms) response headers arrive; x-omlx-request-id = ${requestId === null ? 'ABSENT' : requestId}`);
console.log('  header names:', headerNames.join(', '));

const reader = response.body.getReader();
let consumed = 0;
const drain = (async () => { while (true) { const { value, done } = await reader.read(); if (done) break; consumed += value.byteLength; } })();

// The engine is now mid-prefill: ask Gauge's questions and time them.
await new Promise((r) => setTimeout(r, 1_200));
await resolveTiming('mid-prefill');
for (let i = 0; i < 4; i += 1) {
  const t = Date.now();
  const r = await fetch(`${BASE}/admin/api/stats`, { headers: { Authorization: headers.Authorization }, signal: AbortSignal.timeout(8_000) });
  const body = await r.json();
  const rows = parseOmlxRows(body);
  const models = body?.active_models?.models ?? [];
  console.log(`(+${Date.now() - t0}ms) admin/stats ${r.status} in ${Date.now() - t}ms`);
  console.log(`   active_requests=${body?.active_models?.total_active_requests} per model: ${models.map((m) => `${m.id}:pre ${(m.prefilling ?? []).length}/gen ${(m.generating ?? []).length}`).join(' | ')}`);
  console.log(`   rows Gauge parses (${rows?.length}): ${JSON.stringify(rows?.map((row) => row.phase === 'prefill'
    ? { phase: 'prefill', processed: row.processed, total: row.total, elapsed: Math.round(row.elapsed * 100) / 100 }
    : { phase: 'generate', tokens: row.tokens, tps: row.tps }))}`);
  const raw = models.flatMap((m) => [...(m.prefilling ?? []), ...(m.generating ?? [])]);
  console.log(`   row ids: ${raw.map((row) => row.request_id).join(', ')}  (this reply: ${requestId})`);
  await new Promise((r) => setTimeout(r, 900));
}
await drain;
console.log(`stream closed after ${Date.now() - t0}ms, ${consumed} bytes`);
