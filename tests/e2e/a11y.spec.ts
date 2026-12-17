import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('axe: sem violações sérias ou críticas', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  const serious = r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
  expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(' | ')}`)).toEqual([]);
});

test('um único h1 e skip-link como primeiro foco', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toHaveCount(1);
  await page.keyboard.press('Tab');
  await expect(page.locator(':focus')).toHaveText('Skip to content');
});

test('hero: e-mail inválido mostra erro; válido mostra sucesso', async ({ page }) => {
  await page.goto('/');
  const field = page.getByRole('textbox', { name: 'Wallet address or email' });
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(field).toHaveAttribute('aria-invalid', 'true');
  await field.fill('ana@example.com');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('status')).toBeVisible({ timeout: 5000 });
});

test('vídeo: botão alterna play/pause por teclado', async ({ page }) => {
  await page.goto('/#video');
  const play = page.getByRole('button', { name: 'Play video' });
  await play.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('button', { name: 'Pause video' })).toHaveAttribute('aria-pressed', 'true');
});

test('layout da referência: 6 FeatureRows alternando fundo', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const rows = page.locator('#features > section');
  await expect(rows).toHaveCount(6);
  const bgs = await rows.evaluateAll((els) => els.map((e) => getComputedStyle(e).backgroundColor));
  expect(bgs[0]).not.toBe(bgs[1]);
  expect(bgs[0]).toBe(bgs[2]);
  expect(bgs[1]).toBe(bgs[3]);
});
