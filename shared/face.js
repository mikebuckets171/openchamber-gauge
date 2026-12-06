// Live output and the last completed step have different clocks. Keep the
// headline on Token Meter's live sample and Gauge's extra readings one tap away.
import css from './face.css' with { type: 'text' };
import { FACE_COPY, streamNotice } from './face-copy.js';
import { mountClock } from './face-clock.js';
import { mountCells, paintCells } from './cells.js';
import { easeToward } from './chart.js';
import { doingWords, promptProgress } from './live-line.js';
import { el } from './dom.js';
import { sameModelId } from './models.ts';
import { reducedMotion } from './readings.js';
import { biggestSlice, readSplit, SLICES, sliceMs } from './receipt.ts';
import { compact, moneyValue, percent } from './summary.js';

const dash = '—';
const rate = value => Number.isFinite(value) ? (value === 0 ? '0' : value.toFixed(value >= 100 ? 0 : 1)) : dash;
const gib = value => Number.isFinite(value) ? `${(value / 2 ** 30).toFixed(1)} GiB` : dash;
const width = share => `${100 * Math.max(0, Math.min(1, share || 0))}%`;
const time = ms => {
  if (!Number.isFinite(ms)) return dash;
  const secs = Math.round(ms / 1000);
  if (secs < 60) return `${ms < 10000 ? (ms / 1000).toFixed(1) : secs}s`;
  if (secs < 3600) return `${Math.floor(secs / 60)}m${secs % 60 ? ` ${secs % 60}s` : ''}`;
  return `${Math.floor(secs / 3600)}h ${Math.floor(secs % 3600 / 60)}m`;
};
const text = (node, value) => { if (node.textContent !== value) node.textContent = value; };

// One frame per surface; the shadow keeps the rail's grid and chart rules out
// of the original Work Status face. Host type, size and theme still inherit.
export function mountFace(element, { onWindow, totals = false, expandedClock } = {}) {
  const shadow = element.attachShadow({ mode: 'open' });
  const root = el('div');
  root.id = 'root';
  root.innerHTML = `
    <button type="button" class="hero" aria-expanded="false" aria-controls="facts">
      <span class="dot idle" aria-hidden="true"></span>
      <span class="measure"><span class="value">—</span><span class="unit" hidden></span><span class="cap" hidden></span></span>
      <span class="state"></span><span class="chev" aria-hidden="true"></span>
    </button>
    <div class="notice-slot"><div class="notice" hidden></div></div>
    <div class="band" data-view="none">
      <div class="rule" hidden aria-hidden="true"><i class="fill"></i></div>
      <button type="button" class="sparkrow tight" disabled>
        <svg aria-hidden="true" preserveAspectRatio="none" data-chart="clock">
          <defs><linearGradient id="gauge-spark-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" class="spark-fill-top"/><stop offset="1" class="spark-fill-floor"/>
          </linearGradient></defs>
          <path class="spark-area"/><path class="spark-line" fill="none" stroke-width="1.5" stroke-linejoin="round"/>
          <path class="prompt-marks" fill="none" stroke-width="2"/>
        </svg>
        <span class="win" aria-hidden="true"></span>
      </button>
    </div>
    <div class="rows" id="facts" role="group"></div>`;
  shadow.append(el('style', '', css), root);
  const find = selector => root.querySelector(selector);
  const hero = find('.hero'), dot = find('.dot'), digits = find('.value'), unit = find('.unit');
  const cap = find('.cap'), state = find('.state'), notice = find('.notice'), noticeSlot = find('.notice-slot');
  const band = find('.band'), rule = find('.rule'), fill = find('.rule .fill');
  const spark = find('.sparkrow'), clock = mountClock(spark, onWindow);
  const rows = find('.rows');
  const facts = new Map();
  let copy = FACE_COPY.en;
  let unfolded = false, openKey = null, first = true;
  let current = null, message = '', activity = '', activityNode = null;
  let labelMotion = null, capMotion = null, receiptMotion = null;
  let shown = null, target = null, stamp = 0, frame = null;
  let priorBusy = false, priorEnd = null;
  const canMove = () => !first && !document.hidden && !reducedMotion.matches;

  function fold() {
    const mac = current?.gauge?.mac;
    const alarm = mac?.pressure === 'warning' || mac?.pressure === 'critical';
    let order = 0;
    hero.setAttribute('aria-expanded', String(unfolded));
    for (const [key, fact] of facts) {
      let visible = unfolded;
      if (key === 'memory') visible = current?.gauge?.macSupported !== false && (unfolded || alarm);
      if (key === 'tree') visible = unfolded && current?.subagents?.running > 0;
      if (!visible && openKey === key) openKey = null;
      const open = visible && openKey === key;
      fact.row.hidden = !visible;
      fact.row.inert = !visible;
      if (visible) fact.row.style.setProperty('--row-delay', `${Math.min(order++, 3) * 40}ms`);
      fact.row.classList.toggle('open', open);
      fact.button.setAttribute('aria-expanded', String(open));
      fact.detail.inert = !open;
    }
  }
  hero.addEventListener('click', () => {
    unfolded = !unfolded;
    if (!unfolded) openKey = null;
    fold();
  });
  function fact(key) {
    const row = el('div', 'row');
    row.dataset.fact = key;
    row.innerHTML = `<button type="button" class="line" aria-expanded="false" aria-controls="detail-${key}">
      <span class="k"></span><span class="v"></span></button><div class="det"><div class="in" id="detail-${key}"></div></div>`;
    const button = row.querySelector('button');
    const view = { row, button, label: row.querySelector('.k'), value: row.querySelector('.v'), detail: row.querySelector('.in') };
    button.addEventListener('click', () => { openKey = openKey === key ? null : key; fold(); });
    facts.set(key, view);
    rows.append(row);
    return view;
  }
  function item(parent) {
    const line = el('div', 'item');
    const label = el('span', 'k'), value = el('span', 'v');
    line.append(label, value);
    parent.append(line);
    return (key, reading, hidden = false) => {
      line.hidden = hidden;
      text(label, copy[key]);
      text(value, reading);
    };
  }
  function meters(parent, count) {
    const wrap = el('div', 'meters');
    const fills = Array.from({ length: count }, () => {
      const bar = el('div', 'meter'), fill = el('i', 'fill');
      bar.append(fill);
      wrap.append(bar);
      return fill;
    });
    parent.append(wrap);
    return fills;
  }
  const reply = fact('reply'), tree = fact('tree'), model = fact('model'), memory = fact('memory');
  const receipt = el('div', 'segs'), splitText = el('div', 'sub');
  const segments = SLICES.map(key => el('i', `seg ${key}`));
  receipt.append(...segments);
  reply.detail.append(receipt, splitText);
  const mostly = item(reply.detail), average = item(reply.detail), firstWord = item(reply.detail), measured = item(reply.detail);
  const billed = item(model.detail), list = item(model.detail), hit = item(model.detail);
  const [stepCache, totalCache] = meters(model.detail, 2);
  const engine = item(model.detail), fullName = el('div', 'sub id');
  model.detail.append(fullName);
  const usage = totals ? el('div', 'totals-grid') : null;
  if (usage) {
    usage.setAttribute('role', 'group');
    rows.after(usage);
  }
  const cells = usage && mountCells(usage);
  const [capacity] = meters(memory.detail, 1);
  const totalMemory = item(memory.detail), swap = item(memory.detail), pressure = item(memory.detail);
  let treeKey = '';

  function paintFacts(data) {
    const gauge = data?.gauge, turn = gauge?.lastTurn, split = readSplit(turn?.split);
    const busy = Boolean(data?.turn?.active || data?.status === 'streaming' || data?.status === 'tool');
    const ask = turn?.askMs >= 1000 ? turn.askMs : 0;
    const main = split ? biggestSlice(split) : null;
    const mostWasAsk = ask > 0 && (!main || ask > sliceMs(split, main));
    text(reply.label, copy.took);
    text(reply.value, split ? time(split.totalMs + (mostWasAsk ? ask : 0)) : dash);
    const slices = SLICES.filter(key => split && sliceMs(split, key) >= 50).map(key => `${time(sliceMs(split, key))} ${copy[key]}`);
    if (ask) slices.push(`${time(ask)} ${copy.askYou}`);
    text(splitText, slices.join(' · '));
    receipt.hidden = !split;
    segments.forEach((seg, i) => { seg.style.width = width(split ? sliceMs(split, SLICES[i]) / split.totalMs : 0); });
    if (!busy && turn?.endedAt && turn.endedAt !== priorEnd && priorBusy && canMove()) {
      receiptMotion?.cancel();
      receiptMotion = receipt.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: 200, easing: 'ease-out' });
    }
    priorEnd = turn?.endedAt;
    priorBusy = busy;
    mostly('mostly', mostWasAsk ? copy.askYou : main ? copy[main] : dash);
    const avg = turn?.tokensPerSecond;
    average('speed', Number.isFinite(avg) ? `${rate(avg)} ${copy.unit} · ${turn.source === 'estimate' ? copy.estimated : copy.measured}` : dash);
    firstWord('firstWord', time(busy ? data.live?.ttftMs : turn?.ttftMs ?? data?.live?.ttftMs));
    const exact = gauge?.engineTps;
    measured('engineSpeed', `${rate(exact)} ${copy.unit}`, !(exact > 0));

    const chat = gauge?.chatModel, loaded = gauge?.model, cost = data?.cost;
    text(model.label, copy.model);
    text(model.value, chat?.name || dash);
    text(fullName, chat?.id || '');
    const same = chat && loaded && sameModelId(chat.id, loaded.id);
    const local = [same ? copy.thisModel : loaded?.name, loaded?.quant].filter(Boolean).join(' · ');
    model.button.title = [chat?.id, loaded && `${copy.engineHolds}: ${local}`].filter(Boolean).join(' · ');
    engine('engineHolds', local || dash);
    billed('cost', moneyValue(cost?.billed?.total));
    const listed = cost?.mode === 'api' && Number.isFinite(cost.total) && (cost.coverage > 0 || !cost.lowerBound);
    list('listValue', listed ? `${cost.lowerBound ? '≥ ' : ''}${moneyValue(cost.total)}` : data?.totals?.steps ? copy.noPrice : dash);
    const last = data?.live?.lastStep;
    // The meter's step.total is fresh input plus generated tokens. Cache reads
    // and writes are separate, exactly as they are in its session denominator.
    const prompt = last && (last.total - last.tokens + last.cacheRead + last.cacheWrite);
    const stepHit = prompt > 0 ? last.cacheRead / prompt : null;
    const allHit = data?.totals?.prompt > 0 ? data.totals.cacheHitRate : null;
    hit('cacheHit', allHit === null ? dash : `${stepHit === null ? dash : percent(stepHit, 1)} ${copy.step} · ${percent(allHit, 1)} ${copy.total}`);
    stepCache.style.width = width(stepHit);
    totalCache.style.width = width(allHit);
    if (usage) {
      usage.hidden = !data?.totals;
      if (!usage.hidden) paintCells(cells, data);
    }

    const mac = gauge?.mac;
    text(memory.label, copy.memory);
    const alarm = ['warning', 'critical'].includes(mac?.pressure);
    text(memory.value, `${gib(mac?.usedBytes)}${alarm ? ` · ${copy[mac.pressure]}` : ''}`);
    memory.row.classList.toggle('warning', mac?.pressure === 'warning');
    memory.row.classList.toggle('critical', mac?.pressure === 'critical');
    totalMemory('totalMemory', gib(mac?.totalBytes));
    swap('swap', gib(mac?.swapUsedBytes));
    pressure('pressure', copy[mac?.pressure] ?? dash);
    capacity.style.width = width(mac?.totalBytes > 0 ? mac.usedBytes / mac.totalBytes : 0);

    const members = data?.subagents?.active ?? [];
    text(tree.label, copy.tree);
    text(tree.value, String(data?.subagents?.running ?? 0));
    const lines = members.map((m, i) => [m.title || `${copy.subagent} ${i + 1}`, `${rate(m.tps)} ${copy.unit}`,
      Number.isFinite(m.generated) && `${compact(m.generated)} ${copy.tokens}`].filter(Boolean).join(' · '));
    if (data?.subagents?.running > members.length) lines.push(`+${data.subagents.running - members.length}`);
    const key = JSON.stringify(lines);
    if (key !== treeKey) { treeKey = key; tree.detail.replaceChildren(...lines.map(line => el('div', 'sub', line))); }
    fold();
  }

  function animateText(node, from, to) {
    return canMove() ? node.animate([{ opacity: from }, { opacity: to }], { duration: 200, easing: 'ease-out' }) : null;
  }
  function present(key, words, long = false) {
    const previous = activityNode;
    if (!words && !previous && labelMotion) return;
    if (words && !long) {
      state.hidden = false;
      text(state, words);
      long = state.scrollWidth > state.clientWidth + 1;
    }
    const next = words ? long ? notice : state : null;
    if (next === notice) { state.hidden = true; text(state, ''); }
    notice.hidden = next !== notice;
    text(notice, long ? words : '');
    noticeSlot.style.height = `${long ? notice.offsetHeight : 0}px`;
    if (activity === key && previous === next) return;
    activity = key;
    activityNode = next;
    labelMotion?.cancel();
    labelMotion = null;
    if (!next && previous === state && canMove()) {
      state.setAttribute('aria-hidden', 'true');
      labelMotion = animateText(state, 1, 0);
      labelMotion.onfinish = () => { if (!activityNode) { state.hidden = true; text(state, ''); labelMotion = null; } };
    } else {
      state.hidden = next !== state;
      state.removeAttribute('aria-hidden');
      if (next !== state) text(state, '');
      if (next) labelMotion = animateText(next, 0, 1);
    }
  }

  function tick(now) {
    frame = null;
    if (document.hidden) return;
    if (shown !== target) {
      shown = canMove() ? easeToward(shown, target, Math.min(250, now - stamp), 140, .05) : target;
      text(digits, rate(shown));
    }
    stamp = now;
    clock.paint(now);
    if (canMove() && (shown !== target || (!spark.disabled && clockRunning()))) frame = requestAnimationFrame(tick);
  }
  let scrollUntil = 0;
  const clockRunning = () => performance.now() < scrollUntil;

  function render(data, failure = '') {
    current = data;
    message = failure;
    const status = data?.status, local = data?.gauge, last = data?.live?.lastStep;
    const writing = status === 'streaming', idle = status === 'idle';
    const waiting = status?.startsWith('waiting-');
    const prompt = !waiting && local?.prompt?.total > 0 ? local.prompt : null;
    const job = idle && !prompt ? local?.render : null;
    // What the chat is doing now, from the service: a compaction or a running tool.
    const doing = data?.doing ?? null;
    const compacting = !waiting && doing?.kind === 'compaction';
    const reading = prompt ? promptProgress(prompt) : null;
    const prior = local?.engineTps ?? last?.tps;
    const unavailable = streamNotice(data?.stream, copy);
    target = null;
    if (!unavailable && Number.isFinite(data?.live?.tps)) target = writing ? Math.max(0, data.live.tps) : 0;
    if (!canMove() || shown === null || target === null || (prompt && target === 0)) shown = target;
    text(digits, rate(shown));
    text(unit, copy.unit);
    unit.hidden = target === null;
    digits.classList.toggle('stale', !writing || !(target > 0));
    const caption = target === null ? '' : copy.now;
    if (cap.textContent !== caption) {
      text(cap, caption);
      cap.hidden = !caption;
      capMotion?.cancel();
      capMotion = caption ? animateText(cap, 0, 1) : null;
    }
    dot.className = `dot ${unavailable || waiting || status === 'failed' ? 'wait' : writing || status === 'tool' || compacting || doing?.kind === 'tool' ? 'live' : 'idle'}`;
    let phase = status, words = '', share = null;
    if (!data) { phase = 'notice'; words = failure || copy.connecting; }
    else if (unavailable && !prompt && !job) { phase = 'connection'; words = unavailable; }
    else if (waiting) words = status === 'waiting-question' ? copy.waitingQuestion : copy.waitingPermission;
    else if (compacting) {
      // "Compacting · 40s" from start to end. A prompt reading under way fills the bar.
      phase = 'compaction';
      words = doingWords(doing, copy);
      share = reading ? reading.share : null;
    } else if (prompt) {
      phase = prompt.kind;
      share = reading.share;
      words = `${phase === 'compaction' ? copy.compacting : copy.reading} ${percent(share)}`;
      if (reading.leftMs !== null) words += ` · ${time(reading.leftMs)} ${copy.left}`;
    } else if (doing?.kind === 'tool') {
      phase = 'tool';
      words = doingWords(doing, copy);
    } else if (status === 'tool') words = copy.toolRunning;
    else if (status === 'failed') words = copy.failed;
    else if (job) {
      phase = 'render';
      const step = job.step;
      if (step?.max > 0) share = step.value / step.max;
      words = [step ? `${copy.render} ${step.value} / ${step.max}` : copy.render,
        job.state !== 'queued' && job.startedAt && time(data.generatedAt - job.startedAt),
        job.queued > 0 && `${job.queued} ${copy.queued}`].filter(Boolean).join(' · ');
    } else if (Number.isFinite(prior)) {
      // The full rail graph already prints the measured step with its source.
      if (!expandedClock?.open) words = `${copy.lastStep} ${rate(prior)} ${copy.unit}`;
    } else if (idle) {
      if (last) words = copy.tooShort;
      else words = local?.lastTurn || data.totals?.steps ? copy.lastReply : copy.noReplyYet;
    }
    present(phase, words, Boolean(failure));
    const history = data && (data.series?.v?.length || last || local?.lastTurn || writing);
    const progress = share !== null && !(prompt && target > 0);
    // Opening Output history in the rail enlarges the clock. Keep the prompt
    // track, but don't draw a second output graph above the one being inspected.
    const view = progress ? 'progress' : history && !waiting && !expandedClock?.open ? 'curve' : 'none';
    band.dataset.view = view;
    spark.disabled = view !== 'curve';
    spark.classList.toggle('tight', spark.disabled);
    rule.hidden = !progress;
    fill.style.width = width(share);
    clock.update(data, copy);
    paintFacts(data);
    if (data && first) { root.getBoundingClientRect(); root.removeAttribute('data-still'); first = false; }
    const saved = data?.recording;
    scrollUntil = data?.series?.v?.length && !(saved?.state === 'saved' && data.generatedAt - saved.endedAt >= 60000)
      ? performance.now() + 1500 : 0;
    if (frame === null && canMove() && (target !== shown || (!spark.disabled && clockRunning()))) {
      stamp = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }

  function reset() {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    first = true;
    root.setAttribute('data-still', '');
    for (const motion of [labelMotion, capMotion, receiptMotion]) motion?.cancel();
    labelMotion = capMotion = receiptMotion = null;
    openKey = activityNode = priorEnd = target = shown = null;
    activity = '';
    unfolded = priorBusy = false;
    clock.reset();
    render(null);
  }
  function configure(ctx) {
    copy = ctx.locale?.toLowerCase().startsWith('zh') ? FACE_COPY.zh : FACE_COPY.en;
    element.lang = copy === FACE_COPY.zh ? 'zh' : 'en';
    element.dataset.pointer = ctx.device?.pointer ?? '';
    hero.title = copy.facts;
    rows.setAttribute('aria-label', copy.facts);
    usage?.setAttribute('aria-label', copy.sessionTotals);
    render(current, message);
  }
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) {
      for (const motion of [labelMotion, capMotion, receiptMotion]) motion?.cancel();
      labelMotion = null;
      state.hidden = activityNode !== state;
    }
    render(current, message);
  });
  let layoutWidth = -1;
  new ResizeObserver(() => {
    if (element.clientWidth === layoutWidth) return;
    layoutWidth = element.clientWidth;
    requestAnimationFrame(() => render(current, message));
  }).observe(element);
  expandedClock?.addEventListener('toggle', () => render(current, message));
  reset();
  return { render, reset, configure, get seconds() { return clock.seconds; } };
}
