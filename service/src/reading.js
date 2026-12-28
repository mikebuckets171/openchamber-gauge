// When a chat is reading its prompt, kept apart from the service so the tests
// read the same decision the page's numbers come from.
//
// The window is the one a reader sees as "reading": from the moment this step's
// request began — the step's own start, or the moment the last tool returned —
// until the step's first word arrives. It is the stretch Gauge used to leave
// blank: a cloud model, or a local engine Gauge cannot read progress from, gives
// no percentage at all, and before this rule the dial and the headline had
// nothing to show between sending and the first token.
//
// So this answers for every engine: `since` is always there when the chat is
// mid-request, `share` is the engine's own progress and stays null when the
// engine gives none, and `newTokens` is how many prompt tokens are new when the
// engine says. No percentage is invented for an engine that reports no progress.

/** No chat waits on its first word this long before the number stops meaning anything. */
export const READING_MAX_MS = 10 * 60_000;
/** The helper's progress rows expire in about a second: fresher than this, the engine is still reporting. */
export const READING_PROGRESS_FRESH_MS = 5_000;

const time = (value) => (typeof value === 'number' && Number.isFinite(value) && value > 0 ? value : null);

// Compare like for like: this chat's most recent waits on the same route.
// Suppress the comparison until five timed steps, and leave at least one
// second above the typical wait before calling a start slow.
export function usualStart(steps, provider, model) {
  if (!provider || !model) return null;
  const waits = [];
  for (let i = steps.length - 1; i >= 0 && waits.length < 50; i--) {
    const step = steps[i];
    if (step.model === model && step.provider === provider && !step.aborted &&
        time(step.ttftMs) && step.ttftMs < READING_MAX_MS) waits.push(step.ttftMs);
  }
  if (waits.length < 5) return null;
  waits.sort((a, b) => a - b);
  const mid = Math.floor(waits.length / 2);
  const usualMs = waits.length % 2 ? waits[mid] : (waits[mid - 1] + waits[mid]) / 2;
  const p90 = waits[Math.ceil(waits.length * .9) - 1];
  return { usualMs, slowMs: Math.max(p90, usualMs + 1000) };
}

/**
 * The reading window of one session, or null when it is not reading.
 *
 * @param {object | null} [input]
 * @param {number} [input.now] this service's clock
 * @param {boolean} [input.busy] the session is mid-turn
 * @param {boolean} [input.toolActive] a tool is executing right now
 * @param {boolean} [input.waiting] the chat is waiting on a person (permission, question)
 * @param {{ startAt: number, firstCharAt: number | null, endAt: number | null } | null} [input.step] the newest step
 * @param {number | null} [input.lastCharAt] the last counted character of this turn
 * @param {number | null} [input.toolEndedAt] when the last tool finished
 * @param {number | null} [input.stepEndedAt] when the last step's reply ended
 * @param {number | null} [input.turnExecAt] when this turn's execution began
 * @param {number | null} [input.turnStartedAt] when the person sent the message
 * @param {{ total: number, cache: number, processed: number, timeMs: number, observedAt: number } | null} [input.progress] the engine's own reading of this prompt, when it reports one
 * @returns {{ since: number, newTokens: number | null, share: number | null } | null}
 */
export function readingWindow(input) {
  const now = time(input?.now);
  if (now === null) return null;
  // Words are arriving, a tool is running, or the person is the one thinking:
  // none of that is reading.
  const step = input.step ?? null;
  if (input.toolActive === true || input.waiting === true) return null;
  if (step && step.firstCharAt !== null && step.endAt === null) return null;
  // Reading is a stretch inside a turn that is still running. A turn that has
  // ended, or a chat with nothing open, is not reading.
  const open = step !== null && step.endAt === null;
  if (input.busy !== true && !open) return null;

  // Where this reading began. The engine's own stamp is the best anchor it has:
  // a progress row says how long ago this request started reading, measured at
  // the engine. Failing that, the latest of what this service saw: the last tool
  // returning, the last reply ending, this step's start, the turn beginning.
  const anchors = [];
  const progress = input.progress ?? null;
  if (progress && Number.isFinite(progress.timeMs) && Number.isFinite(progress.observedAt)) {
    const engineStart = progress.observedAt - progress.timeMs;
    if (engineStart > 0) anchors.push(engineStart);
  }
  const known = [input.toolEndedAt, input.stepEndedAt, input.lastCharAt, step?.startAt, input.turnExecAt, input.turnStartedAt];
  for (const value of known) { const at = time(value); if (at !== null) anchors.push(at); }
  if (anchors.length === 0) return null;
  const since = Math.min(Math.max(...anchors), now);

  // Only fresh progress counts as the engine reading right now: its rows expire
  // in about a second, so a stale one means the engine stopped reporting, and
  // the window keeps `since` without a share.
  const fresh = progress !== null && Number.isFinite(progress.observedAt)
    && progress.observedAt <= now + 1_000 && now - progress.observedAt <= READING_PROGRESS_FRESH_MS;
  const share = fresh && Number.isFinite(progress.total) && progress.total > 0 && Number.isFinite(progress.processed)
    ? Math.min(1, Math.max(0, progress.processed / progress.total))
    : null;
  const newTokens = fresh && Number.isFinite(progress.total) && progress.total > 0
    ? Math.max(0, progress.total - (Number.isFinite(progress.cache) ? progress.cache : 0))
    : null;
  // A reading window is a moment long ago, not a session that went busy and
  // never produced anything.
  if (now - since > READING_MAX_MS) return null;
  return { since, newTokens, share };
}
