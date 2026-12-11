// Drive the shipped bundles through the SDK bridge at desktop and touch sizes.
import assert from 'node:assert/strict';
import { chromium, webkit } from 'playwright-core';
import { startPreview } from './mount-preview.mjs';

const { url, server } = await startPreview();
const browser = process.env.GAUGE_TEST_BROWSER === 'webkit'
  ? await webkit.launch({ headless: true })
  : await chromium.launch({ channel: 'chrome', headless: true });
const errors = [];
try {
  for (const phone of [false, true]) {
    const page = await browser.newPage({ viewport: { width: phone ? 320 : 900, height: 850 },
      hasTouch: phone, reducedMotion: phone ? 'reduce' : 'no-preference' });
    page.setDefaultTimeout(7000);
    page.on('pageerror', error => errors.push(error.message));
    await page.addInitScript(() => {
      const probe = window.gaugeMotionProbe = { handoffs: 0, receipts: 0, readings: 0 };
      const animate = Element.prototype.animate;
      Element.prototype.animate = function (...args) {
        if (this.matches('.state, .notice')) probe.handoffs++;
        if (this.matches('.segs')) probe.receipts++;
        return animate.apply(this, args);
      };
      window.addEventListener('message', event => {
        if (event.data?.type === 'result' && event.data.payload?.body) probe.readings++;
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
      // The strip keeps its compact dial. The rail's larger dial fits the
      // guest width without distorting its geometry or duplicating the trace.
      const dialBounds = await view.locator('canvas.dial').evaluate(el => {
        const box = el.getBoundingClientRect();
        return { width: box.width, height: box.height, backing: el.width / devicePixelRatio };
      });
      if (view === status) assert.deepEqual([dialBounds.width, dialBounds.height], [92, 54]);
      else {
        assert.equal(dialBounds.backing, 270);
        assert.ok(dialBounds.width <= 270 && dialBounds.width > 240);
        assert.ok(Math.abs(dialBounds.height - dialBounds.width * 150 / 270) < 1);
      }
      assert.equal(await view.locator('.hero').evaluate(el => getComputedStyle(el).minHeight), phone ? '64px' : '60px');
      assert.equal(await view.locator('.sparkrow').isVisible(), view === status);
      if (view === status) assert.equal(await view.locator('.win').innerText(), '30s');
      assert.equal(await view.locator('body').evaluate(el => el.ownerDocument.URL), 'about:srcdoc');
      assert.equal(await view.locator('html').evaluate(el => el.scrollWidth <= el.clientWidth + 1), true);
      assert.equal(await fact(view, 'reply').getByRole('button').count(), 0);
      const size = await view.locator('.value').evaluate(el => parseFloat(getComputedStyle(el).fontSize));
      assert.equal(Math.round(size), view === status ? 30 : 40);
      if (view === status) {
        // The strip's totals grid keeps its values at 14 px (§2).
        assert.equal(await view.locator('.totals-grid .cell-value').first()
          .evaluate(el => getComputedStyle(el).fontSize), '14px');
      }
      assert.equal(await view.locator('.hero').evaluate(el => getComputedStyle(el).backgroundColor), 'rgba(0, 0, 0, 0)');
      assert.equal(await view.locator('body').evaluate(() => window.gaugeMotionProbe.handoffs), 0);
      const grid = view.getByRole('group', { name: 'Session totals' });
      await grid.locator('.cell-label').last().waitFor();
      assert.deepEqual(await grid.locator('.cell-label:visible').allTextContents(),
        ['In', 'Out', 'Think', 'Total out', 'Cache', 'Cache hit', 'TTFT', 'Consumed']);
      assert.equal(await grid.evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length), 4);
    }
    assert.deepEqual(await status.locator('.totals-grid .cell-value').allTextContents(),
      await rail.locator('.totals-grid .cell-value').allTextContents());
    await rail.locator('.live[open] [data-role="live-line"]').waitFor();
    const bars = rail.locator('.steps[open] [data-bar="step"]');
    assert.equal(await bars.count(), 14);
    assert.ok(await bars.last().locator('[data-segment]').count() > 1);
    assert.equal(await rail.locator('.cost').evaluate(el => el.open), false);
    await statusFrame.waitForFunction(() => Math.abs(innerHeight - Math.ceil(document.querySelector('#root').offsetHeight) - 2) <= 1);
    const initialHeight = await statusFrame.evaluate(() => innerHeight);
    const origin = await status.locator('.value').boundingBox();
    const belowGrid = await status.locator('.totals-grid').evaluate(el => innerHeight - el.getBoundingClientRect().bottom);
    assert.ok(belowGrid >= 0 && belowGrid < 20, `Unused space below the counters: ${belowGrid}px`);
    await status.locator('.hero').focus();
    await page.keyboard.press('Enter');
    await status.getByRole('button', { name: /Took 48s/ }).click();
    await status.getByText('5.4s reading · 3.6s waiting · 29s writing · 10s tools').waitFor();
    assert.equal(await status.getByText('Engine speed', { exact: true }).isVisible(), false);
    await statusFrame.waitForFunction(h => innerHeight > h + 80 && document.body.scrollHeight <= innerHeight + 1, initialHeight);
    await fact(status, 'model').getByRole('button').click();
    await fact(status, 'model').getByText('At list price', { exact: true }).waitFor();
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
    await pick('Write');
    await status.locator('.sparkrow:not([disabled])').waitFor();
    // Each frame polls on its own cadence.
    await rail.locator('.status-label').filter({hasText:'generating'}).waitFor();
    assert.equal(await rail.locator('.sparkrow').isVisible(), false);
    await statusFrame.waitForFunction(() => {
      const root = document.querySelector('#root').shadowRoot;
      // A prompt's percentage is also a number over ten, so wait for the unit too.
      return root.querySelector('.unit').textContent === 'tok/s now' && Number(root.querySelector('.value').textContent) > 10;
    });
    assert.ok(Math.abs((await status.locator('.value').boundingBox()).x - origin.x) < 1);
    const clock = status.locator('.sparkrow');
    const clockBounds = await clock.boundingBox();
    assert.ok(Math.abs(clockBounds.width - (await status.locator('.hero').boundingBox()).width) < 1);
    // The trace is drawn, not laid out: its canvas carries ink.
    assert.ok(await status.locator('canvas.trace').evaluate(el => {
      const data = el.getContext('2d').getImageData(0, 0, el.width, el.height).data;
      for (let i = 3; i < data.length; i += 4) if (data[i] > 0) return true;
      return false;
    }));
    for (const label of ['5m', '1h', '30s']) {
      await clock.click();
      assert.equal(await clock.innerText(), label);
    }
    // A poll can move the curve and the progress value, never replay a handoff.
    for (const frame of frames) {
      const before = await frame.evaluate(() => window.gaugeMotionProbe.readings);
      // WebKit stops animation frames below the phone viewport; bridge replies still arrive there.
      await frame.waitForFunction(n => window.gaugeMotionProbe.readings >= n + 2, before, { polling: 100 });
      assert.equal(await frame.evaluate(() => window.gaugeMotionProbe.handoffs), phone ? 0 : 1);
    }
    await pick('Run tool');
    await status.getByText('Running shell · 12s', { exact: true }).waitFor();
    await pick('Finish');
    await status.getByText('Last reply', {exact:true}).waitFor();
    await rail.getByText('engine 47.8 t/s', { exact: true }).waitFor();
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
        const rail = dial.width > 200;
        const dpr = dial.width / (rail ? 270 : 92);
        const R = rail ? 117 : 42, CX = rail ? 135 : 46, CY = rail ? 138 : 48;
        const r = rail ? R + 9 : (R * .77 + R) / 2;
        const angle = Math.PI * (1 + d.markAt);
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
    // The landed turn raises its receipt under the trace; WebKit reads nothing
    // from it until it has opened.
    await statusFrame.waitForFunction(() => {
      const receipt = document.querySelector('#root').shadowRoot.querySelector('.receipt');
      return Math.round(receipt.getBoundingClientRect().height) === 26;
    });
    assert.equal((await status.locator('.receipt').innerText()).replace(/\s+/g, ' '),
      'Took 48s · 1,331 tokens');
    // A recording that began inside the window rests on the floor until its
    // first sample: the line still reaches the left edge.
    await page.route('**/sample?**', async route => {
      const reply = await route.fetch(), state = await reply.json();
      const tail = state.series.slice(-60);
      for (const point of tail.slice(0, 8)) point.v = 0;
      state.series = tail;
      await route.fulfill({ json: state });
    });
    await statusFrame.waitForFunction(() => {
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
    await page.unroute('**/sample?**');
    await fact(status, 'reply').getByRole('button').click();
    await fact(status, 'reply').getByText('47.8 tok/s', {exact:true}).waitFor();
    for (const frame of frames) {
      assert.equal(await frame.evaluate(() => window.gaugeMotionProbe.receipts), phone ? 0 : 1);
    }
    await rail.locator('.live > summary').click();
    // Folding the rail's Output history gives the strip face its trace back.
    await rail.locator('.sparkrow:not([disabled])').waitFor();
    const foldedAt = await railFrame.evaluate(() => window.gaugeMotionProbe.readings);
    await railFrame.waitForFunction(n => window.gaugeMotionProbe.readings > n, foldedAt);
    assert.equal(await rail.locator('.live').evaluate(el => el.open), false);
    await rail.locator('.live > summary').click();
    await rail.getByText('engine 47.8 t/s', { exact: true }).waitFor();
    await rail.locator('.live-range').focus();
    await page.keyboard.press('Enter');
    await rail.locator('.axis-from').getByText('5 min ago', { exact: true }).waitFor();
    await rail.locator('.cost > summary').click();
    await railFrame.waitForFunction(() => document.querySelector('.cost-total').innerText.startsWith('≥ $'));
    assert.ok((await rail.locator('.cost-total').innerText()).startsWith('≥ $'));
    assert.ok((await rail.locator('.cost-billed').innerText()).startsWith('$'));
    assert.match(await rail.locator('.price-note').innerText(), /no published price/i);
    await rail.locator('.steps > summary').click();
    await rail.getByRole('button', { name: '1 subagent', exact: true }).click();
    await rail.getByText('Check the totals', { exact: true }).click();
    assert.equal(await rail.locator('.sub-detail').getAttribute('aria-pressed'), 'true');
    assert.equal(await rail.locator('.steps').evaluate(el => el.open), true);
    await railFrame.waitForFunction(() => document.querySelectorAll('.steps [data-bar="step"]').length === 5);

    await status.locator('.hero').click();
    await pick('Render');
    await status.getByText(/render 8 \/ 20/).first().waitFor();
    await fact(status, 'memory').getByRole('button', { name: /warning/ }).waitFor();
    assert.equal(await status.locator('.hero').getAttribute('aria-expanded'), 'false');
    await pick('Replay');
    await rail.locator('.axis-to').getByText('ended').waitFor();
    await status.locator('.win').filter({hasText:'ended'}).waitFor();
    // A reopened recording shows the resting picture at once, with no sweep.
    const replayDial = await statusFrame.evaluate(() =>
      document.querySelector('#root').shadowRoot.querySelector('canvas.dial').__gaugeDial());
    assert.equal(replayDial.pos, 0);
    assert.equal(replayDial.vel, 0);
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
      const reply = await route.fetch(), state = await reply.json();
      const series = state.series, keep = 8;
      if (series.d) series.d = series.d.slice(-keep);
      else series.t0 += (series.v.length - keep) * series.step;
      series.v = Array(keep).fill(0);
      await route.fulfill({ json: state });
    });
    await statusFrame.waitForFunction(() => {
      const canvas = document.querySelector('#root').shadowRoot.querySelector('canvas.trace');
      const x = Math.round(canvas.width * .12);
      const column = canvas.getContext('2d').getImageData(x, 0, 1, canvas.height).data;
      return column.some((value, i) => i % 4 === 3 && value > 0);
    });
    await page.unroute('**/sample?**');
    // The new model's short step can't inherit the old receipt's engine rate.
    let connected = true;
    await page.route('**/sample?**', async route => {
      const reply = await route.fetch(), state = await reply.json();
      state.gauge.engineTps = null;
      state.live.lastStep.tps = null;
      if (!connected) {
        state.stream.state = 'retrying';
        state.status = 'streaming';
        state.live.tps = 18;
      }
      await route.fulfill({json:state});
    });
    await status.getByText('too short to rate', {exact:true}).waitFor();
    // The frozen turn average stays; the nulled engine figure is not inherited.
    assert.equal(await status.locator('.value').innerText(), '45.9');
    connected = false;
    await status.getByText('reconnecting', {exact:true}).waitFor();
    assert.equal(await status.locator('.value').innerText(), '—');
    await rail.locator('.status-label').getByText('reconnecting', {exact:true}).waitFor();
    assert.equal(await rail.locator('.value').innerText(), '—');
    await selectSession(null);
    await rail.getByText('No session open').waitFor();
    await status.getByText('Open a chat to read its usage.').waitFor();
    assert.equal(await status.locator('.hero').getAttribute('aria-expanded'), 'false');
    assert.equal(await status.locator('.totals-grid').isVisible(), false);
    assert.equal(await status.locator('.receipt').isVisible(), false);
    assert.equal(await rail.locator('details[open]').count(), 0);
    await page.unroute('**/sample?**');
    await selectSession({id:'ses_another', model:'splash/test'});
    await status.getByRole('group', { name: 'Session totals' }).waitFor();
    await rail.locator('.totals-grid .cell-value').first().filter({hasText:'18k'}).waitFor();
    assert.equal(await rail.locator('.rail-section[open]').count(), 3);
    assert.equal(await rail.locator('.cost').evaluate(el => el.open), false);
    assert.equal(await bars.count(), 14);
    await page.goto(new URL('full?theme=light', url).href);
    await rail.locator('.meter[data-surface="page"] .live [data-role="live-line"]').waitFor();
    assert.equal(await rail.locator('.cost').evaluate(el => el.open), true);
    assert.equal(await rail.locator('html').getAttribute('data-oc-theme'), 'light');
    assert.equal(await rail.locator('.meter-layout').evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length), phone ? 1 : 2);
    assert.equal(await rail.locator('.meter[data-surface="page"]').evaluate(el => el.scrollWidth <= el.clientWidth + 1), true);
    await page.close();
    console.log(`PASS ${phone ? '320px touch / Reduce Motion' : '900px desktop / motion'}: counters, charts, Gauge motion, subagent filter, replay, session switch and full-screen page`);
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
