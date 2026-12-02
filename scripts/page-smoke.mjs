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

    for (const view of [status, rail]) {
      await view.getByText(/reading prompt 62%/).first().waitFor();
      assert.equal(await view.locator('.value').innerText(), '0');
      assert.equal(await view.locator('.hero').getAttribute('aria-expanded'), 'false');
      assert.equal(await view.locator('.band').getAttribute('data-view'), 'progress');
      assert.equal(await view.locator('.rule .fill').evaluate(el => el.style.width), '62%');
      assert.equal(await view.locator('.dot').first().evaluate(el => getComputedStyle(el).animationName), 'none');
      assert.equal(await view.locator('body').evaluate(el => el.ownerDocument.URL), 'about:srcdoc');
      assert.equal(await view.locator('html').evaluate(el => el.scrollWidth <= el.clientWidth + 1), true);
      assert.equal(await fact(view, 'reply').getByRole('button').count(), 0);
      assert.equal(await view.locator('.value').evaluate(el => Math.round(parseFloat(getComputedStyle(el).fontSize))), 20);
      assert.equal(await view.locator('.hero').evaluate(el => getComputedStyle(el).backgroundColor), 'rgba(0, 0, 0, 0)');
      assert.equal(await view.locator('body').evaluate(() => window.gaugeMotionProbe.handoffs), 0);
    }
    const initialHeight = await statusFrame.evaluate(() => innerHeight);
    const origin = await status.locator('.value').boundingBox();
    assert.ok(initialHeight < (phone ? 85 : 65), `Folded prompt reserves ${initialHeight}px`);
    await status.locator('.hero').focus();
    await page.keyboard.press('Enter');
    await status.getByRole('button', { name: /Took 48s/ }).click();
    await status.getByText('5.4s reading · 3.6s waiting · 29s writing · 10s tools').waitFor();
    assert.equal(await status.getByText('Engine speed', { exact: true }).isVisible(), false);
    await statusFrame.waitForFunction(h => innerHeight > h + 80 && document.body.scrollHeight <= innerHeight + 1, initialHeight);
    await fact(status, 'model').getByRole('button').click();
    await status.getByText('Session totals', { exact: true }).waitFor();
    assert.equal(await fact(status, 'reply').locator('button').getAttribute('aria-expanded'), 'false');
    await fact(status, 'memory').getByRole('button').click();
    await status.getByText('48.0 GiB', { exact: true }).waitFor();
    assert.equal(await fact(status, 'model').locator('button').getAttribute('aria-expanded'), 'false');
    if (phone) {
      assert.ok((await status.locator('.hero').boundingBox()).height >= 44);
      assert.ok((await fact(status, 'memory').locator('button').boundingBox()).height >= 44);
      assert.equal(await status.locator('.rule .fill').evaluate(el => getComputedStyle(el).transitionDuration), '0s');
    } else {
      assert.equal(await fact(status, 'memory').locator('button').evaluate(el => getComputedStyle(el).transitionDelay.split(',')[0]), '0.08s');
    }
    await pick('Write');
    await status.getByRole('button', { name: /Generation clock/ }).waitFor();
    await statusFrame.waitForFunction(() => Number(document.querySelector('#root').shadowRoot.querySelector('.value').textContent) > 10);
    assert.ok(Math.abs((await status.locator('.value').boundingBox()).x - origin.x) < 1);
    const clock = status.locator('.sparkrow');
    const clockBounds = await clock.boundingBox();
    assert.ok(Math.abs(clockBounds.width - (await status.locator('.hero').boundingBox()).width) < 1);
    assert.ok((await status.locator('.spark-line').getAttribute('d')).includes('C'));
    assert.ok((await status.locator('.prompt-marks').getAttribute('d')).includes('H'));
    for (const label of ['5m', '1h', '30s']) {
      await clock.click();
      assert.equal(await clock.innerText(), label);
    }
    // A poll can move the curve and the progress value, never replay a handoff.
    for (const frame of frames) {
      const before = await frame.evaluate(() => window.gaugeMotionProbe.readings);
      await frame.waitForFunction(n => window.gaugeMotionProbe.readings >= n + 2, before);
      assert.equal(await frame.evaluate(() => window.gaugeMotionProbe.handoffs), phone ? 0 : 1);
    }
    await pick('Run tool');
    await status.getByText('running tool', { exact: true }).waitFor();
    await pick('Finish');
    for (const view of [status, rail]) {
      await view.locator('.cap').filter({hasText:'Last reply'}).waitFor();
      await view.locator('.value.stale').filter({hasText:'47.8'}).waitFor();
    }
    await fact(status, 'reply').getByRole('button').click();
    await fact(status, 'reply').getByText('47.8 tok/s', {exact:true}).waitFor();
    for (const frame of frames) {
      assert.equal(await frame.evaluate(() => window.gaugeMotionProbe.receipts), phone ? 0 : 1);
    }
    await rail.locator('.live > summary').click();
    await rail.getByText('engine 47.8 t/s', { exact: true }).waitFor();
    await rail.locator('.cost > summary').click();
    await railFrame.waitForFunction(() => document.querySelector('.cost-total').innerText.startsWith('≥ $'));
    assert.ok((await rail.locator('.cost-total').innerText()).startsWith('≥ $'));
    assert.ok((await rail.locator('.cost-billed').innerText()).startsWith('$'));
    assert.match(await rail.locator('.price-note').innerText(), /no published price/);
    await rail.locator('.session-details > summary').click();
    await rail.getByRole('button', { name: '1 subagent', exact: true }).click();
    await rail.getByText('Check the totals', { exact: true }).click();
    assert.equal(await rail.locator('.sub-detail').getAttribute('aria-pressed'), 'true');
    assert.equal(await rail.locator('.steps').evaluate(el => el.open), true);

    await status.locator('.hero').click();
    await pick('Render');
    await status.getByText(/render 8 \/ 20/).first().waitFor();
    await fact(status, 'memory').getByRole('button', { name: /warning/ }).waitFor();
    assert.equal(await status.locator('.hero').getAttribute('aria-expanded'), 'false');
    await pick('Replay');
    await rail.locator('.axis-to').getByText('ended').waitFor();
    await status.locator('.win').filter({hasText:'ended'}).waitFor();
    const chart = rail.locator('[data-role="live-line"]'), spark = status.locator('.spark-line');
    const before = [await chart.getAttribute('d'), await spark.getAttribute('d')];
    assert.ok(before.every(d => d?.includes('C')));
    const end = await railFrame.evaluate(() => window.gaugeMotionProbe.readings);
    await railFrame.waitForFunction(r => window.gaugeMotionProbe.readings >= r + 2, end);
    assert.deepEqual([await chart.getAttribute('d'), await spark.getAttribute('d')], before);
    // The new model's short step can't inherit the old receipt's engine rate.
    await page.route('**/sample?**', async route => {
      const reply = await route.fetch(), state = await reply.json();
      state.gauge.engineTps = null;
      state.live.lastStep.tps = null;
      await route.fulfill({json:state});
    });
    await status.getByText('too short to rate', {exact:true}).waitFor();
    assert.equal(await status.locator('.value').innerText(), '—');
    await page.evaluate(() => {
      for (const iframe of document.querySelectorAll('iframe')) iframe.contentWindow.postMessage({
        channel: 'openchamber.sdk', v: 1, type: 'session', payload: { session: null },
      }, '*');
    });
    await rail.getByText('No session open').waitFor();
    await status.getByText('Open a chat to read its usage.').waitFor();
    assert.equal(await status.locator('.hero').getAttribute('aria-expanded'), 'false');
    assert.equal(await rail.locator('details[open]').count(), 0);
    await page.close();
    console.log(`PASS ${phone ? '320px touch / Reduce Motion' : '900px desktop / motion'}: Gauge fold, clock, handoffs, receipt, pressure, meter totals, subagent filter, recording and switch`);
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
