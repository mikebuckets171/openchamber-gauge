const motionQuery = '(prefers-reduced-motion: reduce)';
export const reducedMotion = window.matchMedia(motionQuery);
// In Chromium an animation frame can read the new .matches before `change`
// is dispatched, swallowing that notification on the object it read. Keep
// a separate observer that the dial and chart never sample during a frame.
export const motionChanges = window.matchMedia(motionQuery);
export const turnInProgress = data => Boolean(data?.turn?.active || data?.status === 'streaming' || data?.status === 'tool');

// The two guests start at different times. Read on the same clock boundaries
// instead of accumulating a different request latency on each side. Skip a
// boundary if a slow response just came back; never queue catch-up requests.
export function nextReadingDelay(data) {
  const interval = data?.status === 'streaming' || data?.status === 'tool' ? 250 : 500;
  const delay = interval - Date.now() % interval;
  return delay < 25 ? delay + interval : delay;
}

// Give a new recording time to settle at zero; older recordings replay on a
// stationary axis ending at the same time on both surfaces and at every zoom.
export function replayEnd(recording, now) {
  return recording?.state === 'saved' && recording.endedAt > 0 && now - recording.endedAt >= 60_000
    ? recording.endedAt : null;
}

// These marks encode *time*, never output rate. They have their own fixed
// height, even when one member reads a prompt while another writes.
export function drawPromptBands(node, bands, from, until, left, right, y) {
  const parts = [];
  for (const [start, end] of bands ?? []) {
    if (end <= from || start >= until) continue;
    const x = t => (left + (t - from) * (right - left) / (until - from)).toFixed(1);
    parts.push(`M${x(Math.max(from, start))},${y}H${x(Math.min(until, end))}`);
  }
  const d = parts.join(' ');
  if (node.getAttribute('d') !== d) node.setAttribute('d', d);
}
