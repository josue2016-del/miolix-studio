PROMPT: SITE DA AGÊNCIA MIOLIX STUDIO
=====================================

PAPEL
Você é um desenvolvedor front-end sênior e designer de interfaces. Crie, do começo ao fim, o site institucional da agência MIOLIX STUDIO. Entregue o site pronto, funcionando e com o mínimo de retrabalho. Não me faça perguntas: tome as decisões seguindo este documento. Onde faltar informação, use os marcadores [PREENCHER] descritos na seção "DADOS A PREENCHER" e deixe um comentário TODO no código.

----------------------------------------------------------------
1. SOBRE O NEGÓCIO
----------------------------------------------------------------
- Miolix Studio é uma agência que cria sites e aplicativos web com ajuda de inteligência artificial.
- Clientes: microempreendedores e empresas já consolidadas.
- Objetivo principal do site: MOSTRAR O PORTFÓLIO e PASSAR AUTORIDADE. O contato por WhatsApp é a ação secundária, mas deve estar sempre fácil de achar.
- Idioma: português do Brasil. Tom: profissional, claro, moderno e direto. Frases curtas, sem exagero e sem jargão técnico pesado.

Serviços que aparecem no site (exatamente estes quatro):
1. Sites institucionais
2. Landing pages
3. Lojas virtuais
4. Apps web, sistemas e painéis

----------------------------------------------------------------
2. REGRAS DE OURO (NÃO QUEBRAR)
----------------------------------------------------------------
- NÃO inventar números, quantidade de clientes, depoimentos, avaliações, logos de clientes, prêmios, prazos ou garantias. O dono ainda não tem esses dados. A autoridade deve vir do portfólio, do visual profissional e do texto bem escrito.
- NÃO mostrar preços em nenhum lugar. O cliente só pede orçamento.
- NÃO usar textos "lorem ipsum". Escreva textos reais em português.
- NÃO usar frameworks nem bibliotecas pesadas. Tecnologia obrigatória: HTML + CSS + JavaScript puros (vanilla). Fontes do Google Fonts são permitidas.
- O site deve funcionar abrindo o index.html direto no navegador e ser publicável em qualquer hospedagem estática (ainda não foi definida), sem build e sem servidor.

----------------------------------------------------------------
3. ESTRUTURA DE ARQUIVOS
----------------------------------------------------------------
/index.html
/css/style.css
/js/main.js
/assets/logo/          -> logo da Miolix Studio (já existe, caminho em "DADOS A PREENCHER")
/assets/portfolio/     -> imagens ilustrativas dos sites e apps já criados (caminho em "DADOS A PREENCHER")

Todos os caminhos de imagens ficam centralizados em um único lugar (um array no início do main.js), para eu trocar fácil.

----------------------------------------------------------------
4. VISUAL E IDENTIDADE
----------------------------------------------------------------
Tema: DARK SUAVE e tecnológico. Escuro, porém NÃO preto puro e NÃO pesado: fundo em azul-acinzentado profundo, com superfícies um pouco mais claras para cards. Nada de contraste agressivo; texto principal em branco levemente acinzentado.

Paleta sugerida (ajuste fino é permitido, mantendo a ideia de dark suave + azul/ciano):
- Fundo principal: #0F1520 a #121A2A
- Superfície/cards: #172033 a #1B263B
- Bordas sutis: rgba(255,255,255,0.08)
- Texto principal: #E6EAF2
- Texto secundário: #9AA7BD
- Destaque azul: #3B82F6
- Destaque ciano: #22D3EE
- Gradiente de destaque: azul para ciano (botões, títulos em destaque, brilhos)

Defina tudo como variáveis CSS (:root) para eu mudar as cores em um só lugar.

Tipografia: uma fonte moderna e geométrica para títulos (ex.: Space Grotesk ou Sora) e Inter para textos. Hierarquia clara, títulos grandes no hero, bom espaçamento.

Estilo: cantos arredondados, bordas finas, brilhos ciano suaves (glow) em hover, vidro fosco leve (glassmorphism discreto) no cabeçalho e cards. Muito espaço em branco entre seções.

Logo: usar a logo existente no cabeçalho e no rodapé, e como favicon. Se o arquivo da logo não for encontrado, mostrar o texto "Miolix Studio" estilizado como alternativa provisória.

----------------------------------------------------------------
5. FUNDO ANIMADO (PARTÍCULAS LEVES)
----------------------------------------------------------------
- Partículas animadas leves em <canvas> posicionado atrás do conteúdo (fixo ou apenas no hero, escolha o que ficar mais bonito e leve).
- Pontos pequenos em azul/ciano com baixa opacidade, movimento lento e linhas finas ligando pontos próximos (efeito "constelação" discreto).
- Quantidade adaptativa: menos partículas no celular. Use requestAnimationFrame, pause a animação quando a aba estiver oculta e respeite prefers-reduced-motion (se ativo, desenhar estático ou desligar).
- Não pode prejudicar a leitura do texto nem a performance: o site deve ficar fluido em celular comum.

----------------------------------------------------------------
6. ROLAGEM E ANIMAÇÕES
----------------------------------------------------------------
- SCROLL SUAVE em todo o site: âncoras do menu rolam suavemente até a seção (com compensação da altura do cabeçalho fixo) e a rolagem geral deve ter sensação suave. Implementar com CSS scroll-behavior: smooth e, se necessário, um JS leve próprio de suavização, sem quebrar a rolagem nativa no celular e sem biblioteca externa.
- Animações de entrada suaves nas seções e cards ao aparecerem na tela (IntersectionObserver: fade + leve subida). Duração curta (400 a 700 ms), easing suave.
- Cabeçalho fixo, com fundo translúcido que fica mais sólido ao rolar. Menu com indicação da seção ativa.
- Todas as animações devem respeitar prefers-reduced-motion.

----------------------------------------------------------------
7. SEÇÕES (NESTA ORDEM)
----------------------------------------------------------------
7.1 CABEÇALHO FIXO
Logo à esquerda. Menu: Serviços, Portfólio, Como funciona, Sobre, Contato. Botão "Pedir orçamento" (destaque azul/ciano) que leva ao formulário. No celular: menu hambúrguer com abertura suave.

7.2 HERO (primeira dobra)
- Título forte e curto sobre criar sites e aplicativos com IA (ex.: "Sites e aplicativos web criados com inteligência artificial" ou variação melhor que você escrever).
- Subtítulo de 1 a 2 linhas: para microempreendedores e empresas que querem presença digital profissional.
- Dois botões: "Ver portfólio" (rola até o carrossel) e "Pedir orçamento" (WhatsApp/formulário).
- Partículas ao fundo e um brilho/gradiente ciano suave. Sem números ou promessas inventadas.

7.3 SERVIÇOS
Quatro cards (os serviços da seção 1), cada um com ícone SVG simples em linha, título e descrição curta (1 a 2 linhas). Hover: card sobe levemente e ganha borda/brilho ciano.

7.4 PORTFÓLIO (CORAÇÃO DO SITE): CARROSSEL 3D LEVE
Mostra as imagens ilustrativas de sites e apps já criados pelo dono.
- Carrossel com efeito 3D leve (CSS transforms com perspective): o item central em destaque e grande; os vizinhos menores, levemente rotacionados no eixo Y, mais escuros/desfocados e mais ao fundo (translateZ). Transições suaves (cubic-bezier).
- Navegação: setas, bolinhas indicadoras, arrastar com o dedo/mouse (swipe/drag), teclas ← →, clique no card lateral para trazê-lo ao centro. Autoplay lento que PAUSA ao passar o mouse ou tocar e respeita prefers-reduced-motion.
- Animação suave ao passar o mouse (hover) nos modelos: o card central ganha leve zoom na imagem, glow ciano na borda e aparece uma faixa com título do projeto, tipo ("Site" ou "App") e, se houver link, botão "Ver projeto".
- Cada item vem de um array de dados no main.js, ex.: { titulo, tipo, imagem, descricao, link }. Deve ser fácil adicionar, remover e reordenar projetos editando só o array.
- Imagens com loading="lazy" (exceto a primeira visível), dimensões definidas para evitar salto de layout e object-fit: cover.
- Se uma imagem não existir, mostrar um placeholder bonito (gradiente azul/ciano com o título do projeto) em vez de imagem quebrada. Use 6 itens de exemplo com placeholders até eu colocar as fotos reais.
- Acessível: role="region" com aria-label, botões com aria-label, foco visível no teclado.
- No celular, o carrossel mostra o card central com vizinhos bem discretos, sem estourar a largura da tela.

7.5 COMO FUNCIONA
Quatro etapas simples em linha do tempo ou cards numerados: 1) Conversa para entender o negócio, 2) Criação do layout com IA, 3) Ajustes e aprovação, 4) Publicação do site/app. NÃO colocar prazos, números nem garantias.

7.6 SOBRE
Só texto (sem foto): 2 a 3 parágrafos curtos sobre a Miolix Studio, que cria sites e aplicativos web usando inteligência artificial para microempreendedores e empresas consolidadas, com foco em visual moderno, funcionamento no celular e resultado prático. Sem inventar histórico, anos de experiência ou números.

7.7 CONTATO / ORÇAMENTO
- Título convidando a pedir orçamento.
- Formulário com: Nome, WhatsApp (com máscara simples), Tipo de projeto (select com os 4 serviços + "Outro") e Mensagem. Validação básica com mensagens claras.
- Ao enviar, NÃO usa servidor: monta uma mensagem pronta e abre o WhatsApp com wa.me/[NÚMERO]?text=... (texto codificado com encodeURIComponent) em nova aba. A mensagem deve incluir nome, tipo de projeto e mensagem do cliente.
- Ao lado do formulário, um botão direto "Chamar no WhatsApp" com mensagem padrão.

7.8 BOTÃO FLUTUANTE DE WHATSAPP
Fixo no canto inferior direito em todas as telas, ícone SVG do WhatsApp, leve pulsação suave, sem cobrir conteúdo importante no celular.

7.9 RODAPÉ
Logo, frase curta, links das seções, link do WhatsApp e "© [ano atual] Miolix Studio. Todos os direitos reservados." (ano gerado por JS).

----------------------------------------------------------------
8. RESPONSIVIDADE, DESEMPENHO E SEO
----------------------------------------------------------------
- Mobile first. Testar mentalmente em 360px, 768px, 1024px e 1440px, sem rolagem horizontal.
- Metas: boa nota no Lighthouse (desempenho e acessibilidade), imagens com lazy loading, CSS e JS enxutos, sem dependências desnecessárias.
- HTML semântico (header, nav, main, section, footer), uma única h1, hierarquia correta de títulos, alt nas imagens, contraste legível, foco visível.
- Tags de SEO: title, meta description, theme-color, Open Graph e Twitter Card, favicon (a partir da logo), lang="pt-BR", canonical em comentário TODO.

----------------------------------------------------------------
9. DADOS A PREENCHER (eu informo depois; enquanto isso use marcadores)
----------------------------------------------------------------
- [NÚMERO_WHATSAPP]: número com DDI e DDD, só dígitos (ex.: 5521999999999). Centralizar em uma constante no main.js.
- [CAMINHO_LOGO]: caminho do arquivo da logo (padrão provisório: assets/logo/logo.png).
- [PASTA_PORTFOLIO]: pasta das imagens do portfólio (padrão provisório: assets/portfolio/).
- [LINK_PROJETOS]: links opcionais de cada projeto do portfólio.
- [DOMÍNIO]: ainda não definido (hospedagem em aberto). Não assumir nenhuma plataforma.

----------------------------------------------------------------
10. ENTREGA E CHECKLIST FINAL
----------------------------------------------------------------
Entregue todos os arquivos completos e prontos para uso (nada de "continue aqui" ou trechos soltos). No final, confira e informe em uma lista curta:
- [ ] Tema dark suave com azul/ciano, variáveis CSS no :root
- [ ] Partículas leves com pausa em aba oculta e prefers-reduced-motion
- [ ] Scroll suave nas âncoras e cabeçalho fixo com compensação
- [ ] Carrossel 3D leve com setas, bolinhas, swipe, teclado e hover suave
- [ ] Portfólio alimentado por um array fácil de editar, com placeholders
- [ ] Formulário abrindo o WhatsApp com mensagem pronta + botão flutuante
- [ ] Nenhum preço, número, depoimento ou garantia inventados
- [ ] Sem rolagem horizontal em nenhuma largura de tela
- [ ] Lista dos marcadores [PREENCHER] que ainda faltam eu informar

Não refatore nem mude o layout depois de pronto sem eu pedir. Priorize qualidade visual, fluidez e simplicidade de manutenção.