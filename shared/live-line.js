// The words and the bar under the Work Status headline while a prompt is read,
// a tool runs or a compaction is under way. Pure, so the tests read the numbers
// the page draws.
import { duration } from './summary.js';

const NAME_MAX = 24;

/**
 * A local engine's prompt reading, counted over the uncached part only: the
 * share starts at 0 for the work the engine has yet to do, and the time left
 * is that work's remainder at the rate it has managed so far. Cached tokens
 * were never processed, so they count neither as done nor as rate
 * (llama.cpp's own `(processed − cache) / (total − cache)`).
 *
 * `leftMs` is null while there is no rate yet (no uncached token, no time).
 */
export function promptProgress(prompt) {
  const total = Number(prompt?.total) || 0;
  const cache = Number(prompt?.cache) || 0;
  const processed = Number(prompt?.processed) || 0;
  const timeMs = Number(prompt?.timeMs) || 0;
  const work = total - cache;
  // Everything came from the cache: there is nothing left to read.
  if (!(work > 0)) return { share: 1, leftMs: null };
  const done = Math.min(work, Math.max(0, processed - cache));
  const share = done / work;
  const leftMs = done > 0 && timeMs > 0 && share < 1 ? ((work - done) * timeMs) / done : null;
  return { share, leftMs };
}

const join = (label, span) => (span ? `${label} · ${span}` : label);

const shortName = (name) => (name.length > NAME_MAX ? `${name.slice(0, NAME_MAX - 1)}…` : name);

/**
 * The headline words for what the chat is doing now (`data.doing` from the
 * service), or null when nothing is. The elapsed time is `duration`'s, so it
 * reads "42s" and "1m 03s" and says nothing under a second.
 */
export function doingWords(doing, copy) {
  if (!doing) return null;
  const span = duration(doing.ms);
  if (doing.kind === 'compaction') return join(copy.compactingNow, span);
  if (doing.kind === 'tool') {
    const name = typeof doing.name === 'string' && doing.name ? shortName(doing.name) : '';
    return join(name ? `${copy.runningTool} ${name}` : copy.toolRunning, span);
  }
  return null;
}
