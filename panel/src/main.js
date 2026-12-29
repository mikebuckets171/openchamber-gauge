import { HostRequestError, connectHost } from '@openchamber/sdk';
import { applyHostReady, mountBanner, mountButton, mountEmpty, mountTextField } from '@openchamber/sdk/ui';
import { compact, duration, moneyValue, percent, seconds } from '../../shared/summary.js';
import { createCurveMotion, linearTicks, rateCeiling, rateTickLabel, rateTicks, seriesPoints, smoothPath, symlogShare } from '../../shared/chart.js';
import { dotState, mountCells, paintCells } from '../../shared/cells.js';
import { el } from '../../shared/dom.js';
import { EASE_OUT, rise } from '../../shared/motion.js';
import { mountFace } from '../../shared/face.js';
import { stepRateNote, streamNotice, FACE_COPY } from '../../shared/face-copy.js';
import { doingWords } from '../../shared/live-line.js';
import { drawPromptBands, motionChanges, nextReadingDelay, reducedMotion, replayEnd, turnInProgress } from '../../shared/readings.js';
import instrument from '../../shared/instrument.css' with { type: 'text' };

const host = connectHost();
const root = document.querySelector('#root');
if (!root) throw new Error('Missing #root');

let sessionId = null;
let selectedModel = '';
let timer = null;
let inflight = false;
let mounted = false;
let notice = null;
let noticeView = null;
let ui = null;
let current = null;
let rowNodes = new Map();
let receivedAt = 0;
let lastSteps = [];
let lastStepsSeq = -1;
let streamingNow = false;
let modelLabel = '';
let liveHoverX = null;
// How much history the live chart draws. The wheel widens it; the service keeps
// a coarse five-minute series beside the 60 s one so there is something to show.
const ZOOM_MIN_MS = 60_000;
const ZOOM_MAX_MS = 3_600_000;
// A notch is a ratio, not a rung: many small steps read as one smooth gesture
// instead of three jumps.
const ZOOM_STEP = 1.18;
const ZOOM_EASE_MS = 170;
const CHART_LEFT = 30;
// Long enough to read the wider view, short enough that it is a passing look.
// Hovering the chart holds it; leaving starts the clock again.
// One minute in use. A page test sets window.__zoomResetMs to watch the reset
// happen without making every run wait a minute.
const zoomResetMs = () => Number(window.__zoomResetMs) || 60_000;
let liveWindowMs = ZOOM_MIN_MS;
let liveTargetMs = ZOOM_MIN_MS;
let liveHovering = false;
let zoomResetAt = 0;
// Per step zooms the other way: bars are thinned, not widened, and the count
// eases too so the bars slide in and out instead of blinking.
const STEP_MIN_BARS = 20;
let stepTarget = 0; // 0 means every bar
let stepShown = 0;
let stepFull = 0;
let stepHovering = false;
let stepResetAt = 0;
// Bars the per-step window is scrolled back from the newest one.
let stepPan = 0;
// A member id, or null for the whole tree: the step chart shows one subagent at
// a time when a roster row is selected.
let stepFilter = null;
let stepDrag = null;
let liveHoverY = null;
// The chart's ceiling is the session's best step by default; the other mode
// scales to this turn, which is what a long session needs to stay readable.
let ceilingMode = 'session';
let sessionTitle = '';
// The detail list is a look, not a fixture: it closes itself a minute after the
// last hover, and the running-subagent block above is never touched by it.
let subsDetailOpen = false;
let subsDetailUntil = 0;
let subsDetailKey = '';
let stepHover = null;
let pinnedStep = null;
let canAnchor = false;
let lastDrawnAverage = null;
let lastDrawnLimit = null;
let lastDrawnKey = '';
let lastDrawnW = 0;
let lastDrawnH = 0;
let lastDrawnHover = null;
let plottedCeiling = 0;
let drawnSteps = [];
let drawnSlot = 0;
// The bar nodes of the last full draw, so a pointer move can restyle one bar
// and move the highlight column instead of rebuilding a thousand rects.
let drawnBars = [];
let drawnHoverCol = null;
let stableReadings = null;
// The rail's entrance plays once per frame, not again on a chat switch.
let entered = false;
let landingMotion = [];
let plotFrame = null;
let lastPlotFrame = 0;
const animateCurve = createCurveMotion();

/** The host's clock at the last answer, advanced by the time since it arrived. */
function projectedNow(data) {
  return replayEnd(data.recording, data.generatedAt)
    ?? (data.generatedAt || Date.now()) + Math.min(1500, performance.now() - receivedAt);
}

const STATUS = {
  streaming: 'writing',
  idle: 'idle',
  tool: 'running a tool',
  'waiting-permission': 'waiting for permission',
  'waiting-question': 'waiting for answer',
  failed: 'last turn failed',
};

function build() {
  notice = el('div', 'notice');
  root.append(notice);

  const app = el('div', 'meter');
  app.innerHTML = `
    <div class="meter-layout">
    <header class="instrument-face">
      <div class="current-model"></div>
      <div class="gauge-face"></div>
      <div class="totals-grid" role="group" aria-label="Session totals"></div>
    </header>
    <div class="chart-stack">
    <details class="rail-section live" data-default-open>
      <summary>Output history<span class="block-meta status-label"></span></summary>
      <div class="block">
        <div class="plot-head">
          <div class="plot-notes"><span class="tps-sub"></span><span class="speed-last last-line"><span class="last-rate"></span><span class="last-rest"></span></span></div>
          <button type="button" class="chip live-range" title="Change the output history window">1 min</button>
        </div>
        <div class="chart-wrap">
          <svg class="chart" data-chart="live" role="img" aria-label="Output speed over time"></svg>
          <input class="chart-cursor" type="range" min="0" aria-label="Inspect output speed over time" disabled>
        </div>
        <div class="axis"><span class="axis-from">60 s ago</span><span class="axis-peak"></span><span class="axis-to">now</span></div>
        <div class="live-refs" role="group" aria-label="Output reference rates" hidden>
          <span class="ref" data-ref="session"></span>
          <span class="ref main-ref" data-ref="main" hidden></span>
        </div>
      </div>
    </details>

    <details class="rail-section steps" data-default-open>
      <summary>Step history<span class="block-meta steps-count"></span></summary>
      <div class="block">
        <div class="plot-head"><span class="step-refs"><span class="steps-summary"></span></span><button type="button" class="chip step-range" title="Change how many steps are shown">All steps</button></div>
        <div class="chart-wrap">
          <svg class="chart" data-chart="steps" role="img" aria-label="Output speed per step, linear and logarithmic scale"></svg>
          <input class="chart-cursor" type="range" min="0" aria-label="Inspect step history" disabled>
        </div>
        <div class="steps-axis" hidden><span class="steps-start"></span><span class="steps-now"></span><span class="steps-hover" hidden></span></div>
        <div class="drawer step-actions" inert><div>
          <div class="step-controls">
            <span class="step-error" id="step-error" role="status"></span>
            <button type="button" class="chip step-clear" aria-label="Clear selection">Clear</button>
            <button type="button" class="chip step-open" aria-describedby="step-error">Open in chat</button>
          </div>
        </div></div>
        <div class="legend" hidden><span><i class="swatch main"></i>session</span><span><i class="swatch sub"></i>subagent</span></div>
      </div>
    </details>
    </div>

    <div class="ledger-stack">
    <details class="rail-section session-details">
      <summary>Session details<span class="block-meta session-count"></span></summary>
      <div class="block">
        <div class="session-shares"></div>
        <div class="block-head" title="Every step since the session started, subagents included"><span class="block-meta totals-source"></span><button type="button" class="chip subs-toggle" hidden></button></div>
      </div>
      <div class="drawer" inert><div>
        <div class="block subagents" hidden>
          <div class="block-head" title="Each subagent still working, with its own rate; the headline adds them up"><span>Subagents</span><span class="block-meta subs-meta"></span></div>
          <div class="subs-list"></div>
        </div>
      </div></div>
      <div class="drawer" inert><div>
        <section class="block subs-detail" hidden>
          <div class="block-head" title="Every subagent session in this tree"><span>Subagent sessions</span><span class="block-meta subs-detail-meta"></span></div>
          <div class="subs-detail-list"></div>
        </section>
      </div></div>
    </details>

    <details class="rail-section cost" data-default-open>
      <summary>Cost<span class="block-meta cost-summary"></span></summary>
      <div class="block">
        <div class="block-head"><span class="block-meta">Session and subagents</span><button type="button" class="chip budget-chip" disabled>Set budget</button></div>
        <div class="drawer budget-drawer" inert><div><form class="budget-form" aria-label="Budget limits" hidden></form></div></div>
        <div class="grid cost-grid">
          <div class="cell"><span class="cell-label">At list price</span><span class="cell-value cost-total">—</span></div>
          <div class="cell"><span class="cell-label">Billed</span><span class="cell-value cost-billed">—</span></div>
          <div class="cell"><span class="cell-label">Last turn at list</span><span class="cell-value cost-turn">—</span></div>
          <div class="cell"><span class="cell-label">Effective</span><span class="cell-value cost-rate">—</span></div>
        </div>
        <div class="price-note" hidden></div>
        <div class="cost-rates"></div>
        <div class="custom-rates" hidden></div>
      </div>
    </details>

    <details class="rail-section models" hidden>
      <summary>Models<span class="block-meta models-meta"></span></summary>
      <div class="block models-list"></div>
    </details>
    </div>

    <div class="foot">
      <span class="foot-text">reading OpenCode usage</span>
      <span class="foot-actions">
        <button type="button" class="chip foot-copy" title="this session's numbers as a markdown table">Copy stats</button>
        <button type="button" class="chip foot-ceiling" title="the chart's ceiling: the whole tree, or this turn">Tree peak</button>
      </span>
    </div>
    </div>
  `;
  root.append(app);
  return {
    app,
    model: app.querySelector('.current-model'),
    face: mountFace(app.querySelector('.gauge-face'), { expandedClock: app.querySelector('.live') }),
    output: app.querySelector('.live'),
    history: app.querySelector('.steps'),
    sessionCount: app.querySelector('.session-count'),
    costSummary: app.querySelector('.cost-summary'),
    statusLabel: app.querySelector('.status-label'),
    tpsSub: app.querySelector('.tps-sub'),
    lastRate: app.querySelector('.last-rate'),
    lastRest: app.querySelector('.last-rest'),
    live: app.querySelector('[data-chart="live"]'),
    liveCursor: app.querySelector('.live .chart-cursor'),
    stepCursor: app.querySelector('.steps .chart-cursor'),
    stepActions: app.querySelector('.step-actions'),
    stepOpen: app.querySelector('.step-open'),
    stepClear: app.querySelector('.step-clear'),
    stepError: app.querySelector('.step-error'),
    liveRange: app.querySelector('.live-range'),
    liveRefs: app.querySelector('.live-refs'),
    refLabels: Object.fromEntries([...app.querySelectorAll('[data-ref]')].map(node => [node.dataset.ref, node])),
    peak: app.querySelector('.axis-peak'),
    axisFrom: app.querySelector('.axis-from'),
    axisTo: app.querySelector('.axis-to'),
    grid: app.querySelector('.totals-grid'),
    shares: app.querySelector('.session-shares'),
    source: app.querySelector('.totals-source'),
    costTotal: app.querySelector('.cost-total'),
    costTurn: app.querySelector('.cost-turn'),
    costRate: app.querySelector('.cost-rate'),
    costRates: app.querySelector('.cost-rates'),
    priceNote: app.querySelector('.price-note'),
    customRates: app.querySelector('.custom-rates'),
    costBilled: app.querySelector('.cost-billed'),
    budgetChip: app.querySelector('.budget-chip'),
    budgetForm: app.querySelector('.budget-form'),
    subsBlock: app.querySelector('.subagents'),
    subsMeta: app.querySelector('.subs-meta'),
    subsList: app.querySelector('.subs-list'),
    models: app.querySelector('.models'),
    modelsMeta: app.querySelector('.models-meta'),
    modelsList: app.querySelector('.models-list'),
    subsToggle: app.querySelector('.subs-toggle'),
    subsDetail: app.querySelector('.subs-detail'),
    subsDetailMeta: app.querySelector('.subs-detail-meta'),
    subsDetailList: app.querySelector('.subs-detail-list'),
    legend: app.querySelector('.legend'),
    stepsChart: app.querySelector('[data-chart="steps"]'),
    stepRange: app.querySelector('.step-range'),
    stepsCount: app.querySelector('.steps-count'),
    stepsSummary: app.querySelector('.steps-summary'),
    stepsAxis: app.querySelector('.steps-axis'),
    stepsStart: app.querySelector('.steps-start'),
    stepsNow: app.querySelector('.steps-now'),
    stepsHover: app.querySelector('.steps-hover'),
    foot: app.querySelector('.foot-text'),
    footCopy: app.querySelector('.foot-copy'),
    footCeiling: app.querySelector('.foot-ceiling'),
  };
}

/** Four decimal places, for the cost totals. */
function money4(value) {
  return `$${(Number(value) || 0).toFixed(4)}`;
}

/** A 24-hour wall clock for the step chart's start and now labels. */
function clock(ms) {
  const at = Number(ms);
  if (!Number.isFinite(at) || at <= 0) return '';
  const date = new Date(at);
  return [date.getHours(), date.getMinutes(), date.getSeconds()]
    .map((value) => String(value).padStart(2, '0'))
    .join(':');
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * A day and a time, in that order: a step chart can span midnight, and an hour
 * on its own then names two different bars. Built by hand rather than by locale
 * so the axis reads the same width everywhere.
 */
function dateClock(ms) {
  const at = Number(ms);
  if (!Number.isFinite(at) || at <= 0) return '';
  const date = new Date(at);
  return `${date.getDate()} ${MONTHS[date.getMonth()]} ${clock(at)}`;
}

/** A per-million rate, where the interesting digits are small. */
function rateMoney(value) {
  const n = Number(value) || 0;
  if (!n) return '$0';
  if (n < 0.01) return `$${n.toFixed(4)}`;
  return `$${n < 1 ? n.toFixed(2) : n.toFixed(1)}`;
}

/** A list rate per million: cheap rates keep their significant digits. */
function listRate(value) {
  const n = Number(value) || 0;
  if (!n) return '$0';
  if (n < 0.001) return `$${n.toFixed(4)}`;
  if (n < 0.01) return `$${n.toFixed(3)}`;
  return `$${n.toFixed(2)}`;
}

/** One row of the rates table: a label and the four published numbers. */
function rateRow(name, rates, options = {}) {
  const node = el('div', 'rate-row');
  if (options.tier) {
    node.dataset.tier = options.tier;
    node.dataset.active = options.active ? 'true' : 'false';
  }
  node.append(
    el('span', 'rate-name', name),
    el('span', 'rate-num', listRate(rates.input)),
    el('span', 'rate-num', listRate(rates.output)),
    el('span', 'rate-num', listRate(rates.cacheRead)),
    el('span', 'rate-num', listRate(rates.cacheWrite)),
  );
  return node;
}

function rateHead() {
  const head = el('div', 'rate-row rate-head');
  head.append(
    el('span', 'rate-name', 'rates / 1M'),
    el('span', 'rate-num', 'in'),
    el('span', 'rate-num', 'out'),
    el('span', 'rate-num', 'read'),
    el('span', 'rate-num', 'write'),
  );
  return head;
}

/** Where the number came from, when, and whether it disagrees with the record. */
function sourceLine(cost, source) {
  const line = el('div', 'rate-source');
  const parts = [source ?? 'published'];
  if (cost.rates?.checkedAt) parts.push(cost.rates.checkedAt);
  const models = Array.isArray(cost.models) ? cost.models : null;
  if (models && models.length > 1) parts.push(`+${models.length - 1} model${models.length === 2 ? '' : 's'}`);
  line.textContent = parts.join(' · ');
  if (cost.drift) line.append(el('span', 'rate-flag', ' price drift'));
  return line;
}

/** How old a price snapshot is, when it is old enough to say so (spec §9.3). */
function snapshotAge(cost) {
  const at = Date.parse(`${cost.rates?.checkedAt ?? ''}T00:00:00Z`);
  if (!Number.isFinite(at)) return '';
  const days = Math.floor((Date.now() - at) / 86_400_000);
  return days > 30 ? `, ${days} days old` : '';
}

function ratesTitle(cost, source) {
  const parts = [];
  if (source) parts.push(source);
  if (cost.rates?.checkedAt) parts.push(`snapshot ${cost.rates.checkedAt}${snapshotAge(cost)}`);
  if (cost.rates?.match) parts.push(`matched by ${cost.rates.match}`);
  if (cost.rates?.tier) parts.push(`above ${compact(cost.rates.tier.minContext)} tokens the context tier applies`);
  if (cost.drift) {
    parts.push(
      `API value $${cost.total.toFixed(4)} against $${(cost.billed?.total ?? 0).toFixed(4)} recorded (${(cost.drift.relative * 100).toFixed(1)}%)`,
    );
  }
  const models = Array.isArray(cost.models) ? cost.models : null;
  if (models && models.length > 1) {
    parts.push(
      `this total covers ${models
        .map((entry) => `${entry.name ?? entry.model} ${moneyValue(entry.apiValue)}`)
        .join(', ')}`,
    );
  }
  return parts.join(' · ');
}

/**
 * What this session and its subagents would cost at list rates, the turn that is
 * running (or the last one), the model behind it and its effective rate.
 *
 * The headline is API value, a counterfactual: it is never called spend. The
 * recorded cost stays beside it, in the tooltip and in the billed row, and
 * `mode` says which one the service sent.
 */
function paintCost(data) {
  const cost = data.cost ?? {};
  const turn = data.turn ?? {};
  const api = cost.mode === 'api';
  const priced = typeof cost.total === 'number';
  const floor = cost.lowerBound ? '≥ ' : '';
  const source = cost.models?.length ? 'published' : cost.rates?.source ?? null;
  const money = api ? moneyValue : money4;

  ui.costBilled.textContent = cost.billed?.total === 0 ? '$0' : moneyValue(cost.billed?.total);
  const missing = cost.unpriced?.map(item => item.model || item.provider || 'unknown model') ?? [];
  ui.priceNote.textContent = missing.length ? `no published price · ${missing.join(', ')}` : '';
  ui.priceNote.hidden = !missing.length;
  const custom = cost.customRates;
  ui.customRates.textContent = custom
    ? `Manual comparison / 1M · in ${listRate(custom.input)} · out ${listRate(custom.output)} · read ${listRate(custom.cacheRead)} · write ${listRate(custom.cacheWrite)}` : '';
  ui.customRates.hidden = !custom;
  ui.costTotal.textContent = api && priced ? `${floor}${money(cost.total)}` : '—';
  ui.costTotal.title = api
    ? priced
      ? [
          `API value at ${source ?? 'published'} rates`,
          `billed ${moneyValue(cost.billed?.total ?? 0)}`,
          cost.lowerBound
            ? `${Math.round((cost.coverage ?? 0) * 100)}% of these tokens have a published rate, so this is a lower bound${
                Array.isArray(cost.unpriced) && cost.unpriced.length
                  ? ` · no rate for ${cost.unpriced
                      .slice(0, 3)
                      .map((entry) => entry.model ?? entry.provider ?? 'an unknown model')
                      .join(', ')}${cost.unpriced.length > 3 ? ` and ${cost.unpriced.length - 3} more` : ''}`
                  : ''
              }`
            : '',
          cost.drift ? 'the rate table disagrees with the recorded cost; open the rates line for both numbers' : '',
        ]
          .filter(Boolean)
          .join(' · ')
      : `no step has a published rate; billed ${moneyValue(cost.billed?.total ?? 0)}`
    : cost.tariff
      ? 'OpenCode’s recorded cost; the active side of the rate table is what the provider charges'
      : 'this session and its subagents, as OpenCode recorded it';

  ui.costTurn.textContent = typeof cost.lastTurn === 'number' ? `${cost.turnLowerBound ? '≥ ' : ''}${money(cost.lastTurn)}` : '—';
  ui.costTurn.title =
    (data.subagents?.loading ?? 0) > 0 || (data.subagents?.partial ?? 0) > 0 || data.historyPartial
      ? 'history is partial; the last turn can grow'
      : turn.steps > 0
        ? `${turn.steps} step${turn.steps === 1 ? '' : 's'} · ${compact(turn.tokens)} generated tokens${
            api ? ' · API value, not the bill' : ''
          }`
        : '';

  // A lower bound's effective rate is computed over the priced tokens only, so
  // it wears the same `~` as the total (spec D13).
  const effective = typeof cost.perMillion === 'number' ? `${rateMoney(cost.perMillion)} / 1M` : '—';
  ui.costRate.textContent = cost.lowerBound && typeof cost.perMillion === 'number' ? `~${effective}` : effective;
  ui.costRate.title = api
    ? `API value divided by ${
        cost.lowerBound ? 'the tokens that have a published rate' : 'the tokens in the priced steps'
      } · billed ${rateMoney(cost.billed?.perMillion ?? 0)} / 1M${
        // The record can hold more steps than the meter keeps; say so, so the
        // Consumed cell and this rate can be reconciled.
        data.stepsKnown && data.steps?.length && data.stepsKnown > data.steps.length
          ? ` · the record holds ${compact(data.stepsKnown)} steps, ${compact(data.steps.length)} kept`
          : ''
      }`
    : 'effective: this session’s cost divided by every token it processed';

  // A card is resolved for the current model, so it is never stale. Recovered
  // rates are keyed by the model id the session ran, and a switch leaves them
  // behind; the tariff is keyed the same way.
  const sameModel = !cost.rates || !modelLabel || cost.rates.model === modelLabel;
  const cardIsCurrent = Boolean(api && cost.rates && cost.rates.match !== 'recovered');
  const tariff = cost.tariff && (cardIsCurrent || sameModel) && (!modelLabel || cost.tariff.model === modelLabel) ? cost.tariff : null;
  const rates = cost.rates && (cardIsCurrent || sameModel) ? cost.rates : null;
  const steps = data.stepsKnown ?? data.totals?.steps ?? 0;
  // A record-seeded answer can carry real usage before any step list arrives.
  const hasUsage = (data.totals?.consumed ?? 0) > 0;

  // Without a book the service sends the recorded cost and rates recovered from
  // its steps. That path keeps its own drawing: an older service must read
  // exactly as it did.
  if (!api) {
    paintRecoveredRates(cost, rates, tariff);
    return;
  }

  // Nothing has finished yet: a card in the book says what the model will cost,
  // not what this session has run. Say that instead of drawing a table of zeroes.
  if (steps === 0 && !hasUsage) {
    const line = el('div', 'rate-source');
    line.textContent = 'waiting for the first step';
    ui.costRates.replaceChildren(line);
    ui.costRates.title = 'no step has finished yet; the first one brings this session’s rates';
    return;
  }

  if (!rates && !tariff) {
    const line = el('div', 'rate-source');
    line.textContent = missing.length ? '' : 'no published price';
    ui.costRates.replaceChildren(line);
    ui.costRates.title = 'this model has no published rate, and the meter does not guess one from a neighbour';
    return;
  }

  if (cost.priceNote === 'free' && rates) {
    const line = el('div', 'rate-source');
    line.textContent = `free · in ${listRate(0)} · out ${listRate(0)} · read ${listRate(0)} · write ${listRate(0)}`;
    ui.costRates.replaceChildren(line);
    ui.costRates.title = `${rates.provider}/${rates.model} is published at zero; these tokens would cost nothing at list price`;
    return;
  }

  if (tariff?.tiers) {
    const peak = Boolean(tariff.peak);
    const active = peak ? tariff.tiers.peak : tariff.tiers.offPeak;
    const other = peak ? tariff.tiers.offPeak : tariff.tiers.peak;
    const from = tariff.source === 'recovered' ? 'billed rates' : (rates?.source ?? 'published card');
    ui.costRates.replaceChildren(
      rateHead(),
      rateRow(peak ? 'peak now' : 'off-peak now', active, { active: true, tier: peak ? 'peak' : 'off-peak' }),
      rateRow(peak ? 'off-peak' : 'peak', other, { active: false, tier: peak ? 'off-peak' : 'peak' }),
      sourceLine({ ...cost, rates: rates ?? cost.rates }, from),
    );
    ui.costRates.title = `${from} · ${tariff.provider === 'opencode-go' ? 'OpenCode Go' : tariff.provider} peak: ${tariff.window}; peak is ${tariff.multiplier}× off-peak. ${
      tariff.holidayYear
        ? `Chinese public holidays are off-peak (${tariff.holidayYear} calendar${tariff.holidayStale ? '; update it for the current year' : ''}). `
        : ''
    }${tariff.source === 'recovered' ? 'rates recovered from this session’s step costs' : 'rates from the published price card'}.${
      rates?.checkedAt ? ` Snapshot ${rates.checkedAt}${snapshotAge({ rates })}.` : ''
    }`;
    return;
  }

  const label =
    rates.match === 'recovered'
      ? 'billed'
      : rates.match === 'override'
        ? 'manual'
        : rates.tier
          ? `context >${compact(rates.tier.minContext)}`
          : 'list';
  // An active context tier carries its own four rates; prefer them over the
  // base, so the numbers under a `context >Nk` label are that band's.
  const shown = rates.tier?.rates ? { ...rates, ...rates.tier.rates } : rates;
  ui.costRates.replaceChildren(rateHead(), rateRow(label, shown), sourceLine(cost, rates.source));
  ui.costRates.title = ratesTitle(cost, rates.source);
}

/** The no-book drawing: recovered rates only, exactly as the meter always drew them. */
function paintRecoveredRates(cost, rates, tariff) {
  if (tariff?.tiers) {
    const peak = Boolean(tariff.peak);
    const active = peak ? tariff.tiers.peak : tariff.tiers.offPeak;
    const other = peak ? tariff.tiers.offPeak : tariff.tiers.peak;
    const row = (name, tierRates, tier, current) => {
      const node = el('div', 'rate-row');
      node.dataset.tier = tier;
      node.dataset.active = current ? 'true' : 'false';
      node.append(
        el('span', 'rate-name', name),
        el('span', 'rate-num', listRate(tierRates.input)),
        el('span', 'rate-num', listRate(tierRates.output)),
        el('span', 'rate-num', listRate(tierRates.cacheRead)),
      );
      return node;
    };
    const head = el('div', 'rate-row rate-head');
    head.append(
      el('span', 'rate-name', 'rates / 1M'),
      el('span', 'rate-num', 'in'),
      el('span', 'rate-num', 'out'),
      el('span', 'rate-num', 'cache'),
    );
    ui.costRates.replaceChildren(
      head,
      row(peak ? 'peak now' : 'off-peak now', active, peak ? 'peak' : 'off-peak', true),
      row(peak ? 'off-peak' : 'peak', other, peak ? 'off-peak' : 'peak', false),
    );
    ui.costRates.title = `${tariff.provider === 'opencode-go' ? 'OpenCode Go' : tariff.provider} peak: ${tariff.window}; peak is ${tariff.multiplier}× off-peak. ${
      tariff.holidayYear
        ? `Chinese public holidays are off-peak (${tariff.holidayYear} calendar${tariff.holidayStale ? '; update it for the current year' : ''}). `
        : ''
    }${tariff.source === 'recovered' ? 'rates recovered from this session’s step costs' : 'rates from the published price card'}.`;
    return;
  }
  ui.costRates.replaceChildren(
    el(
      'span',
      'tier',
      rates
        ? `model rates / 1M · in ${listRate(rates.input)} · out ${listRate(rates.output)} · cache ${listRate(rates.cacheRead)}`
        : cost.ratesNote === 'nonLinear'
          ? 'model rates / 1M · multiple rates; no schedule'
          : 'model rates / 1M · —',
    ),
  );
  ui.costRates.title = rates
    ? `recovered from this session's own step costs for ${rates.model}`
    : cost.rates
      ? `the rates recovered so far are for ${cost.rates.model}, not the session's current ${modelLabel}`
      : cost.tariff
        ? `the tariff shown so far is for ${cost.tariff.model}, not the session's current ${modelLabel}`
        : cost.ratesNote === 'nonLinear'
          ? 'the step costs do not fit one linear price; this provider may charge tiers or a cache-write fee, and the meter has no published schedule for it'
          : cost.ratesNote === 'noCache'
            ? 'no cache-read tokens yet; the fit cannot separate the cache rate'
            : 'not enough differently shaped steps to recover the model’s input, output and cache rates';
}

// The reader's spending limits, in dollars of the Cost block's own headline
// (API value with a price book, the recorded cost without). Kept in the
// extension's server storage, so one setting covers every session and frame.
const BUDGET_KEY = 'budget';
let budget = { session: null, turn: null };
// Which limits already toasted, so a limit speaks once per session or turn.
const budgetToasted = new Set();
// The first answer after a switch, a load or a save only marks what is already
// over: opening an expensive old session, or setting a limit below the current
// number, is not news.
let budgetQuiet = true;

/** A stored limit is a positive dollar amount, or no limit at all. */
function limitOf(value) {
  return typeof value === 'number' && Number.isFinite(value) && value > 0 ? value : null;
}

function normalizeBudget(value) {
  return { session: limitOf(value?.session), turn: limitOf(value?.turn) };
}

/** A field's text as a limit: empty is no limit, `$` is allowed. */
function parseLimit(text) {
  const trimmed = String(text ?? '').trim().replace(/^\$/, '').trim();
  if (!trimmed) return { value: null };
  const value = Number(trimmed);
  return limitOf(value) === null ? { error: 'a dollar amount above 0, like 5 or 0.50' } : { value };
}

/**
 * Colour the numbers that passed their limit, say how much of it is used on
 * the chip, and toast once when a limit is crossed while the panel watches.
 */
function paintBudget(data) {
  const cost = data?.cost ?? {};
  const money = cost.mode === 'api' ? moneyValue : money4;
  const total = typeof cost.total === 'number' ? cost.total : null;
  const turnValue = typeof cost.lastTurn === 'number' ? cost.lastTurn : null;
  const overSession = budget.session !== null && total !== null && total >= budget.session;
  const overTurn = budget.turn !== null && turnValue !== null && turnValue >= budget.turn;
  ui.costTotal.dataset.over = overSession ? 'true' : 'false';
  ui.costTurn.dataset.over = overTurn ? 'true' : 'false';
  if (overSession) ui.costTotal.title = `${ui.costTotal.title} · at or over your ${money(budget.session)} session budget`;
  if (overTurn) ui.costTurn.title = `${ui.costTurn.title} · at or over your ${money(budget.turn)} turn budget`;

  const shares = [];
  const lines = [];
  if (budget.session !== null) {
    lines.push(`session ${total === null ? '—' : money(total)} of ${money(budget.session)}`);
    if (total !== null) shares.push(total / budget.session);
  }
  if (budget.turn !== null) {
    lines.push(`turn ${turnValue === null ? '—' : money(turnValue)} of ${money(budget.turn)}`);
    if (turnValue !== null) shares.push(turnValue / budget.turn);
  }
  const chip = ui.budgetChip;
  if (!chip.disabled) {
    chip.textContent = lines.length === 0 ? 'Set budget' : shares.length ? `Budget ${Math.round(Math.max(...shares) * 100)}%` : 'Budget set';
    chip.title = lines.length ? `${lines.join(' · ')} · click to change` : 'warn when this session or one turn passes a dollar amount';
  }
  chip.dataset.over = overSession || overTurn ? 'true' : 'false';

  if (!data || !sessionId) return;
  const due = [];
  if (overSession) due.push([`${sessionId}|session|${budget.session}`, `this session reached your ${money(budget.session)} budget (${money(total)})`]);
  if (overTurn) {
    due.push([
      `${sessionId}|turn|${data.turn?.startedAt ?? ''}|${budget.turn}`,
      `this turn reached your ${money(budget.turn)} budget (${money(turnValue)})`,
    ]);
  }
  for (const [key, message] of due) {
    if (budgetToasted.has(key)) continue;
    budgetToasted.add(key);
    if (budgetQuiet) continue;
    host.toast({ kind: 'info', message: `Gauge: ${message}` }).catch((error) => {
      console.warn('gauge: the budget toast was refused', error);
    });
  }
  budgetQuiet = false;
}

// Let the grid follow the content, including validation errors. A second tap
// reverses the same transition; a stale close must not hide a reopened form.
function drawer(node, button, open, onClosed) {
  const slot = node.closest('.drawer');
  if (!open && node.contains(document.activeElement)) button?.focus();
  button?.setAttribute('aria-expanded', String(open));
  if (slot.inert === !open) return;
  node.hidden = false;
  slot.inert = !open;
  if (open) return;
  Promise.allSettled(slot.getAnimations().map(a => a.finished)).then(() => {
    if (!slot.inert) return;
    node.hidden = true;
    onClosed?.();
  });
}

/** The two limits as fields, built fresh each time the form opens. */
function openBudgetForm() {
  const form = ui.budgetForm;
  const draft = {
    session: budget.session === null ? '' : String(budget.session),
    turn: budget.turn === null ? '' : String(budget.turn),
  };
  const fields = el('div', 'budget-fields');
  const actions = el('div', 'budget-actions');
  form.replaceChildren(fields, actions);
  function limitField(key, label) {
    const field = mountTextField(fields, {
      label, value: draft[key], placeholder: 'no limit',
      onChange: value => {
        draft[key] = value;
        showError();
      },
    });
    const wrap = fields.lastElementChild;
    const input = wrap.querySelector('input');
    const note = wrap.querySelector('.oc-sdk-field-note');
    const caption = wrap.querySelector('.oc-sdk-field-label');
    input.name = key;
    input.inputMode = 'decimal';
    caption.id = `budget-${key}-label`;
    note.id = `budget-${key}-error`;
    input.setAttribute('aria-labelledby', caption.id);
    function showError(error) {
      // The SDK repaints the value too, even on an error-only update.
      field.update({ value: draft[key], error });
      if (error) input.setAttribute('aria-describedby', note.id);
      else input.removeAttribute('aria-describedby');
    }
    return showError;
  }
  const sessionError = limitField('session', 'Session, $');
  const turnError = limitField('turn', 'Turn, $');
  const store = (next) => {
    const write = next.session === null && next.turn === null ? host.storage.delete(BUDGET_KEY) : host.storage.set(BUDGET_KEY, next);
    return write.then(() => {
      budget = next;
      budgetQuiet = true;
      closeBudgetForm();
      // The whole answer, not only the budget: the titles carry the old limit.
      if (current) render(current);
      else paintBudget(null);
    });
  };
  const focusError = () => fields.querySelector('[aria-invalid="true"]')?.focus();
  const fail = (error) => {
    sessionError(`not saved: ${error?.message ?? error}`);
    focusError();
  };
  form.onsubmit = event => {
    event.preventDefault();
    const session = parseLimit(draft.session);
    const turn = parseLimit(draft.turn);
    sessionError(session.error);
    turnError(turn.error);
    if (session.error || turn.error) return focusError();
    store({ session: session.value, turn: turn.value }).catch(fail);
  };
  mountButton(actions, { label: 'Save', size: 'xs', onClick: () => {} });
  actions.querySelector('button').type = 'submit';
  mountButton(actions, {
    label: 'Clear',
    size: 'xs',
    variant: 'ghost',
    onClick: () => store({ session: null, turn: null }).catch(fail),
  });
  drawer(form, ui.budgetChip, true);
}

function closeBudgetForm() {
  drawer(ui.budgetForm, ui.budgetChip, false);
}

// The live chart's SVG is built once per size; after that only attributes
// change. Rebuilding the tree every frame meant parsing a new SVG 12.5 times a
// second, which is why the curve stepped instead of moving, and why raising the
// rate any further was too expensive to consider.
let liveSkeleton = null;
let liveSkeletonKey = '';

function ensureLive(svg, width, height, pad) {
  const key = `${Math.round(width)}x${Math.round(height)}`;
  if (liveSkeletonKey === key && liveSkeleton) return liveSkeleton;
  liveSkeletonKey = key;
  const timeLines = [0.25, 0.5, 0.75]
    .map((part) => {
      const x = (CHART_LEFT + (width - CHART_LEFT) * part).toFixed(1);
      return `<line x1="${x}" y1="${pad}" x2="${x}" y2="${height - pad}" stroke="var(--g-tick)" stroke-dasharray="2 4" opacity="0.7" data-role="time-grid" />`;
    })
    .join('');
  svg.innerHTML =
    `<defs><linearGradient id="tm-live-fill" x1="0" y1="0" x2="0" y2="1">` +
    `<stop offset="0%" stop-color="var(--g-write)" stop-opacity="0.30" />` +
    `<stop offset="100%" stop-color="var(--g-write)" stop-opacity="0" />` +
    `</linearGradient>` +
    // The line keeps the colour of what happened then: writing blue, a prompt
    // read amber, a tool violet. Hard stops, so no stretch blends into another.
    `<linearGradient id="tm-live-seg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${width}" y2="0"></linearGradient>` +
    `</defs>` +
    `<g data-n="scale"></g>` +
    timeLines +
    `<line data-n="baseline" x1="${CHART_LEFT}" x2="${width}" y1="${height - pad}" y2="${height - pad}" stroke="var(--g-write)" stroke-width="1.6" opacity="0.45" />` +
    `<path data-n="fill" fill="url(#tm-live-fill)" data-role="live-fill" />` +
    `<path data-n="line" fill="none" stroke="url(#tm-live-seg)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" data-role="live-line" />` +
    `<path data-n="prefill" fill="none" stroke="var(--g-read)" stroke-width="2" stroke-linecap="round" opacity="0.7"><title>Reading prompt</title></path>` +
    // A glow under the head while a reply is being written.
    `<circle data-n="halo" r="7" fill="var(--g-write)" opacity="0.22" />` +
    `<circle data-n="dot" r="2.6" fill="var(--g-write)" />` +
    // Main-session references use a dotted line, separate from the tree pair.
    // Reference ink is the muted foreground: no red or green for a number
    // that is not an alarm.
    ['main-avg', 'main-peak', 'avg', 'peak'].map((id) => {
      const solo = id.startsWith('main');
      return `<line data-n="${id}" x1="${CHART_LEFT}" x2="${width}" stroke="var(--g-ref, var(--oc-muted))" stroke-dasharray="${solo ? '1 4' : '4 3'}" opacity="${solo ? 0.4 : 0.55}" data-role="live-${id}" />`;
    }).join('') +
    `<line data-n="cross" stroke="var(--oc-fg)" opacity="0.35" stroke-width="1" data-role="live-cross" />` +
    `<circle data-n="cross-dot" r="3" fill="var(--oc-fg)" data-role="live-cross-dot" />`;
  const nodes = {};
  for (const node of svg.querySelectorAll('[data-n]')) nodes[node.getAttribute('data-n')] = node;
  nodes.seg = svg.querySelector('#tm-live-seg');
  liveSkeleton = nodes;
  return nodes;
}

/** A node that is not drawn this frame is hidden, never removed. */
const showPart = (node, on) => {
  const value = on ? 'visible' : 'hidden';
  if (node.getAttribute('visibility') !== value) node.setAttribute('visibility', value);
};
/** A hidden path also loses its `d`: an empty box is a truth a test or a hit test can read. */
const hidePath = (node) => {
  node.setAttribute('visibility', 'hidden');
  node.removeAttribute('d');
};
const placeY = (node, y) => {
  const value = y.toFixed(1);
  if (node.getAttribute('y1') !== value) {
    node.setAttribute('y1', value);
    node.setAttribute('y2', value);
  }
};

/** Paint the scale in its own gutter. References still sit at measured values. */
function scaleGrid(maximum, width, height, pad) {
  const ticks = maximum > 100 ? rateTicks(maximum, height - 2 * pad) : linearTicks(maximum);
  return ticks.map((tick) => {
    const y = height - pad - tick.share * (height - 2 * pad);
    return `<line x1="${CHART_LEFT}" x2="${width}" y1="${y.toFixed(1)}" y2="${y.toFixed(1)}" stroke="var(--g-tick)" stroke-dasharray="2 4" />` +
      `<text x="${CHART_LEFT - 7}" y="${y.toFixed(1)}" dominant-baseline="central" text-anchor="end" fill="var(--oc-muted)" font-size="10" data-role="grid-label">${tick.label}</text>`;
  }).join('');
}

/** The best rated step of this turn, including its own timestamp. */
function turnPeakOf(data) {
  if (data.turn?.peakStep !== undefined) return data.turn.peakStep;
  // Older services only send chart rows, which may not include the peak.
  const from = data.turn?.startedAt;
  if (!from) return null;
  let best = null;
  for (const step of Array.isArray(data.steps) ? data.steps : []) {
    if (!step.aborted && step.at >= from && step.tps > (best?.tps ?? 0)) best = step;
  }
  return best;
}

function peakReadout(label, rate, at, now, step) {
  const age = Number.isFinite(at) ? duration(now - at) : '';
  const detail = step ? ` · ${compact(step.tokens)} tok in ${seconds(step.ms)}${step.sub ? ' · subagent' : ''}` : '';
  return `${label} ${Math.round(rate)} tok/s${detail}${age ? ` · ${age} ago` : ''}`;
}

/** A button that says what it did for a moment, then goes back to its name. */
function flash(node, text) {
  if (!node.dataset.label) node.dataset.label = node.textContent;
  node.textContent = text;
  clearTimeout(node.flashTimer);
  node.flashTimer = setTimeout(() => {
    if (node.dataset.label) node.textContent = node.dataset.label;
  }, 1_200);
}

/** This session's numbers as a markdown table, for a note or a PR. */
function statsMarkdown(data) {
  const t = data.totals ?? {};
  const c = data.cost ?? {};
  const lines = [
    `**Gauge — ${sessionTitle || data.session || 'session'}**`,
    '',
    '| | |',
    '|---|---|',
    `| Session | ${sessionTitle || data.session || '—'} |`,
    `| In | ${compact(t.input)} |`,
    `| Out | ${compact(t.output)} |`,
    `| Think | ${compact(t.reasoning)} |`,
    `| Total out | ${compact((t.output ?? 0) + (t.reasoning ?? 0))} |`,
    `| Cache | ${compact(t.cacheRead)} |`,
    `| Cache hit | ${percent(t.cacheHitRate ?? 0, 0)} |`,
    `| TTFT | ${seconds(data.live?.ttftMs ?? 0) || '—'} |`,
    `| Consumed | ${compact(t.consumed ?? 0)} |`,
  ];
  if (c.rates?.name) lines.push(`| Model | ${c.rates.name} |`);
  if (c.mode === 'api' && typeof c.total === 'number') {
    lines.push(`| At list price | ${c.lowerBound ? '≥ ' : ''}$${c.total.toFixed(4)} |`);
  }
  if (c.unpriced?.length) lines.push(`| No published price | ${c.unpriced.map(item => item.model || item.provider || 'unknown model').join(', ')} |`);
  if (data.historyPartial || (data.subagents?.partial ?? 0) > 0) lines.push('| Note | history is partial |');
  lines.push(`| At | ${localNow()} |`);
  if (typeof c.billed?.total === 'number') lines.push(`| Billed | $${c.billed.total.toFixed(4)} |`);
  return lines.join('\n');
}

// The browser handles arrows, Home, End and assistive adjustment. Only an
// active cursor owns the readout; otherwise taps and hover keep their place.
function cursorIndex(cursor, count, pinned = -1) {
  const max = Math.max(0, count - 1);
  if (cursor.max !== String(max)) cursor.max = String(max);
  if (cursor.disabled !== !count) cursor.disabled = !count;
  if (pinned >= 0 && cursor.valueAsNumber !== pinned) cursor.valueAsNumber = pinned;
  if (count && document.activeElement === cursor) return cursor.valueAsNumber;
  if (pinned < 0 && cursor.valueAsNumber !== max) cursor.valueAsNumber = max;
  return null;
}

function drawLive(data) {
  if (!ui.output.open) return;
  const svg = ui.live;
  const width = Math.max(140, svg.clientWidth || 300);
  const height = Math.max(110, svg.clientHeight || 110);
  const pad = 8;
  const viewBox = `0 0 ${width} ${height}`;
  if (svg.getAttribute('viewBox') !== viewBox) svg.setAttribute('viewBox', viewBox);
  const nodes = ensureLive(svg, width, height, pad);
  // Three resolutions: the fine 250 ms series, the 1 s one for the minutes, and
  // the 10 s one for the hour. Each is drawn only over the span it covers.
  const source = liveWindowMs > 300_500 && Array.isArray(data.pointsWide)
    ? data.pointsWide
    : liveWindowMs > ZOOM_MIN_MS + 500 && Array.isArray(data.pointsLong)
      ? data.pointsLong
      : data.points;
  const series = Array.isArray(source) ? source : [];
  const now = projectedNow(data);
  const from = now - liveWindowMs;
  const windowSeconds = Math.round(liveWindowMs / 1_000);
  const rangeLabel = windowSeconds >= 3_600 ? '1 h' : windowSeconds >= 60
    ? `${Math.round(windowSeconds / 60)} min` : `${windowSeconds} s`;
  putText(ui.liveRange, rangeLabel);
  // Seconds up close, minutes once the number would be noise.
  putText(ui.axisFrom,
    windowSeconds >= 3_600
      ? '1 h ago'
      : windowSeconds >= 120
        ? `${Math.floor(windowSeconds / 60)} min ago`
        : `${windowSeconds} s ago`);
  const ended = replayEnd(data.recording, data.generatedAt);
  putText(ui.axisTo, ended ? 'ended' : 'now');
  const endTitle = ended ? clock(ended) : '';
  if (ui.axisTo.title !== endTitle) ui.axisTo.title = endTitle;
  const visible = series.filter((point) => point.t >= from && point.t <= now);
  const peakValue = visible.reduce((max, point) => Math.max(max, point.v), 0);
  // References drawn on the chart: the session's average and its best step,
  // worked out by the service over every step it knows.
  const rates = data.rates ?? {};
  const totalAvg = Number(rates.avg) || 0;
  // The main session's own pair, when the service sends it: a subagent can
  // raise both of the tree's references, and the labels say which line is which.
  const main = data.rates?.main ?? null;
  const mainAvg = Number(main?.avg) || 0;
  const mainPeak = Number(main?.peak) || 0;
  const turnStep = ceilingMode === 'turn' ? turnPeakOf(data) : null;
  const measuredPeak = turnStep?.tps ?? (Number(rates.peak) || 0);
  const measuredAt = turnStep?.at ?? rates.peakAt;

  // Smooth in rate units, then map to the axis: geometry never feeds back into
  // a measured value, a reference line's rate or the hover readout.
  const smooth = [];
  for (const point of visible) {
    const previous = smooth[smooth.length - 1];
    const value = previous === undefined ? point.v : previous + (point.v - previous) * 0.3;
    smooth.push(value);
  }
  // A finished turn's final sample is zero; easing it would leave the held
  // tail above the baseline (the "long line at 100" the owner saw). The end
  // point is the measured value, so it is drawn as measured.
  const newestSample = visible[visible.length - 1];
  if (newestSample && newestSample.v === 0 && smooth.length) smooth[smooth.length - 1] = 0;
  let liveTop = 0;
  let liveTopAt = null;
  for (let index = 0; index < smooth.length; index += 1) {
    if (smooth[index] <= liveTop) continue;
    liveTop = smooth[index];
    liveTopAt = visible[index].t;
  }
  // Retain the existing peak selection (finished step or visible live burst).
  // The ceiling is the peak itself; a smaller one is drawn at its actual value.
  const ceilingPeak = Math.max(measuredPeak, liveTop);
  const liveSetsPeak = liveTop > measuredPeak;
  const peakAt = liveSetsPeak ? liveTopAt : measuredAt;
  const peakLabel = liveSetsPeak ? 'live peak' : turnStep ? 'turn peak' : 'total peak';
  const max = rateCeiling(Math.max(ceilingPeak, totalAvg, mainAvg));
  const share = (value) => symlogShare(value, max);
  const lineY = (value) => height - pad - share(value) * (height - pad * 2);
  // A changed ceiling remaps every point at once. Easing that remap made the
  // whole curve slide when a finished step raised the peak (the "compensating
  // for scale" slope at a turn's end); only sample values may travel.
  const scaleJump = max !== plottedCeiling;
  plottedCeiling = max;
  const plotted = animateCurve(
    visible.map((point, index) => ({ t: point.t, v: share(smooth[index]) })),
    performance.now(),
    reducedMotion.matches || Boolean(ended) || scaleJump,
  );
  const plottedY = (index) => height - pad - plotted[index].v * (height - pad * 2);
  const xOf = (point) => CHART_LEFT + ((point.t - from) / liveWindowMs) * (width - CHART_LEFT);
  const baseline = height - pad;
  drawPromptBands(nodes.prefill, data.gauge?.bands, from, now, CHART_LEFT, width, baseline);

  // Each stretch keeps the colour of what happened then; only the head takes
  // the colour of the phase running now.
  const cuts = [];
  for (const [start, stop] of data.gauge?.bands ?? []) {
    const a = Math.max(from, start), b = Math.min(now, stop);
    if (b > a) cuts.push([xOf({ t: a }), 'read'], [xOf({ t: b }), 'write']);
  }
  const doing = data.doing;
  if (doing?.kind === 'tool' || doing?.kind === 'compaction') {
    const a = Math.max(from, now - doing.ms);
    if (now > a) cuts.push([xOf({ t: a }), doing.kind === 'tool' ? 'tool' : 'read'], [xOf({ t: now }), 'write']);
  }
  cuts.sort((p, q) => p[0] - q[0]);
  let colour = 'write', stops = '<stop offset="0%" stop-color="var(--g-write)" />';
  for (const [x, kind] of cuts) {
    if (kind === colour) continue;
    const pct = Math.max(0, Math.min(100, (x / width) * 100)).toFixed(2);
    stops += `<stop offset="${pct}%" stop-color="var(--g-${colour})" /><stop offset="${pct}%" stop-color="var(--g-${kind})" />`;
    colour = kind;
  }
  if (nodes.seg && nodes.seg.dataset.stops !== stops) {
    nodes.seg.dataset.stops = stops;
    nodes.seg.innerHTML = stops;
  }
  const head = doing?.kind === 'tool' || data.status === 'tool' ? 'tool'
    : data.gauge?.prompt || data.gauge?.reading ? 'read'
      : data.gauge?.render && data.status === 'idle' ? 'render' : 'write';
  nodes.dot.style.fill = `var(--g-${head})`;
  nodes.halo.style.fill = `var(--g-${head})`;

  // Rebuild the small tick group only when its values or scale change, not on
  // every animation frame. Empty plots retain their quiet baseline.
  const gridKey = ceilingPeak > 0 ? `${max}|${width}|${height}` : '';
  if (nodes.scale.dataset.key !== gridKey) {
    nodes.scale.dataset.key = gridKey;
    nodes.scale.innerHTML = gridKey ? scaleGrid(max, width, height, pad) : '';
  }

  // Scope stays explicit, even when a main rate and a tree rate coincide.
  // The main split draws only while a subagent filter is picked: then the view
  // is about one member, and the main session's pair is its context. A turn-
  // scale chart can sit below the session's best main step; drawing that line
  // above the plot would put a number at a height it never reached.
  const filtered = Boolean(stepFilter);
  const mainAvgY = filtered && mainAvg > 0 && mainAvg <= max ? lineY(mainAvg) : null;
  const mainPeakY = filtered && mainPeak > 0 && mainPeak <= max ? lineY(mainPeak) : null;
  const peakLineY = ceilingPeak > 0 ? lineY(ceilingPeak) : null;
  const avgLineY = totalAvg > 0 && totalAvg <= max ? lineY(totalAvg) : null;
  for (const [line, y] of [[nodes.avg, avgLineY], [nodes.peak, peakLineY],
    [nodes['main-avg'], mainAvgY], [nodes['main-peak'], mainPeakY]]) {
    showPart(line, y !== null);
    if (y !== null) placeY(line, y);
  }
  // One quiet legend line per pair, in the muted foreground: the same words as
  // the Step history header, and no red or green for a number that is not an
  // alarm. The peak keeps its own word when the axis is scoped to the turn.
  const peakWord = ceilingMode === 'turn' ? 'turn' : 'session';
  const sessionParts = [];
  if (ceilingPeak > 0) sessionParts.push(`${peakWord} peak ${Math.round(ceilingPeak)}`);
  if (totalAvg > 0) sessionParts.push(`session avg ${Math.round(totalAvg)}`);
  putText(ui.refLabels.session, sessionParts.join(' · '));
  ui.refLabels.session.hidden = sessionParts.length === 0;
  const mainParts = [];
  if (mainPeak > 0) mainParts.push(`main peak ${Math.round(mainPeak)}`);
  if (mainAvg > 0) mainParts.push(`main avg ${Math.round(mainAvg)}`);
  putText(ui.refLabels.main, filtered ? mainParts.join(' · ') : '');
  ui.refLabels.main.hidden = !filtered || mainParts.length === 0;
  ui.liveRefs.hidden = ui.refLabels.session.hidden && ui.refLabels.main.hidden;

  // The sample nearest the pointer. Geometry follows the smoothed curve, but
  // the readout keeps the sample's raw rate, never a logarithmic coordinate.
  let hovered = null;
  const selected = cursorIndex(ui.liveCursor, visible.length);
  if (selected !== null || (liveHoverX !== null && smooth.length > 1)) {
    let nearest = selected ?? 0;
    for (let index = 1; selected === null && index < visible.length; index += 1) {
      if (Math.abs(xOf(visible[index]) - liveHoverX) < Math.abs(xOf(visible[nearest]) - liveHoverX)) nearest = index;
    }
    hovered = { x: xOf(visible[nearest]), y: plottedY(nearest), value: visible[nearest].v, at: visible[nearest].t };
  }
  if (hovered) {
    const cross = nodes.cross;
    cross.setAttribute('x1', hovered.x.toFixed(1));
    cross.setAttribute('x2', hovered.x.toFixed(1));
    cross.setAttribute('y1', String(pad));
    cross.setAttribute('y2', baseline.toFixed(1));
    nodes['cross-dot'].setAttribute('cx', hovered.x.toFixed(1));
    nodes['cross-dot'].setAttribute('cy', hovered.y.toFixed(1));
    showPart(cross, true);
    showPart(nodes['cross-dot'], true);
  } else {
    showPart(nodes.cross, false);
    showPart(nodes['cross-dot'], false);
  }

  // The line always reaches `now`: a live reading is current, and a finished
  // one is zero at its end, so the held tail is the flat line the meter has
  // always drawn rather than a gap before the edge.
  if (smooth.length > 1) {
    const points = plotted.map((point, index) => ({ x: xOf(visible[index]), y: plottedY(index) }));
    const line = smoothPath(points);
    const first = points[0];
    const last = points[points.length - 1];
    const heldLine = last.x < width ? `${line} L ${width},${last.y.toFixed(1)}` : line;
    const area = `${heldLine} L ${width},${baseline.toFixed(1)} L ${first.x.toFixed(1)},${baseline.toFixed(1)} Z`;
    if (nodes.line.getAttribute('d') !== heldLine) nodes.line.setAttribute('d', heldLine);
    if (nodes.fill.getAttribute('d') !== area) nodes.fill.setAttribute('d', area);
    nodes.dot.setAttribute('cx', String(width));
    nodes.dot.setAttribute('cy', last.y.toFixed(1));
    showPart(nodes.line, true);
    showPart(nodes.fill, true);
    showPart(nodes.dot, true);
    showPart(nodes.baseline, false);
  } else if (smooth.length === 1) {
    // One sample is still a reading at now.
    nodes.dot.setAttribute('cx', width.toFixed(1));
    nodes.dot.setAttribute('cy', plottedY(0).toFixed(1));
    showPart(nodes.dot, true);
    hidePath(nodes.line);
    hidePath(nodes.fill);
    showPart(nodes.baseline, false);
  } else {
    showPart(nodes.dot, false);
    hidePath(nodes.line);
    hidePath(nodes.fill);
    showPart(nodes.baseline, true);
  }

  const glowing = streamingNow && nodes.dot.getAttribute('visibility') === 'visible';
  if (glowing) {
    for (const name of ['cx', 'cy']) nodes.halo.setAttribute(name, nodes.dot.getAttribute(name));
  }
  showPart(nodes.halo, glowing);

  const distance = (y) => selected !== null || liveHoverY === null || y === null ? Infinity : Math.abs(liveHoverY - y);
  const mainDistance = distance(mainPeakY);
  const peakDistance = distance(peakLineY);
  if (Math.min(mainDistance, peakDistance) < 6) {
    const isMain = mainDistance < peakDistance;
    const rate = isMain ? mainPeak : ceilingPeak;
    const at = isMain ? main?.peakAt : peakAt;
    const step = !isMain && liveSetsPeak ? null : !isMain && turnStep ? turnStep : (data.steps ?? []).find((item) =>
      !item.aborted && (!isMain || !item.sub) && Math.abs(item.tps - rate) < 0.05 && (at == null || item.at === at),
    );
    putText(ui.peak, peakReadout(isMain ? 'main peak' : peakLabel, rate, at, now, step));
  } else {
    putText(ui.peak, hovered
      ? `${Math.round(hovered.value)} tok/s · ${Math.max(0, Math.round((now - hovered.at) / 1_000))} s ago`
      : peakValue > 0
        ? `live peak ${compact(peakValue)} tok/s`
        : '');
  }
  if (selected !== null && ui.liveCursor.getAttribute('aria-valuetext') !== ui.peak.textContent) {
    ui.liveCursor.setAttribute('aria-valuetext', ui.peak.textContent);
  }
}

const putText = (node, value) => { if (node.textContent !== value) node.textContent = value; };

/**
 * The readout under the step chart: the bar's rate and size, plus the time it
 * ran, what it cost and whose step it was when the service sends them. An older
 * service leaves the last three out rather than printing a hole.
 */
function stepReadout(step) {
  // In and out apart, in the order the step spent them: a step that read 90k
  // and wrote 2k is a different animal from one that read 2k and wrote 90k.
  const span = seconds(step.ms).replace(' ', '\u00a0');
  let text = `Step ${step.tps.toFixed(step.tps >= 100 ? 0 : 1)} tok/s · ${span}${Number.isFinite(step.in) ? ` · in ${compact(step.in)}` : ''} · out ${compact(step.tokens)}`;
  const at = dateClock(step.at);
  if (at) text += ` · ${at}`;
  if (step.cost > 0) text += ` · ${money4(step.cost)}`;
  if (step.sub) text += ' · subagent';
  return text;
}

function pinStep(step) {
  // The list rolls forward while the reader inspects a bar. Never bind a
  // navigation action to a moving array index.
  pinnedStep = step ?? null;
  ui.stepError.textContent = '';
  ui.stepActions.inert = !step;
  ui.stepOpen.hidden = !canAnchor || !step?.id;
}

const sameStep = (step, selected) => step.sub === selected.sub &&
  (selected.id ? step.id === selected.id : !step.id && step.at === selected.at);

function cancelLandingMotion() {
  for (const animation of landingMotion) animation.cancel();
  landingMotion = [];
}

function lightNewStep(step) {
  if (!step) return;
  const bar = drawnBars[drawnSteps.indexOf(step)];
  if (!bar) return;
  const segments = [...bar.querySelectorAll('[data-segment]')];
  segments.forEach((segment, index) => {
    const delay = 80 + index / Math.max(1, segments.length - 1) * 620;
    landingMotion.push(segment.animate([{ opacity: 0 }, { opacity: 1 }], { delay, duration: 94, fill: 'backwards' }));
  });
  const thinBar = bar.querySelector('.thin-bar');
  if (thinBar) {
    landingMotion.push(thinBar.animate(
      [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }],
      { delay: 80, duration: 714, easing: 'ease-out', fill: 'backwards' },
    ));
  }
}

function stepMeter(step, x, width, baseline, height, barHeight) {
  const fill = step.sub ? 'var(--g-step-sub)' : 'var(--g-step)';
  const box = `x="${x.toFixed(2)}" width="${width.toFixed(2)}"`;
  if (width < 3) {
    return `<rect class="thin-bar" ${box} y="${(baseline - barHeight).toFixed(1)}" height="${barHeight.toFixed(1)}" fill="${fill}" />`;
  }
  const count = 12, gap = 2;
  const block = (height - gap * (count - 1)) / count;
  const blocks = [];
  for (let i = 0; i < count; i += 1) {
    const bottom = baseline - i * (block + gap);
    const lit = Math.min(block, barHeight - (baseline - bottom));
    blocks.push(`<rect ${box} y="${(bottom - block).toFixed(2)}" height="${block.toFixed(2)}" rx="1.5" fill="var(--g-tick)" fill-opacity="0.35" />`);
    if (lit > 0) {
      const ink = i >= 9 ? 'var(--g-hot)' : fill;
      blocks.push(`<rect data-segment ${box} y="${(bottom - lit).toFixed(2)}" height="${lit.toFixed(2)}" rx="1.5" fill="${ink}" fill-opacity="${(.86 + .14 * i / count).toFixed(2)}" />`);
    }
  }
  return blocks.join('');
}

const stepOpacity = (index, count, hover) => (index === hover ? 1 : .90 + .10 * index / Math.max(1, count - 1)).toFixed(2);

function drawSteps(data) {
  const all = Array.isArray(data.steps) ? data.steps : [];
  const known = data.stepsKnown ?? all.length;
  const count = stepFilter ? all.filter(step => step.sub === stepFilter).length : known;
  // Replacing this text on each pointer move forces a layout as soon as we
  // measure the plot below. Leave the header and axes intact between steps.
  putText(ui.stepsCount, `${count} step${count === 1 ? '' : 's'}${stepFilter ? ' · subagent' : ''}`);
  if (!ui.history.open) return;
  const svg = ui.stepsChart;
  const width = Math.max(140, svg.clientWidth || 300);
  const height = Math.max(84, svg.clientHeight || 84);
  const pad = 6;
  const viewBox = `0 0 ${width} ${height}`;
  if (svg.getAttribute('viewBox') !== viewBox) svg.setAttribute('viewBox', viewBox);
  const rated = all
    .filter((step) => step.tps && step.tps > 0 && !step.aborted)
    .filter((step) => !stepFilter || step.sub === stepFilter);
  if (stepTarget >= rated.length) stepTarget = 0;
  // Zooming in here means drawing fewer bars, never fewer numbers in the header.
  // A step arriving grows the list; the eased count has to grow with it, or the
  // chart draws one bar fewer than it has for a beat and re-lays out twice.
  const grew = Math.max(0, rated.length - stepFull);
  stepShown = stepShown === 0 ? rated.length : Math.min(rated.length, stepShown + grew);
  stepFull = rated.length;
  const shownBars = Math.min(rated.length, Math.max(1, Math.round(stepShown)));
  const limit = shownBars >= rated.length ? 0 : shownBars;
  // The window ends `stepPan` bars before the newest one, so the same drag works
  // at any zoom level.
  const panMax = Math.max(0, rated.length - shownBars);
  stepPan = Math.min(panMax, Math.max(0, stepPan));
  const endIndex = rated.length - Math.round(stepPan);
  const startIndex = Math.max(0, endIndex - shownBars);
  const steps = rated.slice(startIndex, endIndex);
  const fixedRange = rated.length <= STEP_MIN_BARS;
  if (ui.stepRange.disabled !== fixedRange) ui.stepRange.disabled = fixedRange;
  if (ui.stepRange.hidden !== fixedRange) ui.stepRange.hidden = fixedRange;
  putText(ui.stepRange, limit ? `${limit} shown` : 'All steps');
  // What the bars depend on besides the list itself: a filter or a pan picks a
  // different slice of the same list, and the cache below must see that.
  const drawKey = `${stepFilter ?? ''}|${startIndex}|${endIndex}|${known}`;
  // The count is every step the session and its subagents ran, not only the
  // bars the meter can draw or rate.
  if (stepFilter) {
    ui.stepsCount.title = `showing one subagent's steps`;
  } else ui.stepsCount.title =
    (data.subagents?.loading ?? 0) > 0 || (data.subagents?.partial ?? 0) > 0 || data.historyPartial
      ? 'history is partial; the count is a lower bound'
      : limit
        ? stepPan > 0
          ? `zoomed in: ${limit} of ${all.length} steps drawn, ending ${Math.round(stepPan)} back`
          : `zoomed in: the last ${limit} of ${all.length} steps are drawn`
        : known > all.length
          ? `the last ${all.length} steps are drawn`
          : 'every step the meter keeps';
  // A list that shrank under the pointer has no bar at that index any more.
  if (stepHover !== null && stepHover >= steps.length) stepHover = null;
  const pinned = pinnedStep ? steps.findIndex(step => sameStep(step, pinnedStep)) : -1;
  if (pinnedStep && pinned < 0) pinStep(null);
  // Keep a focused range input on the same message when a new bar arrives.
  const selected = cursorIndex(ui.stepCursor, steps.length, pinned);
  const hover = selected ?? (pinned >= 0 ? pinned : stepHover);
  const sameWindow = limit === lastDrawnLimit && drawKey === lastDrawnKey &&
    width === lastDrawnW && height === lastDrawnH;
  if (steps.length === 0) {
    ui.stepsSummary.textContent = '';
    ui.stepsAxis.hidden = true;
    ui.stepsHover.hidden = true;
    ui.stepsHover.textContent = '';
    drawnSteps = [];
    drawnSlot = 0;
    drawnBars = [];
    drawnHoverCol = null;
    stepHover = null;
    if (sameWindow && lastDrawnAverage === null) return;
    lastDrawnAverage = null;
    lastDrawnLimit = limit;
    lastDrawnKey = drawKey;
    lastDrawnW = width;
    lastDrawnH = height;
    lastDrawnHover = null;
    const emptyText = stepFilter
      ? 'no rated steps for this subagent yet'
      : all.length > 0 || known > 0
        ? 'no rated steps yet'
        : 'no finished steps yet';
    svg.innerHTML = `<text x="${(width / 2).toFixed(1)}" y="${(height / 2).toFixed(1)}" text-anchor="middle" fill="var(--oc-muted)" font-size="11">${emptyText}</text>`;
    return;
  }
  ui.stepsAxis.hidden = false;
  const firstDrawn = steps[0]?.at ?? data.stepsFrom;
  putText(ui.stepsStart, firstDrawn ? `start ${dateClock(firstDrawn)}` : '');
  ui.stepsStart.title = 'the first step on the chart';
  const lastDrawnAt = steps.at(-1)?.at ?? null;
  putText(ui.stepsNow, `last ${dateClock(lastDrawnAt)}`);
  ui.stepsNow.title = 'the newest step on the chart';
  // Tokens over stream time across the bars on screen: the dashed line and the
  // label describe the same steps the chart draws.
  const totalTokens = steps.reduce((sum, step) => sum + step.tokens, 0);
  const totalMs = steps.reduce((sum, step) => sum + step.ms, 0);
  const average = totalMs > 0 ? (totalTokens / totalMs) * 1000 : 0;
  const peak = steps.reduce((best, step) => Math.max(best, step.tps), 0);
  const max = rateCeiling(peak);
  const slot = (width - CHART_LEFT) / steps.length;
  const gap = steps.length > 40 ? 1 : 4;
  // Dense history still shows one positive-width mark per step. Zooming in
  // restores its segments without changing the time or the rate of that step.
  const barWidth = Math.min(24, Math.max(Math.min(1, slot), slot - gap));
  // The same quiet words as the output chart's legend, over the bars drawn:
  // peak first, avg after, in the muted foreground — no red or green for a
  // number that is not an alarm.
  const summary = [];
  if (peak > 0) summary.push(`peak ${Math.round(peak)}`);
  if (average > 0) summary.push(`avg ${Math.round(average)}`);
  // At full scale these are often the same two numbers immediately above
  // the heading. Keep them when the chart has its own scope or stands alone.
  const repeated = ui.output.open && !limit && !stepFilter && ceilingMode === 'session' &&
    Math.round(peak) === Math.round(data.rates?.peak) && Math.round(average) === Math.round(data.rates?.avg);
  putText(ui.stepsSummary, repeated ? '' : summary.join(' · '));
  // The readout takes the axis row while a bar is under the pointer: the two
  // time labels have nothing to say about one step.
  if (hover === null) {
    ui.stepsHover.hidden = true;
    ui.stepsHover.textContent = '';
    ui.stepsStart.hidden = false;
    ui.stepsNow.hidden = false;
  } else {
    ui.stepsHover.hidden = false;
    putText(ui.stepsHover, stepReadout(steps[hover]));
    if (selected !== null && ui.stepCursor.getAttribute('aria-valuetext') !== ui.stepsHover.textContent) {
      ui.stepCursor.setAttribute('aria-valuetext', ui.stepsHover.textContent);
    }
    ui.stepsStart.hidden = true;
    ui.stepsNow.hidden = true;
  }
  // Polls can return fresh objects for identical bars. Compare the actual
  // heights, colours and average line, including duration-only corrections.
  const sameGeometry = sameWindow && average === lastDrawnAverage &&
    steps.length === drawnSteps.length && steps.every((step, i) =>
      step.tps === drawnSteps[i].tps && step.sub === drawnSteps[i].sub);
  // The pointer handler maps a position to the bar under it with these, so they
  // always describe the list that was last drawn.
  drawnSteps = steps;
  drawnSlot = slot;
  // Nothing changed: keep the bars, and with them the column the pointer is
  // reading. This runs four times a second and rebuilding a thousand rects each
  // time was the most expensive thing on the page.
  if (sameGeometry && hover === lastDrawnHover) return;
  // Only the pointer moved: restyle the bar that left and the one that arrived,
  // and slide the highlight column. Rebuilding every rect for a pointer move
  // cost 6.6 ms with 1,000 bars.
  if (sameGeometry && drawnBars.length === steps.length) {
    const paintBar = (index) => {
      const node = drawnBars[index];
      if (!node) return;
      node.setAttribute('opacity', stepOpacity(index, drawnBars.length, hover));
      if (index === hover) node.setAttribute('data-role', 'step-hover');
      else node.removeAttribute('data-role');
    };
    if (lastDrawnHover !== null) paintBar(lastDrawnHover);
    if (hover === null) {
      drawnHoverCol?.remove();
      drawnHoverCol = null;
    } else {
      paintBar(hover);
      if (!drawnHoverCol) {
        drawnHoverCol = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        drawnHoverCol.setAttribute('y', '0');
        drawnHoverCol.setAttribute('height', String(height));
        drawnHoverCol.setAttribute('fill', 'var(--oc-fg)');
        drawnHoverCol.setAttribute('opacity', '0.08');
        drawnHoverCol.setAttribute('data-role', 'step-hover-col');
        svg.insertBefore(drawnHoverCol, drawnBars[0] ?? null);
      }
      drawnHoverCol.setAttribute('x', (CHART_LEFT + hover * slot).toFixed(1));
      drawnHoverCol.setAttribute('width', slot.toFixed(1));
    }
    lastDrawnHover = hover;
    return;
  }
  lastDrawnAverage = average;
  lastDrawnLimit = limit;
  lastDrawnKey = drawKey;
  lastDrawnW = width;
  lastDrawnH = height;
  lastDrawnHover = hover;
  const pieces = [scaleGrid(max, width, height, pad)];
  if (hover !== null) {
    pieces.push(
      `<rect x="${(CHART_LEFT + hover * slot).toFixed(1)}" y="0" width="${slot.toFixed(1)}" height="${height}" fill="var(--oc-fg)" opacity="0.08" data-role="step-hover-col" />`,
    );
  }
  steps.forEach((step, index) => {
    const plotHeight = height - 2 * pad;
    const barHeight = Math.max(1.5, symlogShare(step.tps, max) * plotHeight);
    const x = CHART_LEFT + index * slot + (slot - barWidth) / 2;
    const role = index === hover ? ' data-role="step-hover"' : '';
    pieces.push(
      `<g data-bar="step" opacity="${stepOpacity(index, steps.length, hover)}"${role}>${stepMeter(step, x, barWidth, height - pad, plotHeight, barHeight)}</g>`,
    );
  });
  // The session's own average and best step, over the bars drawn: the same
  // numbers the header shows, in the same quiet muted ink.
  if (average > 0) {
    const avgY = height - pad - symlogShare(average, max) * (height - pad * 2);
    pieces.push(
      `<line data-role="step-avg" x1="${CHART_LEFT}" y1="${avgY.toFixed(1)}" x2="${width}" y2="${avgY.toFixed(1)}" stroke="var(--g-ref, var(--oc-muted))" stroke-width="1" stroke-dasharray="4 3" opacity="0.6" />`,
    );
  }
  if (peak > 0) {
    const peakY = height - pad - symlogShare(peak, max) * (height - pad * 2);
    pieces.push(
      `<line data-role="step-peak" x1="${CHART_LEFT}" y1="${peakY.toFixed(1)}" x2="${width}" y2="${peakY.toFixed(1)}" stroke="var(--g-ref, var(--oc-muted))" stroke-width="1" stroke-dasharray="4 3" opacity="0.6" />`,
    );
  }
  svg.innerHTML = pieces.join('');
  drawnBars = [...svg.querySelectorAll('[data-bar="step"]')];
  drawnHoverCol = svg.querySelector('rect[data-role="step-hover-col"]');
}

const SUB_STATUS_TEXT = { tool: 'tool', 'waiting-permission': 'permission', 'waiting-question': 'question' };

function subRateText(item) {
  if (item.status === 'streaming') return item.tps >= 1 ? `${Math.round(item.tps)} tok/s` : 'thinking';
  return SUB_STATUS_TEXT[item.status] ?? '';
}

/**
 * The rail panel's list of subagents that are still working. The headline above
 * is their sum plus the session's own rate, so each row says what it adds. Six
 * rows fit; the rest are counted.
 */
// One row per running subagent, keyed by id, so a new one can slide in and a
// finished one can fade out instead of the list being rebuilt under the reader.
const subRows = new Map();

/** Every model the tree ran, with what it contributed and what was billed. */
function paintModels(cost) {
  const models = Array.isArray(cost?.models) ? cost.models : [];
  if (models.length < 2) {
    ui.models.hidden = true;
    return;
  }
  ui.models.hidden = false;
  ui.modelsMeta.textContent = `${models.length} models`;
  const nodes = [];
  for (const model of models) {
    const row = el('div', 'model-row');
    const name = el('span', 'model-name', model.name || model.model || 'model');
    name.title = `${model.provider}/${model.model}`;
    const value = el('span', 'model-value', `$${(model.apiValue ?? 0).toFixed(2)}`);
    const meta = el('span', 'model-meta');
    const drift = model.drift ? ` · drift ${(model.drift * 100).toFixed(1)}%` : '';
    meta.textContent = `${compact(model.consumed ?? 0)} tok · billed ${money4(model.billed ?? 0)}${drift}`;
    row.append(name, value, meta);
    nodes.push(row);
  }
  ui.modelsList.replaceChildren(...nodes);
}

function paintSubsDetail(members, total = 0) {
  const list = Array.isArray(members) ? members : [];
  if (!subsDetailOpen || list.length === 0) {
    if (!subsDetailOpen && ui.subsDetail.hidden) {
      ui.subsDetailList.replaceChildren();
      ui.subsDetailMeta.textContent = '';
      subsDetailKey = '';
    }
    return;
  }
  ui.subsDetail.hidden = false;
  ui.subsDetailMeta.textContent = `${Math.max(list.length, total)} in this tree`;
  const key = list.map((item) => `${item.id}:${item.steps}:${item.lastAt}:${item.cost}:${item.status}:${item.consumed}`).join('|');
  if (key === subsDetailKey) return;
  subsDetailKey = key;
  const now = Date.now();
  const nodes = [];
  // The list is rebuilt whenever a member's numbers move; a reader on the
  // keyboard keeps their place across that.
  const focused = ui.subsDetailList.contains(document.activeElement) ? document.activeElement.dataset.member : null;
  let refocus = null;
  for (const item of list) {
    const row = el('div', 'sub-detail');
    row.dataset.member = item.id;
    if (stepFilter === item.id) row.dataset.selected = 'true';
    // A row is a toggle for the step chart's filter, so it is one to a keyboard
    // and a screen reader as well as to the pointer.
    row.setAttribute('role', 'button');
    row.tabIndex = 0;
    row.setAttribute('aria-pressed', stepFilter === item.id ? 'true' : 'false');
    if (focused === item.id) refocus = row;
    const toggle = () => {
      stepFilter = stepFilter === item.id ? null : item.id;
      if (stepFilter) ui.history.open = true;
      ui.subsToggle.dataset.filtered = String(Boolean(stepFilter));
      subsDetailKey = '';
      if (current) {
        paintSubsDetail(current.subagents?.members ?? []);
        drawSteps(current);
      }
    };
    row.addEventListener('click', toggle);
    row.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      toggle();
    });
    const head = el('div', 'sub-detail-head');
    const dot = el('i', 'dot');
    dot.dataset.state = dotState(item.status);
    const title = el('span', 'sub-detail-title', item.title || item.id || 'subagent');
    title.title = item.title || item.id || '';
    const age = item.lastAt ? duration(now - item.lastAt) : '';
    const when = el('span', 'sub-detail-when', !item.lastAt ? 'never' : age ? `${age} ago` : 'just now');
    head.append(dot, title, when);
    const stats = el('div', 'sub-detail-stats');
    // A record-seeded member has tokens but no step list yet; "0 steps" would
    // claim it did nothing.
    const stepsText = item.steps > 0 ? ` · ${item.steps} step${item.steps === 1 ? '' : 's'}` : '';
    stats.textContent = `${compact(item.consumed ?? 0)} tokens · ${item.cost > 0 ? money4(item.cost) : '$0'} billed · avg ${Math.round(item.avgTps ?? 0)} tok/s · peak ${Math.round(item.peakTps ?? 0)} tok/s${stepsText}`;
    row.append(head, stats);
    nodes.push(row);
  }
  ui.subsDetailList.replaceChildren(...nodes);
  refocus?.focus();
}

function paintSubagents(active, running, total) {
  ui.legend.hidden = total === 0;
  // Fold the entire group once, rather than shrinking each row and then
  // dropping the heading. Keep the same rows if work resumes mid-close.
  if (active.length === 0) {
    drawer(ui.subsBlock, null, false, () => {
      ui.subsList.replaceChildren();
      subRows.clear();
    });
    return;
  }
  const opening = ui.subsBlock.hidden;
  drawer(ui.subsBlock, null, true);
  ui.subsMeta.textContent = running < total ? `${running} running · ${total} total` : `${running} running`;
  const shown = active.slice(0, 6);
  const keep = new Set(shown.map((item) => item.id));

  for (const [id, row] of subRows) {
    if (keep.has(id)) continue;
    drawer(row.node, null, false, () => {
      row.slot.remove();
      if (subRows.get(id) === row) subRows.delete(id);
    });
  }

  let previous = null;
  for (const item of shown) {
    let row = subRows.get(item.id);
    if (!row) {
      const slot = el('div', 'drawer');
      const clip = el('div');
      const node = el('div', 'sub-row');
      node.dataset.sub = item.id;
      const dot = el('i', 'dot');
      const title = el('span', 'sub-title');
      const rate = el('span', 'sub-rate');
      node.append(dot, title, rate);
      clip.append(node);
      slot.append(clip);
      row = { dot, node, rate, title, slot };
      subRows.set(item.id, row);
      if (opening) slot.classList.add('initial');
    } else drawer(row.node, null, true);
    row.dot.dataset.state = dotState(item.status);
    row.title.textContent = item.title || 'subagent';
    row.title.title = item.title || item.id || '';
    row.rate.textContent = subRateText(item);
    let next = previous ? previous.nextElementSibling : ui.subsList.firstElementChild;
    while (next?.inert) next = next.nextElementSibling;
    if (next !== row.slot) ui.subsList.insertBefore(row.slot, next);
    previous = row.slot;
  }

  const more = running > shown.length ? `+${running - shown.length} more` : '';
  if (more) {
    if (!ui.subsMore) ui.subsMore = el('div', 'sub-more');
    ui.subsMore.textContent = more;
    ui.subsList.append(ui.subsMore);
  } else if (ui.subsMore?.parentNode) {
    ui.subsMore.remove();
  }
}

function clearNotice() {
  noticeView?.dispose();
  noticeView = null;
  if (notice) notice.textContent = '';
}

function showNotice(kind, tone, title, body) {
  if (noticeView) return;
  noticeView = kind === 'empty' ? mountEmpty(notice, { title, body }) : mountBanner(notice, { tone, title, body });
}

function refreshChartWindows(now) {
  if (!liveHovering && now > zoomResetAt) liveTargetMs = ZOOM_MIN_MS;
  if (!stepHovering && !stepDrag && now > stepResetAt) {
    stepTarget = 0;
    if (stepPan > 0) { stepPan = 0; lastDrawnKey = ''; }
  }
  if (subsDetailOpen && now > subsDetailUntil
    && !ui.subsDetail.matches(':hover') && !ui.subsDetail.contains(document.activeElement)) {
    subsDetailOpen = false;
    subsDetailKey = '';
    drawer(ui.subsDetail, ui.subsToggle, false);
  }
}

function schedulePlots() {
  if (plotFrame !== null || !current || ui.app.hidden || document.hidden) return;
  const liveMoving = ui.output.open && (liveWindowMs !== liveTargetMs || (streamingNow && !reducedMotion.matches));
  const stepsMoving = ui.history.open && Math.abs(stepShown - (stepTarget || stepFull)) > .5;
  if (!liveMoving && !stepsMoving) { lastPlotFrame = 0; return; }
  plotFrame = requestAnimationFrame(paintPlots);
}

function paintPlots(stamp) {
  plotFrame = null;
  if (!current || ui.app.hidden || document.hidden) return;
  const dt = lastPlotFrame ? Math.min(200, stamp - lastPlotFrame) : 16;
  lastPlotFrame = stamp;
  const ease = reducedMotion.matches ? 1 : 1 - Math.exp(-dt / ZOOM_EASE_MS);
  if (ui.output.open && liveWindowMs !== liveTargetMs) {
    liveWindowMs += (liveTargetMs - liveWindowMs) * ease;
    if (Math.abs(liveTargetMs - liveWindowMs) < 40) liveWindowMs = liveTargetMs;
    drawLive(current);
  } else if (ui.output.open && streamingNow && !reducedMotion.matches) {
    drawLive(current);
  }
  const stepGoal = stepTarget || stepFull;
  if (ui.history.open && Math.abs(stepShown - stepGoal) > .5) {
    stepShown += (stepGoal - stepShown) * ease;
    if (Math.abs(stepShown - stepGoal) < .5) stepShown = stepGoal;
    drawSteps(current);
  }
  schedulePlots();
}

/** Sections arrive in turn, the history draws itself in and the meters stand up. */
function enterRail() {
  if (reducedMotion.matches) return;
  [...ui.app.querySelectorAll('.rail-section:not([hidden]), .foot')].forEach((section, i) => {
    rise(section, { delay: 120 + i * 90, distance: 12, duration: 700 });
  });
  if (ui.output.open) {
    ui.live.parentElement.animate([{ clipPath: 'inset(-8px 100% -8px 0)' }, { clipPath: 'inset(-8px -8px -8px 0)' }],
      { duration: 1100, delay: 220, easing: EASE_OUT, fill: 'backwards' });
  }
  const step = Math.min(34, 520 / Math.max(1, drawnBars.length));
  drawnBars.forEach((bar, i) => {
    landingMotion.push(bar.animate([{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }],
      { duration: 620, delay: 360 + i * step, easing: EASE_OUT, fill: 'backwards' }));
  });
}

function render(data) {
  if (!ui) return;
  if (data.ok === false) {
    ui.app.hidden = true;
    cancelLandingMotion();
    showNotice('banner', 'warning', 'Gauge cannot read this session', data.error || 'OpenCode access is not available.');
    return;
  }
  clearNotice();
  ui.app.hidden = false;
  const landed = ui.face.render(data);

  // A subagent's chat can reach the host without a model in its context; the
  // recovered rates still know it, so name it instead of leaving a dash.
  if (!modelLabel && data.cost?.rates?.model) {
    modelLabel = data.cost.rates.model;
  }
  ui.model.textContent = data.gauge?.chatModel?.name || modelLabel;

  const quiet = !(data.live?.tps > 0);
  const unavailable = streamNotice(data.stream);
  const subagents = data.subagents ?? { count: 0, running: 0, loading: 0, streaming: 0, tool: 0, active: [] };
  const activeSubs = Array.isArray(subagents.active) ? subagents.active : [];
  const runningSubs = subagents.running ?? activeSubs.length;
  const loadingSubs = subagents.loading ?? 0;
  const partialSubs = subagents.partial ?? 0;
  const historyPartial = Boolean(data.historyPartial);
  const thinking = Boolean(data.live?.thinkingSince);
  const readingNow = thinking ? null : data.gauge?.reading ?? null;
  const doing = data.doing ?? null;
  const activity = thinking ? FACE_COPY.en.thinking
    : data.live?.silentSince ? FACE_COPY.en.stillWriting
    : data.status === 'streaming' && quiet && !data.live?.writing ? FACE_COPY.en.working : STATUS[data.status];
  ui.statusLabel.textContent = unavailable
    || (doing ? doingWords(doing, FACE_COPY.en) : null)
    || (readingNow || (data.gauge?.prompt && quiet) ? 'reading' : activity ?? STATUS.idle);
  // How long the running turn has been going: the same clock the chart uses, so
  // the label and the curve never disagree about "now". A tool or a compaction
  // carries its own span in its words.
  if (!unavailable && !doing && data.turn?.active && data.turn.startedAt) {
    const elapsed = duration(projectedNow(data) - data.turn.startedAt);
    if (elapsed) ui.statusLabel.textContent += ` · ${elapsed}`;
  }
  ui.statusLabel.classList.toggle('long-status', ui.statusLabel.textContent.length > 23);
  streamingNow = !unavailable && data.status === 'streaming' && !quiet;
  ui.tpsSub.textContent = unavailable ? 'live rate unavailable'
    : thinking || readingNow || data.live?.silentSince || (data.gauge?.prompt && quiet) ? ''
    : data.status === 'streaming'
      ? quiet
        ? data.live?.subagent
          ? 'waiting for subagent output'
          : 'waiting for output'
          // One live speed on screen: the subline keeps its words and drops
          // the number while the hero counts the reply's own rate.
          : data.live?.subagent
            ? `${subagents.streaming > 1 ? `${subagents.streaming} subagents are` : 'a subagent is'} writing`
            : data.live?.estimated ? 'estimated from streamed output' : 'live engine reading'
      : data.status === 'tool'
        ? data.live?.subagent
          ? 'a subagent is running a tool · the model is not streaming'
          : 'a tool is running · the model is not streaming'
        : data.status === 'waiting-permission'
          ? 'paused on a permission request'
          : data.status === 'waiting-question'
            ? 'paused on a question'
            : data.loading
              ? 'reading this session’s history'
               : '';

  const members = Array.isArray(subagents.members) ? subagents.members : [];
  // A filter on a member that has left the tree (an hour quiet) has no row
  // left to click it off with, and would hold the chart empty: let it go.
  if (stepFilter && !members.some((item) => item.id === stepFilter)) stepFilter = null;
  refreshChartWindows(performance.now());
  drawLive(data);
  drawSteps(data);
  schedulePlots();
  // The first measured frame has laid out the default sections. Animate only
  // subsequent disclosure changes, never the reset when switching chats.
  paintSubagents(activeSubs, runningSubs, subagents.count ?? 0);
  ui.app.removeAttribute('data-still');
  const roster = Math.max(members.length, subagents.count ?? 0);
  ui.subsToggle.hidden = roster === 0;
  if (!members.length && subsDetailOpen) {
    subsDetailOpen = false;
    drawer(ui.subsDetail, ui.subsToggle, false);
  }
  ui.subsToggle.textContent = `${roster} subagent${roster === 1 ? '' : 's'}`;
  ui.subsToggle.dataset.filtered = stepFilter ? 'true' : 'false';
  ui.subsToggle.title = stepFilter
    ? 'the step chart is filtered to one subagent; open the list to change it'
    : 'every subagent session in this tree';
  paintSubsDetail(members, subagents.count ?? 0);

  const lastStep = data.live?.lastStep;
  const reply = data.gauge?.lastTurn;
  const heroAvg = reply?.tokensPerSecond;
  // At rest the dial already gives the reply average. Keep it as a reference
  // only while the dial is showing the next turn.
  const inFlight = data.status !== 'idle' || Boolean(data.doing)
    || Boolean(data.gauge?.reading) || Boolean(data.turn?.active);
  if (Number.isFinite(heroAvg) && heroAvg > 0) {
    const figure = `${heroAvg >= 100 ? heroAvg.toFixed(0) : heroAvg.toFixed(1)} tok/s avg`;
    ui.lastRate.textContent = inFlight ? `Last reply ${figure}` : '';
    // The active turn's running bill and the last step's duration don't belong
    // to the previous reply. Use its receipt until the new reply lands.
    ui.lastRest.textContent = inFlight
      ? Number.isFinite(reply.tokens) ? ` · ${compact(reply.tokens)} tok` : ''
      : '';
  } else {
    ui.lastRate.textContent = '';
    const note = stepRateNote(data);
    ui.lastRest.textContent = lastStep ? `last step ${seconds(lastStep.ms)}${note ? ` · ${note}` : ''}` : 'no finished step yet';
  }

  paintCells(rowNodes, data, Boolean(stableReadings) && !reducedMotion.matches && !document.hidden);
  if (!entered && !document.hidden) {
    entered = true;
    if (!replayEnd(data.recording, data.generatedAt)) enterRail();
  }
  if (landed && stableReadings && !reducedMotion.matches && !document.hidden) {
    cancelLandingMotion();
    if (ui.history.open) {
      const step = data.steps?.findLast(item => item.tps > 0 && !item.aborted
        && item.at > stableReadings.stepAt && item.at >= (data.turn?.startedAt ?? 0)
        && (!stepFilter || item.sub === stepFilter));
      lightNewStep(step);
    }
    let slot = 0;
    for (const [key, cell] of rowNodes) {
      if (cell.value.firstChild.textContent === stableReadings.values.get(key)) continue;
      landingMotion.push(cell.value.animate(
        [{ color: 'var(--g-land-ink)' }, { color: 'var(--oc-fg)' }],
        { delay: 160 + slot++ * 40, duration: 900, easing: 'ease-out' },
      ));
    }
  }
  if (!turnInProgress(data) || !stableReadings) {
    stableReadings = {
      stepAt: data.steps?.at(-1)?.at ?? 0,
      values: new Map([...rowNodes].map(([key, cell]) => [key, cell.value.firstChild.textContent])),
    };
  }
  ui.sessionCount.textContent = [`${compact(data.totals?.consumed)} tokens`,
    data.totals?.prompt > 0 && `${Math.round(data.totals.cacheHitRate * 100)}% cached`].filter(Boolean).join(' · ');
  const billed = data.cost?.billed?.total;
  ui.costSummary.textContent = Number.isFinite(billed) ? `${billed === 0 ? '$0' : moneyValue(billed)} billed` : '';
  paintCost(data);
  paintModels(data.cost);
  paintBudget(data);
  const totals = data.totals ?? {};
  // `live` says the session is working right now, not where the numbers came
  // from: an idle session keeps its usage record, and labelling a frozen number
  // "live" is the one thing a dashboard must not do.
  const working =
    data.status === 'streaming' ||
    data.status === 'tool' ||
    data.status === 'waiting-permission' ||
    data.status === 'waiting-question';
  const origin = working ? 'live' : totals.source === 'history' ? 'from history' : '';
  ui.source.textContent = origin;
  const recording = data.recording ?? null;
  const noLiveSamples = !Array.isArray(data.points) || data.points.length === 0;
  ui.foot.textContent = data.error
    ? `cannot read history: ${data.error}`
    : recording?.error
      ? `unable to save graph: ${recording.error}`
      : loadingSubs > 0
        ? `reading ${loadingSubs} subagent histor${loadingSubs === 1 ? 'y' : 'ies'}`
        : partialSubs > 0
          ? `${partialSubs} subagent histor${partialSubs === 1 ? 'y is' : 'ies are'} partial`
          : historyPartial
            ? 'history is partial'
            : recording?.state === 'unrecorded' && data.status === 'idle' && noLiveSamples
                ? 'no live recording yet · the next turn records automatically'
                : data.stream?.state === 'open'
                  ? 'live from OpenCode events'
                  : data.stream?.state === 'retrying'
                    ? 'events reconnecting'
                    : data.stream?.state === 'off'
                      ? 'totals update each turn · live rate unavailable'
                      : 'connecting to OpenCode events';
}

function handleError(error) {
  ui.app.hidden = true;
  cancelLandingMotion();
  const code = error instanceof HostRequestError ? error.code : '';
  const message = error instanceof Error ? error.message : String(error);
  if (code === 'NO_SERVICE' || code === 'NOT_GRANTED' || code === 'SERVICE_FAILED' || code === 'DISABLED') {
    showNotice(
      'banner',
      'warning',
      'The token service is not running',
      code === 'SERVICE_FAILED'
        ? `The local service stopped: ${message}`
        : 'Open Settings → Extensions → Gauge and allow the local service, then reopen this panel.',
    );
    return;
  }
  showNotice('banner', 'error', 'Gauge could not read the session', message);
}

let failures = 0;
let pollGeneration = 0;

function stopPolling() {
  pollGeneration += 1;
  inflight = false;
  if (timer) clearTimeout(timer);
  timer = null;
}

function startPolling() {
  stopPolling();
  if (!sessionId) return;
  // A poll already in flight when the session changes must not schedule a
  // second chain: two chains meant two requests per tick.
  const generation = pollGeneration;
  const loop = async () => {
    if (generation !== pollGeneration || document.hidden) return;
    await poll();
    if (generation !== pollGeneration || !sessionId) return;
    const delay = failures > 0 ? Math.min(5_000, 250 * 2 ** Math.min(4, failures)) : nextReadingDelay(current);
    timer = setTimeout(() => void loop(), delay);
  };
  void loop();
}

async function poll() {
  if (!sessionId || inflight || document.hidden) return;
  const asked = sessionId;
  const generation = pollGeneration;
  inflight = true;
  try {
    const result = await host.serviceRequest({
      method: 'GET',
      path: '/state',
      query: { session: asked, steps: String(lastStepsSeq), model: selectedModel },
    });
    // The frame may have moved to another session while this was in flight. The
    // answer describes the session that just left, so it must not paint.
    if (generation !== pollGeneration) return;
    const data = JSON.parse(result.body);
    // An omitted list means the sequence matched: keep the copy already drawn.
    if (Array.isArray(data.steps)) {
      lastSteps = data.steps;
      lastStepsSeq = data.stepsSeq;
    } else {
      data.steps = lastSteps;
    }
    // Expanded once per answer, not per display frame: polling updates the
    // measurements while requestAnimationFrame scrolls their existing history.
    data.points = seriesPoints(data);
    // The coarse series carries its own offsets: a quiet collector stops
    // ticking, so its buckets are not a contiguous grid.
    data.pointsWide = data.seriesWide ? seriesPoints(data, 'seriesWide') : null;
    data.pointsLong = data.seriesLong ? seriesPoints(data, 'seriesLong') : null;
    current = data;
    receivedAt = performance.now();
    failures = 0;
    render(data);
  } catch (error) {
    // A failure for the session that just left says nothing about this one.
    if (generation !== pollGeneration) return;
    failures += 1;
    handleError(error);
  } finally {
    if (generation === pollGeneration) inflight = false;
  }
}

host.onReady((ctx) => {
  applyHostReady(ctx, document.documentElement);
  document.documentElement.dataset.pointer = ctx.device?.pointer ?? '';
  document.documentElement.dataset.device = ctx.device?.formFactor ?? '';
  canAnchor = ctx.features?.openSessionAnchor === true;
  if (mounted) ui.stepOpen.hidden = !canAnchor || !pinnedStep?.id;
  if (!mounted) {
    mounted = true;
    document.head.append(el('style', '', instrument));
    ui = build();
    rowNodes = mountCells(ui.grid, ui.shares);
    for (const [cursor, draw] of [[ui.liveCursor, drawLive], [ui.stepCursor, drawSteps]]) {
      const inspect = () => { if (current) draw(current); };
      cursor.addEventListener('focus', inspect);
      cursor.addEventListener('input', () => {
        if (cursor === ui.stepCursor) pinStep(drawnSteps[cursor.valueAsNumber]);
        inspect();
      });
      cursor.addEventListener('blur', () => {
        cursor.removeAttribute('aria-valuetext');
        inspect();
      });
    }
    ui.stepCursor.addEventListener('keydown', event => {
      if (!['Enter', ' ', 'Escape'].includes(event.key)) return;
      event.preventDefault();
      pinStep(event.key === 'Escape' ? null : drawnSteps[ui.stepCursor.valueAsNumber]);
      if (current) drawSteps(current);
    });
    ui.stepClear.addEventListener('click', event => {
      stepHover = null;
      pinStep(null);
      // Keep a keyboard user's place. Focusing the range on a tap or click
      // would immediately show the bar that was just cleared.
      if (event.detail === 0) ui.stepCursor.focus({ preventScroll: true });
      if (current) drawSteps(current);
    });
    ui.stepOpen.addEventListener('click', async () => {
      const step = pinnedStep;
      if (!canAnchor || !sessionId || !step?.id || !drawnSteps.some(item => sameStep(item, step))) return;
      ui.stepOpen.disabled = true;
      ui.stepError.textContent = '';
      try {
        await host.openSession(step.sub || sessionId, { messageId: step.id });
      } catch (error) {
        if (pinnedStep === step) ui.stepError.textContent = error?.code === 'NOT_GRANTED'
          ? 'Allow chat access in Extensions.' : 'Couldn’t open this step.';
      } finally {
        ui.stepOpen.disabled = false;
      }
    });
    ui.output.addEventListener('toggle', () => {
      if (current) {
        drawLive(current);
        drawSteps(current);
      }
      schedulePlots();
    });
    ui.history.addEventListener('toggle', () => {
      if (current) drawSteps(current);
      schedulePlots();
    });
    const observer = new ResizeObserver(() => {
      if (current) {
        drawLive(current);
        drawSteps(current);
      }
    });
    observer.observe(ui.live);
    observer.observe(ui.stepsChart);
    // A finger can pin the same readout a mouse gets by hovering.
    const inspectLive = (event) => {
      const matrix = ui.live.getScreenCTM();
      if (!matrix) return;
      const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
      liveHoverX = point.x >= CHART_LEFT ? point.x : null;
      liveHoverY = point.y;
      if (current) drawLive(current);
    };
    ui.live.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'touch') inspectLive(event);
    });
    ui.live.addEventListener('click', inspectLive);
    ui.liveRange.addEventListener('click', () => {
      liveTargetMs = liveTargetMs < 300_000 ? 300_000 : liveTargetMs < ZOOM_MAX_MS ? ZOOM_MAX_MS : ZOOM_MIN_MS;
      zoomResetAt = Infinity;
      liveHoverX = liveHoverY = null;
      schedulePlots();
    });
    ui.stepRange.addEventListener('click', () => {
      stepTarget = stepTarget ? 0 : Math.min(STEP_MIN_BARS, stepFull);
      stepPan = 0;
      stepHover = null;
      stepResetAt = Infinity;
      if (current) drawSteps(current);
      schedulePlots();
    });
    // The wheel moves a target; the frame loop eases the drawn window towards
    // it, so both directions are one smooth movement with as many steps as the
    // hand makes. Hovering holds the view, leaving restarts the clock.
    ui.live.addEventListener(
      'wheel',
      (event) => {
        if (!current) return;
        event.preventDefault();
        liveHovering = true;
        const ratio = event.deltaY > 0 ? ZOOM_STEP : 1 / ZOOM_STEP;
        liveTargetMs = Math.min(ZOOM_MAX_MS, Math.max(ZOOM_MIN_MS, liveTargetMs * ratio));
        zoomResetAt = performance.now() + zoomResetMs();
        schedulePlots();
      },
      { passive: false },
    );
    ui.live.addEventListener('pointerenter', (event) => {
      if (event.pointerType !== 'touch') liveHovering = true;
    });
    ui.live.addEventListener('pointerleave', (event) => {
      if (event.pointerType === 'touch') return;
      liveHovering = false;
      if (zoomResetAt !== Infinity) zoomResetAt = performance.now() + zoomResetMs();
      liveHoverX = liveHoverY = null;
      if (current) drawLive(current);
    });
    ui.stepsChart.addEventListener(
      'wheel',
      (event) => {
        if (!current) return;
        event.preventDefault();
        stepHovering = true;
        const floor = Math.min(STEP_MIN_BARS, stepFull || STEP_MIN_BARS);
        const from = stepTarget > 0 ? stepTarget : stepFull || floor;
        const next = event.deltaY < 0 ? Math.max(floor, from * 0.8) : Math.min(stepFull || floor, from * 1.25);
        stepTarget = next >= (stepFull || floor) - 0.5 ? 0 : next;
        stepResetAt = performance.now() + zoomResetMs();
        schedulePlots();
      },
      { passive: false },
    );
    ui.stepsChart.addEventListener('pointerenter', (event) => {
      if (event.pointerType !== 'touch') stepHovering = true;
    });
    ui.stepsChart.addEventListener('pointerleave', (event) => {
      if (event.pointerType === 'touch') return;
      stepHovering = false;
      if (stepResetAt !== Infinity) stepResetAt = performance.now() + zoomResetMs();
    });
    // A reader who tabs into the roster keeps it open; the timer restarts on
    // every focus move and only closes it after they leave.
    ui.subsDetail.addEventListener('focusin', () => {
      subsDetailUntil = performance.now() + zoomResetMs();
    });
    ui.subsToggle.addEventListener('click', () => {
      subsDetailOpen = !subsDetailOpen;
      subsDetailKey = '';
      subsDetailUntil = performance.now() + zoomResetMs();
      if (current) paintSubsDetail(current.subagents?.members ?? []);
      drawer(ui.subsDetail, ui.subsToggle, subsDetailOpen);
    });
    ui.footCopy.addEventListener('click', async () => {
      if (!current) return;
      const text = statsMarkdown(current);
      try {
        // The guest frame is sandboxed without allow-same-origin, so the
        // clipboard API is blocked there by permissions policy. The host owns
        // the clipboard; navigator.clipboard is only the fallback for the page
        // test's same-origin frame.
        if (typeof host.writeClipboard === 'function') await host.writeClipboard(text);
        else await navigator.clipboard.writeText(text);
        flash(ui.footCopy, 'Copied');
      } catch (error) {
        ui.footCopy.title = String(error?.message ?? error);
        flash(ui.footCopy, 'Copy failed');
      }
    });
    // The limits load once; until they do the chip cannot open a form that
    // would save over them. A failed read says why and stays shut.
    ui.budgetChip.setAttribute('aria-expanded', 'false');
    host.storage
      .get(BUDGET_KEY)
      .then((value) => {
        budget = normalizeBudget(value);
        budgetQuiet = true;
        ui.budgetChip.disabled = false;
        if (current) render(current);
        else paintBudget(null);
      })
      .catch((error) => {
        ui.budgetChip.title = `budget unavailable: ${error?.message ?? error}`;
        console.warn('gauge: could not read the budget', error);
      });
    ui.budgetChip.addEventListener('click', () => {
      if (ui.budgetChip.getAttribute('aria-expanded') !== 'true') openBudgetForm();
      else closeBudgetForm();
    });
    ui.footCeiling.addEventListener('click', () => {
      ceilingMode = ceilingMode === 'session' ? 'turn' : 'session';
      ui.footCeiling.textContent = ceilingMode === 'turn' ? 'Turn peak' : 'Tree peak';
      if (current) {
        drawLive(current);
        drawSteps(current);
      }
    });
    const inspectStep = (event, redraw = true) => {
      if (drawnSteps.length === 0 || !(drawnSlot > 0)) return;
      const x = event.clientX - ui.stepsChart.getBoundingClientRect().left;
      const index = x < CHART_LEFT ? null : Math.min(drawnSteps.length - 1, Math.floor((x - CHART_LEFT) / drawnSlot));
      if (index === stepHover) return;
      stepHover = index;
      if (redraw && current && !pinnedStep) drawSteps(current);
    };
    ui.stepsChart.addEventListener('pointerleave', (event) => {
      if (event.pointerType === 'touch') return;
      if (stepHover === null) return;
      stepHover = null;
      if (current && !pinnedStep) drawSteps(current);
    });
    // Drag the step window back through history. The chart keeps no scrollbar:
    // the gesture is the scrollbar, and the window snaps back with the zoom.
    ui.stepsChart.addEventListener('pointerdown', (event) => {
      if (!current || drawnSteps.length === 0 || !(drawnSlot > 0)) return;
      if (!event.isPrimary || event.button !== 0) return;
      stepDrag = { pan: stepPan, x: event.clientX, y: event.clientY, slot: drawnSlot, moved: false };
      inspectStep(event);
      ui.stepsChart.setPointerCapture?.(event.pointerId);
    });
    ui.stepsChart.addEventListener('pointermove', (event) => {
      const distance = stepDrag ? event.clientX - stepDrag.x : 0;
      if (stepDrag && Math.hypot(distance, event.clientY - stepDrag.y) >= 5) stepDrag.moved = true;
      if (!stepDrag || stepShown >= stepFull || Math.abs(distance) < 5) {
        if (event.pointerType !== 'touch') inspectStep(event);
        return;
      }
      const moved = distance / stepDrag.slot;
      stepPan = Math.max(0, stepDrag.pan + moved);
      stepHover = null;
      drawSteps(current);
    });
    const endDrag = event => {
      if (!stepDrag) return;
      if (event.type === 'pointerup' && !stepDrag.moved &&
          Math.hypot(event.clientX - stepDrag.x, event.clientY - stepDrag.y) < 5) {
        inspectStep(event, false);
        const step = drawnSteps[stepHover];
        pinStep(step && pinnedStep && sameStep(step, pinnedStep) ? null : step);
        if (event.pointerType === 'touch') stepHover = null;
        if (current) drawSteps(current);
      }
      stepDrag = null;
      if (stepResetAt !== Infinity) stepResetAt = performance.now() + zoomResetMs();
    };
    ui.stepsChart.addEventListener('pointerup', endDrag);
    ui.stepsChart.addEventListener('pointercancel', endDrag);
  }
  ui.app.dataset.surface = ctx.surface;
  cancelLandingMotion();
  ui.face.configure(ctx);
});

host.onSession((session) => {
  if (!mounted) return;
  const model = session?.model;
  selectedModel = typeof model === 'string' ? model : '';
  sessionTitle = typeof session?.title === 'string' ? session.title : '';
  modelLabel = typeof model === 'string' ? model.replace(/^.*\//, '') : typeof model?.name === 'string' ? model.name : '';
  const nextSession = session?.id ?? null;
  if (nextSession === sessionId && (nextSession || notice.childNodes.length)) return;
  // Bring back the meter on each new chat. Polls in the same chat leave the
  // reader's disclosures alone.
  ui.face.reset();
  cancelLandingMotion();
  for (const animation of ui.app.getAnimations({ subtree: true })) animation.cancel();
  stableReadings = null;
  ui.app.setAttribute('data-still', '');
  for (const section of ui.app.querySelectorAll('.rail-section')) {
    section.open = Boolean(nextSession) && section.hasAttribute('data-default-open');
  }
  ui.model.textContent = modelLabel;
  ui.model.title = sessionTitle;
  streamingNow = false;
  ui.lastRate.textContent = '';
  ui.lastRest.textContent = 'no finished step yet';
  lastSteps = [];
  lastStepsSeq = -1;
  liveWindowMs = ZOOM_MIN_MS;
  liveTargetMs = ZOOM_MIN_MS;
  stepTarget = 0;
  stepShown = 0;
  stepFull = 0;
  stepPan = 0;
  stepDrag = null;
  stepFilter = null;
  subsDetailOpen = false;
  subsDetailKey = '';
  ui.subsDetail.hidden = true;
  ui.subsDetail.closest('.drawer').inert = true;
  ui.subsToggle.setAttribute('aria-expanded', 'false');
  ui.subsDetailList.replaceChildren();
  ui.subsDetailMeta.textContent = '';
  ui.subsToggle.hidden = true;
  subRows.clear();
  ui.subsList.replaceChildren();
  ui.subsBlock.hidden = true;
  ui.subsBlock.closest('.drawer').inert = true;
  // The drawn chart belongs to the session that left: force the empty one, and
  // never let the idle skip compare against the previous session's drawing.
  lastDrawnKey = '';
  stepHover = null;
  stepDrag = null;
  pinStep(null);
  liveHovering = stepHovering = false;
  zoomResetAt = stepResetAt = 0;
  liveHoverX = null;
  liveHoverY = null;
  sessionId = nextSession;
  current = null;
  clearNotice();
  // Everything on screen describes the session that left: its totals, cost,
  // steps, curve and subagents. Painted empty here, they cannot sit under the
  // new session's name until its first answer lands.
  paintCells(rowNodes, {});
  ui.sessionCount.textContent = '';
  ui.costSummary.textContent = '';
  paintCost({});
  paintModels({});
  budgetQuiet = true;
  paintBudget(null);
  // The header too: the session that left may have been generating, and its
  // dot and turn timer must not sit under the new session's name
  // for the first load (up to six seconds on a long history).
  ui.statusLabel.textContent = STATUS.idle;
  ui.tpsSub.textContent = '';
  paintSubagents([], 0, 0);
  drawSteps({ steps: [], stepsKnown: 0 });
  drawLive({ points: [], rates: { avg: 0, peak: 0 } });
  ui.source.textContent = '';
  // The footer names the previous session's recording or stream; it must not
  // sit under the new session's name until the first answer lands.
  ui.foot.textContent = '';
  if (!sessionId) {
    ui.app.style.display = 'none';
    stopPolling();
    showNotice('empty', 'neutral', 'No session open', 'Open a chat and this panel follows it.');
    return;
  }
  ui.app.style.display = '';
  startPolling();
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    if (plotFrame !== null) cancelAnimationFrame(plotFrame);
    plotFrame = null;
    lastPlotFrame = 0;
    cancelLandingMotion();
  } else void poll();
});

motionChanges.addEventListener('change', event => {
  if (event.matches && ui) {
    cancelLandingMotion();
    for (const animation of ui.app.getAnimations({ subtree: true })) animation.cancel();
  }
  if (current) render(current);
});
