# pje-e2e

Testes E2E com Playwright para o PJe rodando localmente. O repositório não depende do código Java: os testes abrem o navegador e acessam uma URL.

## Pré-requisitos

- Node 18 ou superior. O Node padrão da máquina é o 10.16.3 e não serve.
- PJe local no ar (2G em `:8081` ou 1G em `:8080`).
- Usuário de teste com senha válida no banco que o JBoss local usa. Nunca use produção.

## Trocar o Node sem `nvm use`

O `nvm use` exige administrador. Em vez disso, coloque a pasta do Node 22 na frente do PATH da sessão.

Git Bash:

```bash
export PATH="/c/Users/rafacTJ/AppData/Roaming/nvm/v22.22.1:$PATH"
```

PowerShell (use `npm.cmd` e `npx.cmd`, porque o `npm.ps1` não produz saída):

```powershell
$env:PATH = "$env:APPDATA\nvm\v22.22.1;$env:PATH"
```

## Instalação

```bash
cp .env.example .env     # ajuste os valores se precisar
npm install
npx playwright install chromium
```

O `.env`, `.auth/`, `node_modules/`, `test-results/` e `playwright-report/` ficam fora do git.

## Comandos

```bash
npx playwright test                 # tudo, headless
npx playwright test --headed        # com janela
npx playwright test --ui            # modo interativo
npx playwright codegen http://localhost:8081/pje/login.seam   # gravar passos
npx playwright show-report
```

Só a tela de login, sem sessão salva:

```bash
npx playwright test login.spec.ts --project=chromium-sem-login
```

## Alternar entre 1G e 2G

Edite `PJE_BASE_URL` no `.env`:

- 1G: `http://localhost:8080/pje`
- 2G: `http://localhost:8081/pje`

A senha do usuário precisa estar definida no banco do grau que o JBoss em uso aponta (`pje_jud1g_t2` ou `pje_jud2g_t2`).

## Como funciona

- O projeto `setup` (`tests/auth.setup.ts`) faz login uma vez e grava `.auth/user.json`.
- O projeto `chromium` reaproveita essa sessão nos demais testes.
- O projeto `chromium-sem-login` roda só `login.spec.ts`, sem sessão.
- `workers: 1`, porque o PJe local é pesado.
- Os seletores JSF usam sufixo de id, por exemplo `input[id$="username"]`.
