import { connectHost, HostRequestError } from '@openchamber/sdk';
import { applyHostReady } from '@openchamber/sdk/ui';
import { sameModelId } from '../shared/models';
import { SLICES, biggestSlice, readSplit, sliceMs, type SliceName, type TurnSplit } from '../shared/receipt';
import { makeSparkSvg, nextScale, sparkPath, traceEnds, type SparkFrame } from '../shared/spark';

/** The rate of about the last second: whether tokens are arriving now. */
type Live = { tps: number };

type TurnResult = {
  tokensPerSecond: number;
  source: 'tokens' | 'estimate';
  tokens: number;
  ttftMs: number | null;
  hasReasoning: boolean;
  endedAt: number;
  /** Where the turn's time went; absent from an older service. */
  split?: TurnSplit;
  /** Time the turn waited on a person; outside `split`, absent from an older service. */
  askMs?: number;
  /** The speed the reply ended at, its last step's; absent from an older service. */
  lastStep?: { tps: number; source: 'engine' | 'tokens' | 'estimate' };
};

type CachePoint = {
  at: number;
  sessionId: string;
  messageID: string;
  hit: number;
  miss: number;
  hitRate: number | null;
  delta: number | null;
  output: number;
  reasoning: number;
};

type CacheInfo = {
  startedAt: number | null;
  steps: number;
  sessions: number;
  hit: number;
  miss: number;
  hitRate: number | null;
  write: number;
  input: number;
  output: number;
  reasoning: number;
  cost: number;
  last: CachePoint | null;
  prevHitRate: number | null;
  /** The same steps at published list prices, USD; null when no counted step has a price. Absent from an older service. */
  value?: number | null;
  /** Counted steps whose model has no published price. */
  unpriced?: number;
  /** Steps from before value counting began, which the value does not include. */
  unvalued?: number;
};

type GaugeWire = {
  /** False off macOS, where there is no memory reading to show; absent from an older service. */
  macSupported?: boolean;
  mac: {
    pressure: 'normal' | 'warning' | 'critical' | null;
    usedBytes: number | null;
    totalBytes: number | null;
    swapUsedBytes: number | null;
    at: number;
  } | null;
  prompt: {
    kind: 'primary' | 'compaction';
    total: number;
    cache: number;
    processed: number;
    timeMs: number;
    observedAt: number;
  } | null;
  render: {
    state: 'running' | 'queued';
    startedAt: number | null;
    queued: number;
    step: { value: number; max: number; at: number } | null;
  } | null;
  model: {
    name: string;
    quant: string | null;
    id: string;
    at: number;
  } | null;
  /**
   * The model the chat itself is on, as the page knows it.
   *
   * This is the model in play: a cloud chat is on a cloud model while the Mac
   * keeps a local one in memory, so the row names this one and keeps the
   * engine's own reading for the hover.
   */
  chatModel: {
    id: string;
    name: string;
  } | null;
};

type RateResponse = {
  connection: 'idle' | 'connecting' | 'live' | 'error';
  error: string | null;
  /** `network` when OpenCode could not be reached, `access` when reading it is not allowed; see `error`. */
  errorKind: 'network' | 'http' | 'closed' | 'access' | null;
  sessionId: string | null;
  busy: boolean;
  waiting: 'permission' | 'question' | null;
  toolActive: boolean;
  live: Live;
  /** The speed of the step writing now, or of this turn's last step that has one; null before any has. */
  running: { tps: number; source: 'engine' | 'tokens' | 'estimate' } | null;
  /** Drawn curve owned by the service: one rate per bucket of the last 30 s. */
  curve: number[];
  /** Epoch ms of the first bucket; absent from an older service. */
  curveStart?: number;
  /** Bucket width in ms; absent from an older service. */
  curveStep?: number;
  /** Epoch ms the curve was computed at; absent from an older service. */
  curveAt?: number;
  turn: { active: boolean; ttftMs: number | null };
  lastTurn: TurnResult | null;
  /** Conversation-wide cache accounting; null until a step settles. */
  cache?: CacheInfo | null;
  /**
   * The conversation's subagent tree while anything below the chat is busy:
   * the headline shows `total` once a subagent has a speed of its own (null
   * until then), and the Tree line shows each member's speed and tokens.
   * Absent from an older service; null when nothing below the chat is busy.
   */
  tree?: { total: number | null; members: Array<{ id: string; tps: number | null; tokens: number; value?: number | null }> } | null;
  /** Gauge's own readings; absent from an older service. */
  gauge?: GaugeWire;
};

/**
 * One window from the service's kept history (`GET /timeline`): whole
 * 1-second buckets ending at a bucket edge, oldest first. Absent from a
 * service older than 1.6, which is what "no kept history" looks like.
 */
type TimelineSlice = {
  sessionId: string | null;
  window: number;
  stepMs: number;
  /** Epoch ms the window's right edge was anchored to. */
  until: number;
  startAt: number;
  at: number;
  rates: number[];
  firstAt: number | null;
  lastAt: number | null;
};

type HostSession = { id: string; title: string; busy: boolean; model?: string } | null;

const COPY = {
  zh: {
    unit: 'tok/s',
    toolRunning: '工具执行中',
    waitingPermission: '等授权',
    waitingQuestion: '等回答',
    connecting: '连接中',
    reconnecting: '重连中',
    noService: '需在 设置 → 扩展 里允许本地服务',
    noAccess: '需在 设置 → 扩展 里允许 Gauge 读取会话',
    unreachable: '连不上服务端事件流',
    measured: '实测',
    estimated: '估计',
    noReasoning: '无推理数据',
    lastReply: '上轮',
    took: '用时',
    mostly: '主要是',
    totalMemory: '总内存',
    askYou: '等你',
    read: '读取提示',
    wait: '等待',
    write: '生成',
    tool: '工具',
    speed: '平均速度',
    firstWord: '首字',
    reading: '读取提示',
    compacting: '正在整理上下文',
    noReplyYet: '尚无回复',
    render: '渲染',
    queued: '排队',
    left: '剩余',
    model: '模型',
    cost: '已计费',
    tokens: 'tokens',
    listValue: '按表价计',
    noPrice: '无公开价格',
    unpricedSteps: '无公开价格',
    olderNotPriced: '更早的步骤未计价',
    cacheHit: '缓存命中',
    clock30: '30秒',
    clock5: '5分钟',
    clock60: '1小时',
    clockAria: '生成速度时间轴，点按切换窗口',
    step: '单步',
    total: '累计',
    tree: '子代理',
    subagent: '子代理',
    engineHolds: '引擎载有',
    thisModel: '当前模型',
    ago: '前',
    memory: '内存',
    swap: '交换',
    pressure: '压力',
    normal: '正常',
    warning: '警告',
    critical: '严重',
  },
  en: {
    unit: 'tok/s',
    toolRunning: 'running tool',
    waitingPermission: 'waiting for permission',
    waitingQuestion: 'waiting for answer',
    connecting: 'connecting',
    reconnecting: 'reconnecting',
    noService: 'Allow the local service in Settings → Extensions',
    noAccess: 'Allow Gauge to read your sessions in Settings → Extensions',
    unreachable: 'cannot reach the server stream',
    measured: 'measured',
    estimated: 'estimated',
    noReasoning: 'no reasoning data',
    lastReply: 'Last reply',
    took: 'Took',
    mostly: 'Mostly',
    totalMemory: 'Total',
    askYou: 'waiting on you',
    read: 'reading',
    wait: 'waiting',
    write: 'writing',
    tool: 'tools',
    speed: 'Average',
    firstWord: 'First word',
    reading: 'reading prompt',
    compacting: 'compacting',
    noReplyYet: 'no reply yet',
    render: 'render',
    queued: 'queued',
    left: 'left',
    model: 'Model',
    cost: 'Billed',
    tokens: 'tokens',
    listValue: 'At list price',
    noPrice: 'no published price',
    unpricedSteps: 'with no published price',
    olderNotPriced: 'older steps not priced',
    cacheHit: 'Cache hit',
    clock30: '30s',
    clock5: '5m',
    clock60: '1h',
    clockAria: 'Generation clock. Tap to change the window',
    step: 'step',
    total: 'total',
    tree: 'Subagents',
    subagent: 'subagent',
    engineHolds: 'Engine holds',
    thisModel: 'this model',
    ago: 'ago',
    memory: 'Memory',
    swap: 'Swap',
    pressure: 'Pressure',
    normal: 'normal',
    warning: 'warning',
    critical: 'critical',
  },
} as const;

type Copy = Record<keyof (typeof COPY)['en'], string>;

const SPARK_W = 120;
const SPARK_H = 18;
/** Narrowest believable fallback window for a service that predates the timestamps. */
const SPARK_WINDOW_MS = 30_000;
/** Floor between watch re-asserts, so a service that is down costs one call a second, not one per poll. */
const REASSERT_MIN_MS = 1_000;
/**
 * How often the page renews its watch. The service sends this session's
 * reading only while a watch is fresh, so a closed section costs nothing.
 */
const WATCH_RENEW_MS = 5_000;
/**
 * The service sends a reading at least every two seconds. Hearing nothing for
 * longer means this host does not deliver its events to the section (a phone
 * through the relay may not), and the page asks for itself, as it always did.
 * Three seconds is the keepalive plus room for a slow relay.
 */
const PUSH_STALE_MS = 3_000;
/** How long the headline number takes to settle on a new value. */
const GLIDE_MS = 140;
/** Match the stylesheet's `--t`. */
const OPEN_MS = 200;
/**
 * The clock row's windows, cycled by a tap: a glance, a coffee break, an
 * hour of work. The service keeps an hour of history, so this is also the
 * longest window it can answer.
 */
const WINDOW_STEPS = [30, 300, 3_600];
/** A wide window is aggregated to at most this many drawn points. */
const CLOCK_MAX_POINTS = 120;
/** How often a live wide window re-fetches its history; the pan between fetches is local. */
const TIMELINE_FETCH_MS = 10_000;
/** A session quieter than this has no kept history left to replay: the service's record is an hour long. */
const REPLAY_MAX_AGE_MS = 3_600_000;

const host = connectHost();
const root = document.querySelector('#root');
if (!root) throw new Error('Missing #root');

let copy: Copy = COPY.en;
let session: HostSession = null;
let mounted = false;
let polling = false;
let stopped = false;
let configuredKey = '';
let configuring = false;
let lastReassertAt = 0;
let lastWatchAt = 0;
/** When the service last sent this session's reading; 0 until it has. */
let lastPushAt = 0;
/** A late fallback poll must not put the page back on a state superseded by a push. */
let pushRevision = 0;
/** Whether this host takes the readings the service posts, as the service says. */
let hostPushes = true;
let firstReading = true;
/** Latest curve from the service, when this page received it, and its full scale. */
let sparkFrame: SparkFrame | null = null;
let sparkFrameAt = 0;
let sparkScale = 1;
let sparkPaintedAt = -Infinity;
let frameId: number | null = null;
/** True while the drawn frame is a slice of the kept history, not the pushed curve. */
let sparkFromTimeline = false;
/** A replay frame hangs still on its axis: it does not advance with the clock. */
let sparkStatic = false;
/** The clock row's window, in seconds; a tap cycles it. Fresh every mount, like the fold. */
let windowSec = 30;
/** 'live' pins the drawn window to now; 'replay' hangs it on a finished session's last activity. */
let clockMode: 'live' | 'replay' = 'live';
/** The kept history for this session and window, as last fetched. */
let clockTimeline: { slice: TimelineSlice; windowSec: number; lastAt: number | null; fetchedAt: number; sessionId: string | null } | null = null;
/** Invalidates in-flight `/timeline` answers when the session or window changes. */
let clockRevision = 0;
const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
const canAnimate = (): boolean => !firstReading && !motion?.matches && !document.hidden;
root.setAttribute('data-still', '');

const el = (tag: string, className: string, text?: string): HTMLElement => {
  const node = document.createElement(tag);
  node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};

// The headline: the speed, its unit, and the state on the far right. The state
// also carries the heavy job running now, so no line appears for it.
//
// Folded, the headline is all the section shows; a tap on it opens the three
// lines and a second tap folds them away. The section always starts folded.
const hero = el('button', 'hero');
hero.setAttribute('type', 'button');
hero.setAttribute('aria-expanded', 'false');
const dot = el('span', 'dot');
const valueEl = el('span', 'value', '—');
const unitEl = el('span', 'unit');
const captionEl = el('span', 'cap');
captionEl.hidden = true;
const stateEl = el('span', 'state');
const heroChevron = el('span', 'chev');
heroChevron.setAttribute('aria-hidden', 'true');
const measure = el('span', 'measure');
measure.append(valueEl, unitEl, captionEl);
hero.append(dot, measure, stateEl, heroChevron);

const band = el('div', 'band');
// The clock row: the drawn window, and a tap on it cycles to the next one.
// Flat like the rest of the section; the only text it carries is the window
// it shows. It is the same element the curve, the resting line and the
// progress bar hand off through.
const sparkEl = el('button', 'sparkrow clock tight') as HTMLButtonElement;
sparkEl.setAttribute('type', 'button');
sparkEl.disabled = true;
const sparkParts = makeSparkSvg(SPARK_W, SPARK_H);
const clockWindowEl = el('span', 'win');
clockWindowEl.setAttribute('aria-hidden', 'true');
sparkEl.append(sparkParts.svg, clockWindowEl);
sparkEl.addEventListener('click', () => {
  const index = WINDOW_STEPS.indexOf(windowSec);
  windowSec = WINDOW_STEPS[(index + 1) % WINDOW_STEPS.length] ?? 30;
  applyClockLabel();
  void loadClock();
});

// What a notice too long for the headline says, in the curve's spot: the whole
// sentence, wrapped, instead of an ellipsis next to the number.
const noticeEl = el('div', 'notice');
noticeEl.hidden = true;
const noticeSlot = el('div', 'notice-slot');
noticeSlot.append(noticeEl);

// The progress bar of the job in the headline, right under it: drawn only
// while a prompt is read or a render runs.
const rule = el('div', 'rule');
rule.setAttribute('aria-hidden', 'true');
const ruleFill = el('i', 'fill');
rule.append(ruleFill);
rule.hidden = true;
band.append(rule, sparkEl);

/**
 * One line: a label and the one value worth a glance. A tap opens what is
 * behind it; one line is open at a time, so the section stays short.
 */
type Line = {
  key: string;
  root: HTMLElement;
  button: HTMLElement;
  label: HTMLElement;
  value: HTMLElement;
  detail: HTMLElement;
};

/** A detail entry: a label and its value, side by side. */
type Item = { root: HTMLElement; label: HTMLElement; value: HTMLElement };

const makeItem = (numeric = false): Item => {
  const itemRoot = el('div', 'item');
  const label = el('span', 'k');
  const value = el('span', numeric ? 'v numeric' : 'v', '—');
  itemRoot.append(label, value);
  return { root: itemRoot, label, value };
};

type Meter = { root: HTMLElement; fill: HTMLElement };

const makeMeters = (count: number): { root: HTMLElement; meters: Meter[] } => {
  const track = el('div', 'meters');
  const meters: Meter[] = [];
  for (let i = 0; i < count; i += 1) {
    const bar = el('span', 'meter');
    const fill = el('i', 'fill');
    bar.append(fill);
    track.append(bar);
    meters.push({ root: bar, fill });
  }
  return { root: track, meters };
};

let openKey: string | null = null;
const lines: Line[] = [];

const applyOpen = (): void => {
  for (const line of lines) {
    const open = line.key === openKey;
    line.root.className = `${line.root.className.split(/\s+/).filter((name) => name && name !== 'open').join(' ')}${open ? ' open' : ''}`;
    line.button.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
};

const makeLine = (key: string): Line => {
  const lineRoot = el('div', 'row');
  const button = el('button', 'line');
  button.setAttribute('type', 'button');
  button.setAttribute('aria-expanded', 'false');
  const label = el('span', 'k');
  const value = el('span', key === 'model' ? 'v' : 'v numeric', '—');
  button.append(label, value);
  const shell = el('div', 'det');
  const detail = el('div', 'in');
  shell.append(detail);
  lineRoot.append(button, shell);
  const line: Line = { key, root: lineRoot, button, label, value, detail };
  button.addEventListener('click', () => {
    openKey = openKey === key ? null : key;
    applyOpen();
    fitHeight();
  });
  lines.push(line);
  return line;
};

/** Keep the line's own state class (`warning`, `critical`) beside `row` and `open`. */
const setLineTone = (line: Line, tone: string): void => {
  line.root.className = `row${tone ? ` ${tone}` : ''}${line.key === openKey ? ' open' : ''}`;
};

const rows = el('div', 'rows');

// Last reply: how long it took and what most of that was. Behind it, the
// receipt: the turn cut into slices, its speed and its first word.
const lineReply = makeLine('reply');
const segs = el('div', 'segs');
const segFills = new Map<SliceName, HTMLElement>();
for (const name of SLICES) {
  const fill = el('i', `seg ${name}`);
  segFills.set(name, fill);
  segs.append(fill);
}
const receiptCaption = el('div', 'sub', '—');
const itemMostly = makeItem();
const itemSpeed = makeItem();
const itemFirst = makeItem(true);
lineReply.detail.append(segs, receiptCaption, itemMostly.root, itemSpeed.root, itemFirst.root);

// Model: the model in play. Behind it, what the chat has cost, the cache hit
// rates, the local engine's reading with its quantization, and the full name.
const lineModel = makeLine('model');
const itemCost = makeItem(true);
// What the same tokens cost at published list prices. Kept apart from what the
// provider billed: a subscription bills nothing and still has a list value.
const itemValue = makeItem(true);
const itemCache = makeItem();
const cacheMeters = makeMeters(2);
const itemEngine = makeItem();
const modelId = el('div', 'sub id');
lineModel.detail.append(itemCost.root, itemValue.root, itemCache.root, cacheMeters.root, itemEngine.root, modelId);

// Memory: what the Mac is using. Behind it, the meter, the swap and the
// kernel's own pressure level.
const lineMemory = makeLine('memory');
const memoryMeters = makeMeters(1);
const itemTotal = makeItem(true);
const itemSwap = makeItem(true);
const itemPressure = makeItem();
lineMemory.detail.append(memoryMeters.root, itemTotal.root, itemSwap.root, itemPressure.root);

// Subagent tree: how many are writing and their combined speed. Behind it,
// each member's own rate and tokens. Not a roster of what they are doing —
// the panel itself already shows each subagent and its current step.
const lineTree = makeLine('tree');
const treeList = el('div', 'tree-list');
lineTree.detail.append(treeList);

rows.append(lineReply.root, lineTree.root, lineModel.root, lineMemory.root);

/** Whether the three lines show. Nothing remembers it: every mount starts folded. */
let unfolded = false;
/** Whether this machine has a memory reading at all; off a Mac it has none. */
let memoryKnown = true;
/** Amber or red memory is the one line that shows itself on a folded section. */
let memoryAlarm = false;
/** Whether a subagent tree is working at all; a line for nothing would just be clutter. */
let treeQuiet = true;

const applyFold = (): void => {
  hero.setAttribute('aria-expanded', unfolded ? 'true' : 'false');
  const next = [
    !unfolded,
    !unfolded || treeQuiet,
    !unfolded,
    !memoryKnown || !(unfolded || memoryAlarm),
  ];
  [lineReply, lineTree, lineModel, lineMemory].forEach((line, i) => {
    if (line.root.hidden === next[i]) return;
    line.root.hidden = next[i];
  });
};

hero.addEventListener('click', () => {
  unfolded = !unfolded;
  // Folding puts away what was open behind a line too.
  if (!unfolded && openKey !== null) {
    openKey = null;
    applyOpen();
  }
  applyFold();
  fitHeight();
});
// A press must answer a finger on every WebKit: `:active` needs a touch listener there.
document.addEventListener('touchstart', () => undefined, { passive: true });
applyFold();

let lastHeight = 0;

const formatTps = (tps: number): string => {
  if (!Number.isFinite(tps)) return '—';
  return tps >= 100 ? tps.toFixed(0) : tps.toFixed(1);
};

/** A turn of several minutes reads as minutes, not as two or three hundred seconds. */
const formatSecs = (ms: number | null): string => {
  if (ms === null || !Number.isFinite(ms)) return '—';
  const s = ms / 1000;
  if (s < 60) return s >= 10 ? `${s.toFixed(0)}s` : `${s.toFixed(1)}s`;
  const whole = Math.round(s);
  const mins = Math.floor(whole / 60);
  const secs = whole % 60;
  if (mins < 60) return secs === 0 ? `${mins}m` : `${mins}m ${secs}s`;
  // Past an hour the seconds say nothing: `5h 41m`, not `341m`.
  const total = Math.round(s / 60);
  return total % 60 === 0 ? `${Math.floor(total / 60)}h` : `${Math.floor(total / 60)}h ${total % 60}m`;
};

const formatGb = (bytes: number | null | undefined): string => {
  if (typeof bytes !== 'number' || !Number.isFinite(bytes) || bytes < 0) return '—';
  return `${(bytes / 1024 ** 3).toFixed(1)}`;
};

/** A token count reads as a size, not as a digit run: 940, 1.2k, 34k, 1.2M. */
const compactTokens = (n: number): string => {
  if (!Number.isFinite(n) || n <= 0) return '—';
  if (n < 1_000) return `${Math.round(n)}`;
  if (n < 100_000) return `${(n / 1_000).toFixed(1)}k`;
  if (n < 1_000_000) return `${Math.round(n / 1_000)}k`;
  return `${(n / 1_000_000).toFixed(1)}M`;
};

const barWidth = (value: number | null | undefined): string => (
  `${Math.max(0, Math.min(100, typeof value === 'number' && Number.isFinite(value) ? value : 0))}%`
);

const formatPct = (value: number | null | undefined): string => (
  typeof value === 'number' && Number.isFinite(value) ? `${value.toFixed(1)}%` : '—'
);

/** What the provider charged, or a dash when it reported nothing. */
/** A list value: dollars and cents, with a floor so a small value does not read as zero. */
const formatValue = (usd: number): string => {
  if (usd <= 0) return '$0.00';
  return usd < 0.01 ? '<$0.01' : `$${usd.toFixed(2)}`;
};

const formatCost = (cost: number | null | undefined): string => {
  if (typeof cost !== 'number' || !Number.isFinite(cost) || cost <= 0) return '—';
  return cost < 0.01 ? '<$0.01' : `$${cost.toFixed(2)}`;
};

/**
 * The wire curve plus the clock it was measured against. A service older than
 * the timestamps is read as a window ending at now, which is what that service
 * meant, so a mid-update mix still draws something sane.
 */
const sparkFrameFrom = (rate: RateResponse): SparkFrame => {
  const step = rate.curveStep && rate.curveStep > 0 ? rate.curveStep : SPARK_WINDOW_MS / Math.max(1, rate.curve.length);
  const at = rate.curveAt ?? Date.now();
  const startAt = rate.curveStart ?? at - rate.curve.length * step;
  return { values: rate.curve, startAt, stepMs: step, at };
};

/** The window label: the one piece of text the clock row carries. */
const windowLabel = (sec: number): string => (sec === 30 ? copy.clock30 : sec === 300 ? copy.clock5 : copy.clock60);

/**
 * Cut a slice of 1-second buckets down to `CLOCK_MAX_POINTS` drawn buckets,
 * each showing its window's peak: over a coarse window the shape a reader
 * would have seen is the spikes themselves, not their averages diluted by
 * the silent seconds between them.
 */
const aggregateSlice = (slice: TimelineSlice): SparkFrame => {
  const step = Math.max(1, Math.ceil(slice.rates.length / CLOCK_MAX_POINTS));
  const values: number[] = [];
  for (let i = 0; i < slice.rates.length; i += step) {
    let peak = 0;
    for (let j = i; j < Math.min(i + step, slice.rates.length); j += 1) peak = Math.max(peak, slice.rates[j] ?? 0);
    values.push(peak);
  }
  return { values, startAt: slice.startAt, stepMs: step * slice.stepMs, at: slice.at };
};

const flatFrame = (values: number[]): boolean => values.every((value) => value <= 0.05);

/**
 * The frame the clock row draws for the current window: the service's pushed
 * curve for a live 30 s glance, otherwise the kept history. A flat slice is
 * not a frame — the resting line draws it, without a clock to advance.
 */
const clockFrameFor = (rate: RateResponse | null): { frame: SparkFrame; timeline: boolean } | null => {
  if (!rate) return null;
  if (windowSec === 30 && clockMode === 'live') {
    if (rate.curve.length === 0 || flatFrame(rate.curve)) return null;
    return { frame: sparkFrameFrom(rate), timeline: false };
  }
  const kept = clockTimeline;
  // A record kept for another session is never drawn under this one.
  if (!kept || kept.windowSec !== windowSec || kept.sessionId !== (session?.id ?? null)) return null;
  if (flatFrame(kept.slice.rates)) return null;
  return { frame: aggregateSlice(kept.slice), timeline: true };
};

/**
 * Whether this session gets the resting line: a watched chat with history
 * keeps its clock at rest — the settled line is honest, nothing is arriving.
 * A chat that has never answered, and whose record says nothing either,
 * shows nothing.
 */
const restingCandidate = (rate: RateResponse | null): boolean => (
  !!rate
  && rate.sessionId !== null
  && (rate.lastTurn !== null || (clockTimeline !== null && clockTimeline.sessionId === (session?.id ?? null)))
);

/**
 * Whether a prompt being read draws its reading on the curve instead of the
 * progress bar: the curve already carries the reading's own seconds. A chat
 * whose engine says nothing about prefill (a cloud one) keeps the bar — the
 * curve there would be an invented flat, and a gap is not a shape.
 */
const prefillCurveCandidate = (rate: RateResponse): boolean => {
  if (windowSec !== 30 || clockMode !== 'live') return false;
  return rate.curve.length > 0 && !flatFrame(rate.curve);
};

/** One window from the service's kept history; null when there is none to read. */
const requestTimeline = async (sessionId: string, windowAt: number, until: number | null): Promise<TimelineSlice | null> => {
  try {
    const params = new URLSearchParams({ sessionId, window: String(windowAt) });
    if (until !== null) params.set('until', String(Math.round(until)));
    const result = await host.serviceRequest({ method: 'GET', path: `/timeline?${params.toString()}` });
    if (result.status >= 400) return null;
    const parsed = JSON.parse(result.body) as TimelineSlice;
    if (!Array.isArray(parsed.rates) || parsed.rates.length === 0 || parsed.stepMs !== 1000) return null;
    return parsed;
  } catch {
    return null;
  }
};

/**
 * Load the clock for the current session and window. A session quieter than
 * its window is replayed: the window hangs on the session's last activity,
 * plus a short tail so the decay to zero is inside the axis, instead of
 * showing the flat nothing the reader already sees elsewhere.
 */
/**
 * Load the clock for the current session and window. Only a choice of session
 * or window (`decide`) can turn a live clock into a replay: a page that stays
 * open keeps its live clock, however long the session has been quiet.
 */
const loadClock = async (decide = true): Promise<void> => {
  const wanted = session?.id ?? null;
  const windowAt = windowSec;
  const revision = ++clockRevision;
  if (!wanted) {
    clockTimeline = null;
    clockMode = 'live';
    if (revision === clockRevision && (lastRate || lastNotice)) render(lastRate, lastNotice);
    return;
  }
  const first = await requestTimeline(wanted, windowAt, null);
  if (revision !== clockRevision || stopped || wanted !== (session?.id ?? null)) return;
  const now = Date.now();
  const lastAt = first?.lastAt ?? null;
  const idle = !lastRate || (!lastRate.busy && !lastRate.toolActive && !lastRate.turn.active);
  const replay = decide && !!lastAt && idle && now - lastAt > windowAt * 1000 && now - lastAt <= REPLAY_MAX_AGE_MS;
  clockMode = replay ? 'replay' : 'live';
  let slice = first;
  if (replay && lastAt !== null) {
    const tail = Math.min(15_000, (windowAt * 1000) / 4);
    slice = await requestTimeline(wanted, windowAt, Math.min(now, lastAt + tail));
    if (revision !== clockRevision || stopped || wanted !== (session?.id ?? null)) return;
  }
  clockTimeline = slice && slice.rates.length > 0
    ? { slice, windowSec: windowAt, lastAt, fetchedAt: Date.now(), sessionId: wanted }
    : null;
  if (clockTimeline === null || clockTimeline.lastAt === null) clockMode = 'live';
  if (revision === clockRevision && (lastRate || lastNotice)) render(lastRate, lastNotice);
};

/** The clock row's own text: the window it draws, and when a replay ends. */
const applyClockLabel = (): void => {
  let text = windowLabel(windowSec);
  const kept = clockTimeline;
  if (clockMode === 'replay' && kept && kept.lastAt !== null) {
    const ago = Date.now() - kept.lastAt;
    if (ago > 5_000) text += ` · ${formatSecs(ago)} ${copy.ago}`;
  }
  if (clockWindowEl.textContent !== text) clockWindowEl.textContent = text;
  sparkEl.setAttribute('aria-label', `${copy.clockAria}: ${text}`);
  sparkEl.title = text;
};

/**
 * The headline number glides to a new value instead of snapping to it. The
 * first value, and every value for a reader who asked for less motion, is
 * written at once.
 */
/** Written only when it changes, so a held reading costs nothing. */
const writeValue = (text: string): void => {
  if (valueEl.textContent !== text) valueEl.textContent = text;
};

let heroShown: number | null = null;
let heroTarget: number | null = null;
let heroAt = 0;

const setHero = (target: number | null): void => {
  if (target === null) {
    heroShown = null;
    heroTarget = null;
    writeValue('—');
    // A dash is not a rate, so it does not wear the unit.
    unitEl.hidden = true;
    return;
  }
  unitEl.hidden = false;
  if (heroShown === heroTarget) heroAt = performance.now();
  heroTarget = target;
  if (heroShown === null || !canAnimate()) {
    heroShown = target;
    writeValue(formatTps(target));
  }
};

const glideHero = (at: number): void => {
  const dt = Math.max(0, Math.min(250, at - heroAt));
  heroAt = at;
  if (heroShown === null || heroTarget === null || heroShown === heroTarget) return;
  heroShown += (heroTarget - heroShown) * (1 - Math.exp(-dt / GLIDE_MS));
  if (Math.abs(heroTarget - heroShown) < 0.05) heroShown = heroTarget;
  writeValue(formatTps(heroShown));
};

const ink = (frame: SparkFrame, edge: number): void => {
  const d = sparkPath(frame, edge, SPARK_W, SPARK_H, sparkScale);
  if (sparkParts.line.getAttribute('d') === d) return;
  sparkParts.line.setAttribute('d', d);
  const ends = traceEnds(d);
  sparkParts.area.setAttribute('d', ends ? `${d} L${ends.last[0]},${SPARK_H} L${ends.first[0]},${SPARK_H} Z` : '');
};

/** The service clock can advance without a completed bucket changing. Anchor
 * a reduced-motion snapshot to the last bucket, not to the advancing clock. */
const drawSnapshot = (frame: SparkFrame): void => {
  sparkScale = Math.max(1, ...frame.values);
  ink(frame, frame.startAt + frame.stepMs * frame.values.length);
};

const schedulePaint = (): void => {
  if (frameId !== null || !canAnimate() || stopped) return;
  // A static frame (a replay, the resting line) has nothing to advance: only
  // a gliding headline keeps the frame loop alive.
  const panning = sparkFrame !== null && !sparkStatic
    && performance.now() - sparkFrameAt < (sparkFromTimeline ? 11_000 : 2_000);
  if (heroShown !== heroTarget || panning) frameId = requestAnimationFrame(paintFrame);
};

function paintFrame(at: number): void {
  frameId = null;
  // In an embedded Chromium frame `matches` can change before its change
  // event is delivered. Settle on the sample now, not on the next push.
  if (motion?.matches) {
    motionChanged();
    return;
  }
  if (!canAnimate() || stopped) return;
  glideHero(at);
  // A kept-history frame redraws five times a second, not sixty: it pans a
  // window a minute or more wide, where a faster sweep is invisible anyway.
  if (sparkFrame && !sparkStatic && at - sparkPaintedAt >= (sparkFromTimeline ? 200 : 30)) {
    sparkPaintedAt = at;
    sparkScale = nextScale(sparkScale, sparkFrame.values);
    const cap = sparkFromTimeline ? 11_000 : 2_000;
    ink(sparkFrame, sparkFrame.at + Math.max(0, Math.min(cap, at - sparkFrameAt)));
  }
  schedulePaint();
}

type BandView = 'none' | 'progress' | 'curve' | 'resting';
/** The resting line: full width along the floor, the same stroke the curve uses. */
const REST_PATH = `M1,${SPARK_H - 1} L${SPARK_W - 1},${SPARK_H - 1}`;

const showBand = (view: BandView, frame: SparkFrame | null = null, percent: number | null = null, fromTimeline = false, prefill = false): void => {
  const showing = view === 'curve' || view === 'resting';
  if (view === 'curve' && frame) {
    const entering = !sparkFrame;
    if (entering || sparkFrame?.at !== frame.at) sparkFrameAt = performance.now();
    sparkFrame = frame;
    sparkFromTimeline = fromTimeline;
    // A replay answers one static slice of a finished session's record;
    // advancing its axis would pretend the session is still running.
    sparkStatic = fromTimeline && clockMode === 'replay';
    if (motion?.matches) drawSnapshot(frame);
    else if (entering || !canAnimate() || sparkStatic) {
      sparkScale = Math.max(1, ...frame.values);
      ink(frame, sparkStatic ? frame.startAt + frame.stepMs * frame.values.length : frame.at);
    }
  } else {
    // Keep the last ink only for the outgoing fade; don't keep drawing it.
    sparkFrame = null;
  }
  band.dataset.view = view;
  if (view === 'curve' && prefill) band.dataset.prefill = '';
  else delete band.dataset.prefill;
  sparkEl.className = showing ? 'sparkrow clock' : 'sparkrow clock tight';
  if (view === 'resting') {
    sparkEl.dataset.resting = '';
    if (sparkParts.line.getAttribute('d') !== REST_PATH) sparkParts.line.setAttribute('d', REST_PATH);
    if (sparkParts.area.getAttribute('d') !== '') sparkParts.area.setAttribute('d', '');
  } else {
    delete sparkEl.dataset.resting;
  }
  // A band the reader is not looking at is not a control either: a faded-out
  // row must not sit in the tab order.
  sparkEl.disabled = !showing;
  rule.hidden = view !== 'progress';
  ruleFill.style.width = barWidth(percent);
};

const fitHeight = (): void => {
  const h = Math.min(480, Math.max(24, Math.ceil(root.scrollHeight) + 2));
  if (h !== lastHeight) {
    lastHeight = h;
    void host.setHeight(h).catch(() => undefined);
  }
};

// A line that slides open or shut reads its start height until the slide has
// landed. A fit taken at the tap is therefore short by the lines still
// opening, and nothing refits the frame until the next reading. Each slide
// that lands fits the frame again.
root.addEventListener('transitionend', (event: Event) => {
  const { propertyName } = event as TransitionEvent;
  if (propertyName === 'height' || propertyName === 'grid-template-rows') fitHeight();
});

const fadeIn = (node: HTMLElement): Animation | undefined =>
  canAnimate() ? node.animate?.([{ opacity: 0 }, { opacity: 1 }], { duration: OPEN_MS, easing: 'ease-out' }) : undefined;

/** `Last reply` beside a grey headline number, so a kept value never reads as live. */
const setCaption = (text: string): void => {
  if (captionEl.textContent === text) return;
  captionEl.textContent = text;
  captionEl.hidden = text.length === 0;
  if (text) fadeIn(captionEl);
};

const putText = (node: HTMLElement, text: string): void => {
  if (node.textContent !== text) node.textContent = text;
  node.hidden = !text;
};

const setNotice = (text: string): void => {
  putText(noticeEl, text);
  // The text may wrap differently as the sidebar narrows. Animate the
  // measured height rather than clipping it at a guessed maximum on a phone.
  noticeSlot.style.height = `${text ? noticeEl.offsetHeight : 0}px`;
};

const NOTICE_MAX = 28;
let labelKey = '';
let labelNode: HTMLElement | null = null;
let labelMotion: Animation | undefined;

/** Classify the activity, not each tick of its percent or ETA. A newer state
 * can interrupt a fade without an old callback putting the new words away. */
const present = (key: string, text: string, below = false, short = ''): void => {
  const previous = labelNode;
  if (!text) {
    if (!previous && labelMotion && canAnimate()) return;
    labelKey = '';
    labelNode = null;
    labelMotion?.cancel();
    labelMotion = undefined;
    setNotice('');
    if (previous === stateEl && canAnimate() && stateEl.animate) {
      stateEl.setAttribute('aria-hidden', 'true');
      const fade = stateEl.animate([{ opacity: 1 }, { opacity: 0 }], OPEN_MS);
      labelMotion = fade;
      fade.onfinish = () => {
        if (labelMotion !== fade) return;
        labelMotion = undefined;
        putText(stateEl, '');
      };
    } else putText(stateEl, '');
    return;
  }
  if (!below) {
    putText(stateEl, text);
    const slot = stateEl.clientWidth;
    below = (slot > 0 || root.clientWidth > 0) && stateEl.scrollWidth > slot + 1;
  }
  const next = below ? noticeEl : stateEl;
  putText(stateEl, below ? short : text);
  stateEl.removeAttribute('aria-hidden');
  setNotice(below ? text : '');
  if (key !== labelKey || next !== previous) {
    labelMotion?.cancel();
    labelMotion = fadeIn(next);
  }
  labelKey = key;
  labelNode = next;
};

/**
 * The heavy job running now, as the headline says it and as the divider fills:
 * the prompt a local chat is reading, or a ComfyUI render.
 */
type Job = { kind: 'prompt' | 'render'; text: string; percent: number | null };

const jobFrom = (gauge: GaugeWire | null | undefined): Job | null => {
  const prompt = gauge?.prompt ?? null;
  if (prompt && prompt.total > 0) {
    const percent = (prompt.processed / prompt.total) * 100;
    // Time left from the rate Splash itself reported: processed tokens over the
    // prefill time so far. No rate, no estimate.
    const perMs = prompt.timeMs > 0 ? prompt.processed / prompt.timeMs : 0;
    const leftMs = perMs > 0 ? (prompt.total - prompt.processed) / perMs : null;
    // Compaction is the one reading the user can name: the chat is rewriting
    // its own history, not merely starting to answer.
    const label = prompt.kind === 'compaction' ? copy.compacting : copy.reading;
    const parts = [`${label} ${percent.toFixed(0)}%`];
    if (leftMs !== null) parts.push(`${formatSecs(leftMs)} ${copy.left}`);
    return { kind: 'prompt', text: parts.join(' · '), percent };
  }
  const job = gauge?.render ?? null;
  if (job) {
    const step = job.step;
    const parts: string[] = [step ? `${copy.render} ${step.value} / ${step.max}` : copy.render];
    if (job.state === 'queued') parts.push(`${job.queued} ${copy.queued}`);
    else if (job.startedAt) parts.push(formatSecs(Date.now() - job.startedAt));
    // Jobs waiting behind the running one: how much is still to come.
    if (job.state !== 'queued' && job.queued > 0) parts.push(`${job.queued} ${copy.queued}`);
    return { kind: 'render', text: parts.join(' · '), percent: step && step.max > 0 ? (step.value / step.max) * 100 : null };
  }
  return null;
};

/** Whether the previous answer was for a running turn of this session: a reply that ends then fills its bar in once. */
let replyWasActive = false;
let replySession: string | null = null;
let replyEndedAt: number | null = null;

/** Inline numbers use the instrument face; explanations keep the host's type. */
const mixed = (node: HTMLElement, parts: Array<string | [string]>): void => {
  const text = parts.flat().join('');
  if (node.textContent === text) return;
  node.textContent = '';
  for (const part of parts) node.append(typeof part === 'string' ? el('span', '', part) : el('span', 'numeric', part[0]));
};

/**
 * The reply line: how long the finished turn took. Behind it, the receipt,
 * what most of the time was, its speed and its first word.
 */
const paintReply = (rate: RateResponse | null): void => {
  // The headline already names the last reply, so the line says what it adds.
  lineReply.label.textContent = copy.took;
  itemMostly.label.textContent = copy.mostly;
  itemSpeed.label.textContent = copy.speed;
  itemFirst.label.textContent = copy.firstWord;
  const lt = rate?.lastTurn ?? null;
  const turnActive = !!rate && (rate.busy || rate.toolActive);
  const split = readSplit(lt?.split);

  if (lt && split) {
    const top = biggestSlice(split);
    // The time a permission or a question sat open is the person's, so it is
    // outside the receipt; when it outweighs everything in it, the line counts
    // the whole stretch and the details say whose time most of it was.
    const ask = typeof lt.askMs === 'number' && Number.isFinite(lt.askMs) && lt.askMs >= 1000 ? lt.askMs : 0;
    const askMost = ask > 0 && (!top || ask > sliceMs(split, top));
    lineReply.value.textContent = formatSecs(askMost ? split.totalMs + ask : split.totalMs);
    itemMostly.value.textContent = askMost ? copy.askYou : top ? copy[top] : '—';
    receiptCaption.textContent = [
      ...SLICES
        .filter((name) => sliceMs(split, name) >= 50)
        .map((name) => `${formatSecs(sliceMs(split, name))} ${copy[name]}`),
      ...(ask > 0 ? [`${formatSecs(ask)} ${copy.askYou}`] : []),
    ].join(' · ') || '—';
  } else {
    // No finished turn, or one an older service recorded without its timing:
    // there is no length to give, and its speed waits behind the line.
    lineReply.value.textContent = '—';
    itemMostly.value.textContent = '—';
    receiptCaption.textContent = '—';
  }

  const widths = SLICES.map((name) => barWidth(split ? (sliceMs(split, name) / split.totalMs) * 100 : 0));
  const sessionId = rate?.sessionId ?? null;
  const ended = lt?.endedAt ?? null;
  // A reply that just ended, watched as it ran, fills its bar in once. Anything
  // else — the first answer, another session, a reload — is drawn as it is.
  if (ended !== replyEndedAt || sessionId !== replySession || !split) {
    SLICES.forEach((name, i) => { segFills.get(name)!.style.width = widths[i]; });
    if (split && ended !== null && replyWasActive && sessionId === replySession && canAnimate()) {
      segs.animate?.([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: OPEN_MS, easing: 'ease-out' });
    }
  }
  replyEndedAt = ended;
  replySession = sessionId;
  replyWasActive = turnActive;

  mixed(itemSpeed.value, lt
    ? [[formatTps(lt.tokensPerSecond)], ` ${copy.unit} · ${lt.source === 'tokens' ? copy.measured : copy.estimated}`
      + (!lt.hasReasoning && lt.tokens > 0 ? ` · ${copy.noReasoning}` : '')]
    : ['—']);
  const ttft = rate?.turn.active ? rate.turn.ttftMs : lt?.ttftMs ?? null;
  itemFirst.value.textContent = ttft !== null ? formatSecs(ttft) : '—';
};

/**
 * The Tree line: the conversation's subagents while any of them is working.
 * The line's own value is their token total; behind it, each member's speed
 * and tokens. The headline already shows the summed rate, so the line says
 * what the sum is made of — not a roster of what each one is doing.
 */
let treeSignature = '';
const paintTree = (rate: RateResponse | null): void => {
  lineTree.label.textContent = copy.tree;
  const tree = rate?.tree ?? null;
  const members = tree?.members ?? [];
  treeQuiet = members.length === 0;
  const tokens = members.reduce((sum, member) => sum + member.tokens, 0);
  lineTree.value.textContent = tokens > 0 ? compactTokens(tokens) : '—';
  if (treeQuiet && openKey === 'tree') {
    openKey = null;
    applyOpen();
  }
  const sig = members.map((member) => `${member.id}:${member.tps ?? '-'}:${member.tokens}:${member.value ?? '-'}`).join(';');
  if (sig !== treeSignature) {
    treeSignature = sig;
    treeList.replaceChildren();
    for (const [i, member] of members.slice(0, 8).entries()) {
      const row = el('div', 'sub');
      const parts = [`${copy.subagent} ${i + 1}`];
      if (member.tps !== null && member.tps > 0) parts.push(`${formatTps(member.tps)} ${copy.unit}`);
      if (member.tokens > 0) parts.push(`${compactTokens(member.tokens)} ${copy.tokens}`);
      if (typeof member.value === 'number') parts.push(formatValue(member.value));
      row.textContent = parts.join(' · ');
      treeList.append(row);
    }
    if (members.length > 8) {
      const more = el('div', 'sub');
      more.textContent = `+${members.length - 8}`;
      treeList.append(more);
    }
  }
  applyFold();
};

/**
 * The model line: the model in play, by name.
 *
 * The line never names a model the chat is not using. What the local engine
 * holds, with its quantization, waits behind the line either way.
 */
const paintModel = (gauge: GaugeWire | null | undefined, info: CacheInfo | null | undefined): void => {
  const chat = gauge?.chatModel ?? null;
  const loaded = gauge?.model ?? null;
  lineModel.label.textContent = copy.model;
  itemCost.label.textContent = copy.cost;
  itemCache.label.textContent = copy.cacheHit;
  itemEngine.label.textContent = copy.engineHolds;

  const cost = formatCost(info?.cost);
  itemCost.value.textContent = cost;

  // The value line: the same steps at list price. "No published price" when
  // no counted step has one; the notes say which steps are not in the figure.
  itemValue.label.textContent = copy.listValue;
  // An older service sends no value at all: that is "not known", not "no price".
  if (!info || info.steps === 0 || info.value === undefined) {
    itemValue.value.textContent = '—';
  } else {
    const parts: string[] = [];
    parts.push(typeof info.value === 'number' ? formatValue(info.value) : copy.noPrice);
    if (typeof info.value === 'number' && (info.unpriced ?? 0) > 0) parts.push(`${info.unpriced} ${copy.unpricedSteps}`);
    if ((info.unvalued ?? 0) > 0) parts.push(copy.olderNotPriced);
    itemValue.value.textContent = parts.join(' · ');
  }

  // The cache: the last settled step's hit rate and the conversation's.
  const cached = !!info && info.steps > 0 && info.hit + info.miss > 0;
  if (cached && info) {
    const last = info.last;
    const delta = last?.delta;
    const moved = typeof delta === 'number' && Number.isFinite(delta) && Math.abs(delta) >= 0.05;
    const arrow = moved ? `${delta >= 0 ? '↑' : '↓'}${Math.abs(delta).toFixed(1)}` : '';
    mixed(itemCache.value, [[`${formatPct(last?.hitRate)}${arrow}`], ` ${copy.step} · `, [formatPct(info.hitRate)], ` ${copy.total}`]);
    cacheMeters.meters[0].fill.style.width = barWidth(last?.hitRate);
    cacheMeters.meters[1].fill.style.width = barWidth(info.hitRate);
  } else {
    itemCache.value.textContent = '—';
    cacheMeters.meters[0].fill.style.width = '0%';
    cacheMeters.meters[1].fill.style.width = '0%';
  }

  // How old the engine's reading is; said only once it has grown old.
  const age = loaded ? Date.now() - loaded.at : 0;
  const ageText = age > 10_000 ? `${Math.round(age / 1000)}s ${copy.ago}` : '';
  const engineValue = loaded
    ? [loaded.name, loaded.quant, ageText].filter(Boolean).join(' · ')
    : '—';
  // The engine holds the chat's model when the two identifiers name one model;
  // then the name is already on the line and is not said twice.
  const same = !!(chat && loaded && sameModelId(chat.id, loaded.id));
  itemEngine.value.textContent = same
    ? [copy.thisModel, loaded!.quant, ageText].filter(Boolean).join(' · ')
    : engineValue;

  if (!chat && !loaded) {
    lineModel.value.textContent = '—';
    modelId.textContent = '';
    modelId.hidden = true;
    lineModel.root.removeAttribute('title');
    return;
  }
  // The line says the name and nothing else; the quantization sits beside the
  // engine's reading and the cost has its own entry, both behind the line.
  lineModel.value.textContent = chat ? chat.name : loaded!.name;
  // The full identifier is behind the line for a tap, and on the hover for a mouse.
  const id = chat ? chat.id : loaded!.id;
  modelId.textContent = id;
  modelId.hidden = false;
  const title = chat
    ? [chat.id, loaded ? `${copy.engineHolds} ${engineValue}` : ''].filter(Boolean).join(' · ')
    : loaded!.id;
  lineModel.root.setAttribute('title', title);
};

/** The memory line: what the Mac is using, and the kernel's own pressure level. */
const paintMemory = (gauge: GaugeWire | null | undefined): void => {
  const mac = gauge?.mac ?? null;
  // Off a Mac there is no reading to wait for, so the line is not drawn at all.
  if (gauge?.macSupported === false) {
    memoryKnown = false;
    memoryAlarm = false;
    applyFold();
    return;
  }
  memoryKnown = true;
  lineMemory.label.textContent = copy.memory;
  itemTotal.label.textContent = copy.totalMemory;
  itemSwap.label.textContent = copy.swap;
  itemPressure.label.textContent = copy.pressure;
  if (mac && mac.usedBytes !== null && mac.totalBytes) {
    lineMemory.value.textContent = `${formatGb(mac.usedBytes)} GB`;
    itemTotal.value.textContent = `${formatGb(mac.totalBytes)} GB`;
    memoryMeters.meters[0].fill.style.width = barWidth((mac.usedBytes / mac.totalBytes) * 100);
    itemSwap.value.textContent = mac.swapUsedBytes !== null ? `${formatGb(mac.swapUsedBytes)} GB` : '—';
    itemPressure.value.textContent = mac.pressure ? copy[mac.pressure] : '—';
    // Amber and red are the kernel's words: the line wears them, and on a
    // folded section it is the one line that shows itself.
    const alarm = mac.pressure === 'warning' || mac.pressure === 'critical';
    setLineTone(lineMemory, alarm ? mac.pressure! : '');
    memoryAlarm = alarm;
    applyFold();
    return;
  }
  memoryAlarm = false;
  applyFold();
  lineMemory.value.textContent = '—';
  itemTotal.value.textContent = '—';
  memoryMeters.meters[0].fill.style.width = '0%';
  itemSwap.value.textContent = '—';
  itemPressure.value.textContent = '—';
  setLineTone(lineMemory, '');
};

let lastRate: RateResponse | null = null;
let lastNotice: string | null = null;
const render = (rate: RateResponse | null, notice: string | null = null): void => {
  lastRate = rate;
  lastNotice = notice;
  if (!rate) {
    dot.className = 'dot idle';
    setHero(null);
    setCaption('');
    valueEl.className = 'value';
    // A refused or failing service is the common long notice: it goes where a
    // whole sentence fits, not beside the number.
    const text = notice || copy.connecting;
    present(text, text, text.length > NOTICE_MAX);
    showBand('none');
    paintReply(null);
    paintModel(null, null);
    paintMemory(null);
    fitHeight();
    return;
  }
  const active = rate.busy || rate.turn.active || rate.toolActive;
  const rawJob = jobFrom(rate.gauge);
  // A render belongs to the machine, not to the chat. A permission, notice
  // or tool must not inherit a background render's progress bar.
  const job = rate.connection !== 'live' || rate.waiting !== null || notice
    || (rawJob?.kind === 'render' && active) ? null : rawJob;

  // The headline's number, its unit and its caption come first: they decide
  // how much room the state has beside them, and the state is placed after
  // them so that fit is judged on the room there really is.
  // While subagents write, the headline is the conversation's live sum, and
  // the chat's wait on its subagent call is no reason to grey it.
  const treeTotal = rate.tree?.total ?? null;
  const live = treeTotal ?? rate.live.tps;
  const streaming = rate.connection === 'live' && rate.busy && rate.waiting === null
    && (treeTotal !== null || (!rate.toolActive && !!rate.running))
    && !job && !notice && live > 0.05;
  // The headline is the speed of the step writing now, else of the last step
  // that has one, and once the reply is over the speed it ended at: so it
  // never jumps when a reply ends, and never averages hours or two models.
  const shown = treeTotal !== null
    ? treeTotal
    : rate.running
      ? rate.running.tps
      : (rate.lastTurn?.lastStep?.tps ?? rate.lastTurn?.tokensPerSecond ?? NaN);
  const hasValue = Number.isFinite(shown) && shown > 0;
  setHero(hasValue ? shown : null);
  // Grey whenever tokens are not arriving, so the number does not read as a
  // live rate next to a curve that has already decayed towards zero — and
  // named, so a kept value is plainly the last reply's.
  valueEl.className = hasValue && !streaming ? 'value stale' : 'value';
  // A previous reply's number remains labelled until this turn has a step of its own.
  const kept = hasValue && !streaming && !rate.running && !!rate.lastTurn;
  setCaption(kept ? copy.lastReply : '');

  if (notice) {
    dot.className = 'dot wait';
    present(notice, notice, notice.length > NOTICE_MAX);
  } else if (rate.connection === 'error') {
    dot.className = 'dot wait';
    // A network failure is a wrong address, not a bad response: name the
    // condition rather than leak the runtime's `fetch failed`.
    if (rate.errorKind === 'access') {
      // The approval that lets Gauge read sessions is missing.
      present('access', copy.noAccess, copy.noAccess.length > NOTICE_MAX);
    } else if (rate.errorKind === 'network') {
      present('network', copy.unreachable, copy.unreachable.length > NOTICE_MAX);
    } else if ((rate.error ?? '').length > NOTICE_MAX) {
      // The runtime's own words are rarely short: keep the headline quiet and
      // read the detail where there is room for it.
      present('error', rate.error!, true, copy.reconnecting);
    } else {
      present('error', rate.error ?? copy.reconnecting);
    }
  } else if (rate.connection !== 'live') {
    dot.className = 'dot idle';
    present('connecting', copy.connecting);
  } else if (rate.waiting === 'permission') {
    dot.className = 'dot wait';
    present('permission', copy.waitingPermission);
  } else if (rate.waiting === 'question') {
    dot.className = 'dot wait';
    present('question', copy.waitingQuestion);
  } else if (job?.kind === 'prompt') {
    // The chat is waiting on this, so it outranks everything but a question.
    dot.className = 'dot live';
    present(rate.gauge?.prompt?.kind ?? 'prompt', job.text);
  } else if (rate.toolActive && treeTotal === null) {
    dot.className = 'dot live';
    present('tool', copy.toolRunning);
  } else {
    // "generating" and "idle" say nothing the dot and the headline do not
    // already say. A render is the Mac's job, not the chat's, so it is said
    // only when the chat has nothing of its own to say. A watched chat with
    // nothing to report says so once, instead of a row of dashes.
    dot.className = rate.busy ? 'dot live' : 'dot idle';
    const empty = !active && !job && !rate.lastTurn && rate.sessionId !== null;
    present(job ? 'render' : 'empty', job ? job.text : (empty ? copy.noReplyYet : ''));
  }
  // A replayed session that starts moving again goes live: the replay exists
  // for sessions that ended, not for one that merely pauses mid-page.
  if (active && clockMode === 'replay') {
    clockMode = 'live';
    void loadClock();
  }
  applyClockLabel();
  const blocked = rate.connection !== 'live' || rate.waiting !== null || !!notice || !noticeEl.hidden;
  const reading = !blocked && job?.kind === 'prompt' && job.percent !== null && prefillCurveCandidate(rate);
  const clock = blocked || (job !== null && job.percent !== null && !reading) ? null : clockFrameFor(rate);
  if (reading && clock) {
    // The engine's own reading, drawn: prompt processing on the clock.
    showBand('curve', clock.frame, null, clock.timeline, true);
  } else if (job && job.percent !== null) {
    showBand('progress', null, job.percent);
  } else if (clock) {
    showBand('curve', clock.frame, null, clock.timeline);
  } else if (!blocked && restingCandidate(rate)) {
    // The settled clock: a watched chat with history keeps its line at rest
    // rather than hiding the fact that nothing is arriving.
    showBand('resting');
  } else {
    showBand('none');
  }

  paintReply(rate);
  paintTree(rate);
  paintModel(rate.gauge, rate.cache);
  paintMemory(rate.gauge);
  fitHeight();
  if (firstReading) {
    // fitHeight read the layout with transitions disabled.
    root.removeAttribute('data-still');
    firstReading = false;
  }
  schedulePaint();
};

const describeError = (error: unknown): string => {
  if (error instanceof HostRequestError) {
    if (error.code === 'NO_SERVICE' || error.code === 'SERVICE_FAILED') return copy.noService;
    if (error.code === 'DISABLED') return copy.noService;
    if (error.code === 'HOST_TIMEOUT') return copy.reconnecting;
    return `${error.code}`;
  }
  return error instanceof Error ? error.message : String(error);
};

/**
 * The same answer with everything session-scoped blanked; connection fields
 * stay. A page with no session must not show another session's live numbers,
 * and `sessionId` in the answer names the record the service actually read.
 */
const withoutSession = (rate: RateResponse): RateResponse => ({
  ...rate,
  busy: false,
  waiting: null,
  toolActive: false,
  live: { tps: 0 },
  running: null,
  curve: [],
  turn: { active: false, ttftMs: null },
  lastTurn: null,
  cache: null,
  tree: null,
  // What the machine itself says is not another chat's number: the Mac's memory
  // keeps its reading — and with it the knowledge that this machine has none to
  // wait for — while everything that belongs to a chat goes blank.
  gauge: rate.gauge ? { ...rate.gauge, prompt: null, render: null, model: null, chatModel: null } : undefined,
});

/**
 * Show one reading, from a push or a poll. A service that restarted remembers
 * nothing and answers with no session, so the watch is asserted again.
 */
const take = (rate: RateResponse): void => {
  // A page with no session must never show another session's numbers: until
  // this page's watch lands, the service may still answer for a session some
  // other page watched.
  const wanted = session?.id ?? null;
  if (rate.sessionId === null || rate.sessionId === wanted) render(rate);
  else if (wanted === null) render(withoutSession(rate));
  if ((rate.sessionId ?? null) !== (session?.id ?? null)) {
    const now = Date.now();
    if (now - lastReassertAt >= REASSERT_MIN_MS) {
      lastReassertAt = now;
      configuredKey = '';
      void configure(session?.id ?? null);
    }
  }
};

const poll = async (): Promise<void> => {
  if (stopped || polling) return;
  polling = true;
  const wanted = session?.id ?? null;
  const revision = pushRevision;
  try {
    // Name the session so a page and a service holding different sessions
    // each read their own record instead of whichever one watched last.
    const result = await host.serviceRequest({
      method: 'GET',
      path: wanted ? `/rate?sessionId=${encodeURIComponent(wanted)}` : '/rate',
    });
    if (wanted !== (session?.id ?? null) || revision !== pushRevision) return;
    if (result.status < 400) take(JSON.parse(result.body) as RateResponse);
    else render(null, `HTTP ${result.status}`);
  } catch (error) {
    if (wanted === (session?.id ?? null) && revision === pushRevision) render(null, describeError(error));
  } finally {
    polling = false;
    if (wanted !== (session?.id ?? null)) void poll();
  }
};

/** What a `/watch` answer says about pushed readings; an unreadable one is no answer. */
const readPushAnswer = (body: string): boolean => {
  try {
    return (JSON.parse(body) as { push?: unknown }).push !== false;
  } catch {
    return true;
  }
};

const configure = async (sessionId: string | null): Promise<void> => {
  // The model the chat is on rides with the watch: the service needs it to
  // say which model is in play, which is not the model the local engine holds.
  const model = session?.model ?? null;
  const key = `${sessionId ?? ''}|${model ?? ''}`;
  const due = Date.now() - lastWatchAt >= WATCH_RENEW_MS;
  if ((key === configuredKey && !due) || configuring) return;
  configuring = true;
  try {
    const answer = await host.serviceRequest({
      method: 'POST',
      path: '/watch',
      body: JSON.stringify({ sessionId, model }),
    });
    // The service says whether this host takes what it posts. Told no, asking is
    // the only route, so ask on every tick instead of spending five seconds
    // discovering it.
    hostPushes = readPushAnswer(answer.body);
    configuredKey = key;
    lastWatchAt = Date.now();
  } catch (error) {
    configuredKey = '';
    if (sessionId === (session?.id ?? null)) render(null, describeError(error));
  } finally {
    configuring = false;
    if (sessionId !== (session?.id ?? null)) void configure(session?.id ?? null);
  }
};

// The service sends every watched session's reading to every open page; this
// page takes only its own.
host.onServiceEvent(({ topic, data }) => {
  if (stopped || topic !== 'rate' || !data || typeof data !== 'object') return;
  const pushed = data as { session?: unknown; rate?: unknown };
  if ((pushed.session ?? null) !== (session?.id ?? null) || !pushed.rate || typeof pushed.rate !== 'object') return;
  // One that arrived is proof this host delivers them, whatever it said before.
  hostPushes = true;
  lastPushAt = Date.now();
  pushRevision++;
  take(pushed.rate as RateResponse);
});

const motionChanged = (): void => {
  if (!canAnimate()) {
    if (frameId !== null) cancelAnimationFrame(frameId);
    frameId = null;
    root.getAnimations?.({ subtree: true }).forEach((a) => a.cancel());
    labelMotion?.cancel();
    labelMotion = undefined;
    if (!labelNode) putText(stateEl, '');
    setHero(heroTarget);
    if (sparkFrame) drawSnapshot(sparkFrame);
    fitHeight();
  } else schedulePaint();
};

const mount = (): void => {
  root.append(hero, noticeSlot, band, rows);
  unitEl.textContent = copy.unit;
  // Size the host to the layout WebKit/Chromium actually drew, including
  // each intermediate height. A resting panel needs no frame loop.
  let layoutWidth = root.clientWidth;
  let measureWidth = measure.clientWidth;
  let refitQueued = false;
  const observer = new ResizeObserver(() => {
    if (root.clientWidth !== layoutWidth || measure.clientWidth !== measureWidth) {
      layoutWidth = root.clientWidth;
      measureWidth = measure.clientWidth;
      // Repositioning a wrapped label can itself resize this root. Do that
      // after observer delivery, never inside WebKit's resize notification.
      if (!refitQueued && (lastRate || lastNotice)) {
        refitQueued = true;
        requestAnimationFrame(() => {
          refitQueued = false;
          render(lastRate, lastNotice);
        });
      }
    }
    fitHeight();
  });
  observer.observe(root);
  observer.observe(measure);
  motion?.addEventListener('change', motionChanged);
  document.addEventListener('visibilitychange', motionChanged);
  fitHeight();
  stopped = false;
  void configure(session?.id ?? null);
  // The first reading is asked for: the service sends the next ones.
  void poll();
  void loadClock();
  const loop = () => {
    if (stopped) return;
    window.setTimeout(async () => {
      // Renewing the watch keeps the readings coming.
      await configure(session?.id ?? null);
      // Asking is the fallback for a host whose events never reach us.
      if (!hostPushes || Date.now() - lastPushAt > PUSH_STALE_MS) await poll();
      // A live wide window keeps its history fresh; a replay hangs still,
      // and the 30 s glance is already carried by every reading.
      if (session?.id && clockMode === 'live' && windowSec > 30
        && Date.now() - (clockTimeline?.fetchedAt ?? 0) >= TIMELINE_FETCH_MS) {
        void loadClock(false);
      }
      loop();
    }, document.hidden ? 1000 : 250);
  };
  loop();
};

const selectSession = (next: HostSession): void => {
  const changed = (session?.id ?? null) !== (next?.id ?? null);
  session = next;
  if (!changed) return;
  lastPushAt = 0;
  if (!mounted) return;
  firstReading = true;
  root.setAttribute('data-still', '');
  motionChanged();
  labelKey = '';
  labelNode = null;
  sparkParts.line.setAttribute('d', '');
  sparkParts.area.setAttribute('d', '');
  render(null);
  void poll();
  void loadClock();
};

host.onReady((next) => {
  copy = next.locale.toLowerCase().startsWith('zh') ? COPY.zh : COPY.en;
  applyHostReady(next, document.documentElement);
  // A finger gets 44 px lines. The host says what points at the frame; a host
  // too old to say leaves it to the stylesheet's own pointer query.
  document.documentElement.setAttribute('data-pointer', next.device?.pointer ?? '');
  // The markup says English; the host knows what the reader actually reads.
  document.documentElement.lang = copy === COPY.zh ? 'zh' : 'en';
  selectSession(next.session ?? null);
  unitEl.textContent = copy.unit;
  if (!mounted) {
    mounted = true;
    mount();
    return;
  }
  void configure(session?.id ?? null);
});

host.onSession((next) => {
  selectSession(next);
  void configure(session?.id ?? null);
});
