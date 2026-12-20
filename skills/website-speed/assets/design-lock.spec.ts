// Design lock: full-page screenshots of every key page on a phone and a desktop.
// Record once against the unchanged site, then never update, loosen, or delete it.
//   URL=<base url> npx playwright test design-lock.spec.ts --update-snapshots   # record the baseline
//   URL=<base url> npx playwright test design-lock.spec.ts                      # check it
import { test, expect } from '@playwright/test';

// Every key page, as paths from the base URL.
const PAGES = ['/'];
// Only for elements that change on their own (carousel, rotating banner, video, countdown, live date),
// each one noted in PERF.md. Prefer FREEZE_CSS, which keeps the element in the lock: CSS scoped to
// that element that pins it to its first state, with !important so the page's script cannot switch it.
// A Content-Security-Policy that blocks inline styles blocks this too: if the pin has no effect, look
// for a CSP error in the console. Do not turn CSP off here, or the lock stops seeing what visitors see.
const FREEZE_CSS = '';
// Selectors to mask, only for what CSS cannot pin (a playing video, a live date). A mask hides an
// element's pixels but not its size.
const MASK: string[] = [];

const DEVICES = {
  // Device pixels at 2x, with touch, so image quality and touch-only CSS are checked as phones show them.
  phone: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
};

if (!process.env.URL) throw new Error('Set URL to the base URL of the production build, e.g. URL=http://localhost:3000');
test.use({ baseURL: process.env.URL });
test.describe.configure({ timeout: 120_000 });

for (const [name, device] of Object.entries(DEVICES)) {
  test.describe(name, () => {
    test.use(device);
    for (const path of PAGES) {
      test(`${path} @ ${name}`, async ({ page }) => {
        // If a page never goes quiet (polling, streaming), use 'load' here instead.
        await page.goto(path, { waitUntil: 'networkidle' });
        if (FREEZE_CSS) await page.addStyleTag({ content: FREEZE_CSS });
        // Scroll to trigger lazy content, then wait for fonts and images.
        await page.evaluate(async () => {
          for (let y = 0; y < document.documentElement.scrollHeight; y += 400) {
            window.scrollTo(0, y);
            await new Promise((r) => setTimeout(r, 100));
          }
          window.scrollTo(0, 0);
          await document.fonts.ready;
          // Bounded wait: a lazy image that never becomes visible (hidden slide, closed menu) never loads.
          const settled = (img: HTMLImageElement) => Promise.race([
            new Promise((r) => { img.addEventListener('load', r, { once: true }); img.addEventListener('error', r, { once: true }); }),
            new Promise((r) => setTimeout(r, 5_000)),
          ]);
          await Promise.all([...document.images].filter((img) => !img.complete).map(settled));
        });
        await expect(page).toHaveScreenshot({
          fullPage: true,
          animations: 'disabled',
          scale: 'device',
          mask: MASK.map((selector) => page.locator(selector)),
          maxDiffPixelRatio: 0.001,
          timeout: 30_000,
        });
      });
    }
  });
}
