// One dial for Work Status, the rail and the full-screen page.
import { reducedMotion } from './readings.js';
import { mixOklch } from './motion.js';
import { createSpring, springSettled, springSnap, springStep } from './spring.js';

// The short blade rides on the rim, leaving the centre free for the digits.
// Match the canvas ratio in face.css. Four equal quadrants of 13 divisions.
const DIAL = {
  width: 280, height: 178, cx: 140, cy: 136, radius: 124, ticks: 53, stroke: 2.4,
  inner: .905, quarter: .87, orbit: 7,
};
const SWEEP = 208;
const angleAt = f => (270 + (f - .5) * SWEEP) * Math.PI / 180;

/**
 * Resolve the theme's CSS tokens to rgb triples with one probe element, once
 * per theme change — never per frame. Custom properties can hold color-mix()
 * or var() references, so the probe asks the engine to compute the colour.
 */
export function readPalette(root) {
  const probe = root.ownerDocument.createElement('i');
  probe.style.position = 'absolute';
  probe.style.width = '0';
  probe.style.height = '0';
  probe.style.visibility = 'hidden';
  root.append(probe);
  // Returns [r, g, b, a]. The alpha matters: --g-tick is a colour-mix with
  // transparent, and dropping it would paint unlit ticks opaque.
  const resolve = (token, fallback) => {
    probe.style.color = `var(${token}, ${fallback})`;
    // An explicit interpolation space also handles host colours in OKLCH or P3.
    probe.style.color = `color-mix(in srgb, var(${token}, ${fallback}), transparent 0%)`;
    const computed = getComputedStyle(probe).color;
    const numbers = (computed.match(/-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/gi) || []).map(Number);
    if (numbers.length < 3) return [128, 128, 128, 1];
    const scale = computed.startsWith('color(srgb ') ? 255 : 1;
    return [numbers[0] * scale, numbers[1] * scale, numbers[2] * scale, numbers[3] ?? 1];
  };
  // A dial number lives in CSS next to the dial colours, so the light and dark
  // dials can differ without the drawing code knowing which theme it is in.
  const number = (token, fallback) => {
    const value = parseFloat(getComputedStyle(probe).getPropertyValue(token));
    return Number.isFinite(value) ? value : fallback;
  };
  const palette = {
    write: resolve('--g-write', '#62d0ff'),
    read: resolve('--g-read', '#ffb547'),
    tool: resolve('--g-tool', '#b48cff'),
    land: resolve('--g-land', '#79e3a3'),
    render: resolve('--g-render', '#ff8fc7'),
    tick: resolve('--g-tick', 'rgba(128,128,128,.12)'),
    peak: resolve('--g-peak', '#f2f2f3'),
    bg: resolve('--oc-bg', '#08090a'),
    muted: resolve('--oc-muted', '#888'),
    warning: resolve('--oc-warning', '#fb0'),
    error: resolve('--oc-error', '#f66'),
    // What the lit arc is painted with. On a light page these are ink shades
    // of the phase colours; on a dark page they are the phase colours.
    arc: {
      write: resolve('--g-arc-write', 'var(--g-write)'),
      think: resolve('--g-arc-think', 'var(--g-write)'),
      read: resolve('--g-arc-read', 'var(--g-read)'),
      tool: resolve('--g-arc-tool', 'var(--g-tool)'),
      land: resolve('--g-arc-land', 'var(--g-land)'),
      render: resolve('--g-arc-render', 'var(--g-render)'),
    },
    litFloor: number('--g-lit-floor', .45),
    bandTint: number('--g-band-tint', .28),
  };
  probe.remove();
  return palette;
}

/** A palette colour at an alpha, for the canvas. */
export const rgba = (colour, alpha) => `rgba(${colour[0]},${colour[1]},${colour[2]},${alpha})`;
const mix = (a, b, k) => [0, 1, 2].map(i => Math.round(a[i] + (b[i] - a[i]) * k));
const clamp01 = x => Math.max(0, Math.min(1, x));
const ease = x => 1 - (1 - x) ** 3;
const glide = x => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2;
// How long the power-on sweep takes up, then back to the reading.
const SWEEP_UP = .6, SWEEP_BACK = .8;
// The stop pin: the sweep may not pass 3° beyond full — a needle meeting its
// stop, not floating past it — and settles from there.
const BOOT_PIN = 1 + 3 / SWEEP;

/**
 * The dial on one canvas. Phases: writing, reading (a prompt, or compaction
 * over one), chase-read (compaction with no prompt under way), tool, waiting,
 * failed, render (ComfyUI), dropped (connection lost), idle. `set` takes the
 * whole state per answer; `frame` advances the springs and returns whether
 * anything moved, so the host runs requestAnimationFrame only while it does.
 */
export function mountDial(canvas, root) {
  const ctx = canvas.getContext('2d');
  let palette = readPalette(root);
  const G = DIAL;
  const { width: W, height: H, cx: CX, cy: CY, radius: R, ticks: N } = G;
  const LAST = N - 1;
  // These coordinates never change. CSS fits the canvas uniformly in a narrow
  // guest, so it doesn't need to allocate a new backing store on every resize.
  const stops = Array.from({ length: N }, (_, i) => {
    const f = i / LAST;
    const angle = angleAt(f);
    const x = Math.cos(angle), y = Math.sin(angle);
    const inner = R * (i % (LAST / 4) === 0 ? G.quarter : G.inner);
    return { f, x1: CX + x * inner, y1: CY + y * inner, x2: CX + x * R, y2: CY + y * R };
  });
  let phase = 'idle';
  let share = 0, shown = 0;
  // A reading whose engine reports no progress: the arc carries one travelling
  // band instead of a percentage, so nothing is invented.
  let indeterminate = false;
  let speed = 0, lastSpeed = 0;
  let ceiling = 50, ceilingTarget = 50;
  const spring = createSpring();
  // Clocks for the three one-off moves, in seconds; Infinity when not running.
  let ig = Infinity, wave = Infinity, boot = Infinity, ping = Infinity;
  let fl = 0, landFrom = 0;
  // What is drawn eases toward what is meant: colour, the lit arc, each tick's
  // light, the needle's brightness and the last-reply marker. So nothing
  // switches in a single frame.
  let hue = [...palette.arc.write], light = 0, sweep = 0, mark = 0;
  const glow = new Float32Array(N), want = new Float32Array(N);
  let lastTs = 0;
  let drawnKey = '';

  function fit() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const bw = Math.round(W * dpr), bh = Math.round(H * dpr);
    if (canvas.width !== bw || canvas.height !== bh) { canvas.width = bw; canvas.height = bh; }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  /** The ignition envelope: 0→1 in 360ms, then 1→0 in 640ms. */
  function envelope() {
    if (!Number.isFinite(ig)) return 0;
    return ig < .36 ? glide(ig / .36) : ig < 1 ? 1 - glide((ig - .36) / .64) : 0;
  }

  const ratio = value => clamp01(value / Math.max(1, ceiling));
  // Where the needle belongs: the live speed, the share read or rendered, or —
  // at rest — zero. The last reply's speed stays on the rim as a marker tick.
  // While the landing crest runs, the needle holds where the reply ended.
  const rated = () => phase === 'writing' || (phase === 'thinking' && !indeterminate);
  function targetPos() {
    if (rated()) return ratio(speed);
    // An indeterminate reading's needle breathes with the travelling band; a
    // percentage reading parks on its share.
    if (phase === 'reading' || indeterminate) return shown + (banding() ? breathe() : 0);
    if (phase === 'render') return shown;
    if (phase === 'idle') return Number.isFinite(wave) ? landFrom : 0;
    return 0;
  }
  const markWant = () => (phase === 'idle' && !booting() && lastSpeed > 0 ? 1 : 0);
  const chasing = () => (phase === 'tool' || phase === 'chase-read') && !reducedMotion.matches;
  // The reading band: one pass every 1.8 s over a dim amber arc — the whole
  // arc rests tinted (--g-band-tint), one brighter gaussian band (~20% of it,
  // peak at full plus a 35% glow) travels 0→100% eased in and out, holds at
  // the end and fades out over 250 ms before it restarts. A short fade-in keeps
  // the band from popping at the start of a pass.
  const BAND_MS = 1800, BAND_FADE_MS = 250, BAND_IN_MS = 150;
  const BAND_SIGMA = .05, BAND_GLOW = .35;
  const banding = () => indeterminate && !reducedMotion.matches && !booting();
  let bandStart = null;
  const bandTime = ts => Math.max(0, ts - (bandStart ?? ts)) % (BAND_MS + BAND_FADE_MS);
  const bandAt = ts => {
    const t = bandTime(ts);
    if (t >= BAND_MS) return 1;
    const p = t / BAND_MS;
    return p < .5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2;
  };
  const bandFade = ts => {
    const t = bandTime(ts);
    if (t < BAND_IN_MS) return t / BAND_IN_MS;
    if (t <= BAND_MS) return 1;
    return 1 - (t - BAND_MS) / BAND_FADE_MS;
  };
  // The needle breathes with the band: its target lifts at most 4° once per
  // pass, peaked while the band is mid-arc. The spring drives it, so the lift
  // has mass; the cap keeps it under 5° whatever the pass does.
  const BREATHE_DEG = 4;
  const breathe = () => Math.sin(Math.PI * clamp01(bandAt(lastTs))) * BREATHE_DEG / SWEEP;
  // When the engine's progress arrives mid-band, the band dissolves where it
  // stands over 250 ms instead of vanishing in a frame or lingering at the
  // far end of the arc as a mark that reads like a value.
  const DISSOLVE_MS = 250;
  let dissolve = null;
  const booting = () => Number.isFinite(boot);
  const targetHue = () => phase === 'reading' || phase === 'chase-read' ? palette.arc.read
    : phase === 'thinking' ? palette.arc.think
    : phase === 'tool' ? palette.arc.tool : phase === 'render' ? palette.arc.render
      : phase === 'waiting' ? palette.warning : phase === 'failed' ? palette.error : palette.arc.write;
  const targetLight = () => (booting() || rated() || indeterminate || phase === 'reading' || phase === 'render' || chasing() ? 1 : 0);
  /** How far round the arc is lit right now. It ends at the needle: a lit arc
   *  that ran past it read as a second, faster speed. */
  function litNow() {
    if (booting()) return clamp01(spring.pos);
    if (phase === 'reading' || phase === 'render') return shown;
    return rated() ? clamp01(spring.pos) : 0;
  }

  /** Work out what each tick should look like. */
  function aim(ts) {
    if (dissolve && ts - dissolve.ts >= DISSOLVE_MS) dissolve = null;
    const lit = litNow();
    const tinted = phase === 'waiting' || phase === 'failed';
    // The comet: one lap of the dial every 1.5s, its head fading in so ticks
    // never pop. Reduce Motion holds a solid block instead.
    const chase = phase === 'tool' || phase === 'chase-read';
    const band = banding();
    const at = band ? bandAt(ts) : 0, fade = band ? bandFade(ts) : 0;
    const tail = LAST / 4;
    const head = reducedMotion.matches ? tail : (ts / 1500 % 1) * N;
    // The lit arc's own shape: full strength at the needle, a floor out at the
    // start, and the last tick filling in gradually so it glides between ticks.
    const floor = palette.litFloor, tint = palette.bandTint;
    const arcLevel = f => lit > 0
      ? clamp01((lit - f) * LAST + 1) * (floor + (1 - floor) * Math.min(1, f / Math.max(lit, .01)) ** 2) : 0;
    for (let i = 0; i < N; i++) {
      const f = i / LAST;
      let a = 0;
      if (tinted) a = .4;
      else if (chase && !booting()) {
        const d = (head - i + N) % N;
        a = reducedMotion.matches ? (d <= tail ? 1 : 0) : d < tail ? (1 - d / tail) ** 1.3 : d > N - 1 ? d - (N - 1) : 0;
      } else if (band) {
        // The whole arc rests at a dim amber, and one brighter gaussian band
        // travels over it: the light has no hard edge to read as a value.
        const d = (f - at) / BAND_SIGMA;
        a = Math.max(tint, Math.exp(-d * d) * fade);
      } else if (dissolve) {
        // The finished band dissolves where it stood while the determinate
        // reading takes over: no leftover mark at the far end of the arc, and
        // the real arc is already drawn under the fading one.
        const p = clamp01((ts - dissolve.ts) / DISSOLVE_MS);
        const d = (f - dissolve.at) / BAND_SIGMA;
        a = Math.max(arcLevel(f), Math.max(tint, Math.exp(-d * d) * dissolve.fade) * (1 - p));
      } else if (lit > 0) {
        a = arcLevel(f);
      } else if (indeterminate) {
        // Reduce Motion holds the dim amber arc: no band, and the needle rests.
        a = tint;
      }
      want[i] = a;
    }
  }

  const unsettled = () => {
    for (let i = 0; i < N; i++) if (Math.abs(glow[i] - want[i]) > .004) return true;
    const to = targetHue();
    return Math.abs(litNow() - sweep) > .002 || Math.abs(targetLight() - light) > .01
      || Math.abs(markWant() - mark) > .01
      || Math.abs(to[0] - hue[0]) + Math.abs(to[1] - hue[1]) + Math.abs(to[2] - hue[2]) > 2;
  };

  /** Move what is drawn toward what is meant: quickly up, softly away. */
  function relax(dt) {
    const to = targetHue();
    const k = Math.min(1, dt * 9);
    // Through OKLCH's shorter hue path: an amber-to-blue handoff keeps its
    // chroma on the way instead of crossing the grey mud an RGB lerp leaves.
    hue = mixOklch(hue, to, k);
    light += (targetLight() - light) * Math.min(1, dt * 8);
    mark += (markWant() - mark) * Math.min(1, dt * 9);
    const lit = litNow();
    sweep += (lit - sweep) * Math.min(1, dt * (lit < sweep ? 11 : 28));
    // The band's trailing edge falls faster than a settled arc's, so a pass
    // reads as one soft band rather than a smear — and a dissolving band's
    // falls with it, so nothing lingers past its 250 ms.
    const fall = banding() || dissolve ? 8 : 2.8;
    for (let i = 0; i < N; i++) {
      glow[i] = want[i] >= glow[i] ? glow[i] + (want[i] - glow[i]) * Math.min(1, dt * 30)
        : Math.max(want[i], glow[i] - dt * fall);
    }
    if (!unsettled()) snap();
  }

  function snap() {
    hue = [...targetHue()];
    light = targetLight();
    mark = markWant();
    sweep = litNow();
    glow.set(want);
  }

  const shade = () => hue.map(Math.round);

  /** True while anything moves; the host's rAF loop runs only then. */
  function busy() {
    return Math.abs(spring.vel) > .001 || Math.abs(targetPos() - spring.pos) > .001 || Math.abs(share - shown) > .001
      || Number.isFinite(ig) || Number.isFinite(wave) || booting() || Number.isFinite(ping) || fl > 0
      || ceiling !== ceilingTarget || chasing() || banding() || Boolean(dissolve) || unsettled();
  }

  function arc(radius, from, to, colour, alpha, width) {
    if (to - from <= .001) return;
    ctx.strokeStyle = rgba(colour, alpha);
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.arc(CX, CY, radius, angleAt(from), angleAt(to));
    ctx.stroke();
  }

  function dot(radius, at, colour, alpha, size) {
    const angle = angleAt(at);
    ctx.fillStyle = rgba(colour, alpha);
    ctx.beginPath();
    ctx.arc(CX + Math.cos(angle) * radius, CY + Math.sin(angle) * radius, size, 0, 7);
    ctx.fill();
  }

  function tickLine(stop, style) {
    ctx.strokeStyle = style;
    ctx.lineWidth = G.stroke;
    ctx.beginPath();
    ctx.moveTo(stop.x1, stop.y1);
    ctx.lineTo(stop.x2, stop.y2);
    ctx.stroke();
  }

  // The soft light behind the lit sector: two wide, faint arcs. No canvas
  // filters or shadows, so it costs two strokes.
  function bloom(from, to, colour, strength) {
    const band = R * (1 - G.inner);
    // Square ends: round ones leave a bright blob at each end of a wide arc.
    ctx.lineCap = 'butt';
    arc(R - band / 2, from, to, colour, .07 * strength, band + 10);
    arc(R - band / 2, from, to, colour, .11 * strength, band + 2);
    ctx.lineCap = 'round';
  }

  // Feather the travelling light along the tangent so its ends don't look
  // like square brackets around a group of ticks.
  function bandBloom(at, colour, fade) {
    const angle = angleAt(at);
    const radius = R * (1 + G.inner) / 2;
    const x = CX + radius * Math.cos(angle), y = CY + radius * Math.sin(angle);
    const dx = -Math.sin(angle) * radius * .28, dy = Math.cos(angle) * radius * .28;
    const ink = ctx.createLinearGradient(x - dx, y - dy, x + dx, y + dy);
    for (const t of [0, .25, .5, .75, 1]) {
      ink.addColorStop(t, rgba(colour, BAND_GLOW * fade * Math.sin(Math.PI * t) ** 2));
    }
    ctx.lineCap = 'butt';
    ctx.lineWidth = R * (1 - G.inner) + 8;
    ctx.strokeStyle = ink;
    ctx.beginPath();
    ctx.arc(CX, CY, radius, angleAt(Math.max(0, at - .1)), angleAt(Math.min(1, at + .1)));
    ctx.stroke();
    ctx.lineCap = 'round';
  }

  function needle(colour, alpha, glowWidth = 0) {
    const angle = angleAt(Math.max(1 - BOOT_PIN, Math.min(BOOT_PIN, spring.pos)));
    const x = Math.cos(angle), y = Math.sin(angle);
    const point = (along, across) => [CX + x * along - y * across, CY + y * along + x * across];
    ctx.fillStyle = rgba(colour, alpha);
    ctx.beginPath();
    const base = 2.6 + glowWidth, tip = 1 + glowWidth * .8;
    ctx.moveTo(...point(R * .74, base));
    ctx.lineTo(...point(R * 1.04, tip));
    ctx.lineTo(...point(R * 1.04, -tip));
    ctx.lineTo(...point(R * .74, -base));
    ctx.closePath();
    ctx.fill();
  }

  function draw(ts) {
    fit();
    ctx.clearRect(0, 0, W, H);
    ctx.lineCap = 'round';
    const colour = shade();
    if (light > .01) {
      const y = CY - R * .3;
      const wash = ctx.createRadialGradient(CX, y, 0, CX, y, R * .98);
      const strength = palette.bg[0] < 128 ? .28 : .13;
      for (const t of [0, .2, .4, .6, .8, 1]) wash.addColorStop(t, rgba(colour, strength * light * (1 - t) ** 1.7));
      ctx.fillStyle = wash;
      ctx.fillRect(0, 0, W, H);
    }
    const chase = (phase === 'tool' || phase === 'chase-read') && !booting();
    const track = R + G.orbit;
    arc(track, 0, 1, palette.tick, palette.tick[3], 1.8);
    if (sweep > .004) bloom(0, sweep, colour, 1);
    if (banding()) {
      bandBloom(bandAt(ts), colour, bandFade(ts));
    } else if (dissolve) {
      const p = clamp01((ts - dissolve.ts) / DISSOLVE_MS);
      bandBloom(dissolve.at, colour, dissolve.fade * (1 - p));
    }
    if (chase && !reducedMotion.matches) {
      const front = Math.min(1, (ts / 1500 % 1) * N / LAST);
      bloom(Math.max(0, front - .22), front, colour, 1);
      arc(track, Math.max(0, front - .22), front, colour, .9, 2.5);
      dot(track, front, colour, .22, 7);
      dot(track, front, colour, 1, 3);
    }

    const lit = litNow();
    const tip = mix(colour, palette.peak, .45);
    for (let i = 0; i < N; i++) {
      const stop = stops[i];
      tickLine(stop, rgba(palette.tick, palette.tick[3]));
      if (glow[i] > .004) {
        const front = !chase && lit > 0 && stop.f <= lit + 1 / LAST && stop.f > lit - 1 / LAST;
        tickLine(stop, rgba(front ? tip : colour, glow[i]));
      }
    }

    // Landing: a crest runs up the arc to where the reply peaked, and leaves
    // green behind it that fades into the resting picture.
    const top = Math.max(landFrom, ratio(lastSpeed));
    if (fl > 0) {
      const front = top * glide(Number.isFinite(wave) ? clamp01(wave) : 1);
      bloom(0, front, palette.arc.land, 1.5 * fl);
      for (const stop of stops) {
        if (stop.f > front + .001) break;
        const crest = Number.isFinite(wave) && front - stop.f < 2.5 / LAST;
        tickLine(stop, rgba(crest ? mix(palette.arc.land, palette.peak, .65) : palette.arc.land, fl));
      }
      arc(track, 0, front, palette.arc.land, fl, 2.5);
    }

    // The last reply owns the rim. The all-time peak belongs to Step history.
    const markAt = ratio(lastSpeed);
    if (mark > .004 && phase === 'idle' && !booting() && lastSpeed > 0) {
      const angle = angleAt(markAt);
      const x = Math.cos(angle), y = Math.sin(angle);
      ctx.strokeStyle = rgba(palette.write, mark);
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(CX + x * (track - 5.5), CY + y * (track - 5.5));
      ctx.lineTo(CX + x * (track + 5.5), CY + y * (track + 5.5));
      ctx.stroke();
    }

    if (sweep > .004) {
      arc(track, 0, sweep, colour, .2 * light, 7);
      arc(track, 0, sweep, colour, .4 + .55 * light, 2.6);
    }

    // The crest arrives with one soft ring where it stops.
    if (Number.isFinite(ping)) {
      const angle = angleAt(top), r = track;
      const p = ease(ping);
      ctx.strokeStyle = rgba(palette.arc.land, .8 * (1 - p) * (phase === 'idle' ? 1 : fl));
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(CX + Math.cos(angle) * r, CY + Math.sin(angle) * r, 2 + p * 13, 0, 7);
      ctx.stroke();
    }

    if (light > .01) {
      needle(colour, .12 * light, 5);
      needle(colour, .26 * light, 2.4);
    }
    needle(mix(palette.peak, palette.bg, .52 * (1 - light)), 1);
  }

  /** Take one answer's worth of state. Drawing happens only when the picture changes. */
  function set(next) {
    const was = phase;
    phase = next.phase;
    indeterminate = Boolean(next.indeterminate);
    share = Number.isFinite(next.share) ? clamp01(next.share) : 0;
    speed = Number.isFinite(next.speed) ? Math.max(0, next.speed) : 0;
    lastSpeed = Number.isFinite(next.lastSpeed) ? Math.max(0, next.lastSpeed) : 0;
    const top = Number.isFinite(next.top) ? next.top : 0;
    // Keep headroom for normal variation. A model running near 50 tok/s
    // shouldn't jump between a half and a full dial every time it crosses 50.
    const required = Math.max(50, top * 1.25, phase === 'idle' ? lastSpeed : 0, rated() ? speed : 0);
    ceilingTarget = Math.ceil(required / 50) * 50;
    // A band that loses its reason to travel because the engine reported
    // progress dissolves where it stands; any other handoff simply ends it.
    if (phase !== 'reading' || indeterminate || next.still || reducedMotion.matches) {
      dissolve = null;
    } else if (bandStart !== null) {
      dissolve = { at: bandAt(lastTs), fade: bandFade(lastTs), ts: lastTs };
    }
    if (!banding()) bandStart = null;
    // A new prompt starts from empty; it doesn't slide down from the last one.
    if (indeterminate || (phase !== was && (phase === 'reading' || phase === 'render'))) shown = 0;
    if (next.still || reducedMotion.matches) {
      // Reopening a recording or first mounting the dial doesn't replay it.
      ceiling = ceilingTarget;
      shown = share;
      ig = wave = ping = Infinity;
      fl = 0;
      // The power-on sweep keeps the needle until it ends.
      if (!booting()) springSnap(spring, targetPos());
    } else {
      if (phase !== 'writing') ig = Infinity;
    }
    aim(lastTs);
    if ((next.still || reducedMotion.matches) && !booting()) snap();
    canvas.classList.toggle('dim', phase === 'dropped');
    const key = [phase, share.toFixed(3), indeterminate, speed, lastSpeed, ceilingTarget, reducedMotion.matches, canvas.width].join('|');
    if (key !== drawnKey || busy()) { drawnKey = key; draw(lastTs); }
  }

  /** The turn landed: run the green crest up the arc, then let the needle fall. */
  function land() {
    // A render may already own the dial when the reply finishes.
    if (phase !== 'idle' || reducedMotion.matches) return;
    wave = 0;
    ping = Infinity;
    fl = 1;
    landFrom = clamp01(spring.pos);
  }

  /** The power-on sweep: once, when the frame first has a reading to show. */
  function ignite() {
    if (reducedMotion.matches || phase === 'dropped') return;
    boot = 0;
    springSnap(spring, 0);
    sweep = light = 0;
    glow.fill(0);
    aim(lastTs);
    draw(lastTs);
  }

  /** Advance the springs; returns whether a frame was drawn. */
  function frame(dt, ts) {
    lastTs = ts;
    if (banding() && bandStart === null) bandStart = ts;
    let moved = false;
    if (ceiling !== ceilingTarget) {
      // The ceiling eases over 400ms when it changes.
      ceiling += (ceilingTarget - ceiling) * Math.min(1, dt * 2.5);
      if (Math.abs(ceilingTarget - ceiling) <= .5) ceiling = ceilingTarget;
      moved = true;
    }
    if (shown !== share) {
      shown += (share - shown) * Math.min(1, dt * 7);
      if (reducedMotion.matches || Math.abs(share - shown) <= .001) shown = share;
      moved = true;
    }
    const target = targetPos();
    if (booting()) {
      // Spring to full, then spring to the reading: the whole move takes about
      // 1.1 s, and the top of the sweep meets a stop pin 3° past full.
      boot += dt;
      const to = boot < SWEEP_UP ? 1 : target;
      springStep(spring, to, dt);
      if (spring.pos > BOOT_PIN) {
        // The needle meeting its stop pin: it holds there, loses its outward
        // speed, and settles from the pin instead of floating past the end.
        spring.pos = BOOT_PIN;
        if (spring.vel > 0) spring.vel = 0;
      }
      if (boot >= SWEEP_UP + SWEEP_BACK || (boot >= SWEEP_UP && springSettled(spring, to))) {
        boot = Infinity;
        springSnap(spring, targetPos());
      }
      moved = true;
    } else if (reducedMotion.matches) {
      if (spring.pos !== target || spring.vel !== 0) { springSnap(spring, target); moved = true; }
    } else if (Math.abs(spring.vel) > .001 || Math.abs(target - spring.pos) > .001) {
      springStep(spring, target, dt);
      if (springSettled(spring, target)) springSnap(spring, target);
      moved = true;
    } else if (spring.pos !== target || spring.vel !== 0) { springSnap(spring, target); moved = true; }
    if (Number.isFinite(ig)) {
      ig += dt;
      if (ig >= 1) ig = Infinity;
      moved = true;
    }
    // A new reading can interrupt the crest before it reaches the marker.
    // Fade where it is, without completing the sweep over the new progress.
    if (phase !== 'idle' && fl > 0) {
      fl = Math.max(0, fl - dt / .15);
      if (!fl) wave = ping = Infinity;
      moved = true;
    } else if (Number.isFinite(wave)) {
      wave += dt / .55;
      if (wave >= 1) { wave = Infinity; ping = 0; }
      moved = true;
    } else if (fl > 0) { fl = Math.max(0, fl - dt * 1.1); moved = true; }
    if (Number.isFinite(ping)) {
      ping += dt / .7;
      if (ping >= 1) ping = Infinity;
      moved = true;
    }
    if (chasing()) moved = true;
    // The reading band travels on its own clock, even through its faded ends;
    // a dissolving band keeps redrawing until it is fully gone.
    if (banding() || dissolve) moved = true;
    aim(ts);
    if (unsettled()) { relax(dt); moved = true; }
    if (moved) draw(ts);
    return moved;
  }

  function reset() {
    phase = 'idle';
    indeterminate = false;
    share = shown = speed = lastSpeed = 0;
    dissolve = null;
    bandStart = null;
    springSnap(spring, 0);
    ig = wave = boot = ping = Infinity;
    fl = 0;
    ceiling = ceilingTarget = 50;
    drawnKey = '';
    canvas.classList.remove('dim');
    aim(lastTs);
    snap();
    draw(lastTs);
  }

  /** A theme flipped: re-read the tokens and redraw the settled frame. */
  function retheme() {
    palette = readPalette(root);
    drawnKey = '';
    aim(lastTs);
    snap();
    draw(lastTs);
  }

  /** Reduce Motion switched on mid-flight: settle everything to its still frame. */
  function still() {
    bandStart = dissolve = null;
    ig = wave = boot = ping = Infinity;
    fl = 0;
    ceiling = ceilingTarget;
    shown = share;
    springSnap(spring, targetPos());
    drawnKey = '';
    aim(lastTs);
    snap();
    draw(lastTs);
  }

  // The live numbers for proof drivers: the needle spring, the last-reply
  // marker, the ignition clock (seconds, null once the envelope has ended) and
  // the lit fraction drawn.
  canvas.__gaugeDial = () => ({
    phase, pos: spring.pos, vel: spring.vel, target: targetPos(), ceiling,
    mark, markAt: ratio(lastSpeed), landing: fl,
    ig: Number.isFinite(ig) ? ig : null,
    env: envelope(),
    lit: rated() ? clamp01(spring.pos) : null,
    colour: shade(),
    // The travelling band's position, and the progress of its dissolve once
    // the engine reports progress mid-band (null when neither is running).
    bandAt: banding() ? bandAt(lastTs) : null,
    dissolve: dissolve ? clamp01((lastTs - dissolve.ts) / DISSOLVE_MS) : null,
  });

  return { set, frame, busy, land, ignite, reset, retheme, still };
}
