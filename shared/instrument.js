// Small and large versions of the same dial: only the geometry changes.
import { reducedMotion } from './readings.js';

// Lengths marked × are fractions of the radius. `quarters` get the longer tick.
const STRIP = {
  width: 92, height: 54, cx: 46, cy: 48, radius: 42, ticks: 25, stroke: 2,
  inner: .77, quarter: .68, needle: .71, tail: .15, base: 4, hub: 4.8, orbit: 0,
};
const RAIL = {
  width: 270, height: 150, cx: 135, cy: 138, radius: 117, ticks: 61, stroke: 2,
  inner: .86, quarter: .79, needle: .77, tail: .13, base: 7, hub: 8, orbit: 9,
};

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
  };
  probe.remove();
  return palette;
}

/** A palette colour at an alpha, for the canvas. */
export const rgba = (colour, alpha) => `rgba(${colour[0]},${colour[1]},${colour[2]},${alpha})`;
const mix = (a, b, k) => [0, 1, 2].map(i => Math.round(a[i] + (b[i] - a[i]) * k));
const clamp01 = x => Math.max(0, Math.min(1, x));
const ease = x => 1 - (1 - x) ** 3;

/**
 * The dial on one canvas. Phases: writing, reading (a prompt, or compaction
 * over one), chase-read (compaction with no prompt under way), tool, waiting,
 * failed, render (ComfyUI), dropped (connection lost), idle. `set` takes the
 * whole state per answer; `frame` advances the springs and returns whether
 * anything moved, so the host runs requestAnimationFrame only while it does.
 */
export function mountDial(canvas, root, scaleLabel) {
  const ctx = canvas.getContext('2d');
  let palette = readPalette(root);
  const G = scaleLabel ? RAIL : STRIP;
  const { width: W, height: H, cx: CX, cy: CY, radius: R, ticks: N } = G;
  const LAST = N - 1;
  // These coordinates never change. CSS fits the canvas uniformly in a narrow
  // guest, so it doesn't need to allocate a new backing store on every resize.
  const stops = Array.from({ length: N }, (_, i) => {
    const f = i / LAST;
    const angle = Math.PI + f * Math.PI;
    const x = Math.cos(angle), y = Math.sin(angle);
    const inner = R * (i % (LAST / 4) === 0 ? G.quarter : G.inner);
    return { f, x1: CX + x * inner, y1: CY + y * inner, x2: CX + x * R, y2: CY + y * R };
  });
  let phase = 'idle';
  let share = 0, shown = 0;
  let speed = 0, lastSpeed = 0, best = 0;
  let ceiling = 50, ceilingTarget = 50;
  let pos = 0, vel = 0;
  // Clocks for the three one-off moves, in seconds; Infinity when not running.
  let ig = Infinity, wave = Infinity, boot = Infinity;
  let fl = 0, landFrom = 0;
  let lastTs = 0;
  let drawnKey = '';

  function fit() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const bw = Math.round(W * dpr), bh = Math.round(H * dpr);
    if (canvas.width !== bw || canvas.height !== bh) { canvas.width = bw; canvas.height = bh; }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  /** The ignition envelope: 0→1 in 320ms cubic out, then 1→0 in 630ms. */
  function envelope() {
    if (!Number.isFinite(ig)) return 0;
    return ig < .32 ? ease(ig / .32) : ig < .95 ? 1 - ease((ig - .32) / .63) : 0;
  }

  const ratio = value => clamp01(value / Math.max(1, ceiling));
  // Where the needle belongs: the live speed, the share read or rendered, or —
  // at rest — the average the big number shows.
  function targetPos() {
    if (boot < .42) return 1;
    if (phase === 'writing') return speed / Math.max(1, ceiling);
    if (phase === 'reading' || phase === 'render') return shown;
    if (phase === 'idle') return ratio(lastSpeed);
    return 0;
  }
  const chasing = () => (phase === 'tool' || phase === 'chase-read') && !reducedMotion.matches;

  /** True while anything moves; the host's rAF loop runs only then. */
  function busy() {
    return Math.abs(vel) > .001 || Math.abs(targetPos() - pos) > .001 || Math.abs(share - shown) > .001
      || Number.isFinite(ig) || Number.isFinite(wave) || Number.isFinite(boot) || fl > 0
      || ceiling !== ceilingTarget || chasing();
  }

  function arc(radius, from, to, colour, alpha, width) {
    if (to - from <= .001) return;
    ctx.strokeStyle = rgba(colour, alpha);
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.arc(CX, CY, radius, Math.PI * (1 + from), Math.PI * (1 + to));
    ctx.stroke();
  }

  function dot(radius, at, colour, alpha, size) {
    const angle = Math.PI * (1 + at);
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

  function drawNeedle(colour, hubColour) {
    const angle = Math.PI + Math.max(-.02, Math.min(1.03, pos)) * Math.PI;
    const x = Math.cos(angle), y = Math.sin(angle);
    const at = (along, across) => [CX + x * along - y * across, CY + y * along + x * across];
    ctx.fillStyle = rgba(colour, 1);
    ctx.beginPath();
    ctx.moveTo(...at(-R * G.tail, G.base * .28));
    ctx.lineTo(...at(0, G.base / 2));
    ctx.lineTo(...at(R * G.needle, .6));
    ctx.lineTo(...at(R * G.needle, -.6));
    ctx.lineTo(...at(0, -G.base / 2));
    ctx.lineTo(...at(-R * G.tail, -G.base * .28));
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = rgba(palette.bg, 1);
    ctx.strokeStyle = rgba(colour, 1);
    ctx.lineWidth = G.stroke;
    ctx.beginPath();
    ctx.arc(CX, CY, G.hub, 0, 7);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = rgba(hubColour, 1);
    ctx.beginPath();
    ctx.arc(CX, CY, G.hub * .36, 0, 7);
    ctx.fill();
  }

  function label() {
    if (!scaleLabel) return;
    const value = phase === 'reading' || phase === 'render' ? '100%'
      : phase === 'writing' || phase === 'idle' ? String(ceilingTarget) : '';
    if (scaleLabel.textContent !== value) {
      scaleLabel.textContent = value;
      scaleLabel.parentElement.dataset.active = String(Boolean(value));
    }
  }

  function draw(ts) {
    fit();
    ctx.clearRect(0, 0, W, H);
    ctx.lineCap = 'round';
    label();
    const booting = Number.isFinite(boot);
    let colour = palette.write, lit = 0, tint = null, chase = false;
    if (phase === 'reading') { lit = shown; colour = palette.read; }
    else if (phase === 'render') { lit = shown; colour = palette.render; }
    else if (phase === 'chase-read') { chase = true; colour = palette.read; }
    else if (phase === 'tool') { chase = true; colour = palette.tool; }
    else if (phase === 'waiting') tint = palette.warning;
    else if (phase === 'failed') tint = palette.error;
    else if (phase === 'writing') lit = Math.max(pos, envelope());
    // The power-on sweep lights whatever the needle passes.
    if (booting && !chase && !tint && phase !== 'dropped') lit = clamp01(pos);
    const ghost = phase === 'idle' && !booting ? ratio(lastSpeed) : 0;
    const track = R + G.orbit;
    if (G.orbit) arc(track, 0, 1, palette.tick, palette.tick[3], 2);

    // The comet: one lap of the dial every 1.5s, its head fading in so ticks
    // never pop. Reduce Motion holds a solid block instead.
    const tail = LAST / 4;
    const head = reducedMotion.matches ? tail : (ts / 1500 % 1) * N;
    if (lit > 0) bloom(0, lit, colour, 1);
    if (ghost > 0) bloom(0, ghost, palette.write, .45);
    if (chase && !reducedMotion.matches) {
      const front = Math.min(1, head / LAST);
      bloom(Math.max(0, front - .22), front, colour, 1);
      if (G.orbit) {
        arc(track, Math.max(0, front - .22), front, colour, .9, 2.5);
        dot(track, front, colour, .22, 8);
        dot(track, front, colour, 1, 3);
      }
    }

    for (let i = 0; i < N; i++) {
      const stop = stops[i], { f } = stop;
      tickLine(stop, rgba(palette.tick, palette.tick[3]));
      if (tint) tickLine(stop, rgba(tint, .4));
      else if (chase) {
        const d = (head - i + N) % N;
        const alpha = reducedMotion.matches ? (d <= tail ? 1 : 0)
          : d < tail ? (1 - d / tail) ** 1.3 : d > N - 1 ? d - (N - 1) : 0;
        if (alpha > 0) tickLine(stop, rgba(colour, alpha));
      } else if (lit > 0) {
        // The last tick fills in gradually, so the arc glides between ticks.
        const cover = clamp01((lit - f) * LAST + 1);
        const front = f > lit - 1 / LAST;
        if (cover > 0) {
          const base = .45 + .55 * Math.min(1, f / Math.max(lit, .01)) ** 2;
          tickLine(stop, rgba(front ? mix(colour, palette.peak, .45) : colour, base * cover));
        }
      } else if (f <= ghost) tickLine(stop, rgba(palette.write, .34));
    }

    // Landing: a crest runs up the arc to where the reply peaked, and leaves
    // green behind it that fades into the resting picture.
    if (fl > 0) {
      const top = Math.max(landFrom, ratio(lastSpeed));
      const front = top * ease(Number.isFinite(wave) ? clamp01(wave) : 1);
      bloom(0, front, palette.land, 1.5 * fl);
      for (const stop of stops) {
        if (stop.f > front + .001) break;
        const crest = Number.isFinite(wave) && front - stop.f < 2.5 / LAST;
        tickLine(stop, rgba(crest ? mix(palette.land, palette.peak, .65) : palette.land, crest ? 1 : fl));
      }
      if (G.orbit) arc(track, 0, front, palette.land, fl, 2.5);
    }

    if (G.orbit) {
      if (lit > 0) {
        arc(track, 0, lit, colour, .9, 2.5);
        dot(track, lit, colour, .22, 8);
        dot(track, lit, colour, 1, 3);
      } else if (ghost > 0) arc(track, 0, ghost, palette.write, .4, 2.5);
      // The session's best step, held on the rim like a tachometer's marker.
      if (best > 0 && (phase === 'writing' || phase === 'idle') && !booting) {
        dot(track, ratio(best), palette.bg, 1, 4.5);
        dot(track, ratio(best), palette.error, 1, 2.6);
      }
    } else if (lit > 0) dot(R, lit, colour, .25, 5);

    const live = phase === 'writing' || phase === 'reading' || phase === 'render' || booting;
    drawNeedle(live ? palette.peak : mix(palette.peak, palette.bg, .38),
      live ? colour : phase === 'idle' && lastSpeed > 0 ? palette.write : palette.muted);
  }

  /** Take one answer's worth of state. Drawing happens only when the picture changes. */
  function set(next) {
    const was = phase;
    phase = next.phase;
    share = Number.isFinite(next.share) ? clamp01(next.share) : 0;
    speed = Number.isFinite(next.speed) ? Math.max(0, next.speed) : 0;
    lastSpeed = Number.isFinite(next.lastSpeed) ? Math.max(0, next.lastSpeed) : 0;
    best = Number.isFinite(next.peak) ? Math.max(0, next.peak) : 0;
    const required = Math.max(50, best, lastSpeed, phase === 'writing' ? speed : 0);
    ceilingTarget = Math.ceil(required / 50) * 50;
    // A new prompt starts from empty; it doesn't slide down from the last one.
    if (phase !== was && (phase === 'reading' || phase === 'render')) shown = 0;
    if (next.still || reducedMotion.matches) {
      // Reopening a recording or first mounting the dial doesn't replay it.
      ceiling = ceilingTarget;
      shown = share;
      ig = wave = Infinity;
      fl = 0;
      // The power-on sweep keeps the needle until it ends.
      if (!Number.isFinite(boot)) { pos = targetPos(); vel = 0; }
    } else {
      if (phase === 'writing' && was !== 'writing') { ig = 0; wave = Infinity; fl = 0; }
      if (phase !== 'writing') ig = Infinity;
    }
    canvas.classList.toggle('dim', phase === 'dropped');
    const key = [phase, share.toFixed(3), lastSpeed, best, ceilingTarget, reducedMotion.matches, canvas.width].join('|');
    if (key !== drawnKey || busy()) { drawnKey = key; draw(lastTs); }
  }

  /** The turn landed: run the green crest up the arc from where the needle was. */
  function land() {
    if (reducedMotion.matches) return;
    wave = 0;
    fl = 1;
    landFrom = clamp01(pos);
  }

  /** The power-on sweep: once, when the frame first has a reading to show. */
  function ignite() {
    if (reducedMotion.matches || phase === 'dropped') return;
    boot = 0;
    pos = vel = 0;
    draw(lastTs);
  }

  /** Advance the springs; returns whether a frame was drawn. */
  function frame(dt, ts) {
    lastTs = ts;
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
    if (Number.isFinite(boot)) {
      boot += dt;
      if (boot >= 1.1) boot = Infinity;
      moved = true;
    }
    const target = targetPos();
    if (reducedMotion.matches) {
      if (pos !== target || vel !== 0) { pos = target; vel = 0; moved = true; }
    } else if (Math.abs(vel) > .001 || Math.abs(target - pos) > .001) {
      vel += ((target - pos) * 95 - vel * 10) * dt;
      pos += vel * dt;
      moved = true;
    } else if (pos !== target || vel !== 0) { pos = target; vel = 0; moved = true; }
    if (Number.isFinite(ig)) {
      ig += dt;
      if (ig >= .95) ig = Infinity;
      moved = true;
    }
    if (Number.isFinite(wave)) {
      wave += dt / .55;
      if (wave >= 1) wave = Infinity;
      moved = true;
    } else if (fl > 0) { fl = Math.max(0, fl - dt * 1.1); moved = true; }
    if (chasing()) moved = true;
    if (moved) draw(ts);
    return moved;
  }

  function reset() {
    phase = 'idle';
    share = shown = speed = lastSpeed = best = 0;
    pos = vel = 0;
    ig = wave = boot = Infinity;
    fl = 0;
    ceiling = ceilingTarget = 50;
    drawnKey = '';
    canvas.classList.remove('dim');
    draw(lastTs);
  }

  /** A theme flipped: re-read the tokens and redraw the settled frame. */
  function retheme() {
    palette = readPalette(root);
    drawnKey = '';
    draw(lastTs);
  }

  /** Reduce Motion switched on mid-flight: settle everything to its still frame. */
  function still() {
    ig = wave = boot = Infinity;
    fl = 0;
    ceiling = ceilingTarget;
    shown = share;
    pos = targetPos();
    vel = 0;
    drawnKey = '';
    draw(lastTs);
  }

  // The live numbers for proof drivers: the needle spring, the ignition clock
  // (seconds, null once the envelope has ended) and the lit fraction drawn.
  canvas.__gaugeDial = () => ({
    phase, pos, vel, target: targetPos(), ceiling,
    ig: Number.isFinite(ig) ? ig : null,
    env: envelope(),
    lit: phase === 'writing' ? Math.max(pos, envelope()) : null,
  });

  return { set, frame, busy, land, ignite, reset, retheme, still };
}
