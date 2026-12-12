// The one motion vocabulary for the DOM: things arrive on a long soft ease,
// numbers roll in the direction they changed, and nothing leaves in a single frame.
import { el } from './dom.js';

export const EASE_OUT = 'cubic-bezier(.16, 1, .3, 1)';
export const EASE_IN = 'cubic-bezier(.4, 0, 1, 1)';
// The odometer's own curve: quick off the mark, soft into place. A roll is
// short enough that a figure held for half a second reads as settled.
export const EASE_ROLL = 'cubic-bezier(.2, .7, .2, 1)';
export const ROLL_MS = 180;

/**
 * Show `value` one character per slot and roll only the slots that changed,
 * lined up from the right.
 *
 * Each slot is a window: the incoming glyph arrives from below while the
 * outgoing one leaves upward, and the window clips both, so a frame can never
 * show two glyphs sitting on top of each other. The outgoing glyph is drawn by
 * the slot's `::after` from `data-was`, which is dropped the moment the roll
 * ends — a pseudo-element keeps it out of the node's text, so the node always
 * reads exactly the new value.
 */
export function rollText(node, value, { move = true, direction = 1, stagger = 0, all = false } = {}) {
  const previous = node.textContent;
  if (previous === value && !all) return;
  const old = [...previous];
  const chars = [...value];
  const offset = old.length - chars.length;
  const slots = chars.map((char, i) => {
    const cell = el('span', 'd');
    cell.append(el('span', 'g', char));
    const was = old[i + offset] ?? '';
    if (!move || (!all && was === char)) return cell;
    cell.style.setProperty('--i', String(i));
    cell.style.setProperty('--dir', String(direction));
    cell.style.setProperty('--stagger', `${stagger}ms`);
    if (was && was !== char) cell.dataset.was = was;
    cell.classList.add('roll');
    // The roll is over when the incoming glyph lands; the ghost goes with it.
    const done = event => {
      if (event.animationName !== 'roll-in') return;
      cell.removeEventListener('animationend', done);
      cell.classList.remove('roll');
      delete cell.dataset.was;
    };
    cell.addEventListener('animationend', done);
    return cell;
  });
  node.replaceChildren(...slots);
}

/** Bring a block in from just below. */
export const rise = (node, { delay = 0, distance = 6, duration = 460 } = {}) => node.animate(
  [{ opacity: 0, transform: `translateY(${distance}px)` }, { opacity: 1, transform: 'none' }],
  { duration, delay, easing: EASE_OUT, fill: 'backwards' },
);
