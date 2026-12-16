import { expect, test } from '@playwright/test';

test('section link scrolls with Lenis and stops below the header', async ({ page }) => {
  await page.goto('/pt');
  await expect(page.locator('html')).toHaveClass(/lenis/);
  await page.locator('.site-header').getByRole('link', { name: 'Sobre' }).click();
  await expect(page).toHaveURL(/\/pt#sobre$/);
  await expect
    .poll(async () => page.locator('#sobre').evaluate((el) => Math.round(el.getBoundingClientRect().top)), { timeout: 5000 })
    .toBeLessThan(140);
  const top = await page.locator('#sobre').evaluate((el) => el.getBoundingClientRect().top);
  expect(top).toBeGreaterThanOrEqual(0);
});

test('modal opened after a section link closes and releases the page', async ({ page }) => {
  await page.goto('/pt');
  await page.locator('.site-header').getByRole('link', { name: 'Projetos' }).click();
  await expect(page).toHaveURL(/\/pt#projetos$/);
  await page.getByRole('link', { name: /Sua Proteção/ }).first().click();
  const dialog = page.getByRole('dialog', { name: 'Sua Proteção | Reparo Certo' });
  await expect(dialog).toBeVisible();
  await expect(page.locator('html')).toHaveClass(/lenis-stopped/);
  await dialog.getByRole('button', { name: 'Fechar' }).click();
  await expect(page.locator('dialog[open]')).toHaveCount(0);
  await expect(page).toHaveURL(/\/pt#projetos$/);
  await expect(page.locator('html')).not.toHaveClass(/lenis-stopped/);
  const before = await page.evaluate(() => window.scrollY);
  await page.mouse.wheel(0, 800);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(before + 100);
});

test.describe('mobile', () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test('brand name is always visible and the bottom nav shows', async ({ page }) => {
    await page.goto('/pt');
    await expect(page.locator('.site-header .logo-wordmark')).toHaveCSS('opacity', '1');
    await expect(page.locator('.mobile-nav')).toBeVisible();
  });
});
