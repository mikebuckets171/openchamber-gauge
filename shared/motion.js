// The one motion vocabulary for the DOM: things arrive on a long soft ease,
// numbers roll in the direction they changed, and nothing leaves in a single frame.
import { el } from './dom.js';

export const EASE_OUT = 'cubic-bezier(.16, 1, .3, 1)';
export const EASE_IN = 'cubic-bezier(.4, 0, 1, 1)';
// The odometer's own curve: quick off the mark, soft into place. A roll is
// short enough that a figure held for half a second reads as settled.
export const EASE_ROLL = 'cubic-bezier(.2, .7, .2, 1)';
export const ROLL_MS = 180;

// sRGB ↔ OKLab ↔ OKLCH (Björn Ottosson's OKLab). Phase colours ease through
// OKLCH's shorter hue path, so an amber-to-blue handoff keeps its chroma
// instead of dipping through the grey mud an RGB lerp leaves behind.
const encode = v => (v <= .0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - .055);
const decode = v => (v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);

/** [r,g,b] 0-255 → [L, C, h°] in OKLCH. */
export function rgbToOklch([r, g, b]) {
  const [lr, lg, lb] = [r, g, b].map(v => decode(v / 255));
  const l = Math.cbrt(.4122214708 * lr + .5363325363 * lg + .0514459929 * lb);
  const m = Math.cbrt(.2119034982 * lr + .6806995451 * lg + .1073969566 * lb);
  const s = Math.cbrt(.0883024619 * lr + .2817188376 * lg + .6299787005 * lb);
  const L = .2104542553 * l + .7936177850 * m - .0040720468 * s;
  const A = 1.9779984951 * l - 2.4285922050 * m + .4505937099 * s;
  const B = .0259040371 * l + .7827717662 * m - .8086757660 * s;
  return [L, Math.hypot(A, B), (Math.atan2(B, A) * 180 / Math.PI + 360) % 360];
}

function oklchToRgb([L, C, hDeg]) {
  const h = hDeg * Math.PI / 180, A = C * Math.cos(h), B = C * Math.sin(h);
  const l = (L + .3963377774 * A + .2158037573 * B) ** 3;
  const m = (L - .1055613458 * A - .0638541728 * B) ** 3;
  const s = (L - .0894841775 * A - 1.2914855480 * B) ** 3;
  // Keep subpixel changes until paint. Rounding each easing step can strand a
  // channel three units from its goal and keep requesting frames forever.
  const channel = v => 255 * Math.min(1, Math.max(0, encode(v)));
  return [
    channel(4.0767416621 * l - 3.3077115913 * m + .2309699292 * s),
    channel(-1.2684380046 * l + 2.6097574011 * m - .3413193965 * s),
    channel(-.0041960863 * l - .7034186147 * m + 1.7076147010 * s),
  ];
}

/** Ease one colour toward another through OKLCH, on the shorter hue path. */
export function mixOklch(from, to, t) {
  const [la, ca, ha] = rgbToOklch(from), [lb, cb, hb] = rgbToOklch(to);
  // Two near-greys have no meaningful hue: blend lightness only.
  if (ca < 1e-4 && cb < 1e-4) return oklchToRgb([la + (lb - la) * t, 0, ha]);
  let dh = hb - ha;
  if (dh > 180) dh -= 360; else if (dh < -180) dh += 360;
  return oklchToRgb([la + (lb - la) * t, ca + (cb - ca) * t, ha + dh * t]);
}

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
    if (!move || (was === char && (!all || char === '.'))) return cell;
    cell.style.setProperty('--i', String(i));
    cell.style.setProperty('--dir', String(direction));
    cell.style.setProperty('--stagger', `${stagger}ms`);
    if (was) cell.dataset.was = was;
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
