// The rule for one step's tokens-per-second, kept apart from the service so the
// tests can read the same decision the page's numbers come from.
//
// A step on a local engine has one speed: the engine's own figure, which the
// step claims from the helper's file (`claimEngineFigures` in service/main.ts,
// which also writes it onto the step's history row). A local step whose figure
// never arrived gets no token-derived speed. Counting its tokens over the
// stream's clock read 82 and 255 tok/s where Splash logged 33–55.
//
// Every other step is timed from its first token to the end of its stream, which
// OpenCode reports for each one. Over 130 replies that Splash also timed itself,
// that clock read 101% of the engine's figure. The whole call read 83%, because
// it counts the wait for the first token too. Timing only the text that showed
// read a 50 tok/s model at 1,861: it wrote a long tool call nobody saw.

/** Provider names that are a local llama.cpp engine (Splash included), as the helper asks them. */
export const LOCAL_ENGINE_PROVIDERS = new Set(['splash', 'splash-qwen', 'splash-meta', 'llama-swap', 'llama-server', 'llama.cpp', 'omlx']);
/** A span shorter than this is too short to carry a rate (Token Meter's own floor). */
export const TOKEN_WINDOW_MIN_MS = 150;
/** No provider streams this fast; a higher rate means the window itself is broken. */
export const MAX_PLAUSIBLE_TOKENS_PER_SECOND = 5_000;

/** Less stream than this after the first token can be one burst: the whole call is timed instead. */
export const BURST_WINDOW_MS = 1_000;

const NO_ENGINE_MODELS = new Set();

/**
 * How long a step spent generating, in ms: its first token to the end of its
 * stream. `firstTokenAt` is null when nothing reported it.
 */
export const generationMs = (startedAt, firstTokenAt, endAt) => {
  const whole = Math.max(0, endAt - startedAt);
  const stream = firstTokenAt ? endAt - firstTokenAt : 0;
  return stream >= BURST_WINDOW_MS && stream < whole ? stream : whole;
};

/** tok/s for `tokens` over `ms`, or null when the window cannot carry a number. */
export const plausibleRate = (tokens, ms) => {
  if (!(ms >= 1)) return null;
  const tps = tokens / (ms / 1000);
  return tps > MAX_PLAUSIBLE_TOKENS_PER_SECOND ? null : tps;
};

/**
 * A step is local when its provider is a local engine by name, or when its
 * model is one whose steps have come back with engine figures (`engineModels`,
 * which covers a loopback engine under any other provider name).
 */
export const isLocalStep = (provider, model, engineModels = NO_ENGINE_MODELS) =>
  LOCAL_ENGINE_PROVIDERS.has(provider ?? '') || engineModels.has(model);

/**
 * The token-derived rate of a step with no engine figure, or null. Null for a
 * local step (only its engine's own figure counts) and for a window too short
 * to time (`TOKEN_WINDOW_MIN_MS`).
 */
export const tokenWindowRate = (tokens, windowMs, local) => {
  if (local || !(tokens > 0) || !(windowMs >= TOKEN_WINDOW_MIN_MS)) return null;
  return plausibleRate(tokens, windowMs);
};

/**
 * One step's speed, for the headline and the last step. `step` carries what
 * the service recorded for it; `toolMs` is the tool time inside its window,
 * and `streamedAt` the end of its stream when OpenCode reported one.
 *
 *  - the engine's own figure, once the step has claimed it, wins;
 *  - a local step still waiting for that figure (`engineWaitMs` after it ended,
 *    for a model that reports figures) shows nothing yet;
 *  - otherwise a token rate over the window less its tools, by `tokenWindowRate`.
 *
 * @param {object} step
 * @param {{ now: number, engineModels?: Set<string>, engineWaitMs?: number }} options
 * @returns {{ tps: number, tokens: number, source: 'engine' | 'tokens' } | null}
 */
export function stepSpeed(step, { now, engineModels = NO_ENGINE_MODELS, engineWaitMs = 0 }) {
  if (step.engine) return { tps: step.engine.tps, tokens: step.engine.tokens, source: 'engine' };
  if (!step.settled || !step.startObserved || step.endAt === null) return null;
  if (engineModels.has(step.model) && now - step.endAt < engineWaitMs) return null;
  const tokens = step.output + step.reasoning;
  if (!(tokens > 0)) return null;
  const tps = tokenWindowRate(
    tokens,
    generationMs(step.startAt, step.firstTokenAt, step.streamedAt ?? step.endAt) - (step.toolMs ?? 0),
    isLocalStep(step.provider, step.model, engineModels),
  );
  return tps === null ? null : { tps, tokens, source: 'tokens' };
}

/**
 * Whether a reply's shown last-step figure still wants this step's engine
 * figure. Only the engine's own figure for this very step is already shown; a
 * token rate for the step, or any earlier step's figure, is replaced by it.
 *
 * @param {{ source?: string, key?: string } | null | undefined} shown
 * @param {string} key the step's timeline key
 */
export const wantsEngineFigure = (shown, key) => !(shown?.source === 'engine' && shown.key === key);
