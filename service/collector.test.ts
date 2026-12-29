// What the collector says the chat is doing: the running tool by name with its
// elapsed time, and a compaction from its start to its end; plus the step rate
// a collector step carries.
import { describe, expect, test } from 'bun:test';
import { applyEvent, applyRecord, createCollector, doingOf, loadHistory, noteEngineFigure, sessionGone, snapshot, tick, wantsEvent } from './src/collector.js';

const SESSION = 'ses_test';
const event = (type: string, created: number, data: Record<string, unknown> = {}) => ({
  type,
  created,
  data: { sessionID: SESSION, ...data },
});
const fresh = () => createCollector(SESSION);

describe('the event types the page needs are read', () => {
  test('tool names and compaction events reach the collector', () => {
    for (const type of [
      'session.tool.input.started',
      'session.tool.called',
      'session.compaction.started',
      'session.compaction.ended',
      'session.compaction.failed',
    ]) {
      expect(wantsEvent(type)).toBe(true);
    }
  });
});

describe('a running tool is named and counted from its start', () => {
  test('the name arrives with input.started, the clock starts at tool.called', () => {
    const c = fresh();
    applyEvent(c, event('session.tool.input.started', 1_000, { id: 'call_1', name: 'shell', assistantMessageID: 'm1' }));
    // The call has not run yet: nothing is doing.
    expect(doingOf(c, 1_500)).toBeNull();
    applyEvent(c, event('session.tool.called', 2_000, { id: 'call_1' }));
    expect(doingOf(c, 14_000)).toEqual({ kind: 'tool', name: 'shell', ms: 12_000 });
    expect(c.status).toBe('tool');
  });

  test('the snapshot carries the same line for the page', () => {
    const c = fresh();
    applyEvent(c, event('session.tool.input.started', 1_000, { id: 'call_1', name: 'websearch' }));
    applyEvent(c, event('session.tool.called', 2_000, { id: 'call_1' }));
    const answer = snapshot(c, 9_000, [c]);
    expect(answer.doing).toEqual({ kind: 'tool', name: 'websearch', ms: 7_000 });
    expect(answer.status).toBe('tool');
  });

  test('success hands the line back, and the name is dropped with the call', () => {
    const c = fresh();
    applyEvent(c, event('session.tool.input.started', 1_000, { id: 'call_1', name: 'read' }));
    applyEvent(c, event('session.tool.called', 2_000, { id: 'call_1' }));
    applyEvent(c, event('session.tool.success', 3_000, { id: 'call_1' }));
    expect(doingOf(c, 4_000)).toBeNull();
    expect(c.runningTools.size).toBe(0);
    expect(c.toolNames.size).toBe(0);
  });

  test('a failed call ends its line too', () => {
    const c = fresh();
    applyEvent(c, event('session.tool.called', 2_000, { id: 'call_9' }));
    applyEvent(c, event('session.tool.failed', 3_000, { id: 'call_9' }));
    expect(doingOf(c, 4_000)).toBeNull();
  });

  test('with two calls running, the newest is named and its own clock is shown', () => {
    const c = fresh();
    applyEvent(c, event('session.tool.input.started', 1_000, { id: 'a', name: 'read' }));
    applyEvent(c, event('session.tool.called', 2_000, { id: 'a' }));
    applyEvent(c, event('session.tool.input.started', 5_000, { id: 'b', name: 'shell' }));
    applyEvent(c, event('session.tool.called', 6_000, { id: 'b' }));
    expect(doingOf(c, 10_000)).toEqual({ kind: 'tool', name: 'shell', ms: 4_000 });
    applyEvent(c, event('session.tool.success', 11_000, { id: 'b' }));
    expect(doingOf(c, 12_000)).toEqual({ kind: 'tool', name: 'read', ms: 10_000 });
  });

  test('a call with no name is still shown as running, without one', () => {
    const c = fresh();
    applyEvent(c, event('session.tool.called', 2_000, { id: 'call_x' }));
    expect(doingOf(c, 5_000)).toEqual({ kind: 'tool', name: null, ms: 3_000 });
  });

  test('a result without a call id ends the oldest call still running', () => {
    const c = fresh();
    applyEvent(c, event('session.tool.called', 2_000, { id: 'first' }));
    applyEvent(c, event('session.tool.called', 3_000, { id: 'second' }));
    applyEvent(c, event('session.tool.success', 4_000, {}));
    expect(c.runningTools.has('first')).toBe(false);
    expect(c.runningTools.has('second')).toBe(true);
  });

  test('a call named by callID, the shape main.ts reads, gets its name and ends with its result', () => {
    const c = fresh();
    applyEvent(c, event('session.tool.input.started', 1_000, { callID: 'call_c', name: 'shell' }));
    applyEvent(c, event('session.tool.called', 2_000, { callID: 'call_c' }));
    expect(doingOf(c, 5_000)).toEqual({ kind: 'tool', name: 'shell', ms: 3_000 });
    applyEvent(c, event('session.tool.success', 6_000, { callID: 'call_c' }));
    expect(doingOf(c, 7_000)).toBeNull();
  });

  test('a result for a call this collector never saw start leaves the running call alone', () => {
    const c = fresh();
    applyEvent(c, event('session.tool.called', 2_000, { id: 'a' }));
    applyEvent(c, event('session.tool.success', 3_000, { id: 'missed' }));
    expect(doingOf(c, 4_000)).toEqual({ kind: 'tool', name: null, ms: 2_000 });
  });

  test('another session\'s tool never shows here', () => {
    const c = fresh();
    applyEvent(c, { type: 'session.tool.called', created: 2_000, data: { sessionID: 'other', id: 'x' } });
    expect(doingOf(c, 3_000)).toBeNull();
  });
});

describe('a compaction runs from its started event to its ended one', () => {
  test('it reads from the start, and keeps going after the summary starts streaming', () => {
    const c = fresh();
    applyEvent(c, event('session.compaction.started', 10_000, { reason: 'auto' }));
    expect(doingOf(c, 50_000)).toEqual({ kind: 'compaction', ms: 40_000 });
    // The summary is written in steps and text while the compaction is still on.
    applyEvent(c, event('session.step.started', 40_000, { assistantMessageID: 'c1', started: 40_000 }));
    applyEvent(c, event('session.text.started', 41_000, { assistantMessageID: 'c1' }));
    expect(doingOf(c, 70_000)).toEqual({ kind: 'compaction', ms: 60_000 });
    applyEvent(c, event('session.compaction.ended', 75_000, { reason: 'auto' }));
    expect(doingOf(c, 80_000)).toBeNull();
  });

  test('a failed compaction ends its line', () => {
    const c = fresh();
    applyEvent(c, event('session.compaction.started', 10_000));
    applyEvent(c, event('session.compaction.failed', 20_000, { error: 'x' }));
    expect(doingOf(c, 21_000)).toBeNull();
  });

  test('a compaction shows ahead of a tool that is also running', () => {
    const c = fresh();
    applyEvent(c, event('session.tool.called', 2_000, { id: 'a' }));
    applyEvent(c, event('session.compaction.started', 3_000));
    expect(doingOf(c, 4_000)?.kind).toBe('compaction');
  });

  test('a session found gone ends its compaction and its tool line', () => {
    const c = fresh();
    applyEvent(c, event('session.tool.called', 2_000, { id: 'a' }));
    applyEvent(c, event('session.compaction.started', 3_000));
    sessionGone(c);
    expect(doingOf(c, 60_000)).toBeNull();
    expect(c.status).toBe('idle');
  });

  test('a session record that went idle after the compaction began ends it', () => {
    const c = fresh();
    applyEvent(c, event('session.compaction.started', 10_000));
    // A reconcile finds the session idle, after the compaction started.
    applyRecord(c, { time: { busy: 9_000, idle: 30_000 } });
    expect(doingOf(c, 31_000)).toBeNull();
  });
});

test('late output and end events cannot start or finish a different message', () => {
  const c = fresh();
  const current = { assistantMessageID: 'current' };
  const old = { assistantMessageID: 'previous' };
  const tokens = { input: 100, output: 20, reasoning: 0, cache: { read: 0, write: 0 } };
  applyEvent(c, event('session.step.started', 1_000, { ...current, started: 900, model: { id: 'x', providerID: 'openai' } }));
  applyEvent(c, event('session.reasoning.started', 1_200, old));
  applyEvent(c, event('session.text.delta', 1_300, { ...old, delta: 'old text' }));
  expect(c.ttftMs).toBeNull();
  expect(c.chars).toHaveLength(0);
  applyEvent(c, event('session.step.ended', 1_400, { ...old, tokens }));
  applyEvent(c, event('session.step.failed', 1_500, old));
  expect(c.status).toBe('streaming');
  expect(c.steps).toHaveLength(0);
  applyEvent(c, event('session.reasoning.started', 2_200, current));
  applyEvent(c, event('session.reasoning.ended', 2_300, old));
  expect(snapshot(c, 2_400, [c]).live.thinkingSince).toBe(2_200);
  applyEvent(c, event('session.step.ended', 3_000, { ...current, tokens }));
  expect(c.steps).toHaveLength(1);
  expect(c.lastStep).toMatchObject({ id: 'current', ttftMs: 1_300 });
});

describe('a cloud or local step\'s token rate in the collector', () => {
  const stepRun = (provider: string, streamEnd: number) => {
    const c = fresh();
    applyEvent(c, event('session.step.started', 1_000, {
      assistantMessageID: 'm1',
      started: 1_000,
      model: { id: 'model-x', providerID: provider },
    }));
    applyEvent(c, event('session.text.started', 2_000, { assistantMessageID: 'm1' }));
    applyEvent(c, event('session.step.streamed', streamEnd, { assistantMessageID: 'm1' }));
    applyEvent(c, event('session.step.ended', streamEnd + 100, {
      assistantMessageID: 'm1',
      tokens: { input: 100, output: 438, reasoning: 0, cache: { read: 0, write: 0 } },
      cost: 0,
    }));
    return (c.steps as Array<{ tokens: number; tps: number | null }>).at(-1)!;
  };

  test('a local step with no engine figure carries no token rate', () => {
    const step = stepRun('splash', 10_000);
    expect(step.tokens).toBe(438);
    expect(step.tps).toBeNull();
  });

  test('a cloud step is timed from its first token: 438 tokens from 2 s to 6 s is 109.5 tok/s', () => {
    // The call started at 1 s; the wait until 2 s is the time to first token.
    expect(stepRun('anthropic', 6_000).tps).toBeCloseTo(109.5, 6);
  });

  test('a stream that lands in one burst is timed over the whole call', () => {
    // 438 tokens in the 0.6 s after the first word would read 730 tok/s.
    expect(stepRun('anthropic', 2_600).tps).toBeCloseTo(273.8, 1);
  });

  test('a cloud step with a window under the minimum has no rate', () => {
    // The call started at 1 s and streamed to 1.1 s: 100 ms, too short to time.
    expect(stepRun('anthropic', 1_100).tps).toBeNull();
  });

  test('a local step takes its engine\'s own figure, and its span is the tokens over that rate', () => {
    const c = fresh();
    applyEvent(c, event('session.step.started', 1_000, {
      assistantMessageID: 'm2',
      started: 1_000,
      model: { id: 'qwen', providerID: 'splash' },
    }));
    applyEvent(c, event('session.step.ended', 9_000, {
      assistantMessageID: 'm2',
      tokens: { input: 100, output: 438, reasoning: 0, cache: { read: 0, write: 0 } },
      cost: 0,
    }));
    expect((c.steps as Array<{ tps: number | null }>).at(-1)?.tps).toBeNull();
    // The engine's figure arrives after the step: it lands on the row.
    expect(noteEngineFigure(c, 'm2', 54.7)).toBe(true);
    const row = (c.steps as Array<{ tps: number; ms: number }>).at(-1)!;
    expect(row.tps).toBe(54.7);
    expect(row.ms).toBe(Math.round((438 / 54.7) * 1000));
  });

  test('an engine figure that comes before the step\'s end is taken at the end', () => {
    const c = fresh();
    expect(noteEngineFigure(c, 'm3', 33.1)).toBe(false);
    applyEvent(c, event('session.step.started', 1_000, {
      assistantMessageID: 'm3',
      started: 1_000,
      model: { id: 'qwen', providerID: 'splash' },
    }));
    applyEvent(c, event('session.step.ended', 9_000, {
      assistantMessageID: 'm3',
      tokens: { input: 100, output: 100, reasoning: 0, cache: { read: 0, write: 0 } },
      cost: 0,
    }));
    expect((c.steps as Array<{ tps: number }>).at(-1)?.tps).toBe(33.1);
  });
});

// A step as OpenCode reports it when a tool call is written out of sight: the
// first token, a little thinking, silence, then the finished call.
const thinksThenWrites = (c: ReturnType<typeof fresh>, id: string, at: number, { think = 2_000, silent = 8_000, chars = 200, tokens = 500 } = {}) => {
  const m = { assistantMessageID: id };
  applyEvent(c, event('session.step.started', at, { ...m, started: at, model: { id: 'astra', providerID: 'openai' } }));
  applyEvent(c, event('session.step.first-token', at + 1_000, m));
  applyEvent(c, event('session.reasoning.started', at + 1_000, { ...m, ordinal: 0 }));
  for (let i = 0; i < 10; i++) applyEvent(c, event('session.reasoning.delta', at + 1_000 + i * think / 10, { ...m, ordinal: 0, delta: 'x'.repeat(chars / 10) }));
  applyEvent(c, event('session.reasoning.ended', at + 1_000 + think, { ...m, ordinal: 0 }));
  const end = at + 1_000 + think + silent;
  return () => {
    applyEvent(c, event('session.step.streamed', end, m));
    applyEvent(c, event('session.step.ended', end + 50, { ...m, tokens: { input: 9, output: tokens, reasoning: 0, cache: { read: 0, write: 0 } } }));
  };
};
const live = (c: ReturnType<typeof fresh>, at: number) => { tick(c, at); return snapshot(c, at, [c]).live; };

describe('a model writing out of sight is working, not stopped', () => {
  test('the silence is counted from the last word, and ends with the stream', () => {
    const c = fresh();
    const finish = thinksThenWrites(c, 'm1', 10_000);
    // Parts follow each other closely: a short gap is not a silence.
    expect(live(c, 13_400).silentSince).toBeNull();
    expect(live(c, 18_000)).toMatchObject({ silentSince: 13_000, tps: 0, writing: true, thinkingSince: null });
    finish();
    expect(live(c, 21_200).silentSince).toBeNull();
  });

  test('a first token with nothing to show counts too', () => {
    const c = fresh();
    const m = { assistantMessageID: 'm1' };
    applyEvent(c, event('session.step.started', 1_000, { ...m, started: 1_000, model: { id: 'astra', providerID: 'openai' } }));
    applyEvent(c, event('session.step.first-token', 3_000, m));
    expect(live(c, 6_000)).toMatchObject({ silentSince: 3_000, ttftMs: 2_000 });
    applyEvent(c, event('session.text.started', 7_000, m));
    expect(live(c, 9_000).silentSince).toBeNull();
  });

  test('a local engine that reports its speed is never silent', () => {
    const c = fresh();
    thinksThenWrites(c, 'm1', 10_000);
    Object.assign(c.stream ?? {}, { engineRate: 47 });
    expect(live(c, 18_000)).toMatchObject({ tps: 47, silentSince: null });
  });

  test('a tool that runs inside the step is not part of the silence', () => {
    const c = fresh();
    thinksThenWrites(c, 'm1', 10_000);
    applyEvent(c, event('session.tool.called', 15_000, { assistantMessageID: 'm1', id: 'call' }));
    applyEvent(c, event('session.tool.success', 19_000, { assistantMessageID: 'm1', id: 'call' }));
    expect(live(c, 20_000).silentSince).toBe(19_000);
  });
});

describe('a cloud step reads the same live and from history', () => {
  test('a tool call written out of sight is in the time, so 500 tokens over 10 s is 50 tok/s', () => {
    const c = fresh();
    thinksThenWrites(c, 'm1', 10_000)();
    expect(c.lastStep).toMatchObject({ tps: 50, ms: 10_000, ttftMs: 1_000 });
  });

  test('the record of a step that thought for 1.6 s and wrote for 56 s: 50 tok/s, not 1,861', async () => {
    const c = fresh();
    const at = 1_000_000;
    await loadHistory(c, async () => ({ data: [{
      id: 'm1', type: 'assistant', model: { id: 'astra', providerID: 'openai' }, cost: 0,
      tokens: { input: 10, output: 2_901, reasoning: 0, cache: { read: 0, write: 0 } },
      time: { created: at, firstToken: at + 1_800, streamed: at + 1_800 + 57_953 },
      content: [
        { type: 'reasoning', text: 'x'.repeat(90), time: { created: at + 1_800, completed: at + 1_800 + 1_559 } },
        { type: 'tool', id: 'call', state: { input: { patch: 'y'.repeat(10_483) } }, time: { created: at + 59_750, ran: at + 59_751 } },
      ],
    }] }));
    expect(c.steps[0]).toMatchObject({ tps: 50.1, ms: 57_953, ttftMs: 1_800 });
  });

  test('a record with no first-token time starts at its first visible part', async () => {
    const c = fresh();
    await loadHistory(c, async () => ({ data: [{
      id: 'm1', type: 'assistant', model: { id: 'astra', providerID: 'openai' }, cost: 0,
      tokens: { input: 10, output: 500, reasoning: 0, cache: { read: 0, write: 0 } },
      time: { created: 1_000, streamed: 13_000 },
      content: [{ type: 'reasoning', text: 'x', time: { created: 3_000, completed: 4_000 } }],
    }] }));
    expect(c.steps[0]).toMatchObject({ tps: 50, ms: 10_000, ttftMs: 2_000 });
  });
});

test('summarised thinking reads at the speed its model was measured at', () => {
  const c = fresh();
  // 200 characters stood for 2 s of a 50 tok/s step: half a token each.
  thinksThenWrites(c, 'm1', 10_000)();
  thinksThenWrites(c, 'm2', 40_000);
  expect(live(c, 43_000).tps).toBeCloseTo(50, 0);
  // Another chat on the same model starts out knowing it.
  const other = createCollector(SESSION, c.pace);
  thinksThenWrites(other, 'm1', 70_000);
  expect(live(other, 73_000).tps).toBeCloseTo(50, 0);
});

test('older history cannot retrain a model or mix thought and answer text', async () => {
  const c = fresh(), model = { id: 'astra', providerID: 'openai' };
  const message = {
    type: 'assistant', id: 'recent', model, tokens: { output: 500 },
    time: { created: 10_000, firstToken: 12_000, streamed: 22_000 },
    content: [
      { type: 'reasoning', text: 'x'.repeat(100), time: { created: 12_000, completed: 14_000 } },
      { type: 'text', text: 'x'.repeat(1600), time: { created: 14_000, completed: 22_000 } },
    ],
  };
  await loadHistory(c, async () => ({ data: [message] }));
  const other = createCollector('other', c.pace);
  await loadHistory(other, async () => ({ data: [{
    ...message, id: 'older', tokens: { output: 1_500 },
    time: { created: 1_000, firstToken: 2_000, streamed: 8_000 }, content: [],
  }] }));
  const m = { assistantMessageID: 'new' };
  applyEvent(c, event('session.step.started', 30_000, { ...m, model }));
  applyEvent(c, event('session.reasoning.delta', 31_000, { ...m, delta: 'x'.repeat(100) }));
  expect(live(c, 33_000).tps).toBe(50);
  applyEvent(c, event('session.reasoning.ended', 33_000, m));
  expect(live(c, 33_700).silentSince).toBe(33_000);
  applyEvent(c, event('session.text.delta', 34_000, { ...m, delta: 'x'.repeat(200) }));
  expect(live(c, 35_000)).toMatchObject({ tps: 50, estimated: true, silentSince: null });
});

test('a step starts with clean samples, including when the model changes', () => {
  const c = fresh();
  thinksThenWrites(c, 'fast', 10_000, { silent: 0 })();
  applyEvent(c, event('session.step.started', 13_100, {
    assistantMessageID: 'slow', model: { id: 'other', providerID: 'other' },
  }));
  expect(live(c, 13_400).tps).toBe(0);
  expect(snapshot(c, 13_400).rates.top).toBeNull();
  applyEvent(c, event('session.text.delta', 13_500, { assistantMessageID: 'slow', delta: 'answer' }));
  expect(live(c, 13_800).tps).toBeLessThan(5);
  applyEvent(c, event('session.step.streamed', 14_000, { assistantMessageID: 'slow' }));
  expect(live(c, 14_200)).toMatchObject({ tps: 0, silentSince: null });
});

test('a sustained speed change reaches the estimate and the finished rate stays uncapped', () => {
  const c = fresh();
  thinksThenWrites(c, 'initial', 10_000)();
  for (let i = 1; i <= 5; i++) {
    const at = 10_000 + i * 20_000;
    const finish = thinksThenWrites(c, `fast${i}`, at, { chars: 400, tokens: 1000 });
    const estimate = live(c, at + 3000).tps;
    if (i === 1) expect(estimate).toBe(62.5);
    if (i === 5) expect(estimate).toBeGreaterThan(90);
    finish();
    expect(c.lastStep).toMatchObject({ tps: 100 });
  }
});

test('a subagent uses its own scale, silent period and first-token delay', () => {
  const c = fresh(), parent = createCollector('parent');
  thinksThenWrites(c, 'one', 10_000)();
  thinksThenWrites(c, 'two', 30_000);
  tick(parent, 35_000, [parent, c]);
  const reading = snapshot(parent, 35_000, [parent, c]);
  expect(reading.live).toMatchObject({ tps: 0, subagent: true, ttftMs: 1000, silentSince: 33_000 });
  expect(reading.rates.top).toBe(50);
});

test('overlapping tools count once when the stream end is missing', () => {
  const c = fresh(), m = { assistantMessageID: 'one' };
  applyEvent(c, event('session.step.started', 1_000, m));
  applyEvent(c, event('session.step.first-token', 2_000, m));
  applyEvent(c, event('session.tool.called', 4_000, { ...m, id: 'one' }));
  applyEvent(c, event('session.tool.called', 5_000, { ...m, id: 'two' }));
  applyEvent(c, event('session.tool.success', 6_000, { ...m, id: 'one' }));
  applyEvent(c, event('session.tool.success', 8_000, { ...m, id: 'two' }));
  applyEvent(c, event('session.step.ended', 9_000, { ...m, tokens: { output: 150 } }));
  expect(c.lastStep).toMatchObject({ ms: 3_000, tps: 50 });
});

test('history refresh keeps the engine reading and the active model', async () => {
  const c = fresh();
  noteEngineFigure(c, 'local', 40);
  applyEvent(c, event('session.step.started', 20_000, {
    assistantMessageID: 'now', model: { providerID: 'openai', id: 'astra' },
  }));
  await loadHistory(c, async () => ({ data: [{
    id: 'local', type: 'assistant', tokens: { output: 100 },
    model: { id: 'local', providerID: 'splash' }, time: { created: 1_000, streamed: 6_000 },
  }] }));
  expect(c.lastStep).toMatchObject({ tps: 40, ms: 2_500 });
  expect(c).toMatchObject({ model: 'astra' });
  expect(snapshot(c, 21_000).rates.top).toBeNull();
});

test('one freak step does not set the dial\'s scale', () => {
  const c = fresh();
  for (let i = 0; i < 20; i++) thinksThenWrites(c, `m${i}`, 20_000 * (i + 1), { tokens: i === 7 ? 9_000 : 500 + i })();
  const { rates } = snapshot(c, 500_000, [c]);
  expect(rates.peak).toBe(900);
  expect(rates.top).toBeLessThan(52);
});

describe('the snapshot without a tool or compaction', () => {
  test('nothing is doing when nothing runs', () => {
    expect(snapshot(fresh(), 5_000, [fresh()]).doing).toBeNull();
  });
});

describe('live calibration stays honest', () => {
  test('a tool whose input never streamed does not inflate the learned ratio', () => {
    const c = fresh();
    applyEvent(c, event('session.step.started', 1_000, {
      assistantMessageID: 'm1',
      started: 1_000,
      model: { id: 'gpt', providerID: 'openai' },
    }));
    // The call runs, but no input delta or ended event ever arrives: the chars
    // behind its argument were never counted.
    applyEvent(c, event('session.tool.called', 2_000, { id: 'call_1' }));
    applyEvent(c, event('session.step.ended', 9_000, {
      assistantMessageID: 'm1',
      tokens: { input: 100, output: 500, reasoning: 0, cache: { read: 0, write: 0 } },
      cost: 0,
    }));
    // Calibration is skipped, so the ratio stays at its default instead of
    // climbing toward 500 tokens over a handful of visible chars.
    expect(c.charsPerToken).toBeCloseTo(0.28, 5);
  });

  test('reasoning text is split out of output when the provider reports none', () => {
    const c = fresh();
    applyEvent(c, event('session.step.started', 1_000, {
      assistantMessageID: 'm1',
      started: 1_000,
      model: { id: 'qwen4-35b-a3b', providerID: 'basalt' },
    }));
    // 400 chars of reasoning and 100 chars of answer streamed.
    applyEvent(c, event('session.reasoning.delta', 1_100, { assistantMessageID: 'm1', delta: 'r'.repeat(400) }));
    applyEvent(c, event('session.text.delta', 1_200, { assistantMessageID: 'm1', delta: 'a'.repeat(100) }));
    // The provider folds the reasoning into output and reports reasoning: 0.
    applyEvent(c, event('session.step.ended', 9_000, {
      assistantMessageID: 'm1',
      tokens: { input: 100, output: 100, reasoning: 0, cache: { read: 0, write: 0 } },
      cost: 0,
    }));
    const answer = snapshot(c, 9_500, [c]);
    // 80 of the 100 output tokens were reasoning; the total is conserved.
    expect(answer.totals.reasoning).toBe(80);
    expect(answer.totals.output).toBe(20);
    expect(answer.totals.output + answer.totals.reasoning).toBe(100);
  });
});
