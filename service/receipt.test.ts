// The receipt's arithmetic: slices measured by different clocks must still add
// up to the turn, whatever the clocks disagree about.
import { describe, expect, test } from 'bun:test';
import { biggestSlice, readSplit, splitTurn } from '../shared/receipt';
import { noteEnginePrefill, noteRead, takeReadMs, sessionKey } from './gauge';

const sum = (s: ReturnType<typeof splitTurn>): number => s.readMs + s.waitMs + s.writeMs + s.toolMs;

describe('splitTurn', () => {
  test('a cloud reply has no reading slice and the wait is the remainder', () => {
    const split = splitTurn({ totalMs: 48_000, writeMs: 33_000, toolMs: 9_000 });
    expect(split).toEqual({ totalMs: 48_000, readMs: 0, waitMs: 6_000, writeMs: 33_000, toolMs: 9_000 });
    expect(biggestSlice(split)).toBe('write');
  });

  test('a local reply carves the reading out of the wait', () => {
    const split = splitTurn({ totalMs: 48_000, writeMs: 24_000, toolMs: 9_000, readMs: 9_000 });
    expect(split.readMs).toBe(9_000);
    expect(split.waitMs).toBe(6_000);
    expect(sum(split)).toBe(split.totalMs);
  });

  test('overlapping clocks never make the slices exceed the turn', () => {
    const split = splitTurn({ totalMs: 10_000, writeMs: 8_000, toolMs: 5_000, readMs: 4_000 });
    expect(split).toEqual({ totalMs: 10_000, readMs: 0, waitMs: 0, writeMs: 8_000, toolMs: 2_000 });
  });

  test('a lost total is at least the time the words took', () => {
    const split = splitTurn({ totalMs: 0, writeMs: 3_000, toolMs: 0 });
    expect(split.totalMs).toBe(3_000);
    expect(sum(split)).toBe(3_000);
  });

  test('junk in is zero out', () => {
    const split = splitTurn({ totalMs: Number.NaN, writeMs: -5, toolMs: Number.POSITIVE_INFINITY, readMs: null });
    expect(split).toEqual({ totalMs: 0, readMs: 0, waitMs: 0, writeMs: 0, toolMs: 0 });
    expect(biggestSlice(split)).toBeNull();
  });
});

describe('readSplit', () => {
  test('a split that adds up is kept, anything else is dropped', () => {
    const good = splitTurn({ totalMs: 5_000, writeMs: 2_000, toolMs: 1_000 });
    expect(readSplit(good)).toEqual(good);
    expect(readSplit({ ...good, waitMs: 9_000 })).toBeNull();
    expect(readSplit({ totalMs: 5_000 })).toBeNull();
    expect(readSplit(null)).toBeNull();
    expect(readSplit(undefined)).toBeNull();
  });
});

describe('prompt reading time per turn', () => {
  const key = sessionKey('ses_receipt');
  const at = Date.now();
  // Every reading the helper writes names the request it came from, and a turn
  // reads one prompt per request: the tally is per request, not per session.
  const entry = (processed: number, timeMs: number, observedAt: number, total = 1000, requestID = 'req-a') => ({
    sessionKey: key, kind: 'primary' as const, requestID, total, cache: 0, processed, timeMs, observedAt,
  });

  test('one request counts its latest time once, and a taken reading is not counted again', () => {
    takeReadMs(['ses_receipt']);
    noteRead(entry(200, 1_000, at, 1000, 'req-one'));
    noteRead(entry(600, 3_000, at + 400, 1000, 'req-one'));
    noteRead(entry(600, 3_000, at + 400, 1000, 'req-one'));
    expect(takeReadMs(['ses_receipt'])).toBe(3_000);
    // The same file entry is still on disk after the turn ended.
    noteRead(entry(600, 3_000, at + 400, 1000, 'req-one'));
    expect(takeReadMs(['ses_receipt'])).toBe(0);
  });

  test('two requests in one turn add up', () => {
    takeReadMs(['ses_receipt']);
    noteRead(entry(300, 3_000, at + 1_000, 1000, 'req-two'));
    // The next prompt: its own request, its own counters.
    noteRead(entry(100, 500, at + 2_000, 2000, 'req-three'));
    noteRead(entry(2000, 2_500, at + 3_000, 2000, 'req-three'));
    expect(takeReadMs(['ses_receipt'])).toBe(5_500);
  });

  test('a late frame of a request already counted carries nothing new', () => {
    takeReadMs(['ses_receipt']);
    noteRead(entry(900, 4_000, at + 5_000, 1000, 'req-four'));
    expect(takeReadMs(['ses_receipt'])).toBe(4_000);
    // A stale frame of the same request, still on disk with a smaller elapsed.
    noteRead(entry(100, 600, at + 5_400, 1000, 'req-four'));
    expect(takeReadMs(['ses_receipt'])).toBe(0);
  });

  test("the engine's own figure for a finished request is the reading time", () => {
    takeReadMs(['ses_receipt']);
    // Watched live to 900 ms, then the closing frame says what the prompt really cost.
    noteRead(entry(400, 900, at + 6_000, 1000, 'req-five'));
    noteEnginePrefill({ sessionKey: key, kind: 'primary', requestID: 'req-five', prefillMs: 4_200 });
    expect(takeReadMs(['ses_receipt'])).toBe(4_200);
  });

  test('a reading the engine reported for a prompt nobody was watching still counts', () => {
    takeReadMs(['ses_receipt']);
    noteEnginePrefill({ sessionKey: key, kind: 'primary', requestID: 'req-six', prefillMs: 1_800 });
    expect(takeReadMs(['ses_receipt'])).toBe(1_800);
  });

  test('another session\'s reading is left alone', () => {
    noteRead(entry(500, 2_000, at + 7_000, 1000, 'req-seven'));
    expect(takeReadMs(['ses_other'])).toBe(0);
    expect(takeReadMs(['ses_receipt'])).toBeGreaterThan(0);
  });
});
