// Small and large versions of the same dial: only the geometry changes.
import { reducedMotion } from './readings.js';

const STRIP = { width: 92, height: 54, cx: 46, cy: 48, radius: 42, ticks: 25, stroke: 2 };
const RAIL = { width: 270, height: 150, cx: 135, cy: 138, radius: 124, ticks: 41, stroke: 3 };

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

// Cubic out: the mock's ease(), which shapes the ignition envelope.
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
  const { width: W, height: H, cx: CX, cy: CY, radius: R, ticks: N, stroke: LW } = scaleLabel ? RAIL : STRIP;
  // These coordinates never change. CSS fits the canvas uniformly in a narrow
  // guest, so it doesn't need to allocate a new backing store on every resize.
  const stops = Array.from({ length: N }, (_, i) => {
    const f = i / (N - 1);
    const angle = Math.PI + f * Math.PI;
    const x = Math.cos(angle), y = Math.sin(angle);
    const inner = R * (i % 5 === 0 || i === N - 1 ? .66 : .76);
    return { f, x1: CX + x * inner, y1: CY + y * inner, x2: CX + x * R, y2: CY + y * R };
  });
  let phase = 'idle';
  let share = 0;
  let speed = 0;
  let lastSpeed = 0;
  let ceiling = 50, ceilingTarget = 50;
  let pos = 0, vel = 0;
  let ig = Infinity;
  let fl = 0;
  let lastTs = 0;
  let drawnKey = '';

  function fit() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const bw = Math.round(W * dpr), bh = Math.round(H * dpr);
    if (canvas.width !== bw || canvas.height !== bh) { canvas.width = bw; canvas.height = bh; }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  /**
   * The ignition envelope (§3): 0→1 in 320ms cubic out, then 1→0 in 630ms. From
   * 288 to 320 ms it is at least .999, so every tick is lit at the peak.
   */
  function envelope() {
    if (!Number.isFinite(ig)) return 0;
    return ig < .32 ? ease(ig / .32) : ig < .95 ? 1 - ease((ig - .32) / .63) : 0;
  }

  const targetPos = () => (phase === 'writing' ? speed / Math.max(1, ceiling) : 0);
  const chasing = () => (phase === 'tool' || phase === 'chase-read') && !reducedMotion.matches;

  /** True while anything moves; the host's rAF loop runs only then (§5). */
  function busy() {
    return Math.abs(vel) > .001 || Math.abs(targetPos() - pos) > .001
      || Number.isFinite(ig) || fl > 0 || ceiling !== ceilingTarget || chasing();
  }

  function draw(ts) {
    fit();
    ctx.clearRect(0, 0, W, H);
    let lit = pos, colour = palette.write, mode = 'v', tint = null;
    if (phase === 'reading') { lit = share; colour = palette.read; }
    else if (phase === 'render') { lit = share; colour = palette.render; }
    else if (phase === 'chase-read') { mode = 'chase'; colour = palette.read; }
    else if (phase === 'tool') { mode = 'chase'; colour = palette.tool; }
    else if (phase === 'waiting') tint = palette.warning;
    else if (phase === 'failed') tint = palette.error;
    else if (phase === 'writing') lit = Math.max(pos, envelope());
    else if (phase === 'dropped') lit = 0;
    if (scaleLabel) {
      const label = phase === 'reading' || phase === 'render' ? '100%'
        : phase === 'writing' || phase === 'idle' ? String(ceilingTarget) : '';
      if (scaleLabel.textContent !== label) {
        scaleLabel.textContent = label;
        scaleLabel.parentElement.dataset.active = String(Boolean(label));
      }
    }
    const ghost = phase === 'idle' && lastSpeed > 0 ? Math.min(1, lastSpeed / Math.max(1, ceiling)) : 0;
    // The chase head runs 16 ticks/s with a 6-tick fading tail. Reduce Motion
    // freezes it at tick 5, so six static ticks stay lit instead.
    const head = reducedMotion.matches ? 5 : (ts / 1000 * 16) % N;
    ctx.lineWidth = LW;
    ctx.lineCap = 'round';
    for (let i = 0; i < N; i++) {
      const { f, x1, y1, x2, y2 } = stops[i];
      let s = rgba(palette.tick, palette.tick[3]);
      if (tint) s = rgba(tint, .35);
      else if (mode === 'chase') {
        const d = (head - i + N) % N;
        // Reduce Motion (§3): the six ticks are static, solid, not a fading tail.
        if (d < 6) s = rgba(colour, reducedMotion.matches ? 1 : 1 - d / 6);
      } else if (lit > 0 && f <= lit + .001) s = rgba(colour, .5 + .5 * (f / Math.max(lit, .01)) ** 2);
      else if (f <= ghost) s = rgba(palette.write, .22);
      if (fl > 0 && f <= Math.max(lit, ghost) + .02) s = rgba(palette.land, .35 + .65 * fl);
      ctx.strokeStyle = s;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }
    const na = Math.PI + Math.max(-.02, Math.min(1.03, pos)) * Math.PI;
    ctx.strokeStyle = rgba(palette.peak, 1);
    ctx.beginPath();
    ctx.moveTo(CX, CY);
    ctx.lineTo(CX + Math.cos(na) * R * .84, CY + Math.sin(na) * R * .84);
    ctx.stroke();
    ctx.fillStyle = rgba(palette.bg, 1);
    ctx.beginPath();
    ctx.arc(CX, CY, LW * 2.4, 0, 7);
    ctx.fill();
    ctx.stroke();
  }

  /** Take one answer's worth of state. Drawing happens only when the picture changes. */
  function set(next) {
    const was = phase;
    phase = next.phase;
    share = Number.isFinite(next.share) ? Math.max(0, Math.min(1, next.share)) : 0;
    speed = Number.isFinite(next.speed) ? Math.max(0, next.speed) : 0;
    lastSpeed = Number.isFinite(next.lastSpeed) ? Math.max(0, next.lastSpeed) : 0;
    const required = Math.max(50, next.peak || 0, lastSpeed, phase === 'writing' ? speed : 0);
    ceilingTarget = Math.ceil(required / 50) * 50;
    if (next.still || reducedMotion.matches) {
      // Reopening a recording or first mounting the dial doesn't replay it.
      ceiling = ceilingTarget;
      pos = targetPos();
      vel = 0;
      ig = Infinity;
      fl = 0;
    } else {
      if (phase === 'writing' && was !== 'writing') ig = 0;
      if (phase !== 'writing') ig = Infinity;
    }
    canvas.classList.toggle('dim', phase === 'dropped');
    const key = [phase, share.toFixed(3), lastSpeed, ceilingTarget, reducedMotion.matches, canvas.width].join('|');
    if (key !== drawnKey || busy()) { drawnKey = key; draw(lastTs); }
  }

  /** The turn landed: tint the arc green and let it decay at 1.2/s. */
  function land() {
    if (!reducedMotion.matches) fl = 1;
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
    if (fl > 0) { fl = Math.max(0, fl - dt * 1.2); moved = true; }
    if (chasing()) moved = true;
    if (moved) draw(ts);
    return moved;
  }

  function reset() {
    phase = 'idle';
    share = speed = lastSpeed = 0;
    pos = vel = 0;
    ig = Infinity;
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
    ig = Infinity;
    fl = 0;
    ceiling = ceilingTarget;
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

  return { set, frame, busy, land, reset, retheme, still };
}
