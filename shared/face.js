// Live output and the last completed step have different clocks. Keep the
// headline on Token Meter's live sample and Gauge's extra readings one tap away.
// Keep the dial and counters in place through every phase. In Work Status the
// small graph and the full receipt open together on the same tap.
import css from './face.css' with { type: 'text' };
import instrument from './instrument.css' with { type: 'text' };
import { FACE_COPY, stepRateNote, streamNotice } from './face-copy.js';
import { mountClock } from './face-clock.js';
import { mountDial } from './instrument.js';
import { mountCells, paintCells } from './cells.js';
import { doingWords, promptProgress } from './live-line.js';
import { el } from './dom.js';
import { EASE_IN, EASE_ROLL, ROLL_MS, rise, rollText } from './motion.js';
import { sameModelId } from './models.ts';
import { motionChanges, reducedMotion, replayEnd, turnInProgress } from './readings.js';
import { biggestSlice, readSplit, SLICES, sliceMs } from './receipt.ts';
import { compact, duration, moneyValue, percent } from './summary.js';

const dash = '—';
const rate = value => Number.isFinite(value) ? (value === 0 ? '0' : value.toFixed(value >= 100 ? 0 : 1)) : dash;
const gib = value => Number.isFinite(value) ? `${(value / 2 ** 30).toFixed(1)} GiB` : dash;
const width = share => `${100 * Math.max(0, Math.min(1, share || 0))}%`;
const time = ms => {
  if (!Number.isFinite(ms)) return dash;
  const secs = Math.round(ms / 1000);
  if (secs < 60) return `${ms < 10000 ? (ms / 1000).toFixed(1) : secs}s`;
  if (secs < 3600) return `${Math.floor(secs / 60)}m${secs % 60 ? ` ${secs % 60}s` : ''}`;
  return duration(secs * 1000);
};
const text = (node, value) => { if (node.textContent !== value) node.textContent = value; };

// One frame per surface; the shadow keeps the rail's grid and chart rules out
// of the original Work Status face. Host type, size and theme still inherit.
export function mountFace(element, { onWindow, totals = false, expandedClock } = {}) {
  const shadow = element.attachShadow({ mode: 'open' });
  const root = el('div');
  root.id = 'root';
  root.innerHTML = `
    <button type="button" class="hero" aria-expanded="false" aria-controls="${totals ? 'clock ' : ''}facts">
      <span class="dial-face">
        <canvas class="dial" aria-hidden="true"></canvas>
        <span class="readout">
          <span class="nm"><span class="value">—</span></span>
          <span class="unit" hidden></span>
        </span>
      </span>
      <span class="state"></span>
    </button>
    ${totals ? '<div class="totals-grid" role="group" hidden></div>' : ''}
    <div class="slot clock-slot" id="clock" inert><div>
      <button type="button" class="sparkrow" disabled>
        <canvas class="trace" aria-hidden="true"></canvas>
        <span class="win" aria-hidden="true"></span>
      </button>
    </div></div>
    <div class="fold"><div class="rows" id="facts" role="group"></div></div>`;
  // The tokens live in their own file; the text loader cannot resolve a CSS
  // @import, so face.js injects the two files as the one stylesheet.
  shadow.append(el('style', '', `${instrument}\n${css}`), root);
  const find = selector => root.querySelector(selector);
  const hero = find('.hero'), digits = find('.value'), unit = find('.unit');
  const state = find('.state');
  root.classList.toggle('strip', totals);
  const spark = find('.sparkrow'), clockSlot = find('.clock-slot');
  const dial = mountDial(find('.dial'), root);
  const clock = mountClock(spark, onWindow, root);
  const rows = find('.rows');
  const facts = new Map();
  let copy = FACE_COPY.en;
  let unfolded = false, openKey = null, first = true;
  let current = null, message = '', activity = '', activityNode = null;
  let labelMotion = null, receiptMotion = null;
  let stamp = 0, frame = null;
  let priorBusy = false, priorEnd = null;
  // While writing the headline changes at most every 500 ms and holds the
  // latest value between: mid-roll digits are unreadable, and a figure that
  // moves four times a second never settles long enough to read.
  const DIGIT_HOLD_MS = 500;
  let digitPending = null, digitAt = 0;
  let digitFrames = 0, rollingFrames = 0;
  // The service's clock at the last answer, advanced by the time since it came.
  let receivedAt = 0;
  // The power-on sweep runs once per frame, not again on a chat switch.
  let ignited = false;
  const canMove = () => !first && !document.hidden && !reducedMotion.matches;

  // The theme arrives on <html> as data-oc-theme; mirror it onto the host so
  // the shadow's :host selectors see it, and re-read the tokens when it flips.
  function syncTheme(force = false) {
    const mode = document.documentElement?.dataset?.ocTheme ?? '';
    if (!force && (element.dataset.ocTheme ?? '') === mode) return;
    element.dataset.ocTheme = mode;
    dial.retheme();
    clock.retheme();
  }
  new MutationObserver(() => syncTheme()).observe(document.documentElement, { attributes: true, attributeFilter: ['data-oc-theme'] });

  function fold() {
    const mac = current?.gauge?.mac;
    const alarm = mac?.pressure === 'warning' || mac?.pressure === 'critical';
    let order = 0;
    hero.setAttribute('aria-expanded', String(unfolded));
    if (priceSlot) priceSlot.inert = !unfolded || !current?.totals;
    for (const [key, fact] of facts) {
      let visible = unfolded;
      if (key === 'memory') {
        const local = current?.gauge?.chatModel?.local ?? current?.live?.lastStep?.provider === 'splash';
        visible = current?.gauge?.macSupported !== false && ((unfolded && local) || alarm);
      }
      if (key === 'tree') visible = unfolded && current?.subagents?.running > 0;
      if (!visible && openKey === key) openKey = null;
      const opened = visible && openKey === key;
      fact.slot.inert = !visible;
      if (visible) fact.row.style.setProperty('--i', String(order++));
      fact.row.classList.toggle('open', opened);
      fact.button.setAttribute('aria-expanded', String(opened));
      fact.detail.inert = !opened;
    }
  }
  hero.addEventListener('click', () => {
    unfolded = !unfolded;
    if (!unfolded) openKey = null;
    // Move the receipt between the headline and Took on this same tap.
    render(current, message);
  });
  function fact(key) {
    const slot = el('div', 'slot');
    slot.inert = true;
    const row = el('div', 'row');
    row.dataset.fact = key;
    row.innerHTML = `<button type="button" class="line" aria-expanded="false" aria-controls="detail-${key}">
      <span class="k"></span><span class="v"></span></button><div class="det"><div class="in" id="detail-${key}"></div></div>`;
    const button = row.querySelector('button');
    const view = { slot, row, button, label: row.querySelector('.k'), value: row.querySelector('.v'), detail: row.querySelector('.in') };
    button.addEventListener('click', () => { openKey = openKey === key ? null : key; fold(); });
    facts.set(key, view);
    slot.append(row);
    rows.append(slot);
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
  const receiptBar = el('div', 'segs'), splitText = el('div', 'sub');
  const segments = SLICES.map(key => el('i', `seg ${key}`));
  receiptBar.append(...segments);
  reply.detail.append(receiptBar, splitText);
  const mostly = item(reply.detail), average = item(reply.detail), firstWord = item(reply.detail);
  const billed = item(model.detail), list = item(model.detail), hit = item(model.detail);
  const [stepCache, totalCache] = meters(model.detail, 2);
  const usage = find('.totals-grid');
  const cells = usage && mountCells(usage, model.detail);
  const engine = item(model.detail), fullName = el('div', 'sub id');
  model.detail.append(fullName);
  const priceSlot = totals ? el('div', 'slot price-slot') : null;
  const priceLine = totals ? el('div', 'item price-line') : null;
  if (usage) {
    const inside = el('div');
    priceLine.append(el('span', 'k'), el('span', 'v'));
    inside.append(priceLine);
    priceSlot.append(inside);
    rows.append(priceSlot);
  }
  const [capacity] = meters(memory.detail, 1);
  const totalMemory = item(memory.detail), swap = item(memory.detail), pressure = item(memory.detail);
  let treeKey = '';

  function paintFacts(data, replaying) {
    const gauge = data?.gauge, turn = gauge?.lastTurn, split = readSplit(turn?.split);
    const busy = turnInProgress(data);
    const ask = turn?.askMs >= 1000 ? turn.askMs : 0;
    const main = split ? biggestSlice(split) : null;
    const mostWasAsk = ask > 0 && (!main || ask > sliceMs(split, main));
    text(reply.label, copy.took);
    const replyTokens = Number.isSafeInteger(turn?.tokens) && turn.tokens > 0 ? turn.tokens : null;
    const took = split ? time(split.totalMs + (mostWasAsk ? ask : 0)) : dash;
    // The short receipt shares the status line. Opening it gives the exact
    // token count on the Took row without moving the counters.
    text(reply.value, unfolded && replyTokens !== null
      ? `${took} · ${replyTokens.toLocaleString(element.lang === 'zh' ? 'zh-CN' : 'en-US')} ${copy.tokens}`
      : took);
    const slices = SLICES.filter(key => split && sliceMs(split, key) >= 50).map(key => `${time(sliceMs(split, key))} ${copy[key]}`);
    if (ask) slices.push(`${time(ask)} ${copy.askYou}`);
    text(splitText, slices.join(' · '));
    receiptBar.hidden = !split;
    segments.forEach((seg, i) => { seg.style.width = width(split ? sliceMs(split, SLICES[i]) / split.totalMs : 0); });
    // The turn landed: the arc flashes green and the receipt stamps itself in.
    const landed = !replaying && !busy && turn?.endedAt && turn.endedAt !== priorEnd && priorBusy;
    if (landed) dial.land();
    if (landed && canMove()) {
      receiptMotion?.cancel();
      receiptMotion = receiptBar.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: 200, easing: 'ease-out' });
    }
    if (data) {
      priorEnd = turn?.endedAt;
      priorBusy = busy;
    }
    mostly('mostly', mostWasAsk ? copy.askYou : main ? copy[main] : dash);
    const avg = turn?.tokensPerSecond;
    average('speed', Number.isFinite(avg) ? `${rate(avg)} ${copy.unit} · ${turn.source === 'estimate' ? copy.estimated : copy.measured}` : dash);
    firstWord('firstWord', time(busy ? data.live?.ttftMs : turn?.ttftMs ?? data?.live?.ttftMs));

    const chat = gauge?.chatModel, loaded = gauge?.model, cost = data?.cost;
    text(model.label, copy.model);
    text(model.value, chat?.name || dash);
    text(fullName, chat?.id || '');
    const same = chat && loaded && sameModelId(chat.id, loaded.id);
    const local = [same ? copy.thisModel : loaded?.name, loaded?.quant].filter(Boolean).join(' · ');
    model.button.title = [chat?.id, loaded && chat?.local !== false && `${copy.engineHolds}: ${local}`].filter(Boolean).join(' · ');
    engine('engineHolds', local || dash, !local || chat?.local === false);
    const bill = cost?.billed?.total === 0 ? '$0' : moneyValue(cost?.billed?.total);
    billed('cost', bill, totals);
    const listed = cost?.mode === 'api' && Number.isFinite(cost.total) && (cost.coverage > 0 || !cost.lowerBound);
    const estimate = listed ? `${cost.lowerBound ? '≥' : '≈'} ${moneyValue(cost.total)}` : data?.totals?.steps ? copy.noPrice : dash;
    list('listValue', estimate, totals);
    if (priceLine) {
      text(priceLine.firstChild, copy.listValue);
      text(priceLine.lastChild, `${estimate} · ${bill} ${copy.billed}`);
    }
    const last = data?.live?.lastStep;
    // The meter's step.total is fresh input plus generated tokens. Cache reads
    // and writes are separate, exactly as they are in its session denominator.
    const prompt = last && (last.total - last.tokens + last.cacheRead + last.cacheWrite);
    const stepHit = prompt > 0 ? last.cacheRead / prompt : null;
    const allHit = data?.totals?.prompt > 0 ? data.totals.cacheHitRate : null;
    hit('cacheHit', allHit === null ? dash : `${stepHit === null ? dash : percent(stepHit, 0)} ${copy.step} · ${percent(allHit, 0)} ${copy.total}`);
    stepCache.style.width = width(stepHit);
    totalCache.style.width = width(allHit);
    if (usage) {
      usage.hidden = !data?.totals;
      if (!usage.hidden) paintCells(cells, data, canMove());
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
    const lines = members.map((m, i) => [m.title || `${copy.subagent} ${i + 1}`, m.tps > 0 && `${rate(m.tps)} ${copy.unit}`,
      Number.isFinite(m.generated) && `${compact(m.generated)} ${copy.tokens}`].filter(Boolean).join(' · '));
    if (data?.subagents?.running > members.length) lines.push(`+${data.subagents.running - members.length}`);
    const key = JSON.stringify(lines);
    if (key !== treeKey) { treeKey = key; tree.detail.replaceChildren(...lines.map(line => el('div', 'sub', line))); }
    fold();
    return Boolean(landed);
  }

  // The status sits under the digits. A narrow strip can wrap a prompt wait.
  // A handoff crossfades; the full text stays on the title.
  function present(key, words) {
    state.title = words || '';
    if (words) {
      state.hidden = false;
      state.removeAttribute('aria-hidden');
      text(state, words);
    }
    if (activity === key && ((words && activityNode === state) || (!words && !activityNode))) return;
    const previous = activityNode;
    activity = key;
    labelMotion?.cancel();
    labelMotion = null;
    if (!words) {
      activityNode = null;
      if (previous === state && canMove()) {
        state.setAttribute('aria-hidden', 'true');
        labelMotion = state.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, easing: EASE_IN });
        labelMotion.onfinish = () => { if (!activityNode) { state.hidden = true; text(state, ''); labelMotion = null; } };
      } else {
        state.hidden = true;
        text(state, '');
      }
      return;
    }
    activityNode = state;
    if (canMove()) labelMotion = rise(state);
  }

  function tick(now) {
    frame = null;
    if (document.hidden) return;
    const dt = Math.min(.05, Math.max(0, (now - stamp) / 1000));
    const moved = dial.frame(dt, now);
    stamp = now;
    // Start rolls on a paint boundary. A timeout between paints can leave
    // the old glyph hanging in a new slot for an extra frame.
    // A busy browser can spend more than 40% of the delivered frames on
    // the 180 ms roll. Give the settled figure at least three frames for
    // every two in motion. After a long suspension catch up immediately.
    if (root.hasAttribute('data-rated')) {
      digitFrames++;
      if (departing || digits.querySelector('.roll')) rollingFrames++;
    }
    const held = now - digitAt;
    if (digitPending !== null && held >= DIGIT_HOLD_MS
      && (rollingFrames <= digitFrames * .4 || held >= 1000)) {
      showFigure(digitPending, false);
      digitPending = null;
    }
    clock.paint(now);
    if (canMove() && (moved || digitPending !== null || (!spark.disabled && clockRunning()))) frame = requestAnimationFrame(tick);
  }
  let scrollUntil = 0;
  const clockRunning = () => performance.now() < scrollUntil;

  // The odometer's two hands: show a figure now, or hold the latest one until
  // the writing cadence allows the next visible change.
  let departing = null, arriving = null;
  function clearHandoff() {
    departing?.remove();
    arriving?.cancel();
    departing = arriving = null;
  }
  function showFigure(value, all, units = unit.textContent) {
    clearHandoff();
    const previous = digits.textContent;
    const direction = Number(value) < Number(previous) ? -1 : 1;
    const move = canMove();
    // A dash replaces the whole reading. Rolling just the rightmost slot
    // would briefly turn 45.9 into a lone 9 and shift a returning dash sideways.
    const reformat = move && (previous === dash || value === dash ||
      previous.length !== value.length || previous.indexOf('.') !== value.indexOf('.'));
    if (reformat) {
      const old = el('span', 'previous');
      old.setAttribute('aria-hidden', 'true');
      old.dataset.number = previous;
      old.classList.toggle('long', digits.classList.contains('long'));
      old.classList.toggle('wide', digits.classList.contains('wide'));
      old.style.color = getComputedStyle(digits).color;
      digits.parentNode.append(old);
      departing = old;
      const timing = { duration: ROLL_MS, easing: EASE_ROLL, fill: 'forwards' };
      const exit = old.animate([{ opacity: 1, transform: 'none' },
        { opacity: 0, transform: `translateY(${-direction * 100}%)` }], timing);
      exit.onfinish = () => { old.remove(); if (departing === old) departing = null; };
      arriving = digits.animate([{ opacity: 0, transform: `translateY(${direction * 100}%)` },
        { opacity: 1, transform: 'none' }], { duration: ROLL_MS, easing: EASE_ROLL });
      if (unit.textContent === units) rise(unit, { distance: 4, duration: ROLL_MS });
    }
    digits.classList.toggle('wide', value.length === 4 && !value.includes('.'));
    digits.classList.toggle('long', value.length >= 5);
    rollText(digits, value, { move: move && !reformat, direction, all, stagger: all ? 55 : 0 });
    digitAt = performance.now();
    digitFrames = 0;
    rollingFrames = move ? 1 : 0; // Include this paint, before the next tick.
  }
  function render(data, failure = '') {
    // A failed poll does not erase the previous totals or close the graph.
    // reset() clears current before switching sessions.
    const missed = Boolean(failure && current && (!data || data === current));
    if (missed) data = current;
    if (data !== current) receivedAt = performance.now();
    current = data;
    message = failure;
    const replaying = Boolean(replayEnd(data?.recording, data?.generatedAt));
    const status = data?.status, local = data?.gauge, last = data?.live?.lastStep;
    const idle = status === 'idle';
    const waiting = status?.startsWith('waiting-');
    const prompt = !waiting && local?.prompt?.total > 0 ? local.prompt : null;
    const job = idle && !prompt ? local?.render : null;
    // What the chat is doing now, from the service: a compaction or a running tool.
    const doing = data?.doing ?? null;
    const compacting = !waiting && doing?.kind === 'compaction';
    const reading = prompt ? promptProgress(prompt) : null;
    // The service's own reading window: every engine gets one, and its share is
    // null when the engine reports no progress. It is what fills the stretch
    // between sending and the first word.
    const readingNow = !waiting && !prompt ? data?.gauge?.reading ?? null : null;
    const thinking = status === 'streaming' && !prompt && !doing && data.live?.thinkingSince;
    const now = (data?.generatedAt ?? Date.now()) + Math.min(1500, performance.now() - receivedAt);
    const stepNote = stepRateNote(data, copy);
    const unavailable = missed ? failure : streamNotice(data?.stream, copy);
    const averageRate = local?.lastTurn?.tokensPerSecond;
    const showingAverage = !turnInProgress(data) && !prompt && !readingNow && !compacting && !unavailable && averageRate > 0;
    let phase = status, words = '', share = null;
    if (!data) { phase = 'notice'; words = failure || copy.connecting; }
    else if (unavailable && !prompt && !job) { phase = 'connection'; words = unavailable; }
    else if (waiting) words = status === 'waiting-question' ? copy.waitingQuestion : copy.waitingPermission;
    else if (compacting) {
      // "Compacting · 40s" from start to end. A prompt reading under way fills the dial.
      phase = 'compaction';
      share = reading ? reading.share : null;
      // With no share the big number counts the seconds, so the words don't.
      words = doingWords(share === null ? { ...doing, ms: null } : doing, copy);
    } else if (prompt) {
      phase = prompt.kind;
      share = reading.share;
      words = phase === 'compaction' ? copy.compacting : copy.reading;
      if (reading.leftMs !== null) words += ` · ${time(reading.leftMs)} ${copy.left}`;
    } else if (thinking) {
      phase = 'thinking';
      words = copy.thinking;
    } else if (status === 'streaming' && data.live?.silentSince && !doing) {
      phase = 'silent';
      words = copy.stillWriting;
    } else if (readingNow && !doing) {
      // Every engine gets this window; only one that reports progress gets a
      // percentage, and the rest count their own seconds instead.
      phase = 'reading';
      share = Number.isFinite(readingNow.share) ? readingNow.share : null;
      words = copy.reading;
      const start = data.live?.start;
      if (readingNow.newTokens > 0) words += ` · ${compact(readingNow.newTokens)} ${copy.newTokens}`;
      else if (share === null && start && !local.chatModel?.local) {
        words = now - readingNow.since >= start.slowMs
          ? copy.slowStart : `${copy.reading} · ${copy.usually} ${Math.max(1, Math.round(start.usualMs / 1000))}s`;
      }
    } else if (doing?.kind === 'tool') {
      phase = 'tool';
      // The big number is the tool's running time; the words name the tool.
      words = doingWords({ ...doing, ms: null }, copy);
    } else if (status === 'tool') words = copy.toolRunning;
    else if (status === 'failed') words = copy.failed;
    else if (job) {
      phase = 'render';
      const step = job.step;
      if (step?.max > 0) share = step.value / step.max;
      words = [step ? `${copy.render} ${step.value} / ${step.max}` : copy.render,
        job.state !== 'queued' && job.startedAt && time(data.generatedAt - job.startedAt),
        job.queued > 0 && `${job.queued} ${copy.queued}`].filter(Boolean).join(' · ');
    } else if (idle && stepNote) {
      words = showingAverage ? `${copy.lastStep} · ${stepNote}` : stepNote;
    } else if (idle && showingAverage) {
      words = copy.lastReply;
      const turn = local.lastTurn, split = readSplit(turn.split);
      if (!unfolded && split) {
        const ask = turn.askMs >= 1000 && turn.askMs > sliceMs(split, biggestSlice(split)) ? turn.askMs : 0;
        words = [time(split.totalMs + ask), turn.tokens > 0 && `${compact(turn.tokens)} ${copy.tokens}`]
          .filter(Boolean).join(', ');
      }
    } else if (status === 'streaming') {
      words = data.live?.tps > 0 || data.live?.writing ? copy.write : copy.working;
    } else if (idle) {
      words = local?.lastTurn || data.totals?.steps ? copy.lastReply : copy.noReplyYet;
    }
    present(phase, words);
    // The dial's state, from the same branch chain the words came from.
    const dialPhase = !data ? 'idle'
      : unavailable ? 'dropped'
        : waiting ? 'waiting'
          : compacting ? (share !== null ? 'reading' : 'chase-read')
            : prompt ? 'reading'
              : phase === 'reading' || phase === 'thinking' || phase === 'silent' ? phase
                : phase === 'tool' ? 'tool'
                  : status === 'failed' ? 'failed'
                    : phase === 'render' ? 'render'
                       : status === 'streaming' ? 'writing' : 'idle';
    const liveRate = !unavailable && Number.isFinite(data?.live?.tps) ? Math.max(0, data.live.tps) : null;
    const writing = (dialPhase === 'writing' || dialPhase === 'thinking') && liveRate > 0;
    const target = showingAverage ? averageRate : writing ? liveRate : null;
    let figure = rate(target);
    const estimated = data?.live?.estimated ?? (local?.chatModel?.local === false);
    let units = `${copy.unit}${showingAverage ? ` ${copy.avg}` : writing && estimated ? ` ${copy.est}` : ''}`;
    unit.hidden = target === null;
    // Only a settled figure is muted: a live phase keeps its own colour from
    // the first frame, so writing never starts grey.
    const livePhase = writing || dialPhase === 'reading' || dialPhase === 'thinking' || dialPhase === 'silent' || dialPhase === 'tool'
      || dialPhase === 'compaction' || dialPhase === 'chase-read' || dialPhase === 'render';
    digits.classList.toggle('stale', !livePhase);
    // While a prompt is read or a render runs, the big number is what the dial
    // shows: how far along it is.
    const wasWriting = root.hasAttribute('data-rated');
    root.toggleAttribute('data-rated', writing);
    root.dataset.phase = dialPhase;
    if ((dialPhase === 'reading' || dialPhase === 'render') && share !== null) {
      figure = String(Math.round(share * 100));
      units = '%';
      unit.hidden = false;
      digits.classList.remove('stale');
    }
    // A phase with no rate of its own counts its own seconds: a tool running, a
    // compaction, or a prompt read by an engine that reports no progress.
    const elapsed = (phase === 'compaction' && share === null) || dialPhase === 'tool' ? doing?.ms
      : dialPhase === 'silent' ? now - data.live.silentSince
      : dialPhase === 'thinking' && !writing ? now - thinking
        : dialPhase === 'reading' && share === null && readingNow ? now - readingNow.since : null;
    if (Number.isFinite(elapsed)) {
      figure = String(Math.max(0, Math.floor(elapsed / 1000)));
      units = copy.seconds;
      unit.hidden = false;
    }
    dial.set({
      phase: dialPhase,
      share,
      indeterminate: dialPhase === 'silent' || (dialPhase === 'reading' && share === null)
        || (dialPhase === 'thinking' && !writing),
      speed: writing ? liveRate : 0,
      top: data?.rates?.top,
      lastSpeed: averageRate,
      still: first || replaying,
    });
    const history = data && (data.series?.v?.length || last || local?.lastTurn || writing);
    // Opening Output history in the rail enlarges the clock there; the strip
    // never draws a second output graph above the one being inspected.
    const showTrace = Boolean(history) && (totals ? unfolded : !expandedClock?.open);
    const openingTrace = showTrace && spark.disabled;
    clockSlot.inert = !showTrace;
    spark.disabled = !showTrace;
    if (showTrace) clock.update(data, copy, dialPhase, openingTrace);
    const landed = paintFacts(data, replaying);
    // The value changes at once and its changed digits roll in the direction it
    // moved. A landing rolls every digit, one after another. While writing, the
    // hold keeps visible changes at most every 500 ms and the latest figure wins.
    // Never hold the previous phase's seconds or percentage under a new unit.
    if (writing && wasWriting && !landed && canMove() && figure !== digits.textContent) {
      digitPending = figure;
    } else {
      digitPending = null;
      if (figure !== digits.textContent || (landed && figure !== dash)) showFigure(figure, landed && canMove(), units);
    }
    if (unit.textContent !== units) {
      unit.textContent = units;
      if (canMove()) rise(unit, { distance: 4, duration: 360 });
    }
    if (data && first) { root.getBoundingClientRect(); root.removeAttribute('data-still'); first = false; }
    if (data && !ignited && !document.hidden) {
      ignited = true;
      if (!replaying) enter();
    }
    // Keep the loop alive for the trace's own cadence only while it slides; a
    // frozen frame is drawn once by update() and needs no frames after it.
    scrollUntil = data?.series?.v?.length && clock.animating()
      ? performance.now() + 1500 : 0;
    kick();
    return landed;
  }
  // Powering on: the dial sweeps, the line draws itself, the counters follow.
  function enter() {
    if (reducedMotion.matches) return;
    dial.ignite();
    if (!spark.disabled) clock.reveal();
  }
  // The loop runs only while something moves: digits, the dial's springs, a
  // chase, a flash, the ceiling, or the streaming clock's cadence.
  function kick() {
    if (frame !== null || !canMove()) return;
    if (!dial.busy() && digitPending === null && (spark.disabled || !clockRunning())) return;
    stamp = performance.now();
    frame = requestAnimationFrame(tick);
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) kick(); });

  function reset() {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    first = true;
    root.setAttribute('data-still', '');
    for (const motion of [labelMotion, receiptMotion]) motion?.cancel();
    labelMotion = receiptMotion = null;
    openKey = activityNode = priorEnd = null;
    activity = '';
    unfolded = priorBusy = false;
    current = null;
    clearHandoff();
    digitPending = null;
    for (const animation of root.getAnimations({ subtree: true })) animation.cancel();
    dial.reset();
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
    syncTheme(true);
    render(current, message);
  }
  motionChanges.addEventListener('change', event => {
    if (event.matches) {
      clearHandoff();
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
      for (const animation of root.getAnimations({ subtree: true })) animation.cancel();
      for (const cell of digits.querySelectorAll('.roll')) {
        cell.classList.remove('roll');
        delete cell.dataset.was;
      }
      labelMotion = receiptMotion = null;
      state.hidden = activityNode !== state;
      dial.still();
    }
    render(current, message);
  });
  let layoutWidth = -1;
  new ResizeObserver(([entry]) => {
    // A hidden host can still deliver heights while a row is closing. Reading
    // layout again here makes WebKit start another resize pass at zero width.
    const { width } = entry.contentRect;
    if (width === layoutWidth) return;
    layoutWidth = width;
    if (!width) return;
    requestAnimationFrame(() => render(current, message));
  }).observe(element);
  expandedClock?.addEventListener('toggle', () => render(current, message));
  syncTheme();
  reset();
  return { render, reset, configure, get seconds() { return clock.seconds; } };
}
