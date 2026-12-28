// Aggregates token usage for one session from OpenCode's own API and event stream.
// No DOM, no host: the server in ./main.js hands it an `apiGet` function.
import { ratesOf } from '../../shared/chart.js';
import { isPeakAt, tariffTiers, timeTariff } from '../../shared/pricing.js';
import { computeApiValue, resolvePrice } from '../../shared/price-resolve.js';
import { BURST_WINDOW_MS, generationMs, isLocalStep, tokenWindowRate } from './speed.js';
import { usualStart } from './reading.js';

const HISTORY_PAGES = 20;
const HISTORY_PAGE_SIZE = 100;
const MAX_STEPS = 1000;
const SERIES_POINTS = 240;
// The coarse ring behind the live one: one bucket per second, five minutes of
// it, so the panel can zoom the chart out from 60 s to 5 min.
const LONG_POINTS = 300;
// Below a minute of buckets the live series already covers the window, and the
// coarse one would only repeat it.
const LONG_MIN_POINTS = 61;
const SERIES_INTERVAL_MS = 250;
const LONG_BUCKET_MS = 1000;
const LIVE_WINDOW_MS = 3_000;
// A cloud model sends its thinking in short bursts. Once its pace is known the
// live speed is read over a little longer, so the needle doesn't drop between them.
const PACE_WINDOW_MS = 5_000;
// How far the flow of visible text may pull it from the speed the model was
// last measured at. Unbounded, it read 66-381% of the finished step's speed.
const PACE_SWAY = 0.25;
// Between two parts of a step there is a short gap. Longer than this, with the
// stream still open, the model is writing something it isn't showing yet.
const SILENT_AFTER_MS = 700;
const DEFAULT_CHARS_PER_TOKEN = 0.28;
// A tool's argument JSON follows a schema, not a thought: past this many
// characters per call it stops saying anything about generation speed.
const TOOL_CHARS_MAX = 200;
// Which subagent states still count as working, best first for the list.
const SUBAGENT_RANK = { streaming: 0, tool: 1, 'waiting-permission': 2, 'waiting-question': 2 };
// How many tree members the roster carries. The list is drawn, not scrolled to
// the end, and a delegating turn can name dozens.
const ROSTER_CAP = 200;
// A subagent is worth listing for an hour after it last moved. Past that the
// roster is a museum, and every entry is a read the tree does not need.
const ROSTER_TTL_MS = 60 * 60_000;
// The chart's own hour: ten-second buckets, 360 of them. A second-granular hour
// would be 3,600 numbers on every poll; this is 2 KB.
const WIDE_POINTS = 360;
const WIDE_BUCKET_MS = 10_000;

export const LIVE_TYPES = new Set([
  'session.execution.started',
  'session.execution.succeeded',
  'session.execution.failed',
  'session.execution.interrupted',
  'session.step.started',
  'session.step.first-token',
  'session.step.streamed',
  'session.step.ended',
  'session.step.failed',
  'session.text.started',
  'session.text.delta',
  'session.text.ended',
  'session.reasoning.started',
  'session.reasoning.delta',
  'session.reasoning.ended',
  'session.tool.input.started',
  'session.tool.input.delta',
  'session.tool.input.ended',
  'session.tool.called',
  'session.tool.success',
  'session.tool.failed',
  'session.compaction.started',
  'session.compaction.ended',
  'session.compaction.failed',
  'session.usage.updated',
  'session.usage.recorded',
  'permission.asked',
  'permission.replied',
  'form.created',
  'form.replied',
  'form.cancelled',
]);

/**
 * The speed nine in ten of a model's recent steps stay under. The dial takes
 * its scale from this: one freak step, or a faster model earlier in the chat,
 * must not leave the needle lying flat.
 */
function usualTop(derived, key, provider, model) {
  derived.topByModel ??= new Map();
  if (derived.topByModel.has(key)) return derived.topByModel.get(key);
  const rates = [];
  for (let i = derived.steps.length - 1; i >= 0 && rates.length < 60; i -= 1) {
    const step = derived.steps[i];
    if (step.tps > 0 && !step.aborted && step.model === model && step.provider === provider) rates.push(step.tps);
  }
  rates.sort((a, b) => a - b);
  const top = rates.length ? rates[Math.floor((rates.length - 1) * 0.9)] : null;
  derived.topByModel.set(key, top);
  return top;
}

const emptyTotals = () => ({
  input: 0,
  output: 0,
  reasoning: 0,
  cacheRead: 0,
  cacheWrite: 0,
  cost: 0,
  steps: 0,
});

/** `pace` is shared by a service's collectors: what one chat learns of a model, the next one knows. */
export function createCollector(id, pace = new Map()) {
  return {
    id,
    pace,
    // A subagent's session names its parent; the service fills this in when it
    // learns the lineage. A watched parent's numbers are the sum of its tree.
    parentId: null,
    // The session's own title, for the rail panel's subagent list.
    title: null,
    watched: false,
    watchedAt: 0,
    lineageAt: 0,
    lineageTriedAt: 0,
    lineageLoading: false,
    // The model the session is running, for the recovered cost rates, and the
    // provider that bills it, for a time-of-day tariff when it has one.
    model: null,
    provider: null,
    status: 'idle',
    // How many tool calls are running right now. A turn can run two at once,
    // and the first to finish must not hand the status back while the other
    // is still running.
    pendingTools: 0,
    // The tool calls running now, by call id: { name, since }. `since` is the
    // event's own time the call began running, so the line can count it up.
    runningTools: new Map(),
    // Tool names from `session.tool.input.started`, by call id, until the call runs.
    toolNames: new Map(),
    // A compaction under way: { since }, from its started event until its
    // ended or failed one. The summary streaming does not end it.
    compacting: null,
    // A local engine's own tok/s by step id, kept whether the step is here yet or not.
    engineFigures: new Map(),
    error: null,
    totals: emptyTotals(),
    // Reasoning tokens split out of `output` when the provider reports none
    // (reasoning === 0) but reasoning text streamed. Settled steps accumulate
    // here; snapshot() splits them back out of output without double-counting.
    estimatedReasoning: 0,
    totalsFrom: 'history',
    steps: [],
    stepsSeq: 0,
    // The full history count, even when steps is capped at 1000.
    knownSteps: 0,
    series: [],
    // One bucket per second: { t: start of that second, sum, n }. The average
    // is worked out when the snapshot is built, so a bucket stays one object.
    seriesLong: [],
    // One bucket per ten seconds: { t, sum, n }, an hour at most.
    seriesWide: [],
    chars: [],
    charsPerToken: DEFAULT_CHARS_PER_TOKEN,
    stream: null, // { started, streamed, messageID, chars, firstOutputAt, startedAt, toolChars, toolCharsRaw, reasoningChars, hadTool, deltaParts, openParts, shown }
    // Fallback dedup set for parts that streamed before a collector opened
    // mid-step (stream is null), so an `.ended` never double-counts a `.delta`.
    deltaParts: new Set(),
    turnActive: false,
    // When the current or last user turn began, for the last-turn cost. The
    // service fills it from the last user message when it opens mid-turn.
    turnStartedAt: 0,
    turnStartTriedAt: 0,
    turnStartLoading: false,
    ttftMs: null,
    lastTtftMs: null,
    lastStep: null,
    historyAt: 0,
    historyPartial: false,
    // True when the first-load deadline cut the history short. The service then
    // retries it once the turn is quiet, instead of leaving it wrong for the
    // five minutes until the reconcile.
    historyCut: false,
    historyTriedAt: 0,
    loading: null,
    // The merged, sorted step list and what snapshot() derives from it; built
    // again only when a member's step list changes.
    derived: null,
    touchedAt: Date.now(),
  };
}

export function wantsEvent(type) {
  return LIVE_TYPES.has(type);
}

// A tool event names its call with `callID`, `id` or `toolCallID`: the same
// readings main.ts's `readToolCallID` takes, so the two agree on one call.
const callIdOf = (data) => {
  for (const key of ['callID', 'id', 'toolCallID']) {
    if (typeof data[key] === 'string' && data[key]) return data[key];
  }
  return '';
};
// A turn runs a handful of calls. A call that never reports its end must not
// grow these maps for the life of the service.
const TOOL_MAP_MAX = 64;
const dropOldest = (map) => {
  if (map.size > TOOL_MAP_MAX) map.delete(map.keys().next().value);
};

function rememberToolName(collector, data) {
  const id = callIdOf(data);
  if (!id || typeof data.name !== 'string' || !data.name) return;
  collector.toolNames.delete(id);
  collector.toolNames.set(id, data.name.slice(0, 64));
  dropOldest(collector.toolNames);
}

function startTool(collector, data, at) {
  const id = callIdOf(data) || `anon:${at}:${collector.runningTools.size}`;
  collector.runningTools.set(id, { name: collector.toolNames.get(id) ?? null, since: at });
  dropOldest(collector.runningTools);
}

function finishTool(collector, data) {
  const id = callIdOf(data);
  if (id) {
    // A result for a call this collector never saw start leaves the running calls alone.
    collector.toolNames.delete(id);
    collector.runningTools.delete(id);
    return;
  }
  // No id to match: the oldest call still running is the one that ended.
  const oldest = collector.runningTools.keys().next().value;
  if (oldest !== undefined) {
    collector.runningTools.delete(oldest);
    collector.toolNames.delete(oldest);
  }
}

/** Nothing is running any more: the count and the calls clear together. */
export function clearTools(collector) {
  collector.pendingTools = 0;
  collector.runningTools.clear();
}

/** A session found gone on reconcile: it is idle, and nothing it ran is still going. */
export function sessionGone(collector) {
  collector.status = 'idle';
  collector.turnActive = false;
  collector.stream = null;
  clearTools(collector);
  collector.compacting = null;
}

/**
 * A local engine's own tok/s for one step. The step's row takes that rate, and
 * its span becomes its tokens over that rate, so the averages built from the
 * rows agree with the engine. The figure is kept by step id, so it still lands
 * when the step's own end arrives after the engine's.
 */
export function noteEngineFigure(collector, stepId, tps) {
  if (!stepId || !(tps > 0)) return false;
  collector.engineFigures.delete(stepId);
  collector.engineFigures.set(stepId, tps);
  dropOldest(collector.engineFigures);
  const step = collector.steps.find((item) => item.id === stepId);
  if (!step || !(step.tokens > 0)) return false;
  step.tps = Math.round(tps * 10) / 10;
  step.ms = Math.round((step.tokens / tps) * 1000);
  collector.stepsSeq += 1;
  return true;
}

/**
 * What the chat is doing right now and since when: a compaction if one is under
 * way, else the most recently started tool call still running. `ms` is counted
 * from the event's own time, so each poll shows it moving.
 */
export function doingOf(collector, now) {
  if (collector.compacting) return { kind: 'compaction', ms: Math.max(0, now - collector.compacting.since) };
  let newest = null;
  for (const entry of collector.runningTools.values()) {
    if (!newest || entry.since >= newest.since) newest = entry;
  }
  return newest ? { kind: 'tool', name: newest.name, ms: Math.max(0, now - newest.since) } : null;
}

/** The part a text, reasoning or tool-input event belongs to. */
function partKey(type, data) {
  const kind = type.includes('reasoning') ? 'reasoning' : type.includes('tool.input') ? 'tool' : 'text';
  return `${kind}:${data.assistantMessageID ?? ''}:${data.ordinal ?? data.id ?? ''}`;
}

const kindOf = (type) => type.includes('reasoning') ? 'thought' : type.includes('tool.input') ? 'tool' : 'text';
const routeKey = (route) => `${route?.provider ?? ''}/${route?.model ?? ''}`;

/**
 * Follow which parts of the step are arriving. A part that opens starts a
 * visible stretch; when the last one closes and the stream goes on, the model
 * is writing out of sight and `silentSince` says from when.
 */
function notePart(stream, type, data, at) {
  if (!stream || !/^session\.(text|reasoning|tool\.input)\./.test(type)) return;
  const key = partKey(type, data), shown = stream.shown[kindOf(type)];
  if (type.endsWith('.ended')) {
    if (stream.openParts.delete(key) && shown?.from) {
      shown.ms += Math.max(0, at - shown.from);
      shown.from = null;
    }
    if (stream.openParts.size === 0) stream.silentSince ??= at;
    return;
  }
  if (stream.openParts.has(key)) return;
  stream.openParts.add(key);
  if (shown) shown.from ??= at;
  if (stream.silentSince || !stream.shownSince) stream.shownSince = at;
  stream.silentSince = null;
}

const silentFor = (stream, now) =>
  stream?.silentSince && !stream.streamedAt && now - stream.silentSince >= SILENT_AFTER_MS ? stream.silentSince : null;

/**
 * What a finished step teaches about its model: how fast it runs, and what one
 * visible character stands for in tokens. A provider that only summarises its
 * thinking shows few characters for the tokens it spends (about four each on
 * one model, under one on another), so thinking and text keep separate figures.
 */
function learnPace(collector, step, shown) {
  if (!(step.tps > 0) || !(step.ms >= BURST_WINDOW_MS)) return;
  const key = routeKey(step), known = collector.pace.get(key) ?? { tps: step.tps };
  // A history refresh, including one in another chat, must not retrain the
  // model on old steps. A single burst can pull the baseline up by at most 40%.
  if (step.at <= known.at) return;
  known.at = step.at;
  known.tps = known.tps * 0.6 + Math.min(known.tps * 2, step.tps) * 0.4;
  for (const kind in shown) {
    const { chars, ms } = shown[kind];
    if (!(chars >= 20) || !(ms >= 400)) continue;
    const worth = Math.min(30, Math.max(0.02, (step.tps * ms) / 1000 / chars));
    known[kind] = known[kind] === undefined ? worth : known[kind] * 0.7 + worth * 0.3;
  }
  collector.pace.set(key, known);
}

function addChars(collector, type, data, at) {
  const delta = type.endsWith('.delta');
  // `session.tool.input.ended` may carry the whole argument in `data.input`
  // (a string or an object) instead of `data.text`; measure whichever arrived.
  let n;
  if (delta) {
    n = typeof data.delta === 'string' ? data.delta.length : 0;
  } else if (type === 'session.tool.input.ended') {
    if (typeof data.text === 'string') n = data.text.length;
    else if (typeof data.input === 'string') n = data.input.length;
    else if (data.input !== undefined && data.input !== null) n = JSON.stringify(data.input).length;
    else n = 0;
  } else {
    n = typeof data.text === 'string' ? data.text.length : 0;
  }
  if (!n) return;
  // A part that streamed its deltas already counted them; its ended event then
  // repeats the whole text (measured: 215 delta chars, 215 ended chars). Add
  // only parts that arrive whole, as some providers send them. When the
  // collector opened mid-step there is no stream yet, so fall back to a
  // collector-level set and never double-count a `.delta` behind its `.ended`.
  const parts = collector.stream ? (collector.stream.deltaParts ??= new Set()) : (collector.deltaParts ??= new Set());
  const key = partKey(type, data);
  if (!delta && parts.has(key)) return;
  if (delta) parts.add(key);
  // Reasoning characters are counted on their own so a step whose provider
  // reports no reasoning_tokens can still split them out of `output` later.
  if (
    collector.stream &&
    (type === 'session.reasoning.delta' || type === 'session.reasoning.ended') &&
    (!data.assistantMessageID || !collector.stream.messageID || collector.stream.messageID === data.assistantMessageID)
  ) {
    collector.stream.reasoningChars += n;
  }
  const shown = collector.stream?.shown[kindOf(type)];
  if (shown) shown.chars += n;
  const isTool = type === 'session.tool.input.delta' || type === 'session.tool.input.ended';
  if (isTool) {
    if (!collector.stream) return;
    // The rolling window stays capped per tool call, but the calibration total
    // must not be: a 10k-char write call is ~2500 output tokens, and capping the
    // counted chars to 200 poisoned `calibrate()` into a huge ratio.
    collector.stream.toolCharsRaw += n;
    const toolKey = typeof data.id === 'string' ? data.id : 'tool';
    const used = collector.stream.toolChars.get(toolKey) ?? 0;
    const capped = Math.min(n, Math.max(0, TOOL_CHARS_MAX - used));
    collector.stream.toolChars.set(toolKey, used + capped);
    // Even a fully-capped call (capped === 0) still feeds the uncapped
    // calibration total, but adds no zero-char bucket to the window.
    addWindowChars(collector, data, capped, at, n, 'tool');
    return;
  }
  addWindowChars(collector, data, n, at, n, kindOf(type));
}

function addWindowChars(collector, data, windowN, at, rawN = windowN, kind = 'text') {
  // `stream.chars` is the calibration total and stays uncapped; the rolling
  // `chars` window is the rate source and stays capped (windowN). A part that
  // arrived with no message id still belongs to the open stream.
  if (collector.stream) {
    if (typeof data.assistantMessageID === 'string' && !collector.stream.messageID) {
      collector.stream.messageID = data.assistantMessageID;
    }
    if (!data.assistantMessageID || !collector.stream.messageID || collector.stream.messageID === data.assistantMessageID) {
      collector.stream.chars += rawN;
    }
  }
  // A zero-width entry would add nothing to the rate; skip the push but keep the
  // uncapped calibration total above.
  if (windowN > 0) {
    // The window scan breaks at the first old bucket, so the array has to stay
    // sorted even if a re-delivered event carries an earlier timestamp.
    const previous = collector.chars[collector.chars.length - 1];
    const t = previous && previous.t > at ? previous.t : at;
    collector.chars.push({ t, n: windowN, kind });
    const floor = t - LIVE_WINDOW_MS * 2;
    while (collector.chars.length && collector.chars[0].t < floor) collector.chars.shift();
  }
}

function noteFirstOutput(collector, type, at) {
  if (!collector.stream) return;
  const isOutput =
    type === 'session.step.first-token' ||
    type === 'session.text.started' ||
    type === 'session.text.delta' ||
    type === 'session.reasoning.started' ||
    type === 'session.reasoning.delta' ||
    type === 'session.tool.input.started' ||
    type === 'session.tool.input.delta';
  if (!isOutput) return;
  if (collector.stream.firstOutputAt && type !== 'session.step.first-token') return;
  if (type === 'session.step.first-token') at = collector.stream.firstTokenAt;
  collector.stream.firstOutputAt = at;
  const startedAt = collector.stream.started;
  collector.ttftMs = startedAt ? Math.max(0, at - startedAt) : null;
}

function charsInWindow(collector, now) {
  let sum = 0;
  for (let i = collector.chars.length - 1; i >= 0; i -= 1) {
    const bucket = collector.chars[i];
    if (now - bucket.t > LIVE_WINDOW_MS) break;
    sum += bucket.n;
  }
  return sum;
}

/** The tokens the visible text of the last few seconds stands for, at this model's own pace. */
function tokensInWindow(collector, now, pace) {
  let sum = 0;
  for (let i = collector.chars.length - 1; i >= 0; i -= 1) {
    const bucket = collector.chars[i];
    if (now - bucket.t > PACE_WINDOW_MS || bucket.t < collector.stream.shownSince) break;
    sum += bucket.n * (pace[bucket.kind] ?? collector.charsPerToken);
  }
  return sum;
}

function sameShape(tokens) {
  return {
    input: tokens?.input ?? 0,
    output: tokens?.output ?? 0,
    reasoning: tokens?.reasoning ?? 0,
    cacheRead: tokens?.cache?.read ?? 0,
    cacheWrite: tokens?.cache?.write ?? 0,
  };
}

function calibrate(collector, chars, tokens, allowOverOne = false) {
  if (!chars || !tokens) return;
  // tokens per character, so chars/s × this = tokens/s.
  // Above 1 is real only when the provider explicitly reported hidden or
  // encrypted reasoning tokens: its stream then carries many tokens for each
  // visible character. Without that report a ratio above 1 means the counted
  // chars are missing (a capped tool call, a message with no body), so clamp it.
  const ratio = tokens / chars;
  if (!Number.isFinite(ratio) || ratio <= 0) return;
  const clamped = Math.min(allowOverOne ? 6 : 1, Math.max(0.02, ratio));
  collector.charsPerToken = collector.charsPerToken * 0.7 + clamped * 0.3;
}

/**
 * A cumulative reading raises a counter and never lowers it: OpenCode's usage
 * record and the live event stream differ by a rounding step, and a running
 * meter may not fall back on that. `cost` and `steps` join when given.
 */
function raisedTotals(current, shape, cost = null, steps = null) {
  return {
    input: Math.max(current.input, shape.input),
    output: Math.max(current.output, shape.output),
    reasoning: Math.max(current.reasoning, shape.reasoning),
    cacheRead: Math.max(current.cacheRead, shape.cacheRead),
    cacheWrite: Math.max(current.cacheWrite, shape.cacheWrite),
    cost: Math.max(current.cost, typeof cost === 'number' ? cost : current.cost),
    steps: typeof steps === 'number' ? Math.max(current.steps, steps) : current.steps,
  };
}

/**
 * Seed a session from OpenCode's own record (the shape `/api/session` and
 * `/api/session/{id}` answer): its `tokens` and `cost` are cumulative and hold
 * that session's own work only. A child's record therefore carries everything
 * a subagent did before the meter was pointed at its parent, and summing the
 * records of a tree does not count a step twice.
 */
export function applyRecord(collector, record) {
  if (!record) return;
  // OpenCode's own "last touched" for this session. The scanner's own timestamp
  // says when it last looked, which never ages, so it cannot decide this.
  const updated = record.time?.updated ?? record.time?.created;
  if (typeof updated === 'number' && updated > (collector.recordUpdatedAt ?? 0)) {
    collector.recordUpdatedAt = updated;
  }
  if (typeof record.title === 'string' && record.title) collector.title = record.title;
  if (typeof record.model?.id === 'string') collector.model = record.model.id;
  if (typeof record.model?.providerID === 'string') collector.provider = record.model.providerID;
  const busy = record.time?.busy;
  const idle = record.time?.idle;
  const working = Boolean(busy && (!idle || busy > idle));
  // A compaction that started before the session last went idle is over, even
  // when its ended event was missed (a reconnect or the stream cut).
  if (!working && collector.compacting && typeof idle === 'number' && idle > collector.compacting.since) {
    collector.compacting = null;
  }
  if (working) {
    // A session is working when it went busy after it last went idle. It may be
    // streaming or running a tool; the next event says which, and until then a
    // live rate of zero with a breathing dot is the honest reading.
    if (collector.status === 'idle') collector.status = 'streaming';
    collector.turnActive = true;
  } else if (collector.status !== 'failed') {
    // The record says the session is not running. A missed event (a reconnect
    // or the 55 s stream cut) must not leave the dot breathing or a tool glow
    // forever. An in-flight step is left alone unless the record went idle
    // after that step started, which makes the step stale too.
    const staleStream = Boolean(collector.stream && idle && collector.stream.startedAt && idle > collector.stream.startedAt);
    if (!collector.stream || staleStream) {
      collector.status = 'idle';
      collector.turnActive = false;
      collector.stream = null;
      clearTools(collector);
    }
  }
  const tokens = record.tokens;
  if (!tokens) return;
  collector.totals = raisedTotals(collector.totals, sameShape(tokens), record.cost);
  collector.totalsFrom = 'usage';
}

function pushStep(collector, step) {
  // A step that generated nothing (input only) still carries cost and tokens;
  // history keeps it, so the live path must too. Only a truly empty step skips.
  if (!(step.total > 0 || step.cacheRead > 0 || step.cacheWrite > 0 || step.cost > 0)) return;
  collector.stepsSeq += 1;
  collector.steps.push(step);
  if (collector.steps.length > MAX_STEPS) collector.steps.splice(0, collector.steps.length - MAX_STEPS);
}

/**
 * The span of a step's visible parts, for a record from an OpenCode that did
 * not note the first token. It misses a tool call written out of sight, so it
 * only stands in when there is nothing better.
 */
function partSpan(message) {
  const parts = Array.isArray(message?.content) ? message.content : [];
  let start = 0;
  let end = 0;
  let tool = false;
  for (const part of parts) {
    const time = part?.time ?? {};
    if (part?.type === 'text' || part?.type === 'reasoning') {
      if (typeof time.created === 'number' && (!start || time.created < start)) start = time.created;
      if (typeof time.completed === 'number' && time.completed > end) end = time.completed;
    } else if (part?.type === 'tool') {
      // A tool call is generated before it runs. Its input stream is the step's
      // output, but `ran` and `completed` are the tool's own run; using them
      // counted the run against the model. Measure to the end of the model's
      // stream instead, as the live path does.
      tool = true;
      if (typeof time.created === 'number' && (!start || time.created < start)) start = time.created;
    }
  }
  if (tool && !end && typeof message?.time?.streamed === 'number') end = message.time.streamed;
  return start && end && end > start ? { start, end } : null;
}

function stepFromMessage(message, estReasoning = 0) {
  const tokens = message?.tokens;
  const created = message?.time?.created;
  const streamed = message?.time?.streamed;
  if (!tokens || typeof created !== 'number') return null;
  const output = (tokens.output ?? 0) + (tokens.reasoning ?? 0);
  const span = partSpan(message);
  const firstToken = message.time.firstToken ?? span?.start ?? null;
  const endAt = typeof streamed === 'number' ? streamed : span?.end ?? created;
  const ms = generationMs(created, firstToken, endAt);
  const model = typeof message.model?.id === 'string' ? message.model.id : null;
  const provider = typeof message.model?.providerID === 'string' ? message.model.providerID : null;
  const rate = tokenWindowRate(output, ms, isLocalStep(provider, model));
  return {
    id: message.id,
    at: typeof streamed === 'number' ? streamed : created,
    model,
    provider,
    tokens: output,
    total: (tokens.input ?? 0) + output,
    cost: typeof message.cost === 'number' ? message.cost : 0,
    cacheRead: tokens.cache?.read ?? 0,
    cacheWrite: tokens.cache?.write ?? 0,
    ms,
    tps: rate === null ? null : Math.round(rate * 10) / 10,
    ttftMs: firstToken ? Math.max(0, firstToken - created) : null,
    // A step the user stopped keeps its tokens in the totals, but its span
    // includes the time after the stop, so it cannot say anything about speed.
    aborted: Boolean(message.error),
    measured: true,
    // Reasoning tokens split out of `output` when the provider reported none.
    // Internal only: snapshot()'s wire rows never carry it (the page test pins
    // the exact wire keys).
    estReasoning,
  };
}

/**
 * Rebuild a collector from its history.
 *
 * `stepsOnly` is for a subagent collector: its totals come from OpenCode's
 * cumulative usage record, which is exact, while its history is read for the
 * per-step chart. The pages carry at most `HISTORY_PAGES × HISTORY_PAGE_SIZE`
 * steps, so a very long subagent's history must not replace the exact record
 * with a partial sum.
 */
export async function loadHistory(collector, apiGet, deadline = 0, { stepsOnly = false } = {}) {
  if (collector.loading) return collector.loading;
  collector.historyTriedAt = Date.now();
  const run = (async () => {
    const messages = [];
    let cursor = null;
    let complete = true;
    // The deadline is the only cut the service retries on its own.
    let cutByDeadline = false;
    for (let page = 0; page < HISTORY_PAGES; page += 1) {
      // The first request must answer before the host's 20 s timeout, so a long
      // session loads what fits and reconciles the rest on a later poll.
      if (deadline && Date.now() > deadline) {
        complete = false;
        cutByDeadline = true;
        break;
      }
      // A cursor already carries the order: OpenCode answers 400 when both are sent.
      const query = new URLSearchParams({ type: 'assistant', limit: String(HISTORY_PAGE_SIZE) });
      if (cursor) query.set('cursor', cursor);
      else query.set('order', 'desc');
      const answer = await apiGet(`/api/session/${encodeURIComponent(collector.id)}/message?${query.toString()}`);
      const data = Array.isArray(answer?.data) ? answer.data : [];
      messages.push(...data);
      cursor = answer?.cursor?.next ?? null;
      if (!cursor || data.length === 0) break;
    }
    // The page cap or the first-load deadline leaves a cursor behind: the
    // totals and step count are a lower bound until the next reconcile.
    if (cursor) complete = false;
    messages.sort((a, b) => (a?.time?.created ?? 0) - (b?.time?.created ?? 0));

    const totals = emptyTotals();
    const steps = [];
    // Calibration reads only messages that actually streamed a body: one with
    // tokens but no part would add output tokens over zero chars and inflate the
    // ratio. `hasReportedReasoning` decides whether calibrate may go above one
    // token per visible character (an explicit reasoning report is the only
    // honest reason for that).
    let calibChars = 0;
    let calibTokens = 0;
    let hasReportedReasoning = false;
    let histEstReasoning = 0;
    for (const message of messages) {
      if (message?.type !== 'assistant' || !message.tokens) continue;
      const shape = sameShape(message.tokens);
      totals.input += shape.input;
      totals.output += shape.output;
      totals.reasoning += shape.reasoning;
      totals.cacheRead += shape.cacheRead;
      totals.cacheWrite += shape.cacheWrite;
      totals.cost += typeof message.cost === 'number' ? message.cost : 0;
      totals.steps += 1;
      const split = messageCharsSplit(message);
      // A provider that reports reasoning: 0 still folds the reasoning tokens
      // into output; split them back out by the share of the message body that
      // was reasoning, so Total out and Consumed stay conserved.
      let estReasoning = 0;
      if (shape.reasoning === 0 && shape.output > 0 && split.reasoning > 0 && split.total > 0) {
        estReasoning = Math.min(shape.output, Math.round(shape.output * (split.reasoning / split.total)));
      }
      histEstReasoning += estReasoning;
      const step = stepFromMessage(message, estReasoning);
      if (step) {
        // History has the token counts, but only the engine knows a local
        // step's speed. Keep its reading through a background reconciliation.
        const engine = collector.engineFigures.get(step.id);
        if (engine && step.tokens > 0) {
          step.tps = Math.round(engine * 10) / 10;
          step.ms = Math.round(step.tokens * 1000 / engine);
        } else if (step.tps && !step.aborted) learnFromMessage(collector, step, message);
        steps.push(step);
      }
      if (split.total > 0) {
        calibChars += split.total;
        calibTokens += shape.output + shape.reasoning;
        if (shape.reasoning > 0) hasReportedReasoning = true;
      }
    }
    collector.knownSteps = Math.max(collector.knownSteps, totals.steps);
    if (!stepsOnly) {
      // History fills what the live events missed. It covers at most
      // HISTORY_PAGES × HISTORY_PAGE_SIZE steps, so it must not pull a counter
      // back from a record or an event.
      const cumulative = collector.totalsFrom === 'usage';
      collector.totals = raisedTotals(collector.totals, totals, totals.cost, totals.steps);
      // A cumulative reading stays cumulative: the next step may not be added on
      // top of it, or it would be counted twice.
      if (!cumulative) collector.totalsFrom = 'history';
    }
    // A step that ended a moment ago may not be in the history yet. Keep the
    // live steps the collector already has, matched by message id, for a
    // satellite and for the watched session alike: a first read during a turn
    // must not erase the bar it just drew.
    const seen = new Set(steps.map((step) => step.id));
    let unseenEst = 0;
    for (const step of collector.steps) {
      if (step.id && !seen.has(step.id)) {
        steps.push(step);
        unseenEst += step.estReasoning ?? 0;
      }
    }
    steps.sort((a, b) => a.at - b.at);
    collector.steps = steps.slice(-MAX_STEPS);
    collector.model = collector.stream?.model ?? steps.at(-1)?.model ?? collector.model;
    collector.provider = collector.stream?.provider ?? steps.at(-1)?.provider ?? collector.provider;
    collector.stepsSeq += 1;
    collector.lastStep = collector.steps.at(-1) ?? null;
    collector.lastTtftMs = [...collector.steps].reverse().find((step) => step.ttftMs > 0)?.ttftMs ?? null;
    // Keep the larger estimate: history and the live steps each carry their own,
    // and neither may erase or double-count the other (a stepsOnly subagent has
    // exact record totals but still needs the split its steps carry).
    collector.estimatedReasoning = Math.max(collector.estimatedReasoning, histEstReasoning + unseenEst);
    if (calibTokens > 0 && calibChars > 0) calibrate(collector, calibChars, calibTokens, hasReportedReasoning);
    collector.historyPartial = !complete;
    collector.historyCut = cutByDeadline;
    collector.historyAt = Date.now();
    collector.error = null;
    return complete;
  })()
    .catch((error) => {
      collector.error = error?.message ?? String(error);
      collector.historyPartial = true;
      collector.historyCut = false;
      return false;
    })
    .finally(() => {
      collector.loading = null;
    });
  collector.loading = run;
  return run;
}

/** The same lesson the live path takes from a finished step, read from its record. */
function learnFromMessage(collector, step, message) {
  const shown = { thought: { chars: 0, ms: 0 }, text: { chars: 0, ms: 0 } };
  for (const part of Array.isArray(message.content) ? message.content : []) {
    const kind = part?.type === 'reasoning' ? 'thought' : part?.type === 'text' ? 'text' : null;
    const { created, completed } = part?.time ?? {};
    if (!kind || typeof part.text !== 'string' || !(completed > created)) continue;
    shown[kind].chars += part.text.length;
    shown[kind].ms += completed - created;
  }
  learnPace(collector, step, shown);
}

/**
 * How many characters a message's parts carry, split into the reasoning part
 * and the whole. A reasoning part's text is generated output the provider may
 * not report as `reasoning_tokens`; splitting it lets a step estimate how much
 * of `output` was really thinking without double-counting it. One walk, so the
 * total and the reasoning share the same part logic.
 */
function messageCharsSplit(message) {
  let total = 0;
  let reasoning = 0;
  if (!Array.isArray(message?.content)) return { total, reasoning };
  for (const part of message.content) {
    if (part?.type === 'reasoning') {
      const len =
        typeof part.text === 'string' ? part.text.length : typeof part.content === 'string' ? part.content.length : 0;
      reasoning += len;
      total += len;
    } else if (typeof part?.text === 'string') total += part.text.length;
    else if (typeof part?.content === 'string') total += part.content.length;
    else if (part?.state?.input !== undefined) total += JSON.stringify(part.state.input).length;
  }
  return { total, reasoning };
}

function textChars(message) {
  return messageCharsSplit(message).total;
}

export function applyEvent(collector, event) {
  const type = event?.type;
  if (!wantsEvent(type)) return;
  const data = event.data ?? {};
  if (data.sessionID && data.sessionID !== collector.id) return;
  if (!data.sessionID && type === 'form.created' && data.form?.sessionID !== collector.id) return;
  const at = typeof event.created === 'number' ? event.created : Date.now();

  // Late parts and settlements belong to the previous message. Ignore them
  // before they can change the new step's first-output clock or close it.
  const stream = collector.stream;
  if (stream?.messageID && data.assistantMessageID && stream.messageID !== data.assistantMessageID &&
      (type.startsWith('session.text.') || type.startsWith('session.reasoning.') || type.startsWith('session.tool.') ||
       type === 'session.step.first-token' || type === 'session.step.streamed' || type === 'session.step.ended' || type === 'session.step.failed')) return;

  // A reasoning part can be silent. Use the provider's boundary, including
  // a start with no deltas, rather than inferring thought from a low rate.
  if (stream) {
    if (type === 'session.reasoning.started' || type === 'session.reasoning.delta') stream.thinkingSince ??= at;
    else if (type === 'session.reasoning.ended' || type.startsWith('session.text.') ||
             type.startsWith('session.tool.') || type === 'session.step.streamed') stream.thinkingSince = null;
    notePart(stream, type, data, at);
  }

  switch (type) {
    case 'session.execution.started':
      collector.chars.length = 0;
      collector.turnActive = true;
      collector.status = 'streaming';
      collector.error = null;
      // The last-turn cost starts here. `started` is the request's own time;
      // the event's created time is the fallback.
      collector.turnStartedAt = typeof data.started === 'number' ? data.started : at;
      return;
    case 'session.tool.input.started':
      // The name arrives here; the call itself starts with `session.tool.called`.
      rememberToolName(collector, data);
      noteFirstOutput(collector, type, at);
      addChars(collector, type, data, at);
      return;
    case 'session.tool.called':
      if (stream && !collector.pendingTools) stream.toolSince = at;
      collector.pendingTools += 1;
      collector.status = 'tool';
      // A tool that ran without streaming any input still generated its
      // argument as output tokens; remember it so the step end does not
      // calibrate against chars that were never counted.
      if (collector.stream) collector.stream.hadTool = true;
      startTool(collector, data, at);
      return;
    case 'session.compaction.started':
      collector.compacting = { since: at };
      return;
    case 'session.compaction.ended':
    case 'session.compaction.failed':
      collector.compacting = null;
      return;
    case 'session.tool.success':
    case 'session.tool.failed':
      collector.pendingTools = Math.max(0, collector.pendingTools - 1);
      finishTool(collector, data);
      if (stream?.toolSince && !collector.pendingTools) {
        stream.toolMs += Math.max(0, at - stream.toolSince);
        stream.toolSince = null;
      }
      // The tool's own time is not the model writing out of sight.
      if (stream?.silentSince) stream.silentSince = at;
      // The turn goes on after a tool: a second tool may still run, and even the
      // last one hands back to the step that kept streaming behind it.
      if (collector.pendingTools === 0 && collector.status === 'tool') {
        collector.status = collector.stream || collector.turnActive ? 'streaming' : 'idle';
      }
      return;
    case 'session.execution.succeeded':
    case 'session.execution.interrupted':
      collector.turnActive = false;
      collector.status = 'idle';
      collector.stream = null;
      clearTools(collector);
      collector.compacting = null;
      return;
    case 'session.execution.failed':
      collector.turnActive = false;
      collector.status = 'failed';
      collector.stream = null;
      clearTools(collector);
      collector.compacting = null;
      return;
    case 'permission.asked':
      collector.status = 'waiting-permission';
      return;
    case 'permission.replied':
      if (collector.status === 'waiting-permission') collector.status = collector.turnActive ? 'streaming' : 'idle';
      return;
    case 'form.created':
      collector.status = 'waiting-question';
      return;
    case 'form.replied':
    case 'form.cancelled':
      // Answering a form does not end the turn: it streams on as a permission
      // reply does.
      if (collector.status === 'waiting-question') collector.status = collector.turnActive ? 'streaming' : 'idle';
      return;
    case 'session.step.started':
      clearTools(collector);
      collector.chars.length = 0;
      if (typeof data.model?.id === 'string') collector.model = data.model.id;
      if (typeof data.model?.providerID === 'string') collector.provider = data.model.providerID;
      collector.stream = {
        started: typeof data.started === 'number' ? data.started : at,
        startedAt: at,
        streamedAt: null,
        model: collector.model,
        provider: collector.provider,
        messageID: data.assistantMessageID ?? null,
        chars: 0,
        firstOutputAt: null,
        toolChars: new Map(),
        toolCharsRaw: 0,
        reasoningChars: 0,
        hadTool: false,
        toolMs: 0,
        deltaParts: new Set(),
        openParts: new Set(),
        shown: { thought: { chars: 0, ms: 0, from: null }, text: { chars: 0, ms: 0, from: null } },
      };
      collector.ttftMs = null;
      collector.status = 'streaming';
      return;
    case 'session.step.first-token':
      if (!stream) return;
      stream.firstTokenAt ??= at;
      if (stream.openParts.size === 0) stream.silentSince ??= at;
      noteFirstOutput(collector, type, at);
      return;
    case 'session.step.streamed':
      if (stream) stream.streamedAt ??= at;
      return;
    case 'session.step.ended':
    case 'session.step.failed': {
      const tokens = data.tokens ? sameShape(data.tokens) : null;
      if (tokens) {
        const output = tokens.output + tokens.reasoning;
        // A provider that reports reasoning: 0 folds the reasoning tokens into
        // output while reasoning text streamed. Estimate the split so the step
        // can show it without Total out or Consumed counting it twice. The
        // estimate is stored on the step (never on the wire) and summed into
        // estimatedReasoning; snapshot() does the actual split.
        let estReasoning = 0;
        if (tokens.reasoning === 0 && tokens.output > 0 && stream?.reasoningChars > 0) {
          if (stream.hadTool && stream.toolCharsRaw === 0) {
            // The tool's argument was never streamed, so the only chars we saw
            // are the reasoning's: price them at the learned rate.
            estReasoning = Math.min(tokens.output, Math.round(stream.reasoningChars * collector.charsPerToken));
          } else if (stream.chars > 0) {
            // Share the step's output by the reasoning's share of the chars it
            // streamed.
            estReasoning = Math.min(tokens.output, Math.round(tokens.output * (stream.reasoningChars / stream.chars)));
          } else {
            estReasoning = Math.min(tokens.output, Math.round(stream.reasoningChars * collector.charsPerToken));
          }
        }
        // The first token to the end of the stream, as the headline times a step
        // (service/main.ts) and as history does: one clock for all three.
        const startedAt = stream?.started ?? stream?.firstOutputAt ?? at;
        const endAt = stream?.streamedAt ?? at;
        const tools = stream && !stream.streamedAt
          ? stream.toolMs + (stream.toolSince ? Math.max(0, at - stream.toolSince) : 0) : 0;
        // If both marks are missing, time the call. The first visible part is
        // a useful fallback only with an independent stream-end timestamp.
        const first = stream?.firstTokenAt ?? (stream?.streamedAt ? stream.firstOutputAt : null);
        const ms = Math.max(0, generationMs(startedAt, first, endAt) - tools);
        const model = stream?.model ?? collector.model;
        const provider = stream?.provider ?? collector.provider;
        // A local step's engine figure, when it came before this end, is the rate.
        const engineTps = output > 0 ? (collector.engineFigures.get(data.assistantMessageID) ?? null) : null;
        const rate = engineTps ?? tokenWindowRate(output, ms, isLocalStep(provider, model));
        const span = engineTps ? Math.round((output / engineTps) * 1000) : ms;
        const step = {
          id: data.assistantMessageID ?? stream?.messageID ?? null,
          at: endAt,
          model,
          provider,
          tokens: output,
          total: tokens.input + output,
          cost: typeof data.cost === 'number' ? data.cost : 0,
          cacheRead: tokens.cacheRead,
          cacheWrite: tokens.cacheWrite,
          ms: span,
          // Null when the rule gives no token rate: a local step with no engine
          // figure yet, or a window too short to time.
          tps: rate === null ? null : Math.round(rate * 10) / 10,
          ttftMs: stream?.firstOutputAt && stream?.started ? Math.max(0, stream.firstOutputAt - stream.started) : null,
          aborted: type === 'session.step.failed' || Boolean(data.error),
          measured: true,
          estReasoning,
        };
        const known = step.id && collector.steps.some((item) => item.id === step.id);
        if (!known) {
          pushStep(collector, step);
          // A cumulative source (a usage event or a session record) already
          // counts every finished step. Adding this one would count it twice;
          // its own usage event lands right behind it and keeps the total moving.
          if (collector.totalsFrom !== 'usage') {
            collector.totals = {
              input: collector.totals.input + tokens.input,
              output: collector.totals.output + tokens.output,
              reasoning: collector.totals.reasoning + tokens.reasoning,
              cacheRead: collector.totals.cacheRead + tokens.cacheRead,
              cacheWrite: collector.totals.cacheWrite + tokens.cacheWrite,
              cost: collector.totals.cost + (typeof data.cost === 'number' ? data.cost : 0),
              steps: collector.totals.steps + 1,
            };
            collector.totalsFrom = 'events';
          } else {
            collector.totals = { ...collector.totals, steps: collector.totals.steps + 1 };
          }
          collector.estimatedReasoning += estReasoning;
        }
        if (stream && !engineTps && !step.aborted) {
          for (const part of Object.values(stream.shown)) if (part.from) part.ms += Math.max(0, endAt - part.from);
          learnPace(collector, step, stream.shown);
        }
        // Calibrate only on chars that were really counted: a step whose tool
        // input never streamed is missing output tokens, and a capped tool call
        // would otherwise drive the ratio through the roof.
        if (stream?.chars > 0 && !(stream.hadTool && stream.toolCharsRaw === 0)) {
          calibrate(collector, stream.chars, output, tokens.reasoning > 0);
        }
        collector.lastStep = step;
        if (step.ttftMs > 0) collector.lastTtftMs = step.ttftMs;
      }
      collector.stream = null;
      collector.status = collector.pendingTools > 0 ? 'tool' : 'idle';
      return;
    }
    case 'session.usage.updated':
    case 'session.usage.recorded': {
      if (!data.tokens) return;
      // OpenCode's per-session usage and the sum of its own per-message tokens
      // differ by a rounding step (measured: 0.02% of input, 0.5% of cost). A
      // running meter may not fall back on a rounding difference, so each
      // counter keeps the larger of the two readings.
      collector.totals = raisedTotals(collector.totals, sameShape(data.tokens), data.cost, collector.steps.length);
      collector.totalsFrom = 'usage';
      return;
    }
    default:
      noteFirstOutput(collector, type, at);
      addChars(collector, type, data, at);
  }
}

/**
 * One session's share of the live rate. A parent's headline adds its
 * subagents' shares to its own.
 */
function memberRate(collector, now) {
  if (collector.status !== 'streaming') return 0;
  const { stream } = collector;
  if (stream?.streamedAt) return 0;
  if (stream?.engineRate > 0) return stream.engineRate;
  if (silentFor(stream, now)) return 0;
  const pace = stream && !isLocalStep(stream.provider, stream.model) ? collector.pace.get(routeKey(stream)) : null;
  if (!pace) return (charsInWindow(collector, now) / (LIVE_WINDOW_MS / 1000)) * collector.charsPerToken;
  // Early in a stretch the window is only as long as the text has been showing.
  const span = Math.min(PACE_WINDOW_MS, Math.max(1_000, now - (stream.shownSince ?? stream.started)));
  const flow = (tokensInWindow(collector, now, pace) / span) * 1000;
  // Visible text comes in clumps, but a model's real speed hardly moves from
  // step to step. So the flow moves the needle around the measured speed.
  return flow > 0 ? pace.tps * Math.min(1 + PACE_SWAY, Math.max(1 - PACE_SWAY, flow / pace.tps)) : 0;
}

/**
 * Add one live sample to the coarse ring. The bucket is the second the sample
 * fell in, and its value is the average of the samples that landed there: a
 * faster or slower tick cadence changes how many samples a bucket holds, never
 * how long the ring covers.
 */
function addWideBucket(collector, now, value) {
  const t = now - (now % WIDE_BUCKET_MS);
  const last = collector.seriesWide[collector.seriesWide.length - 1];
  if (last && last.t > t) return;
  if (last && last.t === t) {
    last.sum += value;
    last.n += 1;
    return;
  }
  collector.seriesWide.push({ t, sum: value, n: 1 });
  if (collector.seriesWide.length > WIDE_POINTS) {
    collector.seriesWide.splice(0, collector.seriesWide.length - WIDE_POINTS);
  }
}

function addLongBucket(collector, now, value) {
  const t = now - (now % LONG_BUCKET_MS);
  const last = collector.seriesLong[collector.seriesLong.length - 1];
  // A backwards clock step must not append a second bucket with the same t: the
  // curve's tangents divide by dx, so one duplicate erases the whole path.
  if (last && last.t > t) return;
  if (last && last.t === t) {
    last.sum += value;
    last.n += 1;
    return;
  }
  collector.seriesLong.push({ t, sum: value, n: 1 });
  if (collector.seriesLong.length > LONG_POINTS) {
    collector.seriesLong.splice(0, collector.seriesLong.length - LONG_POINTS);
  }
}

/**
 * `tree` is the session itself followed by every known descendant. A parent's
 * headline follows what its subagents stream, so a turn spent delegating does
 * not read as zero; hold it to one session by passing nothing.
 */
function sample(collector, now, tree, force) {
  const streaming = tree.some((member) => member.status === 'streaming');
  const rate = streaming ? tree.reduce((sum, member) => sum + memberRate(member, now), 0) : 0;
  const last = collector.series[collector.series.length - 1];
  // A forced sample is the settling point of a finished turn: it must land even
  // when the last tick is younger than the cadence, or the saved curve freezes
  // at whatever rate the turn happened to end on.
  if (!last || now - last.t >= SERIES_INTERVAL_MS || (force && now > last.t)) {
    const value = Math.round(rate * 10) / 10;
    collector.estimated = !streaming || tree.some(member => member.status === 'streaming' && !member.stream?.engineRate);
    collector.series.push({ t: now, v: value });
    if (collector.series.length > SERIES_POINTS) collector.series.splice(0, collector.series.length - SERIES_POINTS);
    addLongBucket(collector, now, value);
    addWideBucket(collector, now, value);
  }
  return rate;
}

export function tick(collector, now = Date.now(), tree = [collector]) {
  return sample(collector, now, tree, false);
}

/** One sample regardless of the cadence gate, used to settle a finished turn. */
export function tickFinal(collector, now = Date.now(), tree = [collector]) {
  return sample(collector, now, tree, true);
}

/**
 * What the whole tree did, and where the headline came from. A parent whose
 * subagent is generating is generating: the dot breathes, and the panel says
 * so instead of claiming the turn is idle.
 */
function treeStatus(collector, tree) {
  const streaming = tree.some((member) => member.status === 'streaming');
  if (streaming && collector.status !== 'streaming') return { status: 'streaming', subagent: true };
  if (collector.status !== 'idle') return { status: collector.status, subagent: false };
  // A subagent must not leave its parent reading "idle" while it waits on the
  // user: the section can say that the turn is paused on a permission or a
  // question, wherever in the tree it waits.
  const waiting = tree.find((member) => member.status === 'waiting-permission' || member.status === 'waiting-question');
  if (waiting) return { status: waiting.status, subagent: true };
  if (tree.some((member) => member.status === 'tool')) return { status: 'tool', subagent: true };
  return { status: collector.status, subagent: false };
}

/**
 * What a model charges per million tokens, recovered from OpenCode's own step
 * costs. Every finished step gives one equation:
 *
 *   cost × 1e6 = input·a + (output + thinking)·b + cacheRead·c
 *
 * Three unknowns, many steps, so a least-squares solve recovers a, b and c.
 * It is the provider's real linear price, not a table we carry; a provider with
 * tiers or a cache-write charge leaves a residual, and the rates are withheld
 * instead of guessed. Costs are exact in OpenCode's records (measured: the
 * recovered rates matched the model card to the cent).
 */
function modelRates(steps, model, provider = null) {
  if (!model) return null;
  const rows = [];
  for (const step of steps) {
    if (step.model !== model || !(step.cost > 0)) continue;
    // Two providers can run the same model id at different prices, so the fit
    // belongs to one provider. A step that recorded no provider came from the
    // collector it is read under, so it counts.
    if (provider && step.provider && step.provider !== provider) continue;
    const input = step.total - step.tokens;
    if (!(input >= 0) || !(step.cacheRead >= 0)) continue;
    rows.push([input, step.tokens, step.cacheRead, step.cost * 1e6]);
  }
  if (rows.length < 8 || !rows.some((row) => row[2] > 0)) return null;
  const n = 3;
  // Scale each token column to unit RMS so a small output column is not lost
  // in the conditioning of a large cache column.
  const scale = Array.from({ length: n }, (_, column) =>
    Math.sqrt(rows.reduce((sum, row) => sum + row[column] * row[column], 0) / rows.length),
  );
  if (scale.some((value) => !(value > 0))) return null;
  const a = Array.from({ length: n }, () => Array(n).fill(0));
  const b = Array(n).fill(0);
  for (const row of rows) {
    for (let i = 0; i < n; i += 1) {
      const left = row[i] / scale[i];
      b[i] += left * row[3];
      for (let j = 0; j < n; j += 1) a[i][j] += left * (row[j] / scale[j]);
    }
  }
  const maxPivot = Math.max(...a.map((row, i) => Math.abs(row[i])));
  for (let column = 0; column < n; column += 1) {
    let pivot = column;
    for (let row = column + 1; row < n; row += 1) {
      if (Math.abs(a[row][column]) > Math.abs(a[pivot][column])) pivot = row;
    }
    if (Math.abs(a[pivot][column]) < maxPivot * 1e-10) return null;
    [a[column], a[pivot]] = [a[pivot], a[column]];
    [b[column], b[pivot]] = [b[pivot], b[column]];
    for (let row = 0; row < n; row += 1) {
      if (row === column) continue;
      const factor = a[row][column] / a[column][column];
      for (let k = column; k < n; k += 1) a[row][k] -= factor * a[column][k];
      b[row] -= factor * b[column];
    }
  }
  const x = b.map((value, i) => value / a[i][i] / scale[i]);
  if (x.some((value) => !Number.isFinite(value) || value < -1e-6)) return null;
  let error = 0;
  let scaleY = 0;
  for (const row of rows) {
    const predicted = row[0] * x[0] + row[1] * x[1] + row[2] * x[2];
    error += (row[3] - predicted) ** 2;
    scaleY += row[3] ** 2;
  }
  if (scaleY <= 0) return null;
  const relative = Math.sqrt(error / rows.length) / Math.sqrt(scaleY / rows.length);
  if (relative > 1e-4) return null;
  const round = (value) => Math.round(value * 1e6) / 1e6;
  return { model, input: round(x[0]), output: round(x[1]), cacheRead: round(x[2]) };
}

export function snapshot(collector, now = Date.now(), tree = [collector], priceBook = null, overrides = null, chatModel = '') {
  const members = tree.length ? tree : [collector];
  const totals = emptyTotals();
  for (const member of members) {
    totals.input += member.totals.input;
    // A member whose provider reported reasoning tokens keeps them as they are.
    // One that reported none folded them into `output`; split the estimate back
    // out so Total out and Consumed stay conserved and nothing is counted twice.
    // A still-streaming member shows its live reasoning at once.
    if (member.totals.reasoning > 0) {
      totals.output += member.totals.output;
      totals.reasoning += member.totals.reasoning;
    } else {
      const est = Math.min(member.totals.output, member.estimatedReasoning ?? 0);
      const liveEst = member.stream?.reasoningChars > 0 ? Math.round(member.stream.reasoningChars * member.charsPerToken) : 0;
      totals.output += Math.max(0, member.totals.output - est);
      totals.reasoning += est + liveEst;
    }
    totals.cacheRead += member.totals.cacheRead;
    totals.cacheWrite += member.totals.cacheWrite;
    totals.cost += member.totals.cost;
    totals.steps += member.totals.steps;
  }
  // The merged list, the subagent set, the rates and the wire rows change only
  // when a member's step list does, and this runs up to six times a second:
  // build them once per key and keep them on the collector. The model can change
  // while the steps do not, so its recovered rates are cached per model.
  const stepsKey = members.map((member) => `${member.id}:${member.seqEpoch ?? 0}:${member.stepsSeq}:${member.steps.length}`).join('|');
  let derived = collector.derived;
  if (derived?.key !== stepsKey) {
    const steps = [];
    // Which member owns each child step, not just whether it is one: the panel
    // filters the chart by member, so the id has to travel.
    const subOwner = new Map();
    for (const member of members) {
      for (const step of member.steps) {
        steps.push(step);
        if (member !== collector) subOwner.set(step, member.id);
      }
    }
    steps.sort((a, b) => a.at - b.at);
    const shownSteps = steps.slice(-MAX_STEPS);
    // The main session's own steps, without any subagent's. A tree's average
    // and peak can be moved by a child, so the panel can draw the main pair
    // beside them; `main` travels only when the two actually differ.
    const mainSteps = steps.filter((step) => !subOwner.has(step));
    const rates = ratesOf(steps);
    const mainRates = mainSteps.length < steps.length ? ratesOf(mainSteps) : null;
    derived = {
      key: stepsKey,
      steps,
      subOwner,
      shownSteps,
      rates,
      mainRates,
      // Only send the thousand most recent rows when the sequence changes.
      // The message id and its owning chat let the panel jump to a step.
      //
      // `tokens` is what the step generated (output + reasoning), `total` its
      // whole bill; `in` is the fresh input it read, `total - tokens`.
      //
      // This array is shared between answers, so a caller may drop the property
      // from its own answer object but never sort or cut the array itself.
      wire: shownSteps.map((step) => ({
        ...(step.id ? { id: step.id } : {}),
        tokens: step.tokens,
        in: Math.max(0, (step.total ?? step.tokens) - step.tokens),
        ms: step.ms,
        tps: step.tps,
        aborted: step.aborted,
        at: step.at,
        cost: Math.round((step.cost ?? 0) * 1e6) / 1e6,
        ...(subOwner.has(step) ? { sub: subOwner.get(step) } : {}),
      })),
      ratesByModel: new Map(),
    };
    collector.derived = derived;
  }
  const { steps, subOwner, shownSteps, rates, mainRates, wire } = derived;
  // The main pair travels one line at a time. A field is left out when the
  // panel's whole-t/s label would print the same number as the tree's: a
  // subagent that only moved the peak must not put a second `avg 148` line on
  // the chart. The comparison is at display precision, which is what a reader
  // sees; the wire keeps its tenths.
  let mainWire = null;
  if (mainRates && mainRates.peak > 0) {
    // Compare what the panel will print: the wire rounds to tenths and the
    // label rounds those to whole t/s, so compare the same two-step result.
    const round10 = (value) => Math.round(value * 10) / 10;
    const mainAvgWire = round10(mainRates.avg);
    const mainPeakWire = round10(mainRates.peak);
    const avgDiffers = Math.round(mainAvgWire) !== Math.round(round10(rates.avg));
    const peakDiffers = Math.round(mainPeakWire) !== Math.round(round10(rates.peak));
    if (avgDiffers || peakDiffers) {
      mainWire = {
        ...(avgDiffers ? { avg: mainAvgWire } : {}),
        ...(peakDiffers ? { peak: mainPeakWire } : {}),
        ...(peakDiffers && mainRates.peakAt ? { peakAt: mainRates.peakAt } : {}),
      };
    }
  }
  const prompt = totals.input + totals.cacheRead + totals.cacheWrite;
  const generated = totals.output + totals.reasoning;
  const consumed = prompt + generated;
  const totalCost = Math.round(totals.cost * 1e6) / 1e6;
  // The session's own count, tree-wide: the history count, the kept list, or
  // the full history a subagent read before its list was capped, whichever is
  // largest.
  const stepsKnown = members.reduce(
    (sum, member) => sum + Math.max(member.totals.steps, member.steps.length, member.knownSteps),
    0,
  );
  // The turn that is running, or the last one that ran. A step ended before the
  // turn began belongs to an earlier turn; the root's start bounds the tree.
  let lastTurnCost = 0;
  let turnTokens = 0;
  let turnSteps = 0;
  let turnPeak = null;
  // The turn's whole bill, the way `totals.consumed` reads the session's:
  // prompt, generated, and both cache directions.
  let turnConsumed = 0;
  if (collector.turnStartedAt) {
    for (const step of steps) {
      if (step.at >= collector.turnStartedAt) {
        lastTurnCost += step.cost ?? 0;
        turnTokens += step.tokens ?? 0;
        turnConsumed += (step.total ?? 0) + (step.cacheRead ?? 0) + (step.cacheWrite ?? 0);
        turnSteps += 1;
        if (!step.aborted && step.tps > (turnPeak?.tps ?? 0)) turnPeak = step;
      }
    }
  }
  lastTurnCost = Math.round(lastTurnCost * 1e6) / 1e6;
  const live = collector.series[collector.series.length - 1]?.v ?? 0;
  const streamer = members.find((member) => member.status === 'streaming' && member.ttftMs != null);
  // The owner travels with the step. Looking it up in the step list missed a
  // subagent's step the list never held: one with no output (not charted) or a
  // re-delivered end event, whose object is a copy. Both read as the main
  // session's.
  let lastStepRaw = null;
  let lastStepOwner = null;
  for (const member of members) {
    if (member.lastStep && (!lastStepRaw || member.lastStep.at > lastStepRaw.at)) {
      lastStepRaw = member.lastStep;
      lastStepOwner = member;
    }
  }
  const model = collector.model ?? lastStepRaw?.model ?? null;
  // A least-squares solve over every step is the most expensive thing here, and
  // its inputs are the steps plus the model name, both already keyed above.
  // The key carries the provider too: the same model id can be priced by two
  // providers, and one provider's steps must not price the other's.
  const modelKey = `${collector.provider ?? ''}|${model ?? ''}`;
  let modelCostRates;
  if (derived.ratesByModel.has(modelKey)) {
    modelCostRates = derived.ratesByModel.get(modelKey);
  } else {
    modelCostRates = modelRates(steps, model, collector.provider ?? null);
    derived.ratesByModel.set(modelKey, modelCostRates);
  }
  // A model with a published time-of-day tariff gets both sides drawn, with
  // the side that is active at `now` marked. A flat model has no tariff and
  // keeps the one recovered rate line. When the fit fails on a provider with
  // no schedule, say whether it ran out of steps or saw more than one price.
  const tariff = timeTariff(collector.provider, model);
  const tiers = tariff ? tariffTiers(tariff, priceBook ? null : modelCostRates) : null;
  const pricedSteps = steps.filter((step) => step.model === model && step.cost > 0);
  const ratesNote = modelCostRates
    ? null
    : pricedSteps.length < 8
      ? 'fewSteps'
      : pricedSteps.some((step) => step.cacheRead > 0)
        ? 'nonLinear'
        : 'noCache';
  // API value: what these tokens would cost at list rates. Cached with the step
  // list, because it depends on the steps, the book and the recovered fit, and
  // never on the clock: the six-per-second snapshot only filters the turn.
  let api = null;
  let ratesCard = null;
  if (priceBook) {
    // A historical step with no model is unpriced. The currently selected
    // model may have changed since that step or belong to a different agent.
    if (!derived.api || derived.apiBook !== priceBook) {
      derived.api = computeApiValue(priceBook, steps);
      derived.apiBook = priceBook;
    }
    api = derived.api;
    // The rates line is the current model's card, resolved at the prompt the
    // last step carried so an active context tier shows what it really is.
    const lastOfModel = [...steps].reverse().find((item) => item.model === model) ?? null;
    const promptTokens = lastOfModel
      ? Math.max(0, (lastOfModel.total ?? 0) - (lastOfModel.tokens ?? 0)) +
        (lastOfModel.cacheRead ?? 0) +
        (lastOfModel.cacheWrite ?? 0)
      : 0;
    ratesCard = resolvePrice(priceBook, {
      at: now,
      model,
      promptTokens,
      provider: lastOfModel?.provider ?? collector.provider ?? null,
    });
  }
  // The turn is a filter over the cached timeline, never a second pass.
  const turnPrice = api && collector.turnStartedAt ? api.turnTotals(collector.turnStartedAt) : null;
  const round6 = (value) => (typeof value === 'number' && Number.isFinite(value) ? Math.round(value * 1e6) / 1e6 : null);
  const tariffWire = tariff
    ? {
        provider: collector.provider,
        model,
        peak: isPeakAt(now, tariff.schedule),
        multiplier: tariff.peakMultiplier,
        window: tariff.schedule.label,
        holidayYear: tariff.schedule.holidayYear ?? null,
        holidayStale: tariff.schedule.holidayYear
          ? new Date(now).getUTCFullYear() > tariff.schedule.holidayYear
          : false,
        source: tiers.source,
        tiers: { offPeak: tiers.offPeak, peak: tiers.peak },
      }
    : null;
  const status = treeStatus(collector, members);
  const activeStream = status.subagent ? streamer?.stream : collector.stream;
  // OpenCode can deliver step.started with the first token. While waiting
  // for it, prefer the route the host selected over the previous step's.
  const slash = chatModel.indexOf('/');
  const provider = activeStream?.provider ?? (slash > 0 ? chatModel.slice(0, slash) : collector.provider);
  const routeModel = activeStream?.model ?? (chatModel.slice(slash + 1) || collector.model);
  const cloud = !isLocalStep(provider, routeModel) && !activeStream?.engineRate;
  const comparing = cloud && !status.subagent && !activeStream?.firstOutputAt &&
    (status.status === 'streaming' || (collector.turnActive && status.status === 'idle'));
  const startKey = `${provider}/${routeModel}`;
  if (comparing && derived.startKey !== startKey) {
    derived.startKey = startKey;
    derived.start = usualStart(collector.steps, provider, routeModel);
  }
  // Every subagent still working, with its own rate: the headline adds them up,
  // the list says what makes it. Eight is enough to draw; `running` keeps the
  // true count for the "+N more" row.
  const active = [];
  for (const member of members) {
    if (member === collector) continue;
    const rank = SUBAGENT_RANK[member.status];
    if (rank === undefined) continue;
    active.push({
      rank,
      item: {
        id: member.id,
        title: member.title ?? null,
        status: member.status,
        tps: Math.round(memberRate(member, now) * 10) / 10,
        generated: member.totals.output + member.totals.reasoning,
      },
    });
  }
  active.sort((a, b) => a.rank - b.rank || b.item.tps - a.item.tps);
  // The roster: every member of the tree, not only the ones still working, so
  // the panel can list a child that has finished. Newest activity first; a
  // member with no step at all goes last, and the id breaks a tie so the list
  // never reshuffles between two snapshots of the same tree.
  const roster = [];
  for (const member of members) {
    if (member === collector) continue;
    let lastAt = null;
    for (const step of member.steps) {
      if (typeof step.at === 'number' && (lastAt === null || step.at > lastAt)) lastAt = step.at;
    }
    // Nothing that has been quiet for an hour: a finished child keeps its place
    // while it is recent, then leaves the tree alone. A member with no known
    // time is kept — an unknown age is not evidence of an old one.
    const touched = Math.max(lastAt ?? 0, member.recordUpdatedAt ?? 0);
    if (touched > 0 && now - touched > ROSTER_TTL_MS) continue;
    const memberRates = ratesOf(member.steps);
    roster.push({
      id: member.id,
      title: member.title ?? null,
      status: member.status,
      tps: Math.round(memberRate(member, now) * 10) / 10,
      cost: round6(member.totals.cost),
      consumed:
        member.totals.input +
        member.totals.output +
        member.totals.reasoning +
        member.totals.cacheRead +
        member.totals.cacheWrite,
      avgTps: Math.round(memberRates.avg * 10) / 10,
      peakTps: Math.round(memberRates.peak * 10) / 10,
      lastAt,
      steps: Math.max(member.totals.steps, member.steps.length, member.knownSteps ?? 0),
    });
  }
  roster.sort((a, b) => {
    if (a.lastAt !== b.lastAt) {
      if (a.lastAt === null) return 1;
      if (b.lastAt === null) return -1;
      return b.lastAt - a.lastAt;
    }
    return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
  });
  const subagents = {
    count: members.length - 1,
    running: active.length,
    // A child seeded from a record has totals but not its step history yet;
    // the count, last turn and chart are still partial until it loads.
    loading: members.filter((member) => member !== collector && member.historyAt === 0).length,
    partial: members.filter((member) => member !== collector && member.historyPartial).length,
    streaming: members.filter((member) => member !== collector && member.status === 'streaming').length,
    tool: members.filter((member) => member !== collector && member.status === 'tool').length,
    active: active.slice(0, 8).map((entry) => entry.item),
    members: roster.slice(0, ROSTER_CAP),
  };
  // The series travels as values plus each sample's own offset from t0. The
  // service's ticker and the frame's poll both sample, and a poll resets the
  // ticker's 250 ms clock, so the spacing is never the nominal cadence for
  // long. Values on a nominal grid end the curve before "now" by the whole
  // drift, and squeeze that much extra history into the window.
  const series = collector.series.slice(-SERIES_POINTS);
  const seriesT0 = series.length ? series[0].t : now;
  // The coarse series travels as values plus its own offsets: the ticker stops
  // for a quiet collector, so the buckets are not a contiguous grid. Under a
  // minute it would only repeat the live series, so it is left out.
  const longSeries = collector.seriesLong.length >= LONG_MIN_POINTS ? collector.seriesLong : null;
  const wideSeries = collector.seriesWide.length >= LONG_MIN_POINTS ? collector.seriesWide : null;
  return {
    ok: true,
    session: collector.id,
    status: status.status,
    doing: doingOf(collector, now),
    error: collector.error,
    historyPartial: Boolean(collector.historyPartial),
    totals: {
      input: totals.input,
      output: totals.output,
      reasoning: totals.reasoning,
      cacheRead: totals.cacheRead,
      cacheWrite: totals.cacheWrite,
      cost: totalCost,
      steps: totals.steps,
      prompt,
      generated,
      consumed,
      cacheHitRate: prompt > 0 ? totals.cacheRead / prompt : 0,
      source: collector.totalsFrom,
    },
    cost: priceBook
      ? {
          // Which number the headline is. The panel must not paint a billed
          // total as API value, and only the service knows which it sent.
          mode: 'api',
          // Headline: the API value. What these tokens would cost at the
          // model's own published list rates, never what was billed.
          total: round6(api.total),
          // No known turn boundary is "unknown", not a real zero bill.
          lastTurn: turnPrice?.priced ? round6(turnPrice.api) : null,
          turnLowerBound: turnPrice?.lowerBound ?? false,
          perMillion: round6(api.perMillion),
          // Secondary: what OpenCode recorded as charged. Zero on a plan.
          billed: {
            lastTurn: turnPrice ? round6(turnPrice.billed) : null,
            perMillion: consumed > 0 ? round6(totalCost * 1e6 / consumed) : null,
            total: totalCost,
          },
          // The current model's card, for the rates line.
          rates: ratesCard
            ? {
                provider: ratesCard.provider,
                model: ratesCard.model,
                name: ratesCard.name,
                input: ratesCard.rates.input,
                output: ratesCard.rates.output,
                cacheRead: ratesCard.rates.cacheRead,
                cacheWrite: ratesCard.rates.cacheWrite,
                source: ratesCard.source,
                match: ratesCard.match,
                checkedAt: ratesCard.checkedAt,
                tier: ratesCard.tier,
                timeTier: ratesCard.timeTier,
              }
            : null,
          customRates: ratesCard ? overrides?.[`${ratesCard.provider}/${ratesCard.model}`] ?? null : null,
          ratesNote,
          priceNote: api.priceNote,
          drift: api.drift,
          coverage: consumed > 0 ? Math.min(1, round6(api.pricedTokens / consumed)) : api.coverage,
          lowerBound: api.lowerBound || consumed > api.totalTokens,
          // Which models dragged the total below complete: the panel names them
          // in the total's title, so `≥` is never unattributed.
          ...(api.unpriced.length
            ? {
                unpriced: api.unpriced.map((entry) => ({
                  consumed: entry.consumed,
                  model: entry.model ?? null,
                  provider: entry.provider ?? null,
                })),
              }
            : {}),
          // One model needs no list: `rates` above already is its card.
          ...(api.models.length > 1
            ? {
                models: api.models.map((entry) => ({
                  apiValue: round6(entry.apiValue),
                  billed: round6(entry.billed),
                  consumed: entry.consumed,
                  coverage: Math.round(entry.coverage * 1e6) / 1e6,
                  drift: entry.drift,
                  match: entry.match,
                  model: entry.model,
                  name: entry.name,
                  provider: entry.provider,
                  rates: entry.rates,
                  source: entry.source,
                  steps: entry.steps,
                  tier: entry.tier,
                  timeTier: entry.timeTier,
                  tokens: entry.tokens,
                })),
              }
            : {}),
          tariff: tariffWire,
        }
      : {
          // No book: the recorded cost is the total, exactly as before. The
          // shape stays for anything that still asks for it.
          mode: 'billed',
          total: totalCost,
          lastTurn: collector.turnStartedAt ? lastTurnCost : null,
          // Effective, not list price: every token and cache read in the cost.
          perMillion: consumed > 0 ? Math.round((totalCost / consumed) * 1e6 * 1e4) / 1e4 : null,
          billed: {
            lastTurn: collector.turnStartedAt ? lastTurnCost : null,
            perMillion: consumed > 0 ? Math.round((totalCost / consumed) * 1e6 * 1e4) / 1e4 : null,
            total: totalCost,
          },
          // The model's own rates, recovered from its step costs; null when the
          // steps cannot pin them down. `ratesNote` says why when they are null.
          rates: modelCostRates,
          ratesNote,
          priceNote: null,
          drift: null,
          coverage: 1,
          lowerBound: false,
          // Both sides of a published time-of-day tariff, and which one is active
          // now. Null for the flat-priced models, which keep `rates` alone.
          tariff: tariffWire,
        },
    // What the running turn has used so far, counted from the same list the
    // chart draws: the frames say "this turn" without a second read.
    turn: {
      active: Boolean(collector.turnActive),
      startedAt: collector.turnStartedAt || null,
      tokens: turnTokens,
      consumed: turnConsumed,
      steps: turnSteps,
      // Unlike chart rows, the turn peak uses every retained member step.
      peakStep: turnPeak ? {
        at: turnPeak.at,
        tps: turnPeak.tps,
        tokens: turnPeak.tokens,
        ms: turnPeak.ms,
        ...(subOwner.has(turnPeak) ? { sub: subOwner.get(turnPeak) } : {}),
      } : null,
    },
    live: {
      tps: live,
      thinkingSince: cloud && status.status === 'streaming' ? activeStream?.thinkingSince ?? null : null,
      writing: Boolean(activeStream?.firstOutputAt && !activeStream.thinkingSince && status.status === 'streaming'),
      // The stream is open and nothing is arriving: a tool call or hidden
      // thinking is being written. The page counts these seconds instead of
      // calling a working model "0 tok/s".
      silentSince: status.status === 'streaming' && !(live > 0) ? silentFor(activeStream, now) : null,
      ...(comparing && derived.start ? { start: derived.start } : {}),
      // What each member that is still generating streamed in the last three
      // seconds: an idle parent's final burst must not colour its subagent's
      // rate.
      charsPerSecond: Math.round(
        members.reduce(
          (sum, member) => sum + (member.status === 'streaming' ? charsInWindow(member, now) : 0),
          0,
        ) / (LIVE_WINDOW_MS / 1000),
      ),
      charsPerToken: Math.round(collector.charsPerToken * 1000) / 1000,
      // A streaming member's own wait wins, wherever in the tree it streams;
      // between steps the cell holds the last measured first-token wait instead
      // of blinking to a dash.
      ttftMs: streamer?.ttftMs ?? collector.ttftMs ?? collector.lastTtftMs ?? lastStepRaw?.ttftMs ?? null,
      lastStep: lastStepRaw
        ? { ...lastStepRaw, sub: lastStepOwner && lastStepOwner !== collector ? lastStepOwner.id : undefined }
        : null,
      subagent: status.subagent,
      estimated: collector.estimated ?? true,
    },
    subagents,
    series: {
      t0: seriesT0,
      step: SERIES_INTERVAL_MS,
      d: series.map((point) => point.t - seriesT0),
      v: series.map((point) => point.v),
    },
    // The same curve an octave down: one average per second, five minutes at
    // most, with the offsets its own gaps need. Present once there is more
    // history than the live series holds.
    ...(longSeries
      ? {
          seriesLong: {
            t0: longSeries[0].t,
            step: LONG_BUCKET_MS,
            // Offsets, not a nominal grid: the ticker stops for a quiet
            // collector, so two neighbouring buckets can be a minute apart and
            // a grid would draw them at the wrong time.
            d: longSeries.map((bucket) => bucket.t - longSeries[0].t),
            v: longSeries.map((bucket) => Math.round((bucket.sum / bucket.n) * 10) / 10),
          },
        }
      : {}),
    ...(wideSeries
      ? {
          seriesWide: {
            t0: wideSeries[0].t,
            step: WIDE_BUCKET_MS,
            d: wideSeries.map((bucket) => bucket.t - wideSeries[0].t),
            v: wideSeries.map((bucket) => Math.round((bucket.sum / bucket.n) * 10) / 10),
          },
        }
      : {}),
    // Every member's counter only grows, so their sum changes as soon as a
    // step arrives anywhere in the tree and the client knows to fetch the list.
    // The epoch keeps this token monotonic across a collector that is evicted
    // and recreated; a bare per-collector sum could repeat with new content and
    // the frame would keep its old list.
    stepsSeq: members.reduce((sum, member) => sum + (member.seqEpoch ?? 0) + member.stepsSeq, 0),
    // The cached wire rows; `steps=…` in the request drops this property from
    // its own answer, never from the cache.
    steps: wire,
    // The time of the leftmost bar, for the chart's own start label.
    stepsFrom: shownSteps[0]?.at ?? null,
    // Every step the session and its subagents ran, not only the 1000 drawn.
    stepsKnown,
    // Worked out over every step, so the drawn average stays the session's.
    rates: {
      avg: Math.round(rates.avg * 10) / 10,
      peak: Math.round(rates.peak * 10) / 10,
      // What the dial is scaled to: this model's own fast steps.
      top: usualTop(derived, startKey, provider ?? null, routeModel),
      // When the best step ran. The chart pins its scale to that number, so the
      // frame can say how old it is.
      ...(rates.peakAt ? { peakAt: rates.peakAt } : {}),
      // The main session alone, one line at a time: see `mainWire`. Absent when
      // no main number differs at the precision the panel prints.
      ...(mainWire ? { main: mainWire } : {}),
    },
    generatedAt: now,
  };
}
