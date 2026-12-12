import { createCurveMotion, nextScale, seriesPoints, smoothSegments } from './chart.js';
import { reducedMotion, replayEnd } from './readings.js';
import { readPalette, rgba } from './instrument.js';
import { mixOklch } from './motion.js';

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
  // The line's colour eases between phases, and the first picture draws itself in.
  let hue = null, hueAt = 0, mixing = false, revealAt = null;
  // Layout is measured once per answer, never per frame: reading it inside the
  // sliding window's frame forced a synchronous layout every frame, right after
  // an answer had dirtied the page.
  let cssWidth = 1, gutter = 8;
  const shade = () => (hue ?? phaseColour()).map(Math.round);
  const revealed = stamp => revealAt === null ? 1 : Math.min(1, Math.max(0, (stamp - revealAt) / 1000));

  // The trace takes the dial's phase colour: reading and compaction amber,
  // tool violet, render pink, everything else the writing blue.
  const phaseColour = () => phase === 'reading' || phase === 'chase-read' ? palette.read
    : phase === 'tool' ? palette.tool
      : phase === 'render' ? palette.render : palette.write;

  function measure() {
    cssWidth = Math.max(1, canvas.getBoundingClientRect().width);
    gutter = label.offsetWidth;
  }

  function fit() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const bw = Math.round(cssWidth * dpr), bh = Math.round(HEIGHT * dpr);
    if (canvas.width !== bw || canvas.height !== bh) { canvas.width = bw; canvas.height = bh; }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return cssWidth;
  }

  function strokeCurve(xy) {
    ctx.moveTo(xy[0].x, xy[0].y);
    for (const segment of smoothSegments(xy)) {
      ctx.bezierCurveTo(segment.c1x, segment.c1y, segment.c2x, segment.c2y, segment.x, segment.y);
    }
  }

  function draw(width, from, span, visible, heights, bands, resting, live, shown) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    if (shown < 1) {
      ctx.beginPath();
      ctx.rect(0, 0, width * (1 - (1 - shown) ** 3) + 6, HEIGHT);
      ctx.clip();
    }
    paintLine(width, from, span, visible, heights, bands, resting, live);
    ctx.restore();
  }

  // The left edge fades out, as Gauge 1.6's trace did: the line arrives from
  // the window's past instead of starting at a hard edge.
  function fadeLeft(width) {
    const fade = ctx.createLinearGradient(0, 0, width * .35, 0);
    fade.addColorStop(0, 'rgba(0,0,0,1)');
    fade.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = fade;
    ctx.fillRect(0, 0, width * .35, HEIGHT);
    ctx.globalCompositeOperation = 'source-over';
  }

  function paintLine(width, from, span, visible, heights, bands, resting, live) {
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
      ctx.strokeStyle = resting ? rgba(palette.muted, .8) : rgba(shade(), .45);
      ctx.lineWidth = 1.4;
      ctx.lineCap = 'round';
      ctx.stroke();
      fadeLeft(width);
      return;
    }
    const xy = heights.map(point => ({
      x: (point.t - from) * width / span,
      y: HEIGHT - BOTTOM - Math.min(1, Math.max(0, point.v)) * (HEIGHT - TOP - BOTTOM),
    }));
    // A recording that began after the window did rests on the floor until its
    // first sample: carry that measured zero back to the left edge, so a short
    // reply doesn't leave half the strip blank.
    if (visible[0].v === 0 && xy[0].x > .5) xy.unshift({ x: 0, y: HEIGHT - BOTTOM });
    // A stopped recording ends on the floor even while its earlier points ease.
    if (visible.at(-1).v === 0) xy.at(-1).y = HEIGHT - BOTTOM;
    const area = ctx.createLinearGradient(0, 0, 0, HEIGHT);
    area.addColorStop(0, rgba(palette.write, .30));
    area.addColorStop(1, rgba(palette.write, 0));
    ctx.beginPath();
    strokeCurve(xy);
    ctx.lineTo(xy.at(-1).x, HEIGHT);
    ctx.lineTo(xy[0].x, HEIGHT);
    ctx.closePath();
    ctx.fillStyle = area;
    ctx.fill();
    // The line keeps the colour of what happened then; only the head takes the
    // colour of the phase running now.
    const line = ctx.createLinearGradient(0, 0, width, 0);
    const cuts = [];
    for (const [start, stop] of bands ?? []) {
      const a = Math.max(from, start), b = Math.min(from + span, stop);
      if (b > a) cuts.push([(a - from) * width / span, 'read'], [(b - from) * width / span, 'write']);
    }
    const doing = state?.doing;
    if (doing?.kind === 'tool' || doing?.kind === 'compaction') {
      const a = Math.max(from, from + span - doing.ms);
      if (from + span > a) {
        cuts.push([(a - from) * width / span, doing.kind === 'tool' ? 'tool' : 'read'],
          [width, 'write']);
      }
    }
    cuts.sort((p, q) => p[0] - q[0]);
    let ink = 'write';
    const stop = (at, name) => line.addColorStop(Math.max(0, Math.min(1, at / width)), rgba(palette[name], .25 + .75 * Math.min(1, at / width)));
    stop(0, ink);
    for (const [x, kind] of cuts) {
      if (kind === ink) continue;
      stop(x, ink);
      stop(x, kind);
      ink = kind;
    }
    stop(width, ink);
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
      const head = doing?.kind === 'tool' ? palette.tool
        : state?.gauge?.prompt || state?.gauge?.reading ? palette.read
          : state?.gauge?.render && state?.status === 'idle' ? palette.render : palette.write;
      for (const [radius, alpha] of [[5.5, .22], [2.2, 1]]) {
        ctx.fillStyle = rgba(head, alpha);
        ctx.beginPath();
        ctx.arc(x, tip.y, radius, 0, 7);
        ctx.fill();
      }
    }
    fadeLeft(width);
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
    // A live 30s window follows every display frame.
    const interval = state.status === 'streaming' && seconds === 30 ? 0 : 200;
    // While a reply streams, redraw on the clock's own cadence. At rest, the
    // picture is computed and compared: nothing is drawn unless it changed,
    // the window just came to rest (its eased heights snap once), or a caller
    // forces it. Idle frames stay zero however often answers arrive.
    const goal = phaseColour();
    if (!hue || reducedMotion.matches) hue = [...goal];
    else {
      const k = Math.min(.3, Math.min(1, Math.max(0, stamp - hueAt) / 1000 * 9));
      // Through OKLCH's shorter hue path: the trace keeps its chroma across a
      // phase handoff instead of crossing grey.
      hue = mixOklch(hue, goal, k);
    }
    hueAt = stamp;
    mixing = goal.some((value, c) => Math.abs(value - hue[c]) > 2);
    if (!mixing) hue = [...goal];
    const reveal = reducedMotion.matches ? 1 : revealed(stamp);
    if (reveal >= 1) revealAt = null;
    const changing = mixing || reveal < 1;
    if (moving && !force && !changing && stamp - drawn < interval) return;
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
    const width = Math.max(40, fit() - gutter - 8);
    const visible = points.filter(point => point.t >= from && point.t <= now);
    const peak = Math.max(1, ...visible.map(point => point.v));
    ceiling = moving ? nextScale(ceiling, [peak], Math.min(200, stamp - drawn)) : peak;
    drawn = stamp;
    const heights = motion(visible.map(point => ({ t: point.t, v: point.v / ceiling })), stamp, !moving);
    const resting = !visible.some(point => point.v > 0);
    const bands = state.gauge?.bands;
    const next = [seconds, end ?? '', width, canvas.width, canvas.height, phase, resting,
      visible.length, visible[0]?.t ?? 0, visible.at(-1)?.t ?? 0, visible.at(-1)?.v ?? 0,
      Math.round(ceiling * 10), bands?.length ?? 0, bands?.at(-1)?.[1] ?? 0,
      state?.doing?.kind ?? '', Math.round((state?.doing?.ms ?? 0) / 1000)].join('|');
    // At rest the picture is compared and drawn only when it changed; while the
    // window slides it is drawn on the cadence above, eased, every time.
    if (!force && !moving && !settle && !changing && next === signature) return;
    signature = next;
    draw(width, from, span, visible, heights, bands, resting, moving, reveal);
  }

  function update(data, labels, nextPhase, force = false) {
    const at = performance.now();
    if (nextPhase) phase = nextPhase;
    if (state !== data) received = at;
    state = data;
    copy = labels;
    // Layout is measured here, at answer time: the page is already dirty from
    // the previous answer, so this pays for itself instead of stalling a frame.
    measure();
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
    hue = null;
    mixing = false;
    revealAt = null;
    motion([], 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  /** A theme flipped: re-read the tokens and redraw the settled frame. */
  function retheme() {
    palette = readPalette(root);
    signature = '';
    hue = null;
    paint(performance.now(), true);
  }

  button.addEventListener('click', () => {
    seconds = windows[(windows.indexOf(seconds) + 1) % windows.length];
    ceiling = 1;
    motion([], 0);
    update(state, copy, undefined, true);
    onWindow?.();
  });
  /** Draw the line in from the left, with the dial's power-on sweep. */
  function reveal() {
    if (reducedMotion.matches || !state) return;
    revealAt = performance.now();
    paint(revealAt);
  }

  /** True while the trace itself moves: a live window edge, a colour change or the draw-in. */
  function animating() {
    return sliding() || mixing || revealAt !== null;
  }

  return { update, paint, reset, retheme, reveal, animating, get seconds() { return seconds; } };
}