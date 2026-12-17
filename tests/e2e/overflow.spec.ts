import { expect, test } from '@playwright/test';
import { mkdirSync } from 'node:fs';

const WIDTHS = [320, 375, 768, 1024, 1440];
mkdirSync('screenshots', { recursive: true });

for (const width of WIDTHS) {
  test(`sem scroll horizontal e texto sem estouro @${width}`, async ({ page }) => {
    const external: string[] = [];
    page.on('request', (r) => { if (!r.url().startsWith('http://localhost:4173') && !r.url().startsWith('data:')) external.push(r.url()); });
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    // Rola a página para disparar os Reveal.
    const h = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < h; y += 500) await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(600);

    const { sw, iw } = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
    expect(sw).toBeLessThanOrEqual(iw);

    // Texto: scrollWidth > clientWidth só é aceito com truncate/clamp intencional ou dentro de mockups.
    const overflowing = await page.evaluate(() => {
      const bad: string[] = [];
      document.querySelectorAll('main h1, main h2, main h3, main p, main a, main button, main label, footer a').forEach((el) => {
        const e = el as HTMLElement;
        if (e.closest('[aria-hidden="true"]')) return;
        const cs = getComputedStyle(e);
        const intentional = cs.textOverflow === 'ellipsis' || cs.webkitLineClamp !== 'none' || cs.overflow === 'hidden';
        if (!intentional && e.scrollWidth > e.clientWidth + 1 && e.clientWidth > 0) bad.push(`${e.tagName}: ${e.textContent?.slice(0, 40)}`);
      });
      return bad;
    });
    expect(overflowing).toEqual([]);
    expect(external).toEqual([]);
    expect(await page.locator('main > section, main > div > section').count()).toBeGreaterThanOrEqual(12);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({ path: `screenshots/landing-${width}.png`, fullPage: true });
  });
}
