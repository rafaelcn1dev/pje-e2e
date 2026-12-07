import { test as setup, expect } from '@playwright/test';

const arquivoSessao = '.auth/user.json';

// Faz login uma vez e guarda a sessao para os demais testes.
setup('login com usuario e senha', async ({ page }) => {
  const usuario = process.env.PJE_USUARIO;
  const senha = process.env.PJE_SENHA;
  if (!usuario || !senha) {
    throw new Error('Defina PJE_USUARIO e PJE_SENHA no arquivo .env');
  }

  await page.goto('login.seam');

  // Os ids JSF vem prefixados pelo form (ex.: loginForm:username)
  await page.locator('input[id$="username"]:not([disabled])').first().fill(usuario);
  await page.locator('input[id$="password"]:not([disabled])').first().fill(senha);
  await page.locator('[id$="btnEntrar"]:not([disabled])').first().click();

  // Saiu da tela de login
  await expect(page).not.toHaveURL(/login(Old)?\.seam/, { timeout: 30_000 });

  await page.context().storageState({ path: arquivoSessao });
});
