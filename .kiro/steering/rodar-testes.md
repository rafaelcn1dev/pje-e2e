---
inclusion: auto
name: rodar-testes
description: Procedimento obrigatório quando o usuário pedir para rodar ou executar os testes Playwright deste projeto.
---

# Rodar testes

Executar os comandos em `C:\dev\pje-e2e`.

Antes de tudo, trocar o Node da sessão. O padrão da máquina é o Node 10, que não serve.

Git Bash:

```bash
export PATH="/c/Users/rafacTJ/AppData/Roaming/nvm/v22.22.1:$PATH"
```

PowerShell:

```powershell
$env:PATH = "$env:APPDATA\nvm\v22.22.1;$env:PATH"
```

No PowerShell, usar `npx.cmd` no lugar de `npx`, porque o `npx.ps1` não funcionou nesta máquina.

Depois, escolher o teste conforme o pedido:

```bash
# Só a tela de login carregando (sem logar)
npx playwright test login.spec.ts --project=chromium-sem-login

# Login real com usuário e senha, e depois o painel
npx playwright test --headed

# Só o login real (setup)
npx playwright test --project=setup --headed

# Modo interativo
npx playwright test --ui
```
