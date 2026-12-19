import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { mkdirSync } from 'node:fs';

mkdirSync('screenshots', { recursive: true });

const primary = (p: Page) => p.getByTestId('primary-action');
/** Espera a primária ficar habilitada e clica (um evento por clique). */
async function press(p: Page) {
  await expect(primary(p)).not.toHaveAttribute('aria-disabled', 'true');
  await primary(p).click();
}
async function load(p: Page, q = '') {
  await p.goto(`/dashboard?speed=4${q}`);
  await press(p);
  await expect(primary(p)).toHaveText(/Avançar etapa/);
}

test('contadores derivados e estado vazio', async ({ page }) => {
  await page.goto('/dashboard');
  await expect(page.getByTestId('counters')).toHaveText('6 fases • 48 tarefas • 12 entregáveis');
  await expect(primary(page)).toHaveText(/Carregar pauta/);
  await expect(page.locator('[data-region]')).toHaveCount(6);
  await expect(page.locator('[data-region=A]')).toContainText('Aguardando: Pauta');
});

test('cada clique = uma operação no log; acúmulo de entregáveis', async ({ page }) => {
  await load(page);
  await expect(page.getByTestId('log-count')).toHaveText('(1)');
  await press(page);
  await expect(page.locator('[data-region=A]')).toHaveAttribute('data-state', 'executando');
  await expect(page.getByTestId('log-count')).toHaveText('(2)');
  await expect(page.locator('[data-region=D]')).toContainText('Aguardando: Iceberg, Ontologia');
  // Fase 01 inteira.
  for (let i = 0; i < 30; i++) {
    await expect(primary(page)).not.toHaveAttribute('aria-disabled', 'true');
    if (/Ir para/.test((await primary(page).textContent()) ?? '')) break;
    await primary(page).click();
  }
  await expect(page.getByTestId('deliverables-count')).toHaveText('(2/12)');
  await press(page); // ADVANCE_PHASE
  await expect(page.locator('#canvas h2')).toHaveText('System Modeling');
  await expect(page.getByTestId('deliverables-count')).toHaveText('(2/12)');
  await expect(page.locator('[data-region=A]')).toHaveAttribute('data-state', 'pronta');
});

test('linked brushing: canvas ↔ documento', async ({ page }) => {
  await load(page);
  await press(page);
  const docSpan = page.locator('article [data-span=s_mobilidade]');
  await expect(docSpan).toBeVisible();
  await page.locator('[data-region=A] [data-span=s_mobilidade]').hover();
  await expect(docSpan).toHaveAttribute('aria-pressed', 'true');
  await page.mouse.move(0, 0);
  await docSpan.hover();
  await expect(page.locator('[data-region=A] li[data-span=s_mobilidade]')).toHaveClass(/bg-action-soft/);
});

test('teclado: Espaço avança, A seleciona região, ← volta a visão', async ({ page }) => {
  await page.goto('/dashboard?speed=4');
  await expect(primary(page)).toHaveText(/Carregar pauta/);
  await page.keyboard.press('Space');
  await expect(primary(page)).toHaveText(/Avançar etapa/);
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('[data-region=A]')).toHaveAttribute('data-state', 'executando');
  await page.keyboard.press('b');
  await expect(page.locator('[data-region=B] h3 button')).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('ArrowLeft');
  await expect(page.locator('[data-region=B] h3 button')).toHaveAttribute('aria-pressed', 'false');
  // Roving tabindex na grade.
  await page.locator('[data-region=A] h3 button').focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('[data-region=B] h3 button')).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(page.locator('[data-region=E] h3 button')).toBeFocused();
});

test('erro bloqueia só a atividade e dependentes; retry recupera', async ({ page }) => {
  await load(page, '&falha=p01.ontologia');
  for (let i = 0; i < 12; i++) {
    await expect(primary(page)).not.toHaveAttribute('aria-busy', 'true');
    if ((await page.locator('[data-region=C]').getAttribute('data-state')) === 'erro') break;
    await press(page);
  }
  await expect(primary(page)).toHaveText('Aguardando nova tentativa');
  await expect(page.locator('[data-region=B]')).toHaveAttribute('data-state', 'concluida');
  await expect(page.locator('[data-region=E]')).toHaveAttribute('data-state', 'bloqueada');
  await expect(page.locator('[data-region=C]')).toHaveAttribute('data-state', 'erro');
  await page.locator('[data-region=C]').getByRole('button', { name: 'Tentar novamente' }).click();
  await expect(page.locator('[data-region=C]')).toHaveAttribute('data-state', 'pronta');
});

for (const [w, h] of [[1440, 900], [1024, 768], [390, 844]] as const) {
  test(`axe, sem overflow e sem requisição externa @${w}`, async ({ page }) => {
    const external: string[] = [];
    page.on('request', (r) => { if (!r.url().startsWith('http://localhost:4173') && !r.url().startsWith('data:')) external.push(r.url()); });
    await page.setViewportSize({ width: w, height: h });
    await load(page);
    for (let i = 0; i < 5; i++) await press(page);
    await expect(primary(page)).not.toHaveAttribute('aria-disabled', 'true');
    await page.waitForTimeout(700);
    const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    expect(r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => `${v.id}: ${v.nodes[0]?.target}`)).toEqual([]);
    const { sw, iw } = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
    expect(sw).toBeLessThanOrEqual(iw);
    expect(external).toEqual([]);
    await page.screenshot({ path: `screenshots/dashboard-${w}.png`, fullPage: w !== 1440 });
  });
}
