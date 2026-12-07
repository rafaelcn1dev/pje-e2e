import { test, expect } from '@playwright/test';

// Usa a sessao criada em auth.setup.ts
test('usuario logado nao volta para a tela de login', async ({ page }) => {
  await page.goto('home.seam');
  await expect(page).not.toHaveURL(/login(Old)?\.seam/);
});
