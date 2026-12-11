// The needle's spring, shared by the dial and its test. Stiffness 196 and
// damping 15.4 give a damping ratio of .55: about 13% overshoot, settled in
// roughly half a second. It integrates in fixed 1/240 s substeps, so 60 Hz and
// 120 Hz frames produce the same motion and a slow frame cannot make it wobble.
export const STIFF = 196;
export const DAMP = 15.4;
export const SUBSTEP = 1 / 240;

export const createSpring = (pos = 0) => ({ pos, vel: 0, acc: 0 });

/** Advance `state` toward `target` by one frame of dt seconds. */
export function springStep(state, target, dt) {
  state.acc += Math.min(.05, Math.max(0, dt));
  while (state.acc >= SUBSTEP) {
    state.vel += ((target - state.pos) * STIFF - state.vel * DAMP) * SUBSTEP;
    state.pos += state.vel * SUBSTEP;
    state.acc -= SUBSTEP;
  }
}

/** True once the needle is close enough to rest on the target. */
export const springSettled = (state, target) =>
  Math.abs(state.pos - target) <= .001 && Math.abs(state.vel) <= .001;

/** Put the needle on the target with no motion. */
export function springSnap(state, target) {
  state.pos = target;
  state.vel = 0;
  state.acc = 0;
}
