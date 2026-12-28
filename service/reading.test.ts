// The reading window: what a page is told between sending and the first word.
// It is the one Gauge used to leave blank, so the rules for when a window exists
// and when it carries an engine's numbers are checked against the shapes the
// engines actually produce.
import { describe, expect, test } from 'bun:test';
import { READING_MAX_MS, READING_PROGRESS_FRESH_MS, readingWindow, usualStart } from './src/reading.js';

test('usual starts use only this route’s recent, timed, successful steps', () => {
  const route = { provider: 'openai', model: 'gpt-6.3-astra' };
  const steps = [800, 1900, 2100, 1200, 4300].map(ttftMs => ({ ...route, ttftMs }));
  expect(usualStart(steps.slice(1), route.provider, route.model)).toBeNull();
  expect(usualStart([...steps, { ...route, ttftMs: 1, aborted: true }, { ...route, ttftMs: null },
    { ...route, provider: 'other', ttftMs: 500 }, { ...route, model: 'other', ttftMs: 7000 }],
    route.provider, route.model)).toEqual({ usualMs: 1900, slowMs: 4300 });
  expect(usualStart([...steps, ...Array(50).fill({ ...route, ttftMs: 1100 })], route.provider, route.model))
    .toEqual({ usualMs: 1100, slowMs: 2100 });
});

const NOW = 100_000;
/** A step whose request has begun and whose first word has not arrived yet. */
const openStep = { startAt: NOW - 800, firstCharAt: null, endAt: null };
const progress = (over = {}) => ({
  total: 12_000, cache: 9_000, processed: 3_000, timeMs: 800, observedAt: NOW - 200, ...over,
});

describe('the reading window', () => {
  test('a chat mid-request has a window, and an engine that reports nothing gets no share', () => {
    const window = readingWindow({ now: NOW, busy: true, toolActive: false, waiting: false, step: openStep });
    expect(window).not.toBeNull();
    expect(window?.since).toBe(openStep.startAt);
    expect(window?.share).toBeNull();
    expect(window?.newTokens).toBeNull();
  });

  test("the engine's own progress becomes the share and the count of new tokens", () => {
    const window = readingWindow({ now: NOW, busy: true, toolActive: false, waiting: false, step: openStep, progress: progress() });
    expect(window?.share).toBeCloseTo(0.25, 6);
    expect(window?.newTokens).toBe(3_000);
  });

  test('a share is never invented: stale progress carries no number', () => {
    const window = readingWindow({
      now: NOW, busy: true, toolActive: false, waiting: false, step: openStep,
      progress: progress({ observedAt: NOW - READING_PROGRESS_FRESH_MS - 1_000 }),
    });
    expect(window).not.toBeNull();
    expect(window?.share).toBeNull();
    expect(window?.newTokens).toBeNull();
  });

  test('the step after a tool returns reads from the moment the tool ended', () => {
    // OpenCode has not announced the next step yet: only the finished step and
    // the tool that ended after it are known.
    const window = readingWindow({
      now: NOW, busy: true, toolActive: false, waiting: false, step: null,
      stepEndedAt: NOW - 4_000, toolEndedAt: NOW - 300, turnExecAt: NOW - 30_000, turnStartedAt: NOW - 31_000,
    });
    expect(window?.since).toBe(NOW - 300);
  });

  test('words arriving, a tool running, or a person being asked is not reading', () => {
    const streaming = { startAt: NOW - 5_000, firstCharAt: NOW - 4_000, endAt: null };
    expect(readingWindow({ now: NOW, busy: true, toolActive: false, waiting: false, step: streaming })).toBeNull();
    expect(readingWindow({ now: NOW, busy: true, toolActive: true, waiting: false, step: openStep })).toBeNull();
    expect(readingWindow({ now: NOW, busy: true, toolActive: false, waiting: true, step: openStep })).toBeNull();
  });

  test('a finished turn, and a step that has ended, have no window', () => {
    const ended = { startAt: NOW - 5_000, firstCharAt: NOW - 4_500, endAt: NOW - 1_000 };
    expect(readingWindow({ now: NOW, busy: false, toolActive: false, waiting: false, step: ended, stepEndedAt: NOW - 1_000 })).toBeNull();
    expect(readingWindow({ now: NOW, busy: false, toolActive: false, waiting: false, step: null })).toBeNull();
  });

  test('a window older than any prompt is not a reading', () => {
    const window = readingWindow({
      now: NOW, busy: true, toolActive: false, waiting: false, step: null,
      turnExecAt: NOW - READING_MAX_MS - 60_000,
    });
    expect(window).toBeNull();
  });

  test("the engine's own clock anchors the window when the service missed the step", () => {
    // No step record (a watch that attached mid-turn), but the engine says this
    // request has been reading for 800 ms, measured at the engine 200 ms ago.
    const window = readingWindow({ now: NOW, busy: true, toolActive: false, waiting: false, step: null, progress: progress() });
    expect(window?.since).toBe(NOW - 200 - 800);
    expect(window?.share).toBeCloseTo(0.25, 6);
  });

  test('junk in is no window out', () => {
    expect(readingWindow({})).toBeNull();
    expect(readingWindow(null)).toBeNull();
    expect(readingWindow({ now: Number.NaN, busy: true })).toBeNull();
    // A step with no usable start and nothing else to anchor on: nothing to say.
    expect(readingWindow({ now: NOW, busy: true, step: { startAt: 0, firstCharAt: null, endAt: null } })).toBeNull();
  });
});
