// Gauge 3 "Instrument": the dial, drawn once here and shared by both surfaces
// (the Work Status strip and the rail hero draw the same 92×54 face; the rail's
// big dial arrives with M2). Ported from research/20261210-overhaul-mocks/
// directions.html — arc() is the drawing code; the states are the build spec's
// section 3. Nothing here animates layout, and nothing in the canvas uses
// shadowBlur or filters.
import { reducedMotion } from './readings.js';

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
    probe.style.color = '';
    probe.style.color = `var(${token}, ${fallback})`;
    const nums = (getComputedStyle(probe).color.match(/[\d.]+/g) || []).map(Number);
    if (nums.length >= 4) return [nums[0], nums[1], nums[2], nums[3]];
    if (nums.length === 3) return [nums[0], nums[1], nums[2], 1];
    return [128, 128, 128, 1];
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
// The ceiling is always one of these tok/s steps.
const CEILINGS = [50, 100, 150, 200];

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
  // Geometry, fixed by the spec: 92×54 CSS px, centre (46,48), R 42,
  // 25 ticks over 180°, major every 5th, stroke 2px round caps.
  const W = 92, H = 54, CX = 46, CY = 48, R = 42, N = 25, LW = 2;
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

  const ceilingFor = need => CEILINGS.find(step => step >= need) ?? 200;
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
    const ghost = phase === 'idle' && lastSpeed > 0 ? Math.min(1, lastSpeed / Math.max(1, ceiling)) : 0;
    // The chase head runs 16 ticks/s with a 6-tick fading tail. Reduce Motion
    // freezes it at tick 5, so six static ticks stay lit instead.
    const head = reducedMotion.matches ? 5 : (ts / 1000 * 16) % N;
    ctx.lineWidth = LW;
    ctx.lineCap = 'round';
    for (let i = 0; i < N; i++) {
      const f = i / (N - 1), a = Math.PI + f * Math.PI;
      const major = i % 5 === 0;
      const r1 = R * (major ? .66 : .76);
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
      ctx.moveTo(CX + Math.cos(a) * r1, CY + Math.sin(a) * r1);
      ctx.lineTo(CX + Math.cos(a) * R, CY + Math.sin(a) * R);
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
    if (Number.isFinite(next.lastSpeed)) lastSpeed = Math.max(0, next.lastSpeed);
    ceilingTarget = ceilingFor(Math.max(next.peak || 0, phase === 'writing' ? speed : 0));
    if (reducedMotion.matches) {
      // The needle snaps; no ignition, no flash, no chase motion.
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