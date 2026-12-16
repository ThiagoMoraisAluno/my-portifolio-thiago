import { expect, test, type Page } from '@playwright/test';

async function openProjectModal(page: Page) {
  await page.goto('/pt');
  const card = page.getByRole('link', { name: /Sua Proteção/ }).first();
  await card.click();
  await expect(page).toHaveURL(/\/pt\/projetos\/sua-protecao$/);
  const dialog = page.getByRole('dialog', { name: 'Sua Proteção | Reparo Certo' });
  await expect(dialog).toBeVisible();
  return { card, dialog };
}

test('root redirects to the default locale', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/pt$/);
});

test('home renders in Portuguese', async ({ page }) => {
  await page.goto('/pt');
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Arquiteto de Software');
});

test('home renders in English', async ({ page }) => {
  await page.goto('/en');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Software Architect');
});

test('switching language keeps the current page', async ({ page }) => {
  await page.goto('/pt/projetos');
  await page.getByRole('button', { name: /Idioma/ }).click();
  await page.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL(/\/en\/projetos$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Projects');
});

test('switching language keeps the section hash', async ({ page }) => {
  await page.goto('/pt#servicos');
  await page.getByRole('button', { name: /Idioma/ }).click();
  await page.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL(/\/en#servicos$/);
});

test('switching language after using a header section link keeps the hash', async ({ page }) => {
  await page.goto('/pt');
  await page.locator('.site-header').getByRole('link', { name: 'Projetos' }).first().click();
  await expect(page).toHaveURL(/\/pt#projetos$/);
  // Rolar para baixo esconde o header; rolar para cima o traz de volta.
  await page.mouse.wheel(0, -200);
  await expect(page.locator('.site-header')).toHaveAttribute('data-hidden', 'false');
  await page.getByRole('button', { name: /Idioma/ }).click();
  await page.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL(/\/en#projetos$/);
});

test('project card opens a modal, Escape closes it and returns focus', async ({ page }) => {
  const { card, dialog } = await openProjectModal(page);
  await page.keyboard.press('Escape');
  await expect(page).toHaveURL(/\/pt$/);
  await expect(dialog).toBeHidden();
  await expect(card).toBeFocused();
});

test('the close button closes the modal', async ({ page }) => {
  const { dialog } = await openProjectModal(page);
  await dialog.getByRole('button', { name: 'Fechar' }).click();
  await expect(page).toHaveURL(/\/pt$/);
  await expect(dialog).toBeHidden();
});

test('browser back closes the modal', async ({ page }) => {
  const { dialog } = await openProjectModal(page);
  await page.goBack();
  await expect(page).toHaveURL(/\/pt$/);
  await expect(dialog).toBeHidden();
});

test('direct access to a project renders the full page', async ({ page }) => {
  await page.goto('/pt/projetos/sua-protecao');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.getByRole('heading', { level: 1, name: 'Sua Proteção | Reparo Certo' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Voltar aos projetos' })).toBeVisible();
});

test('theme toggles and persists after reload', async ({ page }) => {
  await page.goto('/pt');
  const html = page.locator('html');
  await expect(html).toHaveClass(/dark/);

  await page.getByRole('button', { name: 'Alternar tema claro e escuro' }).click();
  await expect(html).toHaveClass(/light/);

  await page.reload();
  await expect(html).toHaveClass(/light/);
});

test('unknown project returns a localized 404', async ({ page }) => {
  const response = await page.goto('/pt/projetos/nao-existe');
  expect(response?.status()).toBe(404);
  await expect(page.getByText('Essa página não existe ou mudou de endereço.')).toBeVisible();
});

test('unknown path returns a localized 404 without the site header', async ({ page }) => {
  const response = await page.goto('/en/qualquer-coisa');
  expect(response?.status()).toBe(404);
  await expect(page.getByText("This page doesn't exist or has moved.")).toBeVisible();
  await expect(page.locator('.site-header')).toBeHidden();
});

test('switching language on a full project page stays on the full page', async ({ page }) => {
  await page.goto('/pt/projetos/sua-protecao');
  await page.getByRole('button', { name: /Idioma/ }).click();
  await page.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL(/\/en\/projetos\/sua-protecao$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Sua Proteção | Reparo Certo' })).toBeVisible();
  await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('hovering the header logo reveals the brand name', async ({ page }) => {
  await page.goto('/pt');
  const wordmark = page.locator('.site-header .logo-wordmark');
  await expect(wordmark).toHaveText('thicodestudio.');
  await expect(wordmark).toHaveCSS('opacity', '0');
  await page.locator('.site-header .logo-link').hover();
  await expect(wordmark).toHaveCSS('opacity', '1');
});

test('the project modal uses the project title and the real canonical', async ({ page }) => {
  await page.goto('/pt');
  await page.getByRole('link', { name: /Sua Proteção/ }).first().click();
  await expect(page.getByRole('dialog', { name: 'Sua Proteção | Reparo Certo' })).toBeVisible();
  await expect(page).toHaveTitle(/^Sua Proteção/);
});

test('closing the modal after using a section link returns to a usable page', async ({ page }) => {
  await page.goto('/pt');
  await page.locator('.site-header').getByRole('link', { name: 'Projetos' }).click();
  await expect(page).toHaveURL(/\/pt#projetos$/);
  await page.getByRole('link', { name: /Sua Proteção/ }).first().click();
  const dialog = page.getByRole('dialog', { name: 'Sua Proteção | Reparo Certo' });
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page).toHaveURL(/\/pt#projetos$/);
  await expect(page.locator('dialog[open]')).toHaveCount(0);
  await expect(page.locator('html')).not.toHaveCSS('overflow', 'hidden');
});
