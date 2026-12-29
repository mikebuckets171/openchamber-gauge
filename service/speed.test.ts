// The per-step speed rule: an engine's own figure, no token rate for a local
// step, and a token rate only over a window long enough to carry one.
import { describe, expect, test } from 'bun:test';
import {
  BURST_WINDOW_MS,
  generationMs,
  isLocalStep,
  MAX_PLAUSIBLE_TOKENS_PER_SECOND,
  stepSpeed,
  TOKEN_WINDOW_MIN_MS,
  tokenWindowRate,
  wantsEngineFigure,
} from './src/speed.js';

const step = (over: Record<string, unknown> = {}) => ({
  settled: true,
  startObserved: true,
  startAt: 0,
  endAt: 10_000,
  output: 438,
  reasoning: 0,
  toolMs: 0,
  provider: 'anthropic',
  model: 'cloud-model',
  engine: null,
  ...over,
});
const at = (over: Record<string, unknown> = {}, now = 20_000) => stepSpeed(step(over) as never, { now, engineWaitMs: 3_000, engineModels: new Set(['qwen']) });

describe('a local engine step takes the engine\'s own figure, never a token rate', () => {
  test('the engine figure wins over any window', () => {
    // The 438 tokens in a 1.7 s window that read 255 tok/s on the stream clock.
    expect(at({ provider: 'splash', endAt: 1_700, engine: { tps: 54.7, tokens: 438 } })).toEqual({ tps: 54.7, tokens: 438, source: 'engine' });
  });

  test('a local step whose figure never came has no speed, however long its window', () => {
    expect(at({ provider: 'splash', endAt: 10_000 })).toBeNull();
    expect(at({ provider: 'llama-swap', endAt: 10_000 })).toBeNull();
  });

  test('a loopback model that reported figures stays local after its figure is missing', () => {
    expect(at({ provider: 'custom', model: 'qwen', endAt: 10_000 })).toBeNull();
    expect(at({ provider: 'custom', model: 'qwen', endAt: 10_000 }, 10_500)).toBeNull();
  });

  test('isLocalStep reads the engine by provider name, or by a model that reported figures', () => {
    expect(isLocalStep('splash', 'x')).toBe(true);
    expect(isLocalStep('llama.cpp', 'x')).toBe(true);
    expect(isLocalStep('anthropic', 'x')).toBe(false);
    expect(isLocalStep(null, 'qwen', new Set(['qwen']))).toBe(true);
    expect(isLocalStep(null, 'x')).toBe(false);
  });
});

describe('generation runs from the first token to the end of the stream', () => {
  test('the wait for the first token is left out', () => {
    expect(generationMs(1_000, 3_000, 13_000)).toBe(10_000);
    // Tools that run after the stream are outside it, so nothing is taken off.
    expect(at({ startAt: 0, firstTokenAt: 2_000, streamedAt: 10_000, endAt: 60_000, output: 400 })?.tps).toBeCloseTo(50, 6);
  });

  test('a burst is timed over the whole call', () => {
    expect(generationMs(1_000, 7_000, 7_000 + BURST_WINDOW_MS - 1)).toBe(6_000 + BURST_WINDOW_MS - 1);
  });

  test('without a first token there is only the call', () => {
    expect(generationMs(1_000, null, 6_000)).toBe(5_000);
    expect(generationMs(6_000, null, 1_000)).toBe(0);
  });
});

describe('a cloud step with no first-token time: tokens over its call\'s window less its tools', () => {
  test('a normal window gives tokens over its time', () => {
    expect(at({ endAt: 4_000, startAt: 0, output: 400 })).toEqual({ tps: 100, tokens: 400, source: 'tokens' });
  });

  test('the window starts at the call, so first-word wait is in it (a 0.8 s call reads about 110 tok/s)', () => {
    // 400 ms before the first word plus 400 ms of writing, 100 tokens.
    expect(at({ startAt: 0, endAt: 800, output: 100 })?.tps).toBeCloseTo(125, 6);
  });

  test('tool time comes out of the window', () => {
    // 10 s less 8 s of tools is 2 s: 400 tokens at 200 tok/s.
    expect(at({ output: 400, toolMs: 8_000 })?.tps).toBeCloseTo(200, 6);
  });

  test('a window under the minimum has no rate', () => {
    expect(at({ endAt: TOKEN_WINDOW_MIN_MS - 1, output: 438 })).toBeNull();
  });

  test('a step not yet settled, or whose start was missed, has no speed', () => {
    expect(at({ settled: false })).toBeNull();
    expect(at({ startObserved: false })).toBeNull();
    expect(at({ output: 0, reasoning: 0 })).toBeNull();
  });
});

describe('the token rate itself', () => {
  test('a window under the minimum carries no rate, whatever the tokens', () => {
    expect(tokenWindowRate(438, TOKEN_WINDOW_MIN_MS - 1, false)).toBeNull();
    expect(tokenWindowRate(4380, TOKEN_WINDOW_MIN_MS - 1, false)).toBeNull();
  });

  test('a cloud window of any length above the minimum gives its rate', () => {
    expect(tokenWindowRate(438, 1_700, false)).toBeCloseTo(257.6, 1);
  });

  test('a rate over the ceiling is a broken window, not a fast model', () => {
    expect(tokenWindowRate(MAX_PLAUSIBLE_TOKENS_PER_SECOND * 2 + 1, 2_000, false)).toBeNull();
    expect(tokenWindowRate(400, 4_000, false)).toBeCloseTo(100, 6);
  });
});

describe('a reply\'s shown figure takes its step\'s engine figure when that lands', () => {
  test('a token rate shown for the step is replaced by the engine\'s figure', () => {
    // The bug this guards: a token rate shown for the step blocked its own engine figure.
    expect(wantsEngineFigure({ source: 'tokens', key: 'k1' }, 'k1')).toBe(true);
  });

  test('an earlier step\'s figure is replaced too', () => {
    expect(wantsEngineFigure({ source: 'engine', key: 'k0' }, 'k1')).toBe(true);
  });

  test('this step\'s own engine figure is already shown: nothing to land', () => {
    expect(wantsEngineFigure({ source: 'engine', key: 'k1' }, 'k1')).toBe(false);
  });

  test('nothing shown yet: the figure lands', () => {
    expect(wantsEngineFigure(null, 'k1')).toBe(true);
  });
});
