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

test('modal de carteira: abre, prende foco, Esc fecha e devolve foco', async ({ page }) => {
  await page.goto('/');
  const trigger = page.getByRole('button', { name: 'or connect a wallet' });
  await trigger.click();
  const dialog = page.getByRole('dialog', { name: 'Connect a wallet' });
  await expect(dialog).toBeVisible();
  for (let i = 0; i < 8; i++) await page.keyboard.press('Tab');
  expect(await dialog.evaluate((d) => d.contains(document.activeElement))).toBe(true);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test('menu mobile abre e fecha com teclado', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Open menu' }).click();
  await expect(page.getByRole('dialog', { name: 'Menu' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog', { name: 'Menu' })).toBeHidden();
});

test('formulário de reserva: erro → sucesso', async ({ page }) => {
  await page.goto('/#reserve');
  await page.getByRole('button', { name: 'Continue to checkout' }).click();
  await expect(page.getByRole('alert')).toBeVisible();
  await page.getByLabel('First name').fill('Ana');
  await page.getByLabel('Last name').fill('Silva');
  await page.locator('#reserve').getByLabel('Email', { exact: true }).fill('ana@example.com');
  await page.locator('#reserve').getByRole('textbox', { name: 'Handle', exact: true }).fill('ana_s');
  await page.getByRole('button', { name: 'Continue to checkout' }).click();
  await expect(page.getByRole('button', { name: 'Back' })).toBeVisible({ timeout: 5000 });
});

test('tabs persona: setas trocam aba', async ({ page }) => {
  await page.goto('/#persona');
  const tab = page.getByRole('tab', { name: 'Personal' });
  await tab.focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('tab', { name: 'Business' })).toHaveAttribute('aria-selected', 'true');
});

test('reduced-motion: marquee estático', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#audience');
  await expect(page.locator('#audience ul').first()).toBeVisible();
  expect(await page.locator('#audience [aria-hidden] li').count()).toBe(0);
});
