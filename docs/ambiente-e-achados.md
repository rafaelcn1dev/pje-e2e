# Ambiente e achados do pje-e2e

Registro da sessão de 07/12/2026, em que o projeto foi migrado de `c:\dev\pje\e2e` para este repositório. Serve de consulta futura.

## Por que um repositório separado

Os testes E2E não dependem do código Java. Mantê-los fora do `c:\dev\pje` evita poluir o `git status` do PJe.

## Estado verificado em 07/12/2026

- `npx playwright test --headed` rodou 3 testes contra o 2G (`:8081`) e os 3 passaram: login real (`setup`), tela de login (`chromium-sem-login`) e painel com sessão salva (`chromium`).
- O reCAPTCHA do botão Entrar (`onclick="return executarReCaptcha();"` em `loginOld.xhtml`) não travou o login local.
- Só o 2G estava no ar naquela sessão. O 1G (`:8080`) não foi testado.

## Versões

- Node usado: 22.22.1, pela pasta do nvm. Disponíveis em `C:\Users\rafacTJ\AppData\Roaming\nvm`: 10.16.3, 18.20.8, 20.20.2, 22.17.1 e 22.22.1.
- O Volta também está instalado (`C:\Users\rafacTJ\.volta`) e tem 20.19.5, 20.20.2 e 22.23.1. O nvm e o Volta disputam o PATH. O `node` que responde por padrão é o 10.16.3, de `C:\Program Files\nodejs`.
- `@playwright/test` 1.65.2, `dotenv` 18.0.10, `typescript` 7.0.2, `@types/node` 26.6.11.
- O Chromium fica no cache global `C:\Users\rafacTJ\AppData\Local\ms-playwright` e é reaproveitado.

## Banco e usuário de teste

- O JBoss local usa `shdbbouncer01.tjpe.gov.br:6432`, com os bancos `pje_jud1g_t2` (1G) e `pje_jud2g_t2` (2G). Não usa o H06.
- O MCP `pje-t2-2g` aponta para `pje_jud2g_21`, que parece erro de digitação e não é o banco do JBoss local.
- O usuário de teste (login em `PJE_USUARIO` no `.env`) existe em `pje_jud1g_t2`, com status `A` e hash bcrypt `$2a$12$`. O `pgcrypto` está instalado nesse banco.
- A senha do usuário precisa estar definida no banco do grau que o JBoss em uso aponta. Se o login falhar com credencial inválida, redefinir a senha no DBeaver, nunca em produção. O `run_write` do MCP bloqueia esse UPDATE ("DDL/controle de transação"), então a alteração é manual.

```sql
UPDATE acl.tb_usuario_login
SET ds_senha = crypt('<senha>', gen_salt('bf', 12)),
    in_status_senha = 'A',
    hash_ativacao_senha = null,
    dt_validade_senha = current_date + 180
WHERE ds_login = '<login>';
```

## Atenção de segurança

O `.kiro/settings/mcp.json` do projeto `c:\dev\pje` tem senhas de banco em texto puro, inclusive de produção, e não está no `.gitignore` da raiz daquele projeto. Isso é um risco de vazamento por commit.

## Problemas conhecidos

- `nvm use` exige administrador. Usar o PATH da sessão.
- `npm.ps1` e `npx.ps1` do PowerShell não produzem saída e não instalam. Usar `npm.cmd`, `npx.cmd` ou o Git Bash.
- Se `login.seam` falhar por causa do reCAPTCHA, investigar e ajustar `tests/auth.setup.ts`. Ainda não foi necessário.

## Próximos passos possíveis

- Testar contra o 1G (`:8080`) quando o JBoss estiver no ar.
- Adicionar o MCP do Playwright em `.kiro/settings/mcp.json` deste workspace, para o Kiro navegar no PJe. Também exige Node 18+.
- Copiar as regras `humanizer-textos` e `git-regras` do PJe para `.kiro/steering/`, se quiser o mesmo comportamento aqui.
- Apagar `c:\dev\pje\e2e\` (cópia provisória) quando o repositório novo estiver validado.
