// Gauge's side of the meter. None of these readings are inputs to the output
// graph, its scale, the step chart, or the usage totals.
import { compact, duration, seconds } from './summary.js';
import { el } from './dom.js';
import css from './readings.css' with { type: 'text' };
import { SLICES, sliceMs, readSplit } from './receipt.ts';
import { sameModelId } from './models.ts';

const time = ms => ms < 60_000 ? seconds(ms) : duration(ms);
const gib = bytes => Number.isFinite(bytes) ? `${(bytes / 2 ** 30).toFixed(1)} GiB` : null;

function promptLabel(prompt) {
  if (!(prompt?.total > 0)) return '';
  const percent = Math.min(100, Math.max(0, Math.round(100 * prompt.processed / prompt.total)));
  return `${prompt.kind === 'compaction' ? 'Compacting' : 'Reading prompt'} · ${percent}%`;
}

export const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// The progress track shares the caption's width, never the output chart's
// axis. Fade only on a change of activity, not on each percentage or poll.
export function mountActivity(caption, track, engineCaption = caption) {
  const fill = el('i');
  track.append(fill);
  let previous = null;
  let handoff = null;
  reducedMotion.addEventListener('change', () => { if (reducedMotion.matches) handoff?.cancel(); });
  return data => {
    const prompt = data?.gauge?.prompt;
    const job = data?.gauge?.render;
    const reading = promptLabel(prompt);
    const render = job && data.status === 'idle' && !reading;
    const text = reading || (render ? `ComfyUI · ${renderText(job, data.generatedAt)}` : '');
    let phase = data?.status ?? null;
    if (reading) phase = prompt.kind;
    else if (render) phase = 'render';
    else if (phase === 'idle' && data.gauge?.engineTps > 0) phase = 'engine';
    let share = null;
    if (reading) share = prompt.processed / prompt.total;
    else if (render && job.step?.max > 0) share = job.step.value / job.step.max;
    track.dataset.visible = String(share !== null);
    if (share !== null) fill.style.transform = `scaleX(${Math.min(1, Math.max(0, share))})`;
    if (phase !== previous) {
      handoff?.cancel();
      if (phase && previous && !reducedMotion.matches) {
        const target = phase === 'engine' ? engineCaption : caption;
        handoff = target.animate([{ opacity: 0.2 }, { opacity: 1 }], { duration: 200, easing: 'cubic-bezier(.2,.7,.2,1)' });
      }
      previous = phase;
    }
    return text;
  };
}

// A recently finished reply settles at zero. Once it would have scrolled out
// of the fine series, use its end as the right edge for every zoom level.
export function replayEnd(recording, now) {
  return recording?.state === 'saved' && recording.endedAt > 0 && now - recording.endedAt >= 60_000
    ? recording.endedAt : null;
}

// The grey strip marks *time* spent on the prompt. Its height has no rate
// meaning and never affects the output axis, even when a subagent is writing.
export function drawPromptBands(node, bands, from, until, width) {
  const parts = [];
  for (const [start, end] of bands ?? []) {
    if (end <= from || start >= until) continue;
    const x = t => ((t - from) * width / (until - from)).toFixed(1);
    parts.push(`M${x(Math.max(from, start))},2H${x(Math.min(until, end))}`);
  }
  const d = parts.join(' ');
  if (node.getAttribute('d') !== d) node.setAttribute('d', d);
}

function renderText(job, now) {
  if (job.state === 'queued') return `${job.queued} queued`;
  const elapsed = job.startedAt ? duration(now - job.startedAt) : '';
  return [job.step ? `Step ${job.step.value} / ${job.step.max}` : 'Running',
    elapsed, job.queued ? `${job.queued} queued` : ''].filter(Boolean).join(' · ');
}

export function mountReadings(element) {
  document.head.append(el('style', '', css));
  const summary = el('summary', '', 'Engine & machine');
  const list = el('dl');
  element.append(summary, list);
  const rows = new Map();
  const receipt = el('span', 'gauge-receipt');
  receipt.setAttribute('aria-hidden', 'true');
  const slices = SLICES.map(name => {
    const slice = el('i', name);
    receipt.append(slice);
    return slice;
  });
  const memory = el('span', 'gauge-capacity');
  const used = el('i');
  memory.setAttribute('aria-hidden', 'true');
  memory.append(used);

  function row(label, value, meter) {
    let pair = rows.get(label);
    if (!pair) {
      pair = [el('dt', '', label), el('dd'), el('span')];
      pair[1].append(pair[2]);
      if (meter) pair[1].append(meter);
      list.append(pair[0], pair[1]);
      rows.set(label, pair);
    }
    pair[0].hidden = pair[1].hidden = !value;
    if (value && pair[2].textContent !== value) pair[2].textContent = value;
  }

  return data => {
    const gauge = data?.gauge;
    const prompt = gauge?.prompt;
    const turn = gauge?.lastTurn;
    const split = readSplit(turn?.split);
    const mac = gauge?.mac;
    const job = gauge?.render;
    const loaded = gauge?.model;
    const engine = gauge?.engineTps;
    const pressure = mac?.pressure;
    const alert = pressure === 'warning' || pressure === 'critical';
    const label = alert ? `Engine & machine · memory ${pressure}` : 'Engine & machine';
    if (summary.textContent !== label) summary.textContent = label;
    summary.dataset.pressure = pressure ?? '';
    const remaining = prompt?.processed > 0 && prompt.timeMs > 0
      ? (prompt.total - prompt.processed) * prompt.timeMs / prompt.processed : 0;
    row('Prompt', prompt && `${compact(prompt.processed)} / ${compact(prompt.total)} tokens${remaining > 0 ? ` · ~${time(remaining)} left` : ''}`);
    row('Engine speed', engine > 0 ? `${engine.toFixed(1)} t/s · last ${data.live?.lastStep?.sub ? 'subagent ' : ''}step` : null);
    row('Last reply', split && [
      time(split.totalMs),
      ...[['reading', split.readMs], ['waiting', split.waitMs], ['writing', split.writeMs], ['tools', split.toolMs]]
        .filter(([, ms]) => ms > 0).map(([label, ms]) => `${time(ms)} ${label}`),
    ].join(' · '), receipt);
    if (split) SLICES.forEach((name, i) => { slices[i].style.width = `${sliceMs(split, name) * 100 / split.totalMs}%`; });
    row('Waiting on you', turn?.askMs > 0 && time(turn.askMs));
    const chat = gauge?.chatModel;
    const sameModel = chat && loaded && sameModelId(chat.id ?? chat.name ?? '', loaded.id ?? loaded.name ?? '');
    row('Chat model', chat && [chat.name, sameModel && loaded.quant].filter(Boolean).join(' · '));
    row('Loaded locally', !sameModel && loaded && [loaded.name, loaded.quant].filter(Boolean).join(' · '));
    row('Mac memory', mac && [
      [gib(mac.usedBytes), gib(mac.totalBytes)].filter(Boolean).join(' / '),
      pressure && `${pressure} pressure`, Number.isFinite(mac.swapUsedBytes) && `${gib(mac.swapUsedBytes)} swap`,
    ].filter(Boolean).join(' · '), memory);
    memory.hidden = !(Number.isFinite(mac?.usedBytes) && mac.totalBytes > 0);
    memory.dataset.pressure = pressure ?? '';
    if (!memory.hidden) used.style.transform = `scaleX(${Math.min(1, mac.usedBytes / mac.totalBytes)})`;
    row('ComfyUI', job && renderText(job, data.generatedAt));
    element.hidden = ![...rows.values()].some(([term]) => !term.hidden);
    if (!gauge) element.open = false;
  };
}
