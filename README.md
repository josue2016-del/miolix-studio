# Miolix Studio

Código original preservado, organizado para continuidade por outra IA.

## Estrutura

```text
miolix-studio/
├── index.html              # Página principal (textos com data-i18n)
├── briefing.html           # Briefing guiado (8 etapas, 3 idiomas)
├── admin.html              # Área restrita (login Supabase Auth)
├── css/
│   ├── style.css           # Estilos e adaptação a telas
│   ├── briefing.css        # Estilos exclusivos do briefing
│   └── admin.css           # Estilos da área administrativa
├── js/
│   ├── i18n.js             # Dicionários PT-BR / EN / ES + detecção
│   ├── main.js             # Interações e configurações
│   ├── briefing.js         # Perguntas, regras e saídas do briefing
│   ├── briefing-store.js   # Config Supabase + INSERT por REST
│   └── admin.js            # Login, lista e downloads do admin
├── supabase/migrations/
│   └── 001_briefings.sql   # Tabela + RLS
├── mcp/opencode.json.template # MCP oficial do Supabase (OpenCode)
├── docs/
│   ├── requisitos.md       # Documento original
│   └── backend-supabase.md # Como configurar o backend
├── assets/
│   ├── logo/logo.webp     # Logo usada nas páginas (29 KB)
│   ├── logo/logo.png      # Logo para og:image / twitter:image
│   └── portfolio/         # 4 capturas reais convertidas para WebP
└── README.md
```

## Executar

Sem instalação de dependências e sem compilação. Na pasta `miolix-studio`, execute `python3 -m http.server 8000` e acesse `http://localhost:8000`. As fontes do Google requerem internet; há fontes alternativas no CSS.

## Estado atual

Leia `docs/backend-supabase.md` para configurar o salvamento dos briefings e a área admin. O backend está em **scaffold com `[PREENCHER]`** — sem chaves, o site segue funcionando como antes.

Já configurado:
- WhatsApp real (`5521976815857`) em `js/main.js` — botões e formulário funcionando.
- Logo instalada em `assets/logo/logo.png` (usada no cabeçalho, rodapé e favicon).
- Portfólio com 4 projetos reais (Miolix Agenda e Hebrom), imagens WebP em `assets/portfolio/`, cada uma com link público em `MEDIA.projects`.
- Tema azul/ciano com variáveis CSS no `:root`, easing customizado e feedback de pressão nos botões.
- SEO: `canonical`, `og:url`, `og:image` e `twitter:image` apontando para `https://miolixstudio.netlify.app/`.
- **Idiomas PT-BR / EN / ES** com detecção automática por geolocalização (`ipapi.co/json/`, sem chave) e seletor manual no rodapé.
- **Briefing guiado** em `briefing.html`: 8 etapas, autosave no navegador, retomada, perguntas específicas por tipo de projeto, tela de revisão e saídas por WhatsApp / e-mail / download / copiar. Aceita `?tipo=site|landing|loja|app-web|app-windows`. O briefing entregue ao dono é gerado em português.

### Como funciona o idioma
**Idioma principal: PT-BR.** A troca automática ocorre **somente pelo país** de origem (o idioma do navegador é ignorado):
- Países de língua espanhola → `es`
- US, GB, CA, AU, NZ, IE → `en`
- Brasil e qualquer outro país → `pt-BR` (padrão)

Ordem de precedência: escolha manual (localStorage) > idioma salvo > geolocalização > `pt-BR`.
A consulta ao GeoIP acontece no máximo uma vez por visitante (cache em `miolix_auto_lang`), com timeout de 2,5s e fallback silencioso.
Para adicionar ou editar textos, altere os dicionários no início de `js/i18n.js`. Chaves usadas no HTML: `data-i18n`, `data-i18n-aria`, `data-i18n-ph`, `data-i18n-content`.

### Pendências do briefing (Fase 1)
Em `js/briefing.js`, no topo, preencher:
- `EMAIL_RECEBIMENTO` — e-mail que recebe os briefings
- `EMAIL_ENDPOINT` — URL do serviço de formulário para e-mail (Formspree / Web3Forms / FormSubmit)

Enquanto `EMAIL_ENDPOINT` estiver vazio, o botão de e-mail usa `mailto:` como alternativa; baixar e copiar funcionam sempre. As perguntas ficam no array `STEPS` e os textos da interface no objeto `UI` (ambos em `js/briefing.js`). Os blocos específicos por tipo estão em `typeFields()`.

### Performance em celulares (iPhone / Android)
- Logo em WebP (`assets/logo/logo.webp`, 29 KB) para cabeçalho, rodapé, favicon e pré-carregamento; o PNG continua apenas no `og:image`/`twitter:image` (compatibilidade social).
- Google Fonts carregado sem bloquear a primeira pintura (`media="print"` + `onload`), com fontes de sistema como fallback.
- Partículas do hero: menos pontos em telas pequenas, resolução limitada a 1,5× no celular e pausa quando a aba/hero não está visível. `prefers-reduced-motion` é respeitado.
- `viewport-fit=cover` + `env(safe-area-inset-*)` para notch do iPhone; alvos de toque maiores e blur reduzido em telas até 600px.
- Imagens do portfólio: WebP, `loading="lazy"` nas laterais, `decoding="async"` e dimensões fixas (sem salto de layout).

Medição local (servidor estático sem gzip): FCP ~590 ms e ~113 KB na home; FCP ~730 ms e ~131 KB no briefing. Lighthouse 100/100 nas duas páginas.

Pendência opcional:
- Substituir `og:image` / `twitter:image` por uma imagem de compartilhamento 1200×630 quando você tiver uma.
- Se criar URLs separadas por idioma, adicionar tags `hreflang` no head (hoje o idioma é trocado via JS na mesma URL).

O formulário encaminha a solicitação ao WhatsApp; não há servidor de envio, banco de dados nem credenciais incluídas. As pastas de imagens estão vazias porque nenhum desses arquivos foi fornecido; o código mantém alternativas visuais quando faltam imagens.

Incluídos somente código-fonte, destinos de imagens e documentação de continuidade. Sem dependências, arquivos gerados, caches ou metadados de repositório.
