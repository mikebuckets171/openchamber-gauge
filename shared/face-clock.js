import { createCurveMotion, nextScale, seriesPoints, smoothPath } from './chart.js';
import { drawPromptBands, reducedMotion, replayEnd } from './readings.js';

// The width follows Work Status. Draw in CSS pixels so a fold or a wider rail
// never stretches the stroke; the left fade and flat tint are Gauge 1.6's.
export function mountClock(button, onWindow) {
  const svg = button.querySelector('svg');
  const line = svg.querySelector('.spark-line');
  const area = svg.querySelector('.spark-area');
  const marks = svg.querySelector('.prompt-marks');
  const label = button.querySelector('.win');
  const motion = createCurveMotion();
  const windows = [30, 300, 3600];
  let seconds = windows[0];
  let state = null;
  let points = [];
  let ceiling = 1;
  let received = 0;
  let drawn = 0;
  let end = null;
  let copy;

  function paint(stamp, force = false) {
    if (!state || button.disabled) return;
    const moving = !reducedMotion.matches && end === null;
    const interval = state.status === 'streaming' && seconds === 30 ? 30 : 200;
    if (!force && (!moving || stamp - drawn < interval)) return;
    const elapsed = moving ? Math.min(1500, Math.max(0, stamp - received)) : 0;
    const span = seconds * 1000;
    const latest = points.at(-1)?.t;
    const snapshotEdge = reducedMotion.matches && latest && state.generatedAt - latest < span ? latest : state.generatedAt;
    const now = end ?? snapshotEdge + elapsed;
    const from = now - span;
    const width = Math.max(1, svg.clientWidth);
    const height = 18;
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
    drawPromptBands(marks, state.gauge?.bands, from, now, width);
    const visible = points.filter(point => point.t >= from && point.t <= now);
    const peak = Math.max(1, ...visible.map(point => point.v));
    ceiling = moving ? nextScale(ceiling, [peak], Math.min(200, stamp - drawn)) : peak;
    drawn = stamp;
    const heights = motion(visible.map(point => ({ t: point.t, v: point.v / ceiling })), stamp, !moving);
    const resting = !visible.some(point => point.v > 0);
    button.toggleAttribute('data-resting', resting);
    let path = `M0,17 H${width}`;
    let fill = '';
    if (!resting) {
      const xy = heights.map(point => ({ x: (point.t - from) * width / span, y: 17 - 16 * point.v }));
      // A stopped recording ends on the floor even while its earlier points ease.
      if (visible.at(-1).v === 0) xy.at(-1).y = 17;
      path = smoothPath(xy);
      fill = `${path} L${xy.at(-1).x.toFixed(1)},18 L${xy[0].x.toFixed(1)},18 Z`;
    }
    if (line.getAttribute('d') !== path) line.setAttribute('d', path);
    if (area.getAttribute('d') !== fill) area.setAttribute('d', fill);
  }

  function update(data, labels) {
    const at = performance.now();
    if (state !== data) received = at;
    state = data;
    copy = labels;
    end = data ? replayEnd(data.recording, data.generatedAt) : null;
    const key = seconds === 3600 && data?.seriesWide?.v?.length ? 'seriesWide' : seconds > 30 ? 'seriesLong' : 'series';
    points = data ? seriesPoints(data, data[key]?.v?.length ? key : 'series') : [];
    const windowLabel = seconds === 30 ? copy.clock30 : seconds === 300 ? copy.clock5 : copy.clock60;
    label.textContent = end === null ? windowLabel : `${windowLabel} · ${copy.ended}`;
    button.setAttribute('aria-label', `${copy.clockAria}: ${label.textContent}`);
    button.title = end === null ? label.textContent : `${label.textContent} · ${new Date(end).toLocaleString()}`;
    paint(at, true);
  }

  function reset() {
    seconds = windows[0];
    ceiling = 1;
    state = null;
    motion([], 0);
    for (const path of [line, area, marks]) path.removeAttribute('d');
  }

  button.addEventListener('click', () => {
    seconds = windows[(windows.indexOf(seconds) + 1) % windows.length];
    ceiling = 1;
    motion([], 0);
    update(state, copy);
    onWindow?.();
  });
  return { update, paint, reset, get seconds() { return seconds; } };
}
