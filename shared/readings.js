export const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
export const turnInProgress = data => Boolean(data?.turn?.active || data?.status === 'streaming' || data?.status === 'tool');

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
