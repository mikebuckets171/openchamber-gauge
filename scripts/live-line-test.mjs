// The Work Status line and bar: the prompt reading counts only the uncached
// work, and the words name the tool or compaction running now with its elapsed
// time. These are the same functions the page draws with.
import assert from 'node:assert/strict';
import { doingWords, promptProgress } from '../shared/live-line.js';
import { FACE_COPY } from '../shared/face-copy.js';

const close = (actual, expected, digits = 6) =>
  assert.ok(Math.abs(actual - expected) < 10 ** -digits, `expected ${expected}, got ${actual}`);

// llama.cpp's own fraction: (processed − cache) / (total − cache). The worked
// example from the research: 22,668 tokens, 3,520 from the cache.
const prompt = { total: 22668, cache: 3520, processed: 9000, timeMs: 5000 };

{
  const { share, leftMs } = promptProgress(prompt);
  // 5,480 of the 19,148 uncached tokens are read.
  close(share, 5480 / 19148);
  // 13,668 tokens left at 5,480 tokens in 5 s: 12,470 ms. The old formula, over
  // all 22,668 tokens, said 7,593 ms, about 39% short.
  close(leftMs, (13668 * 5000) / 5480, 3);
  assert.ok(leftMs > 7593 * 1.5);
}

{
  // The bar starts at 0 for the uncached work, not at the cache share (15.5% here).
  const start = promptProgress({ total: 22668, cache: 3520, processed: 3520, timeMs: 0 });
  assert.equal(start.share, 0);
  assert.equal(start.leftMs, null);
  // A prompt with no uncached token read yet, and processed below the cache, stays at 0.
  assert.equal(promptProgress({ total: 22668, cache: 3520, processed: 1000, timeMs: 400 }).share, 0);
}

{
  // No time yet, no rate, no time left.
  const { share, leftMs } = promptProgress({ total: 22668, cache: 3520, processed: 9000, timeMs: 0 });
  close(share, 5480 / 19148);
  assert.equal(leftMs, null);
  // Finished: nothing left.
  assert.deepEqual(promptProgress({ total: 22668, cache: 3520, processed: 22668, timeMs: 17000 }), { share: 1, leftMs: null });
  // Everything came from the cache: nothing to read.
  assert.deepEqual(promptProgress({ total: 500, cache: 500, processed: 500, timeMs: 10 }), { share: 1, leftMs: null });
  // A missing reading reads as nothing, not NaN.
  const empty = promptProgress({});
  assert.deepEqual(empty, { share: 1, leftMs: null });
}

const en = FACE_COPY.en;
const zh = FACE_COPY.zh;
{
  assert.equal(doingWords({ kind: 'tool', name: 'shell', ms: 12_000 }, en), 'Running shell · 12s');
  assert.equal(doingWords({ kind: 'compaction', ms: 40_000 }, en), 'Compacting · 40s');
  assert.equal(doingWords({ kind: 'compaction', ms: 63_000 }, en), 'Compacting · 1m 03s');
  // Under a second there is no elapsed time to show yet.
  assert.equal(doingWords({ kind: 'compaction', ms: 400 }, en), 'Compacting');
  // A call whose name never arrived is still shown as running.
  assert.equal(doingWords({ kind: 'tool', name: null, ms: 3_000 }, en), 'running tool · 3s');
  // A long name is cut to one line.
  const long = doingWords({ kind: 'tool', name: 'mcp_server_with_a_very_long_tool_name', ms: 5_000 }, en);
  assert.equal(long, 'Running mcp_server_with_a_very_… · 5s');
  assert.equal(doingWords(null, en), null);
  assert.equal(doingWords({ kind: 'other', ms: 1_000 }, en), null);
  // Chinese keeps the same shape.
  assert.equal(doingWords({ kind: 'compaction', ms: 40_000 }, zh), '正在整理上下文 · 40s');
}

console.log('live-line: ok (prompt share and time left on uncached work; tool and compaction words)');
