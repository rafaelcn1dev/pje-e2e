import { test, expect } from '@playwright/test';

test('tela de login carrega', async ({ page }) => {
  const resposta = await page.goto('login.seam');
  expect(resposta?.status()).toBeLessThan(400);
  await expect(page.locator('input[id$="username"]').first()).toBeVisible();
  await expect(page.locator('input[id$="password"]').first()).toBeVisible();
});
