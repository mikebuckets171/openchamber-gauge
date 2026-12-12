import { connectHost, HostRequestError } from '@openchamber/sdk';
import { applyHostReady } from '@openchamber/sdk/ui';
import { mountFace } from '../../shared/face.js';
import { nextReadingDelay } from '../../shared/readings.js';

const host = connectHost();
const root = document.querySelector('#root');
const face = mountFace(root, { totals: true, onWindow: refresh });
let session = null;
let model = '';
let generation = 0;
let timer;
let failures = 0;
let lastHeight = 0;
let started = false;
let emptyNotice = 'Open a chat to read its usage.';

// Observe the content, never the enclosing iframe: the host follows every
// intermediate height as the three rows slide out, including on touch screens.
new ResizeObserver(([entry]) => {
  // At zero width text wraps a letter at a time. Wait for the host to show
  // the strip again before sending it a height.
  if (!entry.contentRect.width) return;
  const height = Math.max(24, Math.ceil(entry.contentRect.height) + 2);
  if (!started || height === lastHeight) return;
  lastHeight = height;
  void host.setHeight(height).catch(() => { if (height === lastHeight) lastHeight = 0; });
}).observe(root);

async function poll(version) {
  if (version !== generation || !session || document.hidden) return;
  let delay;
  try {
    const result = await host.serviceRequest({ method: 'GET', path: '/state',
      query: { session, model, surface: 'status', window: String(face.seconds) } });
    if (version !== generation) return;
    const state = JSON.parse(result.body);
    if (!state.ok) throw new Error(state.error || 'Gauge cannot read this session.');
    face.render(state);
    failures = 0;
    delay = nextReadingDelay(state);
  } catch (error) {
    if (version !== generation) return;
    failures++;
    delay = Math.min(5000, 500 * 2 ** failures);
    const permission = error instanceof HostRequestError && ['NO_SERVICE', 'NOT_GRANTED', 'DISABLED'].includes(error.code);
    face.render(null, permission ? 'Allow the local service in Settings → Extensions.' : error.message || 'Gauge could not read this session.');
  }
  if (version === generation) timer = setTimeout(() => void poll(version), delay);
}

function refresh() {
  clearTimeout(timer);
  void poll(++generation);
}

function select(next) {
  const id = next?.id ?? null;
  const selected = typeof next?.model === 'string' ? next.model : '';
  if (session === id && selected === model && started) return;
  if (!started || session !== id) {
    face.reset();
    failures = 0;
  }
  started = true;
  session = id;
  model = selected;
  if (!id) face.render(null, emptyNotice);
  refresh();
}

host.onReady(ctx => {
  applyHostReady(ctx, document.documentElement);
  face.configure(ctx);
  emptyNotice = root.lang === 'zh' ? '打开会话以查看用量。' : 'Open a chat to read its usage.';
  select(ctx.session);
});
host.onSession(select);
document.addEventListener('visibilitychange', refresh);
