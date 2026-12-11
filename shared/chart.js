// Chart helpers shared by the rail panel and the Work Status section.
// Ported from the idea in openchamber-live-tps (MIT, wwwzzzxxx) that a curve
// should pan instead of jumping: grow the scale at once, let it shrink slowly.

// Panel axes: the first 100 t/s get 35% of the plot and bursts share the
// logarithmic remainder. The ceiling is the actual peak: a session under
// 100 t/s is drawn linearly at full height so its peak is the top edge, never
// a fixed 250/300 that would leave the peak halfway up. Display geometry only.
export function rateCeiling(value) {
  return Number.isFinite(value) && value > 0 ? Math.max(1, value) : 1;
}

export function symlogShare(value, maximum) {
  const max = rateCeiling(maximum);
  const v = Number.isFinite(value) ? Math.min(max, Math.max(0, value)) : 0;
  // No log band exists below the threshold: use the whole height.
  if (max <= 100) return v / max;
  return v <= 100 ? 0.35 * v / 100 : 0.35 + 0.65 * Math.log10(v / 100) / Math.log10(max / 100);
}

export function rateTickLabel(value) {
  return value >= 1000 ? `${Number((value / 1000).toPrecision(3))}k` : String(value);
}

/** Clean ticks, extended by decades rather than capped at a 3k burst.
 * Greedy pixel spacing keeps labels apart even in the short history chart. */
export function rateTicks(maximum, height, minGap = 22) {
  const max = rateCeiling(maximum);
  const candidates = new Set([0, 10, 20, 25, 50, 75, 100].filter((value) => value <= max));
  for (let power = 2; power <= Math.floor(Math.log10(max)); power += 1) {
    for (const multiple of [1, 2, 2.5, 3, 5]) {
      const value = multiple * 10 ** power;
      if (value >= 250 && value <= max) candidates.add(value);
    }
  }
  const ticks = [];
  let previousLabelY = Infinity;
  for (const value of [...candidates].sort((a, b) => a - b)) {
    const share = symlogShare(value, max);
    const y = height - share * height;
    const labelY = y < 10 ? y + 10 : y - 3;
    if (!ticks.length || previousLabelY - labelY >= minGap) {
      ticks.push({ value, share, label: rateTickLabel(value) });
      previousLabelY = labelY;
    }
  }
  // Label the ceiling itself: below a burst's next clean tick the axis would
  // otherwise stop at 100 while the red peak sits above it.
  const ceiling = { value: max, share: 1, label: rateTickLabel(Math.round(max)) };
  // Drop trailing ticks the ceiling would crowd out, then label the top. The
  // label sits inside the plot near the edge (`+10`), so compare label
  // positions, not shares.
  const labelYAt = (share) => {
    const y = height - share * height;
    return y < 10 ? y + 10 : y - 3;
  };
  while (ticks.length && labelYAt(ticks[ticks.length - 1].share) - labelYAt(1) < minGap) ticks.pop();
  ticks.push(ceiling);
  return ticks;
}

/**
 * Round ticks for a linear axis: 0, 25, 50, 75 … up to the ceiling, which keeps
 * its own label. A rate axis that read 97/73/49/24 was arithmetic, not a scale.
 */
export function linearTicks(maximum) {
  const max = rateCeiling(maximum);
  const step = max > 50 ? 25 : max > 20 ? 10 : max > 8 ? 5 : max > 2 ? 1 : .5;
  const ticks = [];
  for (let value = 0; value < max - step * .4; value += step) {
    ticks.push({ value, share: value / max, label: rateTickLabel(value) });
  }
  ticks.push({ value: max, share: 1, label: rateTickLabel(Math.round(max)) });
  return ticks;
}

/**
 * Average and best rate over measured steps: tokens ÷ stream time, and the
 * fastest single step. Steps without a measured span are left out of both, so
 * the two numbers describe the same set of steps.
 */
export function ratesOf(steps) {
  let tokens = 0;
  let ms = 0;
  let peak = 0;
  let peakAt = null;
  for (const step of steps ?? []) {
    if (!step?.tps || step.tps <= 0 || step.aborted) continue;
    tokens += step.tokens;
    ms += step.ms;
    if (step.tps > peak) {
      peak = step.tps;
      // When the best step ran: the chart pins its scale to this number, so the
      // frame has to be able to say how old it is.
      peakAt = typeof step.at === 'number' ? step.at : null;
    }
  }
  return { avg: ms > 0 ? (tokens / ms) * 1000 : 0, peak, peakAt };
}

/**
 * One step of a value moving towards a target, for a headline that should read
 * as a needle rather than a jump. `tau` is the time constant in ms: the value
 * covers ~63% of the gap in that time and never overshoots. `snap` is in the
 * value's units: 0.4 t/s for digits, a small fraction for curve geometry.
 */
export function easeToward(current, target, dt, tau = 160, snap = 0.4) {
  const k = 1 - Math.exp(-Math.max(0, dt) / tau);
  const next = current + (target - current) * k;
  return Math.abs(target - next) < snap ? target : next;
}

/** Display-only interpolation of normalized curve heights. Retained samples
 * keep their animation state by timestamp; a new rightmost sample starts at
 * the preceding height instead of jumping on a poll. The map is bounded by
 * the visible points and an empty list resets it for a session switch.
 * Ease in screen fractions so a changed axis also moves the curve smoothly. */
export function createCurveMotion() {
  let shown = new Map();
  let lastAt = null;
  let lastTime = null;
  let lastValue = null;
  return (points, at, reducedMotion = false) => {
    if (!points.length) {
      shown.clear();
      lastAt = lastTime = lastValue = null;
      return [];
    }
    const dt = lastAt === null ? 0 : Math.min(200, Math.max(0, at - lastAt));
    const next = new Map();
    let previous = lastValue;
    const result = points.map((point) => {
      const target = Number.isFinite(point.v) ? Math.min(1, Math.max(0, point.v)) : 0;
      const seed = shown.get(point.t) ?? (lastTime !== null && point.t > lastTime ? previous ?? target : target);
      const value = reducedMotion ? target : easeToward(seed, target, dt, 160, 0.0001);
      next.set(point.t, value);
      previous = value;
      return { t: point.t, v: value };
    });
    shown = next;
    lastAt = at;
    lastTime = points.at(-1).t;
    lastValue = result.at(-1).v;
    return result;
  };
}

/**
 * Full scale for the next frame.
 * Growing immediately keeps a new peak from being clipped; shrinking slowly
 * keeps the rest of the curve from bobbing whenever the peak bucket changes.
 */
export function nextScale(previous, values, dt = 100) {
  const target = Math.max(1, ...values);
  if (!Number.isFinite(previous) || previous <= 0) return target;
  if (target >= previous) return target;
  // Preserve the original 6% decay per 100 ms, independent of display rate.
  return previous + (target - previous) * (1 - 0.94 ** (Math.max(0, dt) / 100));
}

/**
 * The wire carries the live series as values plus each sample's own offset from
 * t0 (`d`, in ms). An older service sends only the values; those are placed on
 * its nominal cadence, which then is the best the frame can know.
 */
export function seriesPoints(data, key = 'series') {
  const series = data[key];
  if (!series || !Array.isArray(series.v)) return [];
  const nominal = key === 'seriesWide' ? 10_000 : key === 'seriesLong' ? 1000 : 250;
  const step = series.step > 0 ? series.step : nominal;
  const offsets = Array.isArray(series.d) && series.d.length === series.v.length ? series.d : null;
  return series.v.map((value, index) => ({ t: series.t0 + (offsets ? offsets[index] : index * step), v: value }));
}

/**
 * The same curve as cubic Bézier segments, one per pair of points, so a canvas
 * trace and an SVG path can share the geometry exactly. See `smoothPath`.
 */
export function smoothSegments(points) {
  const list = Array.isArray(points) ? points : [];
  const n = list.length;
  if (n < 2) return [];
  const dx = [];
  const slope = [];
  for (let i = 0; i < n - 1; i += 1) {
    dx[i] = list[i + 1].x - list[i].x;
    slope[i] = (list[i + 1].y - list[i].y) / dx[i];
  }
  const m = new Array(n);
  m[0] = slope[0];
  m[n - 1] = slope[n - 2];
  for (let i = 1; i < n - 1; i += 1) {
    m[i] = slope[i - 1] * slope[i] <= 0 ? 0 : (slope[i - 1] + slope[i]) / 2;
  }
  // Clamp a tangent that is more than three times its segment's slope: three is
  // the steepest a monotone cubic may be without overshooting its samples.
  for (let i = 0; i < n - 1; i += 1) {
    if (slope[i] === 0) {
      m[i] = 0;
      m[i + 1] = 0;
    } else {
      const a = m[i] / slope[i];
      const b = m[i + 1] / slope[i];
      const s = a * a + b * b;
      if (s > 9) {
        const t = 3 / Math.sqrt(s);
        m[i] = t * a * slope[i];
        m[i + 1] = t * b * slope[i];
      }
    }
  }
  return list.slice(0, -1).map((point, i) => ({
    c1x: point.x + dx[i] / 3,
    c1y: point.y + (m[i] * dx[i]) / 3,
    c2x: list[i + 1].x - dx[i] / 3,
    c2y: list[i + 1].y - (m[i + 1] * dx[i]) / 3,
    x: list[i + 1].x,
    y: list[i + 1].y,
  }));
}

/**
 * A smooth SVG path through {x, y} points, one cubic Bézier per segment, with
 * Fritsch-Carlson tangents. The tangents are chosen so the curve cannot rise
 * above the higher of its two samples or dip below the lower one: a chart of a
 * measured rate must not draw a rate the service never reported. The points
 * must have strictly increasing x.
 */
export function smoothPath(points) {
  const list = Array.isArray(points) ? points : [];
  const round = (value) => value.toFixed(1);
  if (list.length === 0) return '';
  if (list.length === 1) return `M ${round(list[0].x)},${round(list[0].y)}`;
  let d = `M ${round(list[0].x)},${round(list[0].y)}`;
  for (const segment of smoothSegments(list)) {
    d += ` C ${round(segment.c1x)},${round(segment.c1y)} ${round(segment.c2x)},${round(segment.c2y)} ${round(segment.x)},${round(segment.y)}`;
  }
  return d;
}
