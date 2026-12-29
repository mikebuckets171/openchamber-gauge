// The same eight usage counters lead both the Work Status strip and the rail.
import { el } from './dom.js';
import { compact, percent, seconds } from './summary.js';
import css from './cells.css' with { type: 'text' };

export const CELLS = [
  { key: 'input', label: 'In', share: 'prompt', detail: 'Fresh input / prompt', hint: 'prompt tokens OpenCode had to send fresh, subagents included' },
  { key: 'output', label: 'Out', share: 'generated', detail: 'Answers / total out', hint: 'tokens written in the answers, subagents included' },
  { key: 'reasoning', label: 'Think', share: 'generated', detail: 'Thinking / total out', hint: 'reasoning tokens, billed as output' },
  { key: 'generated', label: 'Total out', hint: 'output + thinking: every token the models generated, subagents included' },
  { key: 'cacheRead', label: 'Cache', detail: 'Cache writes', hint: 'prompt tokens served from the cache instead of being sent again' },
  { key: 'cacheHitRate', label: 'Cache hit', hint: 'share of the prompt that came from the cache' },
  { key: 'ttft', label: 'TTFT', hint: 'time from a step starting to its first streamed token', top: true },
  {
    key: 'consumed',
    label: 'Consumed',
    hint: 'every token the models processed in this session and its subagents: prompt (fresh + cached) plus generated',
    top: true,
  },
];

/** The dot inside the header: what the session is doing, in one word. */
const DOT_STATE = {
  streaming: 'streaming',
  tool: 'tool',
  'waiting-permission': 'waiting',
  'waiting-question': 'waiting',
  failed: 'error',
  idle: 'idle',
};

export const dotState = (status) => DOT_STATE[status] ?? 'idle';

/** Build the grid once; `paintCells` fills it on every answer. */
export function mountCells(grid, details) {
  // Work Status uses a shadow root; the rail's grid is in the frame document.
  const root = grid.getRootNode();
  (root.head ?? root).append(el('style', '', css));
  const nodes = new Map();
  grid.textContent = '';
  for (const cell of CELLS) {
    const wrap = el('div', ['cell', cell.top ? 'cell-top' : ''].filter(Boolean).join(' '));
    const label = el('span', 'cell-label', cell.label);
    const value = el('span', 'cell-value', '0');
    const share = el('i', 'cell-share', '');
    if (cell.detail) {
      const row = el('div', 'cell breakdown');
      row.append(el('span', 'cell-label', cell.detail), share);
      details.append(row);
    }
    wrap.append(label, value);
    wrap.title = cell.hint;
    grid.append(wrap);
    nodes.set(cell.key, { value, share });
  }
  return nodes;
}

const lastRead = new WeakMap();
/** Fill the grid; with `move`, a figure that changed settles in from just below. */
export function paintCells(nodes, data, move = false) {
  paint(nodes, data);
  for (const { value } of nodes.values()) {
    const next = value.textContent;
    if (move && lastRead.has(value) && lastRead.get(value) !== next) {
      value.animate([{ opacity: .45, transform: 'translateY(.3em)' }, { opacity: 1, transform: 'none' }],
        { duration: 520, easing: 'cubic-bezier(.16, 1, .3, 1)' });
    }
    lastRead.set(value, next);
  }
}

function paint(nodes, data) {
  const totals = data.totals ?? {};
  const prompt = totals.prompt || 0;
  const generated = totals.generated || 0;
  for (const cell of CELLS) {
    const node = nodes.get(cell.key);
    if (!node) continue;
    if (!data.totals) {
      node.value.firstChild.textContent = '—';
      node.share.textContent = '';
      continue;
    }
    const raw = totals[cell.key] ?? 0;
    if (cell.key === 'ttft') {
      node.value.firstChild.textContent = data.live?.ttftMs > 0 ? seconds(data.live.ttftMs) : '—';
      node.share.textContent = '';
      continue;
    }
    if (cell.key === 'cacheHitRate') {
      node.value.firstChild.textContent = prompt > 0 ? percent(raw, 0) : '—';
      node.share.textContent = '';
      continue;
    }
    node.value.firstChild.textContent = compact(raw);
    if (cell.key === 'cacheRead') {
      node.share.textContent = totals.cacheWrite > 0 ? compact(totals.cacheWrite) : '';
      continue;
    }
    const base = cell.share === 'prompt' ? prompt : cell.share === 'generated' ? generated : 0;
    node.share.textContent = base > 0 ? percent(raw / base, 1) : '';
  }
}
