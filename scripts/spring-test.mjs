// The needle's spring: fixed 1/240 s substeps must give the same overshoot and
// settle time at 60 and 120 Hz, and the power-on sweep must land near 1.1 s.
import assert from 'node:assert/strict';
import { createSpring, DAMP, springStep, STIFF } from '../shared/spring.js';

const zeta = DAMP / (2 * Math.sqrt(STIFF));
assert.ok(Math.abs(zeta - .55) < .01, `damping ratio ${zeta.toFixed(3)}`);

/** Run one step response and report its overshoot and settle time. */
function response(dt, { from = 1, target = 0, seconds = 2 } = {}) {
  const spring = createSpring(from);
  const direction = Math.sign(from - target) || 1;
  let t = 0, overshoot = 0, settle = null;
  while (t < seconds) {
    springStep(spring, target, dt);
    t += dt;
    overshoot = Math.max(overshoot, (target - spring.pos) * direction);
    if (Math.abs(spring.pos - target) <= .01) { if (settle === null) settle = t; } else settle = null;
  }
  return { overshoot, settle };
}

const slow = response(1 / 60);
const fast = response(1 / 120);
const within = (a, b) => Math.abs(a - b) / Math.max(a, b) <= .05;

assert.ok(within(slow.overshoot, fast.overshoot),
  `overshoot ${slow.overshoot.toFixed(4)} vs ${fast.overshoot.toFixed(4)}`);
assert.ok(within(slow.settle, fast.settle),
  `settle ${slow.settle.toFixed(3)}s vs ${fast.settle.toFixed(3)}s`);
// About 13% overshoot, settled in roughly half a second.
assert.ok(slow.overshoot > .10 && slow.overshoot < .16, `overshoot ${slow.overshoot.toFixed(3)}`);
assert.ok(slow.settle > .35 && slow.settle < .7, `settle ${slow.settle.toFixed(3)}s`);

// Power-on: spring to full, then to the reading, carrying the velocity across
// the target change. The whole sweep lands around 1.1 s.
function sweep(dt, reading = .6) {
  const spring = createSpring(0);
  let t = 0, settle = null;
  while (t < 2) {
    springStep(spring, t < .6 ? 1 : reading, dt);
    t += dt;
    if (t > .6) { if (Math.abs(spring.pos - reading) <= .01) { if (settle === null) settle = t; } else settle = null; }
  }
  return settle;
}
const sweepSlow = sweep(1 / 60), sweepFast = sweep(1 / 120);
assert.ok(within(sweepSlow, sweepFast), `sweep ${sweepSlow.toFixed(3)}s vs ${sweepFast.toFixed(3)}s`);
assert.ok(sweepSlow > .9 && sweepSlow < 1.3, `sweep ${sweepSlow.toFixed(3)}s`);

console.log(`PASS spring: ζ ${zeta.toFixed(2)}, ${(slow.overshoot * 100).toFixed(1)}% overshoot, `
  + `settle ${slow.settle.toFixed(2)}s at 60 Hz and ${fast.settle.toFixed(2)}s at 120 Hz, `
  + `power-on ${sweepSlow.toFixed(2)}s`);
