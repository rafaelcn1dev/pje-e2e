---
inclusion: always
---
# Contexto do projeto pje-e2e

Testes E2E com Playwright para o PJe rodando localmente. O repositório é separado do `c:\dev\pje` e não depende do código Java: os testes abrem um navegador e acessam uma URL. Detalhes do ambiente e achados estão em `docs/ambiente-e-achados.md`.

## Regras

- Responder em português do Brasil.
- Não alterar nada em `c:\dev\pje`.
- Não fazer commit nem push sem pedido explícito.
- Não gravar senhas em arquivos versionados. Usuário e senha ficam só no `.env`, que está no `.gitignore`.
- Nunca apontar os testes para produção. Só ambiente local com banco de teste.

## Node

O Node padrão da máquina é o 10.16.3 e não serve (Playwright exige 18+). Não usar `nvm use`, que exige administrador. Prefixar o PATH da sessão:

```bash
export PATH="/c/Users/rafacTJ/AppData/Roaming/nvm/v22.22.1:$PATH"
```

```powershell
$env:PATH = "$env:APPDATA\nvm\v22.22.1;$env:PATH"
```

No PowerShell, `npm.ps1` e `npx.ps1` não imprimem nada e não instalam. Usar `npm.cmd` e `npx.cmd`, ou o Git Bash.

## Comandos

```bash
npx playwright test                                              # tudo, headless
npx playwright test --headed                                     # com janela
npx playwright test --ui                                         # modo interativo
npx playwright test login.spec.ts --project=chromium-sem-login   # só a tela de login
npx playwright test --project=setup --headed                     # só o login real
npx playwright codegen http://localhost:8081/pje/login.seam      # gravar passos
npx playwright show-report
```

## Estrutura

- `playwright.config.ts`: `baseURL` vem de `PJE_BASE_URL` e termina com `/`, para `page.goto('login.seam')` resolver dentro de `/pje/`. `workers: 1`, porque o PJe local é pesado.
- Projeto `setup` (`tests/auth.setup.ts`): faz login uma vez e grava `.auth/user.json`.
- Projeto `chromium`: usa a sessão salva e roda os demais testes.
- Projeto `chromium-sem-login`: roda só `tests/login.spec.ts`, sem sessão.
- Seletores JSF por sufixo de id, porque o JSF prefixa com o form: `input[id$="username"]`, `input[id$="password"]`, `[id$="btnEntrar"]`.

## Ambiente local

- 1G: `http://localhost:8080/pje`. 2G: `http://localhost:8081/pje`. Alternar pelo `PJE_BASE_URL` no `.env`.
- O JBoss precisa estar no ar antes de rodar os testes. Para conferir: `Get-NetTCPConnection -State Listen -LocalPort 8080,8081`.
- O `.env` é criado a partir do `.env.example`.
