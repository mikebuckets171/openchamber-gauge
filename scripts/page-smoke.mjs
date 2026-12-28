// Drive the shipped bundles through the SDK bridge at desktop and touch sizes.
import assert from 'node:assert/strict';
import { chromium, webkit } from 'playwright-core';
import { example, startPreview } from './mount-preview.mjs';

const { url, server } = await startPreview();
const browser = process.env.GAUGE_TEST_BROWSER === 'webkit'
  ? await webkit.launch({ headless: true })
  : await chromium.launch({ channel: 'chrome', headless: true, args: ['--mute-audio'] });
const errors = [];

async function checkStableHeight(subagent) {
  const page = await browser.newPage({ viewport: { width: 900, height: 850 }, reducedMotion: 'reduce' });
  page.setDefaultTimeout(5000);
  page.on('pageerror', error => errors.push(error.message));
  const parentEnd = Date.now() - 3000;
  let failedPoll = false, end = 0;
  try {
    await page.route('**/sample?**', route => {
      if (failedPoll) return route.fulfill({ json: { ok: false, error: 'Temporary outage' } });
      const state = example(end ? 'done' : 'write', Date.now(), end || parentEnd);
      // The parent receipt is already present during its child's last step.
      // A failed turn with no output still has the previous reply's receipt.
      state.gauge.lastTurn.endedAt = subagent ? parentEnd : parentEnd - 60_000;
      if (subagent && !end) {
        state.turn.active = false;
        state.live.subagent = true;
      }
      if (!subagent && end) state.status = 'failed';
      return route.fulfill({ json: state });
    });
    await page.goto(url);
    const strip = page.frameLocator('#status');
    await strip.locator('.state').filter({ hasText: /writing/i }).waitFor();
    // The guest paints first. The host applies its ResizeObserver message
    // asynchronously, so establish the working height before failing a poll.
    await page.waitForFunction(() => {
      const win = document.querySelector('#status').contentWindow;
      return win.innerHeight === Math.ceil(win.document.querySelector('#root').getBoundingClientRect().height) + 2;
    });
    const root = strip.locator('.strip');
    const height = await root.evaluate(() => innerHeight);
    assert.equal(await strip.locator('.cell-value:visible').count(), 8);
    if (!subagent) {
      failedPoll = true;
      await strip.locator('.state').filter({ hasText: 'Temporary outage' }).waitFor();
      assert.deepEqual(await root.evaluate(el => [innerHeight, Math.ceil(el.getBoundingClientRect().height) + 2]), [height, height]);
      assert.equal(await strip.locator('.cell-value:visible').count(), 8);
      assert.equal(await strip.locator('.value').innerText(), '—');
      failedPoll = false;
      await strip.locator('.state').filter({ hasText: /writing/i }).waitFor();
    }
    end = Date.now();
    await strip.locator('.state').filter({ hasText: subagent ? /48s, 1\.3k tokens/ : /last turn failed/i }).waitFor();
    const heights = await root.evaluate(el => new Promise(resolve => {
      const heights = new Set([innerHeight]);
      const observer = new ResizeObserver(() => heights.add(innerHeight));
      observer.observe(el);
      setTimeout(() => { observer.disconnect(); resolve([...heights, innerHeight]); }, 8500);
    }));
    assert.deepEqual(heights, [height, height], 'no idle shrink after eight seconds');
    assert.equal(await strip.locator('.cell-value:visible').count(), 8);
  } finally {
    await page.close();
  }
}

try {
  await Promise.all([checkStableHeight(false), checkStableHeight(true)]);
  console.log('PASS stable height across a missed poll, failure and final subagent, including 8.5 s at rest');
  for (const phone of [false, true]) {
    const page = await browser.newPage({ viewport: { width: phone ? 320 : 900, height: 850 },
      hasTouch: phone, reducedMotion: phone ? 'reduce' : 'no-preference' });
    page.setDefaultTimeout(7000);
    page.on('pageerror', error => errors.push(error.message));
    await page.addInitScript(() => {
      const probe = window.gaugeMotionProbe = { handoffs: 0, receipts: 0, readings: 0 };
      window.addEventListener('message', event => {
        if (!probe.refuse || event.data?.type !== 'open-session') return;
        event.stopImmediatePropagation();
        probe.refuse = false;
        event.source.postMessage({channel:'openchamber.sdk',v:1,type:'result',id:event.data.id,
          ok:false,code:'NOT_GRANTED',error:'Not granted'}, '*');
      }, true);
      const animate = Element.prototype.animate;
      Element.prototype.animate = function (...args) {
        if (this.matches('.state, .notice')) probe.handoffs++;
        if (this.matches('.segs')) probe.receipts++;
        if (this.matches('.previous')) probe.departed = this.dataset.number;
        return animate.apply(this, args);
      };
      window.addEventListener('message', event => {
        if (event.data?.type === 'ready') probe.ready = event.data;
        if (event.data?.type === 'result' && event.data.payload?.body) {
          probe.readings++;
          probe.seriesLength = JSON.parse(event.data.payload.body).series?.v?.length;
        }
      });
    });
    await page.goto(url);
    const status = page.frameLocator('#status'), rail = page.frameLocator('#panel');
    const frames = await Promise.all(['#status', '#panel'].map(async id => (await page.locator(id).elementHandle()).contentFrame()));
    const [statusFrame, railFrame] = frames;
    const fact = (view, key) => view.locator(`[data-fact="${key}"]`);
    const pick = name => page.getByRole('button', { name, exact: true }).click();
    const selectSession = session => page.evaluate(value => {
      for (const iframe of document.querySelectorAll('iframe')) iframe.contentWindow.postMessage({
        channel: 'openchamber.sdk', v: 1, type: 'session', payload: { session: value },
      }, '*');
    }, session);

    for (const view of [status, rail]) {
      await view.getByText(/reading prompt/).first().waitFor();
      // Reading a prompt, the headline is the dial's own figure.
      assert.equal(await view.locator('.value').innerText(), '62');
      assert.equal(await view.locator('.unit').innerText(), '%');
      assert.equal(await view.locator('.hero').getAttribute('aria-expanded'), 'false');
      // A single responsive dial with its number and unit inside the rim.
      const dialBounds = await view.locator('canvas.dial').evaluate(el => {
        const box = el.getBoundingClientRect();
        return { width: box.width, height: box.height, backing: el.width / devicePixelRatio };
      });
      assert.equal(dialBounds.backing, 280);
      assert.ok(dialBounds.width <= 289 && dialBounds.width > (phone ? 185 : 220));
      assert.ok(Math.abs(dialBounds.height - dialBounds.width * 178 / 280) < 1);
      assert.equal(await view.locator('.sparkrow').isVisible(), false);
      assert.equal(await view.locator('.totals-grid .cell-value:visible').count(), 8);
      assert.equal(await view.locator('body').evaluate(el => el.ownerDocument.URL), 'about:srcdoc');
      assert.equal(await view.locator('html').evaluate(el => el.scrollWidth <= el.clientWidth + 1), true);
      assert.equal(await fact(view, 'reply').getByRole('button').count(), 0);
      const size = await view.locator('.value').evaluate(el => parseFloat(getComputedStyle(el).fontSize));
      assert.ok(Math.abs(size - dialBounds.width * .23) < 1);
      assert.ok(await view.locator('.totals-grid').evaluate(el => {
        const items = [...el.children];
        const positions = items.map(cell => cell.getBoundingClientRect());
        return new Set(positions.map(p => p.y)).size === 2 &&
          positions.every((p, i) => p.width > 50 && Math.abs(p.x - positions[i % 4].x) < 1 &&
            items[i].scrollWidth <= items[i].clientWidth + 1);
      }), 'eight aligned counters in two rows');
      assert.equal(await view.locator('.hero').evaluate(el => getComputedStyle(el).backgroundColor), 'rgba(0, 0, 0, 0)');
      assert.equal(await view.locator('body').evaluate(() => window.gaugeMotionProbe.handoffs), 0);
      assert.equal(await view.getByRole('group', { name: 'Session totals' }).count(), 1);
    }
    await rail.locator('.live[open] [data-role="live-line"]').waitFor();
    const bars = rail.locator('.steps[open] [data-bar="step"]');
    assert.equal(await bars.count(), 14);
    assert.ok(await bars.last().locator('[data-segment]').count() > 1);
    assert.equal(await rail.locator('.cost').evaluate(el => el.open), true);
    assert.equal(await rail.locator('.session-details').evaluate(el => el.open), false);
    assert.match(await rail.locator('.session-count').innerText(), /tokens · \d+% cached/);
    assert.equal(await rail.locator('.foot-clock, .cost-model').count(), 0);
    await statusFrame.waitForFunction(() => Math.abs(innerHeight - Math.ceil(document.querySelector('#root').offsetHeight) - 2) <= 1);
    const initialHeight = await statusFrame.evaluate(() => innerHeight);
    assert.ok(initialHeight > 200 && initialHeight < 270, `status height ${initialHeight}`);
    const gridTop = await status.locator('.totals-grid').evaluate(el => el.getBoundingClientRect().top);
    const origin = await status.locator('.value').boundingBox();
    await rail.locator('.session-details > summary').click();
    await status.locator('.hero').focus();
    await page.keyboard.press('Enter');
    for (const view of [status, rail]) {
      const grid = view.getByRole('group', { name: 'Session totals' });
      await grid.locator('.cell-label').last().waitFor();
      assert.deepEqual(await grid.locator('.cell-label:visible').allTextContents(),
        ['In', 'Out', 'Think', 'Total out', 'Cache', 'Cache hit', 'TTFT', 'Consumed']);
      assert.equal(await grid.evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length), 4);
    }
    assert.deepEqual(await status.locator('.totals-grid .cell-value').allTextContents(),
      await rail.locator('.totals-grid .cell-value').allTextContents());
    assert.equal(await status.locator('.totals-grid').evaluate(el => el.getBoundingClientRect().top), gridTop);
    await status.locator('.sparkrow:not([disabled])').waitFor();
    assert.equal(await status.locator('.win').innerText(), '30s');
    await status.getByRole('button', { name: /Took 48s/ }).click();
    await status.getByText('5.4s reading · 3.6s waiting · 29s writing · 10s tools').waitFor();
    assert.equal(await status.getByText('Engine speed', { exact: true }).isVisible(), false);
    await statusFrame.waitForFunction(h => innerHeight > h + 80 && document.body.scrollHeight <= innerHeight + 1, initialHeight);
    await fact(status, 'model').getByRole('button').click();
    await status.locator('.price-line').filter({ hasText: /At list price.*≥ .*billed/ }).waitFor();
    assert.equal(await fact(status, 'reply').locator('button').getAttribute('aria-expanded'), 'false');
    await fact(status, 'memory').getByRole('button').click();
    await status.getByText('48.0 GiB', { exact: true }).waitFor();
    assert.equal(await fact(status, 'model').locator('button').getAttribute('aria-expanded'), 'false');
    if (phone) {
      assert.ok((await status.locator('.hero').boundingBox()).height >= 44);
      assert.ok((await fact(status, 'memory').locator('button').boundingBox()).height >= 44);
      // Reduce Motion: nothing eases, the digits land in their final colour.
      assert.equal(await status.locator('.value').evaluate(el => getComputedStyle(el).transitionDuration), '0s');
    } else {
      // The rows enter one after another, sixty milliseconds apart.
      assert.equal(await status.locator('[data-fact="memory"]').evaluate(el => getComputedStyle(el).animationDelay), '0.12s');
    }
    // D1: a reading with no engine progress counts its own seconds, never a
    // made-up percentage, and never falls back to the last step's speed. Under
    // motion the needle breathes with the reading band — at most 5° off zero —
    // and Reduce Motion parks it at rest.
    await pick('Read (no %)');
    for (const view of [status, rail]) {
      await view.locator('.state').filter({hasText:/^reading prompt$/}).waitFor();
      assert.equal(await view.locator('.unit').innerText(), 'seconds');
      assert.match(await view.locator('.value').innerText(), /^\d+$/);
      assert.equal(/last step/i.test(await view.locator('.state').innerText()), false);
      const dial = await view.locator('canvas.dial').evaluate(async el => {
        // Let the answer land and the needle settle wherever this phase parks
        // it (the poll, the share easing and the spring take about a second and
        // a half), then watch one whole band pass: the breath lifts at most 4°
        // and eases back, once every cycle.
        await new Promise(done => setTimeout(done, 2200));
        const until = performance.now() + 2400;
        let min = Infinity, max = -Infinity, d = el.__gaugeDial();
        while (performance.now() < until) {
          d = el.__gaugeDial();
          if (d.phase === 'reading') { min = Math.min(min, d.pos); max = Math.max(max, d.pos); }
          await new Promise(done => requestAnimationFrame(done));
        }
        return { ...d, min, max };
      });
      assert.equal(dial.phase, 'reading');
      if (phone) {
        assert.ok(Math.abs(dial.pos) < .01, `needle parked at ${dial.pos}`);
        assert.ok(dial.max - dial.min < .005, `needle moved ${(dial.max - dial.min) * 208}° under Reduce Motion`);
      } else {
        assert.ok(dial.max <= 5 / 208 + .004, `the breath peaked at ${dial.max * 208}°`);
        assert.ok(dial.max - dial.min >= .01, `the needle never lifted (${(dial.max - dial.min) * 208}°)`);
      }
    }
    // D2: a tool counts its own seconds, in its own colour, not "0 tok/s".
    await pick('Run tool');
    for (const view of [status, rail]) {
      await view.getByText(/Running shell/).first().waitFor();
      assert.equal(await view.locator('.unit').innerText(), 'seconds');
      assert.equal(await view.locator('.value').innerText(), '12');
      assert.equal(await view.locator('.value').evaluate(el => el.classList.contains('stale')), false);
      assert.equal(await view.locator('.value').evaluate(el => el.getRootNode().querySelector('#root').dataset.phase), 'tool');
    }
    await pick('Compact');
    for (const view of [status, rail]) {
      await view.getByText(/Compacting/).first().waitFor();
      assert.equal(await view.locator('.unit').innerText(), 'seconds');
      assert.equal(await view.locator('.value').innerText(), '40');
    }
    // D3: at rest every digit is one glyph in its own window, with no ghost.
    await pick('Finish');
    await status.locator('.state').filter({hasText:'Last reply'}).waitFor();
    for (const view of [status, rail]) {
      const cells = await view.locator('.value').evaluate(async el => {
        const read = () => ({
          was: el.parentElement.querySelectorAll('[data-was], .previous').length,
          rolling: el.querySelectorAll('.roll').length,
          glyphs: el.querySelectorAll('.d .g').length,
          text: el.textContent,
        });
        const until = performance.now() + 3000;
        while (performance.now() < until) {
          const now = read();
          if (!now.was && !now.rolling) return now;
          await new Promise(done => setTimeout(done, 50));
        }
        return read();
      });
      assert.equal(cells.was, 0, 'no ghost glyph is left behind');
      assert.equal(cells.rolling, 0);
      assert.equal(cells.glyphs, cells.text.length);
    }
    // D4: the number never goes blank between a reading and the first rate.
    await pick('Read (%)');
    await status.getByText(/18k new tokens/).first().waitFor();
    const sampling = statusFrame.evaluate(async () => {
      const value = document.querySelector('#root').shadowRoot.querySelector('.value');
      let blank = 0, frames = 0, doubles = 0;
      const until = performance.now() + 1400;
      await new Promise(done => {
        const step = () => {
          frames += 1;
          const old = value.parentElement.querySelector('.previous');
          const incoming = Number(getComputedStyle(value).opacity);
          const outgoing = old ? Number(getComputedStyle(old).opacity) : 0;
          if (!value.textContent.trim() || incoming + outgoing < .9) blank += 1;
          if (incoming > .5 && outgoing > .5) doubles += 1;
          // D3: no cell may show two glyphs above half opacity at once.
          for (const cell of value.querySelectorAll('.d')) {
            const glyph = cell.querySelector('.g');
            const incoming = glyph ? Number(getComputedStyle(glyph).opacity) : 0;
            const outgoing = Number(getComputedStyle(cell, '::after').opacity);
            if (incoming > .5 && outgoing > .5) { doubles += 1; break; }
          }
          if (performance.now() < until) requestAnimationFrame(step); else done();
        };
        requestAnimationFrame(step);
      });
      return { blank, frames, doubles };
    });
    await pick('Write');
    const handoff = await sampling;
    assert.ok(handoff.frames > 20, `sampled ${handoff.frames} frames`);
    assert.equal(handoff.blank, 0, 'the headline never went blank');
    assert.equal(handoff.doubles, 0, 'no cell showed two glyphs at once');
    await pick('Write');
    await status.locator('.sparkrow:not([disabled])').waitFor();
    // Each frame polls on its own cadence.
    await rail.locator('.status-label').filter({hasText:'writing'}).waitFor();
    assert.equal(await rail.locator('.sparkrow').isVisible(), false);
    // One live speed while the turn is in flight: the numeric line names
    // itself as the previous reply, and the subline keeps its words but
    // carries no rate figure beside the hero's.
    await rail.locator('.last-rate').filter({hasText:'Last reply 45.9 tok/s avg'}).waitFor();
    assert.match(await rail.locator('.last-line').innerText(), /1\.3k tok$/);
    assert.ok(!(await rail.locator('.tps-sub').innerText()).includes('tok/s'),
      'the subline drops its number while writing');
    await statusFrame.waitForFunction(() => {
      const root = document.querySelector('#root').shadowRoot;
      // A prompt's percentage is also a number over ten, so wait for the unit too.
      return root.querySelector('.unit').textContent === 'tok/s' && Number(root.querySelector('.value').textContent) > 10;
    });
    const writingBox = await status.locator('.value').boundingBox();
    assert.ok(Math.abs(writingBox.x + writingBox.width / 2 - origin.x - origin.width / 2) < 1);
    const clock = status.locator('.sparkrow');
    const clockBounds = await clock.boundingBox();
    assert.ok(Math.abs(clockBounds.width - (await status.locator('.hero').boundingBox()).width) < 1);
    // The trace is drawn, not laid out: its canvas carries ink.
    assert.ok(await status.locator('canvas.trace').evaluate(el => {
      const data = el.getContext('2d').getImageData(0, 0, el.width, el.height).data;
      for (let i = 3; i < data.length; i += 4) if (data[i] > 0) return true;
      return false;
    }));
    if (!phone) {
      // S3: while writing, the headline's visible changes are held at least
      // 450 ms apart and the settled figure rests for most of the writing —
      // mid-roll digits are unreadable, and a figure that moves four times a
      // second never settles. Reduce Motion keeps plain instant updates.
      const cadence = await statusFrame.evaluate(async () => {
        const value = document.querySelector('#root').shadowRoot.querySelector('.value');
        const until = performance.now() + 3000;
        // Measure both cadence and legibility over complete readings. A
        // fixed window can include a final roll but none of its still time.
        let last = value.textContent, prevChange = null;
        const changes = [];
        let frames = 0, rolling = 0, span = 0, moving = 0;
        await new Promise(done => {
          const step = now => {
            if (value.textContent !== last) {
              if (prevChange !== null) {
                changes.push(now - prevChange);
                frames += span;
                rolling += moving;
              }
              span = moving = 0;
              prevChange = now;
              last = value.textContent;
            }
            span++;
            if (value.parentElement.querySelector('.roll, .previous')) moving++;
            if (performance.now() < until) requestAnimationFrame(step); else done();
          };
          requestAnimationFrame(step);
        });
        return { frames, rolling, changes };
      });
      assert.ok(cadence.frames > 60, `sampled ${cadence.frames} frames`);
      assert.ok(cadence.changes.length >= 3, `the headline changed ${cadence.changes.length} times in 3 s`);
      for (const gap of cadence.changes) {
        assert.ok(gap >= 450, `the headline changed after ${Math.round(gap)} ms`);
      }
      assert.ok(cadence.rolling / cadence.frames <= .4,
        `the figure rolled in ${cadence.rolling}/${cadence.frames} writing frames: ${JSON.stringify(cadence.changes)}`);
    }
    for (const label of ['5m', '1h', '30s']) {
      await clock.click();
      assert.equal(await clock.innerText(), label);
    }
    // A poll can move the curve and the progress value, never replay a handoff.
    for (const frame of frames) {
      const before = await frame.evaluate(() => ({
        readings: window.gaugeMotionProbe.readings,
        handoffs: window.gaugeMotionProbe.handoffs,
      }));
      // WebKit stops animation frames below the phone viewport; bridge replies still arrive there.
      await frame.waitForFunction(n => window.gaugeMotionProbe.readings >= n + 2, before.readings, { polling: 100 });
      assert.equal(await frame.evaluate(() => window.gaugeMotionProbe.handoffs), before.handoffs);
    }
    // D5: the lit arc ends at the needle, never past it.
    for (const frame of frames) {
      const d = await frame.evaluate(() => {
        const host = document.querySelector('#root').shadowRoot ? document.querySelector('#root') : document.querySelector('.gauge-face');
        return host.shadowRoot.querySelector('canvas.dial').__gaugeDial();
      });
      assert.equal(d.phase, 'writing');
      assert.ok(Math.abs(d.lit - d.pos) < 1 / 24, `lit ${d.lit} vs needle ${d.pos}`);
    }
    await pick('Run tool');
    // The big number counts the tool's seconds, so the words only name it.
    await status.locator('.state').filter({hasText:/^Running shell$/}).waitFor();
    await status.locator('.value').filter({ hasText: /^12$/ }).waitFor();
    await rail.locator('.status-label').filter({ hasText: 'Running shell' }).waitFor();
    // D6: a tool recolours only its own stretch; the writing before it stays blue.
    const segStops = await railFrame.evaluate(() =>
      [...document.querySelectorAll('#tm-live-seg stop')].map(stop => stop.getAttribute('stop-color')));
    assert.ok(segStops.includes('var(--g-tool)'), `tool stop: ${segStops}`);
    assert.ok(segStops.includes('var(--g-write)'), `write stop: ${segStops}`);
    // The receipt takes the place of the status. Nothing below it should move.
    await status.locator('.hero').click();
    await statusFrame.waitForFunction(() => document.querySelector('#root').shadowRoot
      .querySelector('.hero').getAttribute('aria-expanded') === 'false');
    await statusFrame.waitForFunction(h => innerHeight === h, initialHeight);
    await status.locator('.sparkrow').waitFor({ state: 'hidden' });
    const receiptsBefore = await Promise.all(frames.map(frame => frame.evaluate(() => window.gaugeMotionProbe.receipts)));
    const gridSampling = statusFrame.evaluate(async () => {
      const grid = document.querySelector('#root').shadowRoot.querySelector('.totals-grid');
      const tops = [];
      const until = performance.now() + 1800;
      await new Promise(done => {
        const step = () => {
          tops.push(grid.getBoundingClientRect().top);
          if (performance.now() < until) requestAnimationFrame(step); else done();
        };
        requestAnimationFrame(step);
      });
      let jump = 0;
      for (let i = 1; i < tops.length; i += 1) jump = Math.max(jump, Math.abs(tops[i] - tops[i - 1]));
      return { jump, frames: tops.length, moved: Math.abs(tops.at(-1) - tops[0]) };
    });
    await pick('Finish');
    const gridMove = await gridSampling;
    assert.ok(gridMove.frames > 20, `sampled ${gridMove.frames} frames`);
    assert.ok(gridMove.jump < 1 && gridMove.moved < 1, `the counter grid moved: ${JSON.stringify(gridMove)}`);
    await status.locator('.state').filter({hasText:'48s, 1.3k tokens'}).waitFor();
    await rail.locator('.value.stale').filter({hasText:'45.9'}).waitFor();
    assert.equal(await rail.locator('.last-rate').innerText(), '');
    for (const view of [status, rail]) {
      // The landed turn's digits freeze at its final average, muted, until the
      // next turn starts; the needle sweeps back to zero.
      await view.locator('.value.stale').filter({hasText:/^45\.9$/}).waitFor();
      assert.equal(await view.locator('.unit').innerText(), 'tok/s avg');
    }
    // The needle parks at zero and the last reply's speed stays as a rim marker.
    for (const frame of frames) {
      await frame.waitForFunction(() => {
        const host = document.querySelector('#root').shadowRoot ? document.querySelector('#root') : document.querySelector('.gauge-face');
        const d = host.shadowRoot.querySelector('canvas.dial').__gaugeDial();
        return d.phase === 'idle' && d.pos === 0 && d.vel === 0 && d.target === 0 && d.mark > .99;
      });
      const rest = await frame.evaluate(() => {
        const host = document.querySelector('#root').shadowRoot ? document.querySelector('#root') : document.querySelector('.gauge-face');
        const dial = host.shadowRoot.querySelector('canvas.dial');
        const d = dial.__gaugeDial();
        const dpr = dial.width / 280;
        const CX = 140, CY = 136, r = 124 + 7;
        const angle = (166 + 208 * d.markAt) * Math.PI / 180;
        const x = Math.round((CX + Math.cos(angle) * r) * dpr);
        const y = Math.round((CY + Math.sin(angle) * r) * dpr);
        const ink = dial.getContext('2d').getImageData(x - 2, y - 2, 5, 5).data;
        let drawn = false;
        for (let i = 0; i < ink.length; i += 4) if (ink[i + 3] > 128 && ink[i + 2] > ink[i] + 20) drawn = true;
        return { ...d, drawn };
      });
      assert.ok(Math.abs(rest.markAt - 45.9 / rest.ceiling) < .01, `marker at ${rest.markAt}`);
      assert.equal(rest.drawn, true, 'the last-reply marker is drawn on the rim');
    }
    assert.equal(await bars.count(), 15);
    if (!phone) {
      // The chart owns pointer events, including the gap between lit segments.
      const stepsChart = rail.locator('[data-chart="steps"]');
      const { width, height } = await stepsChart.boundingBox();
      await stepsChart.hover({ position: { x: width - 5, y: height / 2 } });
      await rail.locator('.steps-hover').filter({hasText: /^Step 47\.8 tok\/s/}).waitFor();
      await page.mouse.move(0, 0);
    }
    // Opening moves the exact figures into Took, below the eight totals.
    await status.locator('.hero').click();
    await status.locator('.state').filter({hasText:'Last reply'}).waitFor();
    await status.locator('.sparkrow:not([disabled])').waitFor();
    await statusFrame.waitForFunction(() => document.querySelector('#root').shadowRoot
      .querySelector('[data-fact="reply"]').parentElement.getBoundingClientRect().height >= 32);
    assert.equal((await fact(status, 'reply').locator('button').innerText()).replace(/\s+/g, ' '),
      'Took 48s · 1,331 tokens');
    // A recording that began inside the window rests on the floor until its
    // first sample: the line still reaches the left edge. Wait for the short
    // series itself: the previous trace can already have ink there. Drain
    // both guests' outstanding polls before removing each interception.
    await page.route('**/sample?**', async route => {
      const reply = await route.fetch({ maxRetries: 1 }), state = await reply.json();
      // The feed's series is columnar: offsets `d` from `t0`, values `v`.
      const series = state.series, keep = 60;
      if (series.d) series.d = series.d.slice(-keep);
      else series.t0 += (series.v.length - keep) * series.step;
      series.v = series.v.slice(-keep);
      for (let i = 0; i < 8; i++) series.v[i] = 0;
      await route.fulfill({ json: state });
    });
    await statusFrame.waitForFunction(() => {
      if (window.gaugeMotionProbe.seriesLength !== 60) return false;
      const canvas = document.querySelector('#root').shadowRoot.querySelector('canvas.trace');
      const x = Math.round(canvas.width * .12);
      const column = canvas.getContext('2d').getImageData(x, 0, 1, canvas.height).data;
      return column.some((value, i) => i % 4 === 3 && value > 0);
    });
    // The left edge fades out instead of starting at a hard edge.
    const fadeInk = await statusFrame.evaluate(() => {
      const canvas = document.querySelector('#root').shadowRoot.querySelector('canvas.trace');
      const ctx = canvas.getContext('2d');
      const peak = x => {
        const column = ctx.getImageData(x, 0, 1, canvas.height).data;
        let top = 0;
        for (let i = 3; i < column.length; i += 4) top = Math.max(top, column[i]);
        return top;
      };
      return { edge: peak(0), middle: peak(Math.round(canvas.width * .5)) };
    });
    assert.ok(fadeInk.middle > 0 && fadeInk.edge < fadeInk.middle, `left fade ${JSON.stringify(fadeInk)}`);
    await page.unrouteAll({ behavior: 'wait' });
    await fact(status, 'reply').getByRole('button').click();
    await fact(status, 'reply').getByText('45.9 tok/s · measured', {exact:true}).waitFor();
    assert.equal(await fact(status, 'reply').getByText(/47\.8 tok\/s/).count(), 0);
    for (const [index, frame] of frames.entries()) {
      assert.equal(await frame.evaluate(() => window.gaugeMotionProbe.receipts), phone ? receiptsBefore[index] : receiptsBefore[index] + 1);
    }
    await rail.locator('.live > summary').click();
    // Folding the rail's Output history gives the strip face its trace back.
    await rail.locator('.sparkrow:not([disabled])').waitFor();
    const foldedAt = await railFrame.evaluate(() => window.gaugeMotionProbe.readings);
    await railFrame.waitForFunction(n => window.gaugeMotionProbe.readings > n, foldedAt);
    assert.equal(await rail.locator('.live').evaluate(el => el.open), false);
    await rail.locator('.steps-summary').filter({ hasText: 'peak 119 · avg 49' }).waitFor();
    await rail.locator('.live > summary').click();
    await rail.locator('.steps-summary').waitFor({state:'hidden'});
    await rail.locator('.value.stale').filter({hasText:'45.9'}).waitFor();
    await rail.locator('.live-range').focus();
    await page.keyboard.press('Enter');
    await rail.locator('.axis-from').getByText('5 min ago', { exact: true }).waitFor();
    await railFrame.waitForFunction(() => document.querySelector('.cost-total').innerText.startsWith('≥ $'));
    assert.ok((await rail.locator('.cost-total').innerText()).startsWith('≥ $'));
    assert.ok((await rail.locator('.cost-billed').innerText()).startsWith('$'));
    assert.match(await rail.locator('.price-note').innerText(), /no published price/i);
    // A field update used to restore the original value on every keystroke.
    // Exercise the SDK storage round trip, not just a programmatic fill.
    const limits = rail.locator('.budget-chip');
    await limits.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await limits.click();
    await rail.locator('.budget-chip[aria-expanded="true"]').waitFor();
    const amount = rail.getByRole('textbox', { name: 'Session, $' });
    await amount.pressSequentially('-5');
    await rail.getByRole('button', { name: 'Save', exact: true }).click();
    assert.equal(await amount.inputValue(), '-5');
    assert.equal(await amount.evaluate(input => input.matches(':focus') &&
      document.getElementById(input.getAttribute('aria-describedby'))?.textContent.includes('above 0')), true);
    await amount.fill('');
    await amount.pressSequentially('1.25');
    await amount.press('Enter');
    await rail.locator('.budget-chip[aria-expanded="false"]').waitFor();
    await limits.click();
    assert.equal(await amount.inputValue(), '1.25');
    await rail.locator('.budget-form').getByRole('button', { name: 'Clear', exact: true }).click();
    await limits.filter({ hasText: 'Set budget' }).waitFor();
    for (const [section, readout] of [['.live', '.axis-peak'], ['.steps', '.steps-hover']]) {
      const cursor = rail.locator(section).getByRole('slider');
      await cursor.press('Home');
      const first = await cursor.getAttribute('aria-valuetext');
      await cursor.press('End');
      const last = await cursor.getAttribute('aria-valuetext');
      assert.match(last, /tok\/s/);
      assert.notEqual(first, last);
      assert.equal(last, await rail.locator(readout).textContent());
      const right = await cursor.evaluate(el => [el.valueAsNumber, el.max]);
      await cursor.press('ArrowLeft');
      const left = await cursor.evaluate(el => [el.valueAsNumber, el.max]);
      assert.equal(left[0], right[0] - 1, `${section} cursor: ${right} → ${left}`);
      await cursor.blur();
    }
    // A tap pins a bar even when the pointer leaves. Only the button navigates.
    const chartSteps = rail.locator('[data-chart="steps"]');
    const chartWidth = (await chartSteps.boundingBox()).width;
    const choose = async x => {
      const options = {position: { x, y: 30 }};
      if (phone) await chartSteps.tap(options); else await chartSteps.click(options);
      await page.mouse.move(0, 0);
    };
    await rail.locator('.step-clear').click();
    await choose(chartWidth - 5);
    const go = rail.getByRole('button', { name: 'Open in chat' });
    await go.waitFor();
    assert.match(await rail.locator('.steps-hover').innerText(), /^Step 47\.8 tok\/s/);
    assert.doesNotMatch(await page.locator('footer').innerText(), /^Opened/);
    await go.click();
    await page.locator('footer').filter({hasText:'Opened ses_preview at msg_ses_preview_14'}).waitFor();
    await choose(34);
    await go.click();
    await page.locator('footer').filter({hasText:'Opened ses_preview_child at msg_ses_preview_child_0'}).waitFor();
    if (phone) assert.ok((await go.boundingBox()).height >= 44);
    // A host without message anchoring must still allow inspection. A refusal
    // should leave both the selected bar and the rest of the meter usable.
    const anchorSupport = enabled => page.evaluate(on => {
      const panel = document.querySelector('#panel').contentWindow;
      const ready = panel.gaugeMotionProbe.ready;
      panel.postMessage({ ...ready, payload: { ...ready.payload, features: on ? { openSessionAnchor: true } : {} } }, '*');
    }, enabled);
    await anchorSupport(false);
    await go.waitFor({state:'hidden'});
    assert.match(await rail.locator('.steps-hover').innerText(), /subagent/);
    await anchorSupport(true);
    await go.waitFor();
    await page.evaluate(() => { window.gaugeMotionProbe.refuse = true; });
    await go.click();
    await rail.getByText('Allow chat access in Extensions.').waitFor();
    assert.ok(await go.isEnabled());
    if (phone) await rail.locator('.step-clear').tap();
    else await rail.locator('.step-clear').click();
    await rail.locator('.steps-hover').waitFor({state:'hidden'});
    const stepCursor = rail.locator('.steps .chart-cursor');
    await stepCursor.press('Enter');
    await go.waitFor();
    await stepCursor.press('Escape');
    await go.waitFor({state:'hidden'});
    // New history can arrive in front of the focused step. Moving the
    // selection with the message keeps both the readout and action correct.
    await stepCursor.press('End');
    await stepCursor.press('ArrowLeft');
    const selectedText = await stepCursor.getAttribute('aria-valuetext');
    const selectedIndex = Number(await stepCursor.inputValue());
    await page.route('**/sample?**', async route => {
      const response = await route.fetch({maxRetries: 1}), sample = await response.json();
      const earlier = {...sample.steps[0], at: sample.steps[0].at - 5000};
      delete earlier.id;
      sample.steps.unshift(earlier);
      sample.stepsKnown++;
      sample.stepsSeq++;
      await route.fulfill({json: sample});
    });
    await railFrame.waitForFunction(() => document.querySelectorAll('.steps [data-bar="step"]').length === 16);
    assert.equal(Number(await stepCursor.inputValue()), selectedIndex + 1);
    assert.equal(await stepCursor.getAttribute('aria-valuetext'), selectedText);
    await go.click();
    await page.locator('footer').filter({hasText:'Opened ses_preview at msg_ses_preview_13'}).waitFor();
    // Older rows without a message ID are inspectable, with no link. When
    // the inspected row disappears its actions must go away too.
    await stepCursor.press('Home');
    await rail.locator('.step-actions:not([inert]) .step-clear').waitFor();
    assert.match(await rail.locator('.steps-hover').innerText(), /subagent/);
    assert.equal(await go.count(), 0);
    await page.unrouteAll({behavior:'wait'});
    await rail.locator('.step-actions[inert]').waitFor({state:'attached'});
    await stepCursor.blur();
    if (!phone) {
      const box = await chartSteps.boundingBox();
      await page.mouse.move(box.x + 40, box.y + 30);
      await page.mouse.down();
      await page.mouse.move(box.x + 90, box.y + 30, {steps:4});
      await page.mouse.up();
      assert.equal(await go.count(), 0, 'a drag must not select a step');
    }
    await rail.locator('.steps > summary').click();
    await rail.getByRole('button', { name: '1 subagent', exact: true }).click();
    await rail.getByText('Check the totals', { exact: true }).click();
    assert.equal(await rail.locator('.sub-detail').getAttribute('aria-pressed'), 'true');
    assert.equal(await rail.locator('.steps').evaluate(el => el.open), true);
    await railFrame.waitForFunction(() => document.querySelectorAll('.steps [data-bar="step"]').length === 5);

    await status.locator('.hero').click();
    await pick('Cloud start');
    await status.locator('.state').filter({hasText: 'reading prompt · usually 2s'}).waitFor();
    await status.locator('.hero').click();
    await status.locator('.price-line').filter({hasText:'≈ $13.63 · $0 billed'}).waitFor();
    await fact(status, 'memory').locator('button').waitFor({state:'hidden'});
    assert.equal(await fact(status, 'memory').getByRole('button').count(), 0);
    assert.ok(await status.locator('.state').evaluate(el => el.scrollWidth <= el.clientWidth));
    if (phone) {
      // A wider host font and a three-digit estimate must leave the time
      // visible without growing the hero or pushing the arrow off screen.
      await page.route('**/sample?**', route => {
        const sample = example('cloud');
        sample.live.start = { usualMs: 123_000, slowMs: 150_000 };
        return route.fulfill({json: sample});
      });
      const wait = status.locator('.state').filter({hasText:'usually 123s'});
      await wait.waitFor();
      const fit = await wait.evaluate(el => {
        const hero = el.closest('.hero');
        el.style.fontFamily = 'monospace';
        const fits = el.scrollWidth <= el.clientWidth && el.scrollHeight <= el.clientHeight &&
          hero.scrollWidth <= hero.clientWidth && el.getBoundingClientRect().bottom <= hero.getBoundingClientRect().bottom + 1;
        el.style.removeProperty('font-family');
        return fits;
      });
      assert.ok(fit, 'the full prompt wait must fit in the touch header');
      await page.unrouteAll({behavior:'wait'});
    }
    await pick('Slow start');
    await status.locator('.state').filter({hasText:'Slower than usual'}).waitFor();
    await pick('Think');
    for (const view of [status, rail]) {
      await view.locator('.state').filter({hasText:/^thinking$/}).waitFor();
      assert.equal(await view.locator('.unit').innerText(), 'seconds');
    }
    await pick('Thinking speed');
    for (const view of [status, rail]) {
      await view.locator('.unit').filter({ hasText: 'tok/s est.' }).waitFor();
      assert.ok(Number(await view.locator('.value').innerText()) > 0);
      assert.equal(await view.locator('.dial').evaluate(el => el.__gaugeDial().phase), 'thinking');
    }
    await pick('Still writing');
    for (const view of [status, rail]) {
      await view.locator('.state').filter({ hasText: /still writing/i }).waitFor();
      assert.equal(await view.locator('.unit').innerText(), 'seconds');
      assert.ok(Number(await view.locator('.value').innerText()) >= 2);
      const d = await view.locator('.dial').evaluate(el => el.__gaugeDial());
      assert.equal(d.phase, 'silent');
      assert.equal(d.bandAt === null, phone);
    }
    await pick('Cloud speed');
    for (const view of [status, rail]) {
      await view.locator('.state').filter({ hasText: /^writing$/i }).waitFor();
      assert.equal(await view.locator('.unit').innerText(), 'tok/s est.');
    }
    await pick('Finish');
    await status.locator('.state').filter({hasText:'Last reply'}).waitFor();
    assert.equal(await status.locator('.hero').getAttribute('aria-expanded'), 'true');
    await status.locator('.hero').click();
    await statusFrame.waitForFunction(h => innerHeight === h, initialHeight);
    assert.match(await status.locator('.state').innerText(), /48s, 1\.3k tokens/);
    // The reply can finish just as a render takes the dial. Its green crest
    // must not mask the render's own percentage.
    await pick('Compact');
    await status.getByText(/Compacting/).first().waitFor();
    await pick('Render');
    await status.getByText(/render 8 \/ 20/).first().waitFor();
    for (const view of [status, rail]) {
      await view.locator('.state').filter({ hasText: /render 8 \/ 20/i }).waitFor();
      const dial = await view.locator('canvas.dial').evaluate(el => el.__gaugeDial());
      assert.equal(dial.phase, 'render');
      assert.equal(dial.landing, 0);
    }
    await fact(status, 'memory').getByRole('button', { name: /warning/ }).waitFor();
    assert.equal(await status.locator('.hero').getAttribute('aria-expanded'), 'false');
    await pick('Replay');
    await rail.locator('.axis-to').getByText('ended').waitFor();
    await status.locator('.state').filter({hasText:'48s, 1.3k tokens'}).waitFor();
    // A reopened recording shows the resting picture at once, with no sweep.
    const replayDial = await statusFrame.evaluate(() =>
      document.querySelector('#root').shadowRoot.querySelector('canvas.dial').__gaugeDial());
    assert.equal(replayDial.pos, 0);
    assert.equal(replayDial.vel, 0);
    await status.locator('.hero').click();
    await status.locator('.sparkrow:not([disabled])').waitFor();
    const chart = rail.locator('[data-role="live-line"]');
    const sparkShot = () => statusFrame.evaluate(() => document.querySelector('#root').shadowRoot.querySelector('canvas.trace').toDataURL());
    const beforeChart = await chart.getAttribute('d');
    assert.ok(beforeChart?.includes('C'));
    // The line eases from the render's colour first; then it must hold still.
    await page.waitForTimeout(800);
    const beforeSpark = await sparkShot();
    const end = await railFrame.evaluate(() => window.gaugeMotionProbe.readings);
    await railFrame.waitForFunction(r => window.gaugeMotionProbe.readings >= r + 2, end);
    assert.equal(await chart.getAttribute('d'), beforeChart);
    assert.equal(await sparkShot(), beforeSpark);
    // A short recording with nothing written still rests on a line across the whole clock.
    await page.route('**/sample?**', async route => {
      const reply = await route.fetch({ maxRetries: 1 }), state = await reply.json();
      const series = state.series, keep = 8;
      if (series.d) series.d = series.d.slice(-keep);
      else series.t0 += (series.v.length - keep) * series.step;
      series.v = Array(keep).fill(0);
      await route.fulfill({ json: state });
    });
    await rail.locator('.live > summary').click();
    await railFrame.waitForFunction(() => {
      if (window.gaugeMotionProbe.seriesLength !== 8) return false;
      const canvas = document.querySelector('.gauge-face').shadowRoot.querySelector('canvas.trace');
      const x = Math.round(canvas.width * .12);
      const column = canvas.getContext('2d').getImageData(x, 0, 1, canvas.height).data;
      return column.some((value, i) => i % 4 === 3 && value > 0);
    });
    await rail.locator('.live > summary').click();
    await page.unrouteAll({ behavior: 'wait' });
    // The new model's short step can't inherit the old receipt's engine rate.
    let connected = true, lastStepLocal = false, hasAverage = true;
    await page.route('**/sample?**', async route => {
      const reply = await route.fetch({ maxRetries: 1 }), state = await reply.json();
      state.gauge.engineTps = null;
      state.gauge.lastStepLocal = lastStepLocal;
      state.live.lastStep.tps = null;
      if (!hasAverage) state.gauge.lastTurn.tokensPerSecond = null;
      if (!connected) {
        state.stream.state = 'retrying';
        state.status = 'streaming';
        state.live.tps = 18;
      }
      await route.fulfill({json:state});
    });
    await status.locator('.state').filter({hasText:'too short to rate'}).waitFor();
    // The frozen turn average stays; the nulled engine figure is not inherited.
    assert.equal(await status.locator('.value').innerText(), '45.9');
    lastStepLocal = true;
    for (const view of [status, rail]) {
      await view.locator('.state').filter({hasText:'Last step · no engine reading'}).waitFor();
      assert.equal(await view.locator('.value').innerText(), '45.9');
      await view.locator('.value').evaluate(() => { window.gaugeMotionProbe.departed = null; });
    }
    hasAverage = false;
    for (const view of [status, rail]) {
      await view.locator('.state').filter({hasText:/^no engine reading$/i}).waitFor();
      assert.equal(await view.locator('.value').innerText(), '—');
      assert.equal(await view.locator('.unit').isVisible(), false);
      // The whole number leaves, so its trailing 9 never appears on its own.
      assert.equal(await view.locator('.value').evaluate(() => window.gaugeMotionProbe.departed), phone ? null : '45.9');
    }
    await rail.locator('.last-line').filter({hasText:'no engine reading'}).waitFor();
    hasAverage = true;
    for (const view of [status, rail]) {
      await view.locator('.value').filter({hasText:'45.9'}).waitFor();
      assert.equal(await view.locator('.value').evaluate(() => window.gaugeMotionProbe.departed), phone ? null : '—');
    }
    lastStepLocal = false;
    connected = false;
    await status.locator('.state').filter({hasText:'reconnecting'}).waitFor();
    assert.equal(await status.locator('.value').innerText(), '—');
    await rail.locator('.status-label').getByText('reconnecting', {exact:true}).waitFor();
    assert.equal(await rail.locator('.value').innerText(), '—');
    await selectSession(null);
    await rail.getByText('No session open').waitFor();
    await status.locator('.state').filter({hasText:'Open a chat to read its usage.'}).waitFor();
    await statusFrame.waitForFunction(() => {
      const e = document.querySelector('#root').shadowRoot.querySelector('.state');
      return e.clientWidth > 0 && e.scrollWidth <= e.clientWidth && e.scrollHeight <= e.clientHeight;
    });
    assert.equal(await status.locator('.hero').getAttribute('aria-expanded'), 'false');
    assert.equal(await status.locator('.totals-grid').isVisible(), false);
    assert.equal(await status.locator('.sparkrow').isVisible(), false);
    assert.equal(await rail.locator('details[open]').count(), 0);
    await page.unrouteAll({ behavior: 'wait' });
    await selectSession({id:'ses_another', model:'splash/test'});
    await status.locator('.state').filter({hasText:'48s'}).waitFor();
    await rail.locator('.totals-grid .cell-value').first().filter({hasText:'18k'}).waitFor({ state: 'attached' });
    assert.equal(await rail.locator('.rail-section[open]').count(), 3);
    assert.equal(await rail.locator('.cost').evaluate(el => el.open), true);
    assert.equal(await rail.locator('.session-details').evaluate(el => el.open), false);
    assert.equal(await bars.count(), 14);
    await page.goto(new URL('full?theme=light', url).href);
    await rail.locator('.meter[data-surface="page"] .live [data-role="live-line"]').waitFor();
    assert.equal(await rail.locator('.cost').evaluate(el => el.open), true);
    assert.equal(await rail.locator('html').getAttribute('data-oc-theme'), 'light');
    assert.equal(await rail.locator('.meter-layout').evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length), phone ? 1 : 2);
    assert.equal(await rail.locator('.meter[data-surface="page"]').evaluate(el => el.scrollWidth <= el.clientWidth + 1), true);
    if (!phone) {
      await page.setViewportSize({width: 768, height: 850});
      await rail.locator('.session-details > summary').click();
      await rail.locator('.session-details .cell-share').first().waitFor();
      assert.ok(await rail.locator('.session-details .cell').evaluateAll(cells =>
        cells.every(cell => cell.scrollWidth <= cell.clientWidth + 1)), 'the shares must fit the narrow ledger column');
      // Interrupt the entrance, including delayed Web Animations inside the guest.
      // The browser can expose .matches one frame before delivering change.
      const fullPanel = await (await page.locator('#panel').elementHandle()).contentFrame();
      await fullPanel.evaluate(() => {
        matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', () => {
          window.motionChanged = true;
        }, { once: true });
      });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await fullPanel.waitForFunction(() => window.motionChanged);
      await rail.locator('.meter[data-surface="page"]').evaluate(async el => {
        await new Promise(requestAnimationFrame);
        const shadow = el.querySelector('.gauge-face').shadowRoot;
        const active = [...document.getAnimations(), ...shadow.getAnimations()].filter(a => a.playState === 'running');
        if (active.length || shadow.querySelector('.roll,.previous')) throw Error('Motion continued after Reduce Motion');
      });
      // Cold mount: a saved reply must not play the startup sweep or count in
      // the bars, even when both guests are opening for the first time.
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await page.route('**/sample?**', route => {
        const sample = new URL(route.request().url());
        sample.searchParams.set('phase', 'replay');
        return route.continue({ url: sample.href });
      });
      await page.goto(url);
      await rail.locator('.axis-to').getByText('ended').waitFor();
      await status.locator('.state').filter({ hasText: '48s' }).waitFor();
      for (const view of [rail, status]) {
        await view.locator('canvas.dial').evaluate(async dial => {
          const shadow = dial.getRootNode();
          for (let i = 0; i < 6; i++) {
            await new Promise(requestAnimationFrame);
            const { pos, vel } = dial.__gaugeDial();
            const active = [...document.getAnimations(), ...shadow.getAnimations()];
            if (pos || vel || active.some(a => a.playState === 'running')) {
              throw Error('Saved reply replayed the entrance');
            }
          }
        });
      }
      await page.unrouteAll({ behavior: 'wait' });
      // Work Status can stay mounted behind a closed drawer. A zero-width
      // reading must not resize the host; reopening gets the current height.
      const strip = page.locator('#status');
      await strip.evaluate(el => { el.style.width = '0px'; });
      await page.waitForFunction(() => document.querySelector('#status').contentWindow.innerWidth === 0);
      const hiddenHeight = await strip.evaluate(el => el.style.height);
      await pick('Render');
      await status.locator('.state').filter({ hasText: /render 8 \/ 20/i }).waitFor({ state: 'attached' });
      await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
      assert.equal(await strip.evaluate(el => el.style.height), hiddenHeight);
      await strip.evaluate(el => el.style.removeProperty('width'));
      await page.waitForFunction(() => {
        const frame = document.querySelector('#status').contentWindow;
        const box = frame.document.querySelector('#root').getBoundingClientRect();
        return box.width > 0 && frame.innerHeight === Math.ceil(box.height) + 2;
      });
    }
    await page.close();
    console.log(`PASS ${phone ? '320px touch / Reduce Motion' : '900px desktop / motion'}: counters, charts, Gauge motion, subagent filter, replay, session switch and full-screen page`);
  }
  // The light dial, sampled off its own canvas on the display it is designed
  // for: a 2x screen, which is what every Mac and phone this panel runs on.
  // The unlit ticks are marks (3.0-3.5:1 against the page); the lit arc is at
  // least 2:1 darker than the ticks it crosses, so the arc reads as a
  // difference of luminance a colour-blind reader can see, not of hue alone.
  {
    const inkPage = await browser.newPage({ viewport: { width: 900, height: 850 }, deviceScaleFactor: 2 });
    inkPage.setDefaultTimeout(7000);
    inkPage.on('pageerror', error => errors.push(`light dial: ${error.message}`));
    await inkPage.goto(new URL('full?theme=light', url).href);
    const dialAt = inkPage.frameLocator('#panel').locator('canvas.dial');
    await dialAt.waitFor();
    assert.equal(await inkPage.frameLocator('#panel').locator('html').getAttribute('data-oc-theme'), 'light');
    await inkPage.click('[data-phase=readpct]');
    await inkPage.waitForTimeout(1500); // the arc and each tick's light fully settled
    // The surface the guest sits on: the guest chain is transparent, the host
    // paints the page behind the iframe.
    const pageBg = await inkPage.evaluate(() => {
      let node = document.querySelector('#panel');
      while (node) {
        const c = getComputedStyle(node).backgroundColor;
        if (c && c !== 'rgba(0, 0, 0, 0)' && c !== 'transparent') return c;
        node = node.parentElement;
      }
      return getComputedStyle(document.body).backgroundColor;
    });
    const dialInk = await dialAt.evaluate((cv, surface) => {
      const dpr = cv.width / 280;
      const flat = document.createElement('canvas');
      flat.width = cv.width; flat.height = cv.height;
      const ctx = flat.getContext('2d');
      ctx.fillStyle = surface || '#ffffff';
      ctx.fillRect(0, 0, flat.width, flat.height);
      ctx.drawImage(cv, 0, 0);
      const lum = ([r, g, b]) => {
        const f = v => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; };
        return .2126 * f(r) + .7152 * f(g) + .0722 * f(b);
      };
      // A tick's core: the darkest opaque pixel near where the tick is drawn.
      // A 2 px stroke can straddle a pixel boundary, and the half-covered grey
      // would read as a weaker mark than the dial actually draws.
      const core = (x, y) => {
        const span = Math.max(2, Math.round(2 * dpr));
        const px = Math.round(x * dpr), py = Math.round(y * dpr);
        const x0 = Math.max(0, px - span), y0 = Math.max(0, py - span);
        const x1 = Math.min(flat.width - 1, px + span), y1 = Math.min(flat.height - 1, py + span);
        const box = ctx.getImageData(x0, y0, x1 - x0 + 1, y1 - y0 + 1).data;
        let best = null, bestL = Infinity;
        for (let i = 0; i < box.length; i += 4) {
          if (box[i + 3] === 0) continue;
          const rgb = [box[i], box[i + 1], box[i + 2]], l = lum(rgb);
          if (l < bestL) { bestL = l; best = rgb; }
        }
        return best;
      };
      const CX = 140, CY = 136, R = 124, LAST = 52;
      const tick = f => {
        const i = Math.round(f * LAST), a = (166 + (i / LAST) * 208) * Math.PI / 180;
        const mid = (R * (i % 13 === 0 ? .87 : .905) + R) / 2;
        return core(CX + Math.cos(a) * mid, CY + Math.sin(a) * mid);
      };
      const lit = [], unlit = [];
      for (let i = 8; i <= 30; i++) lit.push(tick(i / LAST));
      for (let i = 37; i <= 50; i++) unlit.push(tick(i / LAST));
      const middle = rows => [0, 1, 2].map(c => rows.map(r => r[c]).sort((a, b) => a - b)[rows.length >> 1]);
      return { lit: middle(lit), unlit: middle(unlit), phase: cv.__gaugeDial?.().phase ?? null };
    }, pageBg);
    const relativeLuminance = ([r, g, b]) => {
      const f = v => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; };
      return .2126 * f(r) + .7152 * f(g) + .0722 * f(b);
    };
    const contrast = (a, b) => {
      const [x, y] = [relativeLuminance(a), relativeLuminance(b)].sort((p, q) => q - p);
      return (x + .05) / (y + .05);
    };
    const pageRgb = (pageBg ?? '#ffffff').match(/\d+/g)?.slice(0, 3).map(Number) ?? [255, 255, 255];
    const againstPage = contrast(dialInk.unlit, pageRgb);
    const arcAgainstTicks = contrast(dialInk.lit, dialInk.unlit);
    assert.equal(dialInk.phase, 'reading', `the dial is ${dialInk.phase}, not reading`);
    assert.ok(arcAgainstTicks >= 2, `the lit arc is only ${arcAgainstTicks.toFixed(2)}:1 against the unlit ticks (lit rgb(${dialInk.lit}) unlit rgb(${dialInk.unlit}))`);
    assert.ok(againstPage >= 3 && againstPage <= 3.5, `unlit ticks read ${againstPage.toFixed(2)}:1 against the page, outside 3.0-3.5:1`);
    console.log(`PASS light dial ink: unlit ticks ${againstPage.toFixed(2)}:1 against the page, lit arc ${arcAgainstTicks.toFixed(2)}:1 against them`);
    await inkPage.close();
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
