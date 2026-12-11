import { createCurveMotion, nextScale, seriesPoints, smoothSegments } from './chart.js';
import { reducedMotion, replayEnd } from './readings.js';
import { readPalette, rgba } from './instrument.js';

// The strip's trace: Gauge 3's Instrument drawing (area gradient, gradient
// line, prompt bands) on a canvas, over the clock's own window, points and
// ended-axis pipeline. The width follows Work Status; it draws in CSS pixels
// so a fold or a wider rail never stretches the stroke.
const HEIGHT = 30;
const TOP = 3;
const BOTTOM = 2;

export function mountClock(button, onWindow, root) {
  const canvas = button.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const label = button.querySelector('.win');
  let palette = readPalette(root);
  const motion = createCurveMotion();
  const windows = [30, 300, 3600];
  let seconds = windows[0];
  let state = null;
  let points = [];
  let ceiling = 1;
  let received = 0;
  let drawn = 0;
  let end = null;
  let copy;
  let phase = 'idle';
  let signature = '';
  let wasMoving = false;

  // The trace takes the dial's phase colour: reading and compaction amber,
  // tool violet, render pink, everything else the writing blue.
  const phaseColour = () => phase === 'reading' || phase === 'chase-read' ? palette.read
    : phase === 'tool' ? palette.tool
      : phase === 'render' ? palette.render : palette.write;

  function fit() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const width = Math.max(1, canvas.getBoundingClientRect().width);
    const bw = Math.round(width * dpr), bh = Math.round(HEIGHT * dpr);
    if (canvas.width !== bw || canvas.height !== bh) { canvas.width = bw; canvas.height = bh; }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return width;
  }

  function strokeCurve(xy) {
    ctx.moveTo(xy[0].x, xy[0].y);
    for (const segment of smoothSegments(xy)) {
      ctx.bezierCurveTo(segment.c1x, segment.c1y, segment.c2x, segment.c2y, segment.x, segment.y);
    }
  }

  function draw(width, from, span, visible, heights, bands, resting, live) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Prompt-read spans: a two-pixel mark on the baseline, not a full-height
    // band — a band read as a rendering glitch, especially in light theme.
    for (const [start, stop] of bands ?? []) {
      if (stop <= from || start >= from + span) continue;
      const x0 = (Math.max(from, start) - from) * width / span;
      const x1 = (Math.min(from + span, stop) - from) * width / span;
      const w = Math.max(2, x1 - x0);
      ctx.fillStyle = rgba(palette.read, .7);
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x0, HEIGHT - 2, w, 2, 1);
      else ctx.rect(x0, HEIGHT - 2, w, 2);
      ctx.fill();
    }
    if (resting || visible.length < 2) {
      // Nothing written, or no curve to draw: a line along the whole floor,
      // however short the recording is.
      ctx.beginPath();
      ctx.moveTo(0, HEIGHT - BOTTOM);
      ctx.lineTo(width, HEIGHT - BOTTOM);
      ctx.strokeStyle = resting ? rgba(palette.muted, .8) : rgba(phaseColour(), .45);
      ctx.lineWidth = 1.4;
      ctx.lineCap = 'round';
      ctx.stroke();
      return;
    }
    const xy = heights.map(point => ({
      x: (point.t - from) * width / span,
      y: HEIGHT - BOTTOM - Math.min(1, Math.max(0, point.v)) * (HEIGHT - TOP - BOTTOM),
    }));
    // A stopped recording ends on the floor even while its earlier points ease.
    if (visible.at(-1).v === 0) xy.at(-1).y = HEIGHT - BOTTOM;
    const colour = phaseColour();
    const area = ctx.createLinearGradient(0, 0, 0, HEIGHT);
    area.addColorStop(0, rgba(colour, .30));
    area.addColorStop(1, rgba(colour, 0));
    ctx.beginPath();
    strokeCurve(xy);
    ctx.lineTo(xy.at(-1).x, HEIGHT);
    ctx.lineTo(xy[0].x, HEIGHT);
    ctx.closePath();
    ctx.fillStyle = area;
    ctx.fill();
    const line = ctx.createLinearGradient(0, 0, width, 0);
    line.addColorStop(0, rgba(colour, .25));
    line.addColorStop(1, rgba(colour, 1));
    ctx.beginPath();
    strokeCurve(xy);
    ctx.strokeStyle = resting ? rgba(palette.muted, .8) : line;
    ctx.lineWidth = 1.4;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke();
    // A glowing head marks where the live reading is being written.
    if (live && !resting) {
      const tip = xy.at(-1);
      const x = Math.min(tip.x, width - 4);
      for (const [radius, alpha] of [[5.5, .22], [2.2, 1]]) {
        ctx.fillStyle = rgba(colour, alpha);
        ctx.beginPath();
        ctx.arc(x, tip.y, radius, 0, 7);
        ctx.fill();
      }
    }
  }

  // The window's right edge slides toward the present only while a turn is
  // actively producing samples. Once a turn ends — or under reduced motion — it
  // pins to the last sample and the frame freezes, so an idle face draws nothing
  // however often answers arrive (§5).
  const sliding = () => end === null && !reducedMotion.matches
    && (state?.status === 'streaming' || Boolean(state?.turn?.active));

  function paint(stamp, force = false) {
    if (!state || button.disabled) return;
    const moving = sliding();
    const interval = state.status === 'streaming' && seconds === 30 ? 30 : 200;
    // While a reply streams, redraw on the clock's own cadence. At rest, the
    // picture is computed and compared: nothing is drawn unless it changed,
    // the window just came to rest (its eased heights snap once), or a caller
    // forces it. Idle frames stay zero however often answers arrive.
    if (moving && !force && stamp - drawn < interval) return;
    const settle = !moving && wasMoving;
    wasMoving = moving;
    const elapsed = moving ? Math.min(1500, Math.max(0, stamp - received)) : 0;
    const span = seconds * 1000;
    const latest = points.at(-1)?.t;
    // A replay pins to its fixed ended timestamp; a live turn slides to the
    // present; a frozen frame pins to the last sample inside the window.
    const now = end !== null ? end
      : moving ? state.generatedAt + elapsed
        : latest && state.generatedAt - latest < span ? latest : state.generatedAt;
    const from = now - span;
    // The window's label keeps a gutter of its own, so the line never runs under it.
    const width = Math.max(40, fit() - label.offsetWidth - 8);
    const visible = points.filter(point => point.t >= from && point.t <= now);
    const peak = Math.max(1, ...visible.map(point => point.v));
    ceiling = moving ? nextScale(ceiling, [peak], Math.min(200, stamp - drawn)) : peak;
    drawn = stamp;
    const heights = motion(visible.map(point => ({ t: point.t, v: point.v / ceiling })), stamp, !moving);
    const resting = !visible.some(point => point.v > 0);
    const bands = state.gauge?.bands;
    const next = [seconds, end ?? '', width, canvas.width, canvas.height, phase, resting,
      visible.length, visible[0]?.t ?? 0, visible.at(-1)?.t ?? 0, visible.at(-1)?.v ?? 0,
      Math.round(ceiling * 10), bands?.length ?? 0, bands?.at(-1)?.[1] ?? 0].join('|');
    // At rest the picture is compared and drawn only when it changed; while the
    // window slides it is drawn on the cadence above, eased, every time.
    if (!force && !moving && !settle && next === signature) return;
    signature = next;
    draw(width, from, span, visible, heights, bands, resting, moving);
  }

  function update(data, labels, nextPhase, force = false) {
    const at = performance.now();
    if (nextPhase) phase = nextPhase;
    if (state !== data) received = at;
    state = data;
    copy = labels;
    end = data ? replayEnd(data.recording, data.generatedAt) : null;
    const key = seconds === 3600 && data?.seriesWide?.v?.length ? 'seriesWide' : seconds > 30 ? 'seriesLong' : 'series';
    points = data ? seriesPoints(data, data[key]?.v?.length ? key : 'series') : [];
    const windowLabel = seconds === 30 ? copy.clock30 : seconds === 300 ? copy.clock5 : copy.clock60;
    label.textContent = end === null ? windowLabel : `${windowLabel} · ${copy.ended}`;
    button.setAttribute('aria-label', `${copy.clockAria}: ${label.textContent}`);
    button.title = end === null ? label.textContent : `${label.textContent} · ${new Date(end).toLocaleString()}`;
    paint(at, force);
  }

  function reset() {
    seconds = windows[0];
    ceiling = 1;
    state = null;
    phase = 'idle';
    signature = '';
    wasMoving = false;
    motion([], 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  /** A theme flipped: re-read the tokens and redraw the settled frame. */
  function retheme() {
    palette = readPalette(root);
    signature = '';
    paint(performance.now(), true);
  }

  button.addEventListener('click', () => {
    seconds = windows[(windows.indexOf(seconds) + 1) % windows.length];
    ceiling = 1;
    motion([], 0);
    update(state, copy, undefined, true);
    onWindow?.();
  });
  /** True while the trace itself moves: a live window edge or a streaming cadence. */
  function animating() {
    return sliding();
  }

  return { update, paint, reset, retheme, animating, get seconds() { return seconds; } };
}