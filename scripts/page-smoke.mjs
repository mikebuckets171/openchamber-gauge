// Exercise the packaged guests, including the phone's about:srcdoc entry
// point. Use an installed Chrome; no browser or model download during tests.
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
    page.on('pageerror', error => errors.push(error.message));
    await page.addInitScript(() => {
      const probe = window.gaugeMotionProbe = { handoffs: 0, readings: 0 };
      const animate = Element.prototype.animate;
      Element.prototype.animate = function (...args) {
        if (this.matches('.tps-sub, .last, .last-line')) probe.handoffs++;
        return animate.apply(this, args);
      };
      window.addEventListener('message', event => {
        if (event.data?.type === 'result' && event.data.payload?.body) probe.readings++;
      });
    });
    await page.goto(url);
    const status = page.frameLocator('#status');
    const rail = page.frameLocator('#panel');
    const pick = name => page.getByRole('button', { name, exact: true }).click();
    for (const view of [status, rail]) {
      await view.getByText('Reading prompt · 62%', { exact: true }).waitFor();
      assert.equal(await view.locator('.speed-value b').innerText(), '0');
      assert.equal(await view.locator('.gauge-track').getAttribute('data-visible'), 'true');
      assert.equal(await view.locator('.dot').first().evaluate(el => getComputedStyle(el).animationName), 'none');
      assert.equal(await view.locator('body').evaluate(el => el.ownerDocument.URL), 'about:srcdoc');
      assert.ok(await view.locator('[data-chart]').first().evaluate(el => el.clientWidth > 40));
      assert.equal(await view.locator('html').evaluate(el => el.scrollWidth <= el.clientWidth + 1), true);
      assert.equal(await view.locator('details').evaluate(el => el.open), false);
      assert.equal(await view.locator('body').evaluate(() => window.gaugeMotionProbe.handoffs), 0);
    }
    const initialHeight = await status.locator('body').evaluate(() => innerHeight);
    await status.locator('summary').focus();
    await page.keyboard.press('Enter');
    await status.getByText('Mac memory', { exact: true }).waitFor();
    assert.equal(await status.getByText('Engine speed', { exact: true }).isVisible(), false);
    const liveFrame = await (await page.locator('#status').elementHandle()).contentFrame();
    await liveFrame.waitForFunction(h => innerHeight > h + 50 && document.body.scrollHeight <= innerHeight + 1, initialHeight);
    assert.equal(await status.locator('summary').evaluate(el => document.activeElement === el), true);
    if (phone) {
      assert.ok((await status.locator('summary').boundingBox()).height >= 44);
      assert.equal(await status.locator('.gauge-track i').evaluate(el => getComputedStyle(el).transitionDuration), '0s');
    }
    const numberX = (await status.locator('.tps').boundingBox()).x;
    const graphX = (await status.locator('.spark').boundingBox()).x;
    await pick('Write');
    await liveFrame.waitForFunction(() => Number(document.querySelector('.tps').textContent) > 10);
    assert.ok(Math.abs((await status.locator('.tps').boundingBox()).x - numberX) < 1);
    assert.ok(Math.abs((await status.locator('.spark').boundingBox()).x - graphX) < 1);
    assert.equal(await status.locator('.gauge-track').getAttribute('data-visible'), 'false');
    assert.equal(await status.locator('details').evaluate(el => el.open), true);
    await rail.locator('.tps-sub').filter({hasText: 'chars/s'}).waitFor();
    const railFrame = await (await page.locator('#panel').elementHandle()).contentFrame();
    for (const frame of [liveFrame, railFrame]) {
      const readings = await frame.evaluate(() => window.gaugeMotionProbe.readings);
      await frame.waitForFunction(since => window.gaugeMotionProbe.readings >= since + 2, readings);
      assert.equal(await frame.evaluate(() => window.gaugeMotionProbe.handoffs), phone ? 0 : 1);
    }

    await pick('Run tool');
    await status.getByText('running a tool', { exact: true }).waitFor();
    await pick('Finish');
    await rail.getByText('engine 47.8 t/s', { exact: true }).waitFor();
    await status.getByText(/47.8 t\/s · last step/).waitFor();
    await liveFrame.waitForFunction(() => document.querySelector('.tps').textContent === '0');
    assert.ok((await rail.locator('.cost-total').innerText()).startsWith('≥ $'));
    assert.ok((await rail.locator('.cost-billed').innerText()).startsWith('$'));
    assert.match(await rail.locator('.price-note').innerText(), /no published price/);
    await rail.getByRole('button', { name: '1 subagent', exact: true }).click();
    await rail.getByText('Check the totals', { exact: true }).click();
    assert.equal(await rail.locator('.sub-detail').getAttribute('aria-pressed'), 'true');
    await pick('Render');
    await status.getByText(/ComfyUI · Step 8 \/ 20/).waitFor();
    await status.locator('summary').getByText(/memory warning/).waitFor();
    await pick('Replay');
    await rail.locator('.axis-to').getByText('ended').waitFor();
    const before = await rail.locator('[data-role="live-line"]').getAttribute('d');
    assert.ok(before?.includes('C'));
    const end = await railFrame.evaluate(() => window.gaugeMotionProbe.readings);
    await railFrame.waitForFunction(r => window.gaugeMotionProbe.readings >= r + 2, end);
    assert.equal(await rail.locator('[data-role="live-line"]').getAttribute('d'), before);

    await page.evaluate(() => {
      for (const iframe of document.querySelectorAll('iframe')) iframe.contentWindow.postMessage({
        channel: 'openchamber.sdk', v: 1, type: 'session', payload: { session: null },
      }, '*');
    });
    await rail.getByText('No session open').waitFor();
    await status.getByText('Open a chat to read its usage.').waitFor();
    assert.equal(await status.locator('details').evaluate(el => el.open), false);
    await page.close();
    console.log(`PASS ${phone ? '320px touch / Reduce Motion' : '900px desktop / motion'}: both guests, handoffs, receipt, prices, subagent filter, replay and session switch`);
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
