# Backend de briefings — Supabase (scaffold)

Status: **configuração parcial**. A URL e a chave anon já foram preenchidas em `js/briefing-store.js` (projeto `cgwotxblhbldfdslgire`). Faltam: confirmar o e-mail do admin e criar a tabela `briefings`. Até lá, o envio ao banco falha silenciosamente e o site segue funcionando com WhatsApp / e-mail / baixar / copiar.

## Arquivos criados

| Arquivo | Função |
|---|---|
| `supabase/migrations/001_briefings.sql` | Tabela `briefings` + RLS (visitante só insere; admin lê/apaga) |
| `js/briefing-store.js` | Config Supabase + envio via REST (somente chave **anon**, pública) |
| `briefing.html` | Carrega o store e salva ao finalizar |
| `js/briefing.js` | Chama `persistBriefing()` e mostra "salvo"/"falhou" na tela final |
| `admin.html` / `css/admin.css` / `js/admin.js` | Área restrita com login, lista e download `.md`/`.txt`/`.json` |
| `mcp/opencode.json.template` | Config do MCP oficial do Supabase para o OpenCode |

## Passo a passo

1. **Criar projeto** no Supabase (https://supabase.com/dashboard). Copie a **Project URL** e a chave **anon / publishable**.
2. **Executar o SQL**: abra o SQL Editor do projeto e rode `supabase/migrations/001_briefings.sql`. (Ou peça ao MCP: `apply_migration`.)
3. **Criar o usuário admin**: Authentication → Users → Add user → e-mail + senha. As credenciais estão em `C:\Vault\Segredos\Miolix-Admin.md`. **Nem e-mail nem senha ficam no código**: digite os dois no login. O campo de senha usa `autocomplete="current-password"`, então o navegador pode salvar e preencher depois.
4. **Preencher `js/briefing-store.js`**:
   ```js
   const SUPABASE_URL = 'https://SEU-PROJETO.supabase.co';
   const SUPABASE_ANON_KEY = 'sua-chave-anon-publica';
   ```
   A chave anon é pública: o que impede leitura é o **RLS**, não o segredo da chave.
5. **Publicar** a pasta do site. O briefing passa a ser salvo automaticamente ao clicar em "Briefing pronto!".
6. **Admin**: abrir `admin.html`, entrar com o usuário do passo 3, baixar ou excluir. A página tem `noindex` e **não é linkada** em nenhum lugar do site.
7. **MCP (OpenCode)**:
   - Copiar `mcp/opencode.json.template` para `~/.config/opencode/opencode.json` (mesclando com a config existente).
   - Substituir `[PREENCHER: PROJECT_REF]` pelo id do projeto.
   - Rodar `opencode mcp auth supabase` e concluir o login no navegador.
   - Reiniciar o OpenCode. A IA passa a ver as ferramentas `list_tables`, `execute_sql` etc.
   - A URL já vem com `read_only=true&features=database`: a IA **só lê** o banco.

## Segurança

- **Nunca** colocar `service_role` no front. Com OAuth do MCP, ela não é necessária.
- Mesmo que alguém abra `admin.html`, sem token de admin a lista fica vazia — a proteção é o RLS no banco.
- Cuidado com **prompt injection**: o texto do briefing é dado não confiável. Peça sempre consultas estreitas (ex.: `select code, nome, created_at from briefings order by created_at desc limit 10`) e revise antes de agir.
- INSERT anônimo é aberto a qualquer visitante. Se virar spam, adicionar rate limit/CAPTCHA (TODO no SQL).

## Verificação pendente (após preencher)

- [ ] INSERT de teste aparece na tabela
- [ ] Admin com senha errada não vê nada
- [ ] Admin logado baixa `.md`, `.txt` e `.json`
- [ ] MCP conecta e lista a tabela em modo read-only
