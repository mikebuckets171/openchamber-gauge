// The one motion vocabulary for the DOM: things arrive on a long soft ease,
// numbers roll in the direction they changed, and nothing leaves in a single frame.
import { el } from './dom.js';

export const EASE_OUT = 'cubic-bezier(.16, 1, .3, 1)';
export const EASE_IN = 'cubic-bezier(.4, 0, 1, 1)';

/**
 * Show `value` one character per slot and roll only the slots that changed,
 * lined up from the right. The outgoing character is drawn by a pseudo-element,
 * so the node's text is always exactly the new value.
 */
export function rollText(node, value, { move = true, direction = 1, stagger = 0, all = false, ghost = true } = {}) {
  const previous = node.textContent;
  if (previous === value && !all) return;
  const old = [...previous];
  const slots = [...value].map(char => el('span', 'd', char));
  node.replaceChildren(...slots);
  if (!move) return;
  const offset = old.length - slots.length;
  const travel = .7 * direction;
  slots.forEach((slot, i) => {
    const was = old[i + offset] ?? '';
    if (!all && was === slot.textContent) return;
    // The new character is there almost at once (the ease is steep) while the
    // old one thins out above it, so a live figure never blinks.
    const delay = i * stagger;
    const leaving = ghost && was && was !== slot.textContent;
    slot.animate([{ opacity: leaving ? .25 : 0, transform: `translateY(${travel}em)` }, { opacity: 1, transform: 'none' }],
      { duration: 420, delay, easing: EASE_OUT, fill: 'backwards' });
    if (!leaving) return;
    slot.dataset.was = was;
    slot.animate([{ opacity: .45, transform: 'none' }, { opacity: 0, transform: `translateY(${-travel}em)` }],
      { duration: 170, delay, easing: 'ease-out', fill: 'both', pseudoElement: '::after' });
  });
}

/** Bring a block in from just below. */
export const rise = (node, { delay = 0, distance = 6, duration = 460 } = {}) => node.animate(
  [{ opacity: 0, transform: `translateY(${distance}px)` }, { opacity: 1, transform: 'none' }],
  { duration, delay, easing: EASE_OUT, fill: 'backwards' },
);
