'use strict';
// Briefing guiado da Miolix Studio — vanilla, sem servidor e sem chaves no código.
// TODO[PREENCHER]: informar EMAIL_RECEBIMENTO e EMAIL_ENDPOINT abaixo quando criar a conta do serviço de e-mail.
// TODO[PREENCHER]: enquanto EMAIL_ENDPOINT estiver vazio, o envio usa mailto: como plano alternativo.
const WHATSAPP_NUMBER = '5521976815857'; // mesmo número do site principal
const EMAIL_RECEBIMENTO = ''; // TODO[PREENCHER]: ex.: contato@miolixstudio.com.br
const EMAIL_ENDPOINT = '';    // TODO[PREENCHER]: URL do Formspree / Web3Forms / FormSubmit
const STORAGE_KEY = 'miolix_briefing_v1';
const DNS = '[[DNS]]'; // marcador interno para "Preciso de ajuda para definir"

// ---------- Helpers de texto ----------
const L = (pt, en, es) => ({ 'pt-BR': pt, en, es });
const O = (value, pt, en, es) => ({ value, label: L(pt, en, es) });
const lang = () => (window.MIOLIX_I18N && window.MIOLIX_I18N.current()) || 'pt-BR';
const tr = obj => (obj && (obj[lang()] || obj['pt-BR'])) || '';
const u = key => tr(UI[key]);
// Rótulo de campo: pode ser um objeto com 3 idiomas ou uma chave do dicionário UI.
const fieldLabel = f => (typeof f.label === 'string' ? u(f.label) : tr(f.label));
const firstLang = (en, es, pt) => (lang() === 'en' ? en : lang() === 'es' ? es : pt);

// ---------- Textos fixos da interface ----------
const UI = {
  metaTitle: L('Briefing — Miolix Studio', 'Briefing — Miolix Studio', 'Briefing — Miolix Studio'),
  metaDesc: L('Conte o que você quer criar em poucos minutos. Responda nosso briefing guiado e receba um orçamento mais preciso.', 'Tell us what you want to create in a few minutes. Answer our guided briefing and get a more accurate quote.', 'Cuéntanos qué quieres crear en pocos minutos. Responde nuestro briefing guiado y recibe un presupuesto más preciso.'),
  navBriefing: L('Briefing', 'Briefing', 'Briefing'),
  introEyebrow: L('BRIEFING GUIADO', 'GUIDED BRIEFING', 'BRIEFING GUIADO'),
  introTitle: L('Vamos descobrir o que você precisa.', "Let's find out what you need.", 'Descubramos lo que necesitas.'),
  introDesc: L('Responda com calma, uma pergunta por vez. Se não souber, tudo bem: escolha "Não sei responder" e seguimos juntos.', 'Answer at your own pace, one question at a time. If you do not know, that is fine: choose "I do not know" and we will figure it out together.', 'Responde con calma, una pregunta a la vez. Si no lo sabes, está bien: elige "No lo sé" y lo descubrimos juntos.'),
  time: L('Leva cerca de 5 a 10 minutos.', 'Takes about 5 to 10 minutes.', 'Toma unos 5 a 10 minutos.'),
  back: L('← Voltar ao início', '← Back to home', '← Volver al inicio'),
  noscript: L('Este briefing precisa de JavaScript. Para pedir um orçamento, use o WhatsApp ou o formulário na página inicial.', 'This briefing needs JavaScript. To request a quote, use WhatsApp or the form on the home page.', 'Este briefing necesita JavaScript. Para pedir un presupuesto, usa WhatsApp o el formulario de la página principal.'),
  step: L('Etapa {c} de {t}', 'Step {c} of {t}', 'Paso {c} de {t}'),
  optional: L('(opcional)', '(optional)', '(opcional)'),
  dns: L('Não sei responder', 'I do not know', 'No lo sé'),
  dnsValue: L('Preciso de ajuda para definir', 'I need help defining this', 'Necesito ayuda para definir esto'),
  errRequired: L('Este campo é importante. Se não souber, use "Não sei responder".', 'This field matters. If you do not know, use "I do not know".', 'Este campo importa. Si no lo sabes, usa "No lo sé".'),
  errPhone: L('Informe o WhatsApp com DDD (10 ou 11 dígitos).', 'Enter your WhatsApp with area code (10 or 11 digits).', 'Indica tu WhatsApp con código de área (10 u 11 dígitos).'),
  errEmail: L('Confira o e-mail informado.', 'Please check the e-mail address.', 'Revisa el correo indicado.'),
  resumeTitle: L('Você já tem uma resposta salva.', 'You have a saved answer.', 'Ya tienes una respuesta guardada.'),
  resumeDesc: L('Quer continuar de onde parou ou começar de novo?', 'Continue where you left off or start over?', '¿Continuar donde lo dejaste o empezar de nuevo?'),
  resumeYes: L('Continuar de onde parou', 'Continue where I left off', 'Continuar donde lo dejé'),
  resumeNo: L('Começar de novo', 'Start over', 'Empezar de nuevo'),
  reviewTitle: L('Revise antes de enviar', 'Review before sending', 'Revisa antes de enviar'),
  reviewDesc: L('Esta é a leitura que a Miolix Studio vai fazer do seu projeto. Pode corrigir qualquer bloco.', 'This is how Miolix Studio will understand your project. You can correct any block.', 'Así es como Miolix Studio entenderá tu proyecto. Puedes corregir cualquier bloque.'),
  reviewEdit: L('Editar', 'Edit', 'Editar'),
  empty: L('Não informado', 'Not provided', 'No informado'),
  doneTitle: L('Briefing pronto!', 'Briefing ready!', '¡Briefing listo!'),
  doneDesc: L('Escolha como quer enviar. Você também pode baixar ou copiar o texto completo.', 'Choose how to send it. You can also download or copy the full text.', 'Elige cómo enviarlo. También puedes descargar o copiar el texto completo.'),
  code: L('Código do briefing', 'Briefing code', 'Código del briefing'),
  langNote: L('O briefing entregue à Miolix Studio é escrito em português.', 'The briefing delivered to Miolix Studio is written in Portuguese.', 'El briefing entregado a Miolix Studio está escrito en portugués.'),
  wa: L('Enviar pelo WhatsApp', 'Send via WhatsApp', 'Enviar por WhatsApp'),
  email: L('Enviar por e-mail', 'Send by e-mail', 'Enviar por correo'),
  md: L('Baixar .md', 'Download .md', 'Descargar .md'),
  txt: L('Baixar .txt', 'Download .txt', 'Descargar .txt'),
  copy: L('Copiar briefing', 'Copy briefing', 'Copiar briefing'),
  copyOk: L('Briefing copiado!', 'Briefing copied!', '¡Briefing copiado!'),
  copyFail: L('Não foi possível copiar. Use o botão de baixar.', 'Could not copy. Use the download button.', 'No se pudo copiar. Usa el botón de descargar.'),
  sending: L('Enviando...', 'Sending...', 'Enviando...'),
  emailOk: L('Briefing enviado por e-mail.', 'Briefing sent by e-mail.', 'Briefing enviado por correo.'),
  emailFail: L('Não foi possível enviar pelo formulário. Abrimos seu aplicativo de e-mail como alternativa.', 'Could not send through the form. We opened your e-mail app as an alternative.', 'No se pudo enviar por el formulario. Abrimos tu aplicación de correo como alternativa.'),
  emailMissing: L('O envio por e-mail ainda não foi configurado. Use baixar, copiar ou WhatsApp.', 'E-mail delivery is not configured yet. Use download, copy or WhatsApp.', 'El envío por correo aún no está configurado. Usa descargar, copiar o WhatsApp.'),
  images: L('Para fechar seu briefing, envie sua logo e imagens pelo WhatsApp ou cole o link da pasta.', 'To finish your briefing, send your logo and images on WhatsApp or paste the folder link.', 'Para terminar tu briefing, envía tu logo e imágenes por WhatsApp o pega el enlace de la carpeta.'),
  waFull: L('O briefing completo foi enviado por e-mail ou pode ser baixado/copiado na tela final.', 'The full briefing was sent by e-mail or can be downloaded/copied on the final screen.', 'El briefing completo se envió por correo o se puede descargar/copiar en la pantalla final.'),
  waImages: L('Posso enviar logo e imagens por aqui.', 'I can send the logo and images here.', 'Puedo enviar el logo y las imágenes aquí.'),
  privacy: L('Seus dados ficam neste navegador até você enviar e são usados só para este orçamento. Ao enviar, as informações saem do navegador e não podem ser apagadas do destinatário.', 'Your data stays in this browser until you send it and is used only for this quote. Once sent, the information leaves the browser and cannot be erased from the recipient.', 'Tus datos permanecen en este navegador hasta que los envíes y se usan solo para este presupuesto. Al enviarlos, la información sale del navegador y no puede borrarse del destinatario.'),
  consent: L('Autorizo a Miolix Studio a usar estas informações para elaborar meu projeto e entrar em contato.', 'I authorize Miolix Studio to use this information to prepare my project and contact me.', 'Autorizo a Miolix Studio a usar esta información para preparar mi proyecto y contactarme.'),
  clear: L('Apagar meus dados deste navegador', 'Erase my data from this browser', 'Borrar mis datos de este navegador'),
  clearConfirm: L('Confirmar limpeza?', 'Confirm erase?', '¿Confirmar borrado?'),
  cleared: L('Dados apagados deste navegador.', 'Data erased from this browser.', 'Datos borrados de este navegador.'),
  sent: L('Envio concluído.', 'Sent.', 'Enviado.'),
  nextStep: L('A Miolix Studio vai analisar e entrar em contato pelo WhatsApp.', 'Miolix Studio will review it and get in touch on WhatsApp.', 'Miolix Studio lo revisará y te contactará por WhatsApp.'),
  saving: L('Salvando briefing no servidor...', 'Saving briefing to the server...', 'Guardando el briefing en el servidor...'),
  saved: L('Briefing salvo no servidor.', 'Briefing saved to the server.', 'Briefing guardado en el servidor.'),
  saveFail: L('Não foi possível salvar no servidor. Envie por e-mail ou WhatsApp.', 'Could not save to the server. Send it by e-mail or WhatsApp.', 'No se pudo guardar en el servidor. Envíalo por correo o WhatsApp.'),
  materialsIntro: L('Imagens, logo e vídeos podem ser enviados pelo WhatsApp depois deste briefing ou por link de pasta. Não há upload de arquivos nesta página.', 'Images, logo and videos can be sent on WhatsApp after this briefing or through a folder link. There is no file upload on this page.', 'Las imágenes, el logo y los vídeos se pueden enviar por WhatsApp después de este briefing o mediante un enlace de carpeta. No hay carga de archivos en esta página.'),
  typeAux: L('Pelo que você respondeu, uma recomendação aparece no resumo final.', 'Based on your answers, a recommendation appears in the final summary.', 'Según tus respuestas, aparece una recomendación en el resumen final.'),
  prev: L('← Voltar', '← Back', '← Atrás'),
  next: L('Continuar →', 'Continue →', 'Continuar →')
};

// ---------- Perguntas (array único, fácil de editar) ----------
const TIPOS = {
  site: L('Site institucional', 'Institutional website', 'Sitio institucional'),
  landing: L('Landing page', 'Landing page', 'Landing page'),
  loja: L('Loja virtual', 'Online store', 'Tienda virtual'),
  'app-web': L('Aplicativo web', 'Web app', 'Aplicación web'),
  'trafego-pago': L('Tráfego pago (leads)', 'Paid traffic (leads)', 'Tráfico pago (leads)'),
  'app-windows': L('Aplicativo para Windows', 'Windows app', 'Aplicación para Windows'),
  'nao-sei': L('Ainda não sei', 'I do not know yet', 'Aún no lo sé')
};

const STEPS = [
  {
    id: 'tipo',
    title: L('O que você quer criar?', 'What do you want to create?', '¿Qué quieres crear?'),
    hint: L('Escolha a opção que mais se aproxima.', 'Choose the option that is closest.', 'Elige la opción más cercana.'),
    fields: [{ key: 'tipo', type: 'cards', required: true, label: L('Tipo de projeto', 'Project type', 'Tipo de proyecto'), options: [
      O('site', 'Site institucional (apresentar a empresa)', 'Institutional website (present the company)', 'Sitio institucional (presentar la empresa)'),
      O('landing', 'Landing page (vender ou captar contatos)', 'Landing page (sell or capture contacts)', 'Landing page (vender o captar contactos)'),
      O('loja', 'Loja virtual (vender produtos online)', 'Online store (sell products online)', 'Tienda virtual (vender productos online)'),
      O('app-web', 'Aplicativo web (usado pela internet)', 'Web app (used over the internet)', 'Aplicación web (usada por internet)'),
      O('trafego-pago', 'Tráfego pago (gerar leads)', 'Paid traffic (generate leads)', 'Tráfico pago (generar leads)'),
      O('app-windows', 'Aplicativo para Windows (instalado no computador)', 'Windows app (installed on the computer)', 'Aplicación para Windows (instalada en el equipo)'),
      O('nao-sei', 'Ainda não sei (quero ajuda para decidir)', 'I do not know yet (help me decide)', 'Aún no lo sé (ayúdame a decidir)')
    ] }]
  },
  {
    id: 'voce',
    title: L('Sobre você e a empresa', 'About you and your company', 'Sobre ti y tu empresa'),
    hint: L('Só o nome e o WhatsApp são obrigatórios. O resto pode ficar em branco.', 'Only name and WhatsApp are required. The rest can be left blank.', 'Solo el nombre y el WhatsApp son obligatorios. El resto puede quedar en blanco.'),
    fields: [
      { key: 'nome', type: 'text', required: true, label: L('Seu nome', 'Your name', 'Tu nombre'), ph: L('Como podemos chamar você?', 'What should we call you?', '¿Cómo te llamamos?') },
      { key: 'whatsapp', type: 'tel', required: true, label: L('WhatsApp com DDD', 'WhatsApp with area code', 'WhatsApp con código de área'), ph: L('(00) 00000-0000', '(00) 00000-0000', '(00) 00000-0000') },
      { key: 'email', type: 'email', label: L('E-mail', 'E-mail', 'Correo electrónico'), ph: L('voce@empresa.com', 'you@company.com', 'tu@empresa.com') },
      { key: 'empresa', type: 'text', label: L('Nome da empresa ou do projeto', 'Company or project name', 'Nombre de la empresa o proyecto') },
      { key: 'cidade', type: 'text', label: L('Cidade e estado', 'City and state', 'Ciudad y estado') },
      { key: 'tamanho', type: 'select', label: L('Tamanho do negócio', 'Business size', 'Tamaño del negocio'), options: [
        O('mei', 'MEI / autônomo', 'Freelancer / self-employed', 'Autónomo'), O('micro', 'Microempresa', 'Micro business', 'Microempresa'),
        O('pequena', 'Pequena empresa', 'Small business', 'Pequeña empresa'), O('media', 'Média empresa', 'Medium business', 'Mediana empresa'),
        O('grande', 'Grande empresa', 'Large business', 'Gran empresa'), O('abrindo', 'Ainda vou abrir', 'I am still starting', 'Todavía voy a abrir')
      ] },
      { key: 'segmento', type: 'text', label: L('Segmento', 'Industry', 'Sector'), ph: L('Ex.: barbearia, advocacia, restaurante', 'E.g. barbershop, law firm, restaurant', 'Ej.: barbería, abogacía, restaurante') },
      { key: 'tempo', type: 'text', label: L('Há quanto tempo a empresa existe?', 'How long has the business been around?', '¿Desde cuándo existe la empresa?') },
      { key: 'links', type: 'textarea', label: L('Links atuais (site, Instagram, Facebook, Google Meu Negócio)', 'Current links (website, Instagram, Facebook, Google Business)', 'Enlaces actuales (sitio, Instagram, Facebook, Google Mi Negocio)') }
    ]
  },
  {
    id: 'negocio',
    title: L('Sobre o negócio', 'About the business', 'Sobre el negocio'),
    hint: L('Conte com suas palavras. Exemplos curtos ajudam bastante.', 'Use your own words. Short examples help a lot.', 'Usa tus propias palabras. Los ejemplos cortos ayudan mucho.'),
    fields: [
      { key: 'faz', type: 'textarea', required: true, label: L('O que a empresa faz ou vende?', 'What does the company do or sell?', '¿Qué hace o vende la empresa?'), help: L('Ex.: "Cortamos cabelo e barba com agendamento pelo WhatsApp."', 'E.g. "We cut hair and beards with booking via WhatsApp."', 'Ej.: "Cortamos cabello y barba con reserva por WhatsApp."') },
      { key: 'servicos', type: 'list', label: L('Principais serviços ou produtos (um por linha)', 'Main services or products (one per line)', 'Servicios o productos principales (uno por línea)') },
      { key: 'diferencial', type: 'textarea', label: L('O que torna você diferente dos concorrentes?', 'What makes you different from competitors?', '¿Qué te diferencia de la competencia?') },
      { key: 'publico', type: 'textarea', label: L('Quem são seus clientes? (perfil, idade, onde estão)', 'Who are your customers? (profile, age, location)', '¿Quiénes son tus clientes? (perfil, edad, ubicación)') },
      { key: 'area', type: 'select', label: L('Onde você atende?', 'Where do you serve?', '¿Dónde atiendes?'), options: [
        O('cidade', 'Só na cidade', 'Only in the city', 'Solo en la ciudad'), O('estado', 'No estado', 'In the state', 'En el estado'),
        O('brasil', 'No Brasil todo', 'All over Brazil', 'En todo Brasil'), O('mundo', 'Outros países / online', 'Other countries / online', 'Otros países / online')
      ] },
      { key: 'concorrentes', type: 'textarea', label: L('Sites de concorrentes ou empresas que você admira (links)', 'Competitor sites or companies you admire (links)', 'Sitios de competidores o empresas que admiras (enlaces)') }
    ]
  },
  {
    id: 'objetivo',
    title: L('Objetivo do projeto', 'Project goal', 'Objetivo del proyecto'),
    hint: L('Qual é a coisa mais importante que este projeto precisa fazer?', 'What is the single most important thing this project must do?', '¿Qué es lo más importante que debe lograr este proyecto?'),
    fields: [
      { key: 'objetivo', type: 'cards', required: true, label: L('Principal objetivo', 'Main goal', 'Objetivo principal'), options: [
        O('contatos', 'Receber contatos pelo WhatsApp', 'Get contacts via WhatsApp', 'Recibir contactos por WhatsApp'),
        O('vender', 'Vender online', 'Sell online', 'Vender online'),
        O('apresentar', 'Apresentar a empresa', 'Present the company', 'Presentar la empresa'),
        O('cadastros', 'Captar cadastros', 'Capture sign-ups', 'Captar registros'),
        O('agendar', 'Agendar horários', 'Book appointments', 'Reservar horarios'),
        O('processos', 'Organizar processos internos', 'Organize internal processes', 'Organizar procesos internos'),
        O('outro', 'Outro', 'Other', 'Otro')
      ] },
      { key: 'acao', type: 'text', label: L('O que a pessoa deve fazer ao chegar?', 'What should the visitor do on arrival?', '¿Qué debe hacer el visitante al llegar?'), ph: L('Ex.: chamar no WhatsApp, comprar, agendar', 'E.g. chat on WhatsApp, buy, book', 'Ej.: hablar por WhatsApp, comprar, reservar') },
      { key: 'problema', type: 'textarea', label: L('Qual problema você quer resolver?', 'What problem do you want to solve?', '¿Qué problema quieres resolver?') },
      { key: 'sucesso', type: 'textarea', label: L('Como você sabe que deu certo?', 'How will you know it worked?', '¿Cómo sabrás que funcionó?') }
    ]
  },
  {
    id: 'visual',
    title: L('Visual e conteúdo', 'Visual and content', 'Visual y contenido'),
    hint: L('Não sabe escolher? Use "Não sei responder" e decidimos juntos.', 'Not sure? Use "I do not know" and we will decide together.', '¿No sabes? Usa "No lo sé" y lo decidimos juntos.'),
    fields: [
      { key: 'logo', type: 'cards', label: L('Já tem logo?', 'Do you have a logo?', '¿Tienes logo?'), options: [
        O('sim', 'Sim', 'Yes', 'Sí'), O('nao', 'Não', 'No', 'No'), O('criar', 'Quero criar', 'I want to create one', 'Quiero crear uno')
      ] },
      { key: 'cores', type: 'text', label: L('Cores da marca', 'Brand colors', 'Colores de la marca'), ph: L('Ex.: azul e branco', 'E.g. blue and white', 'Ej.: azul y blanco') },
      { key: 'coresEvitar', type: 'text', label: L('Cores que NÃO quer', 'Colors you do NOT want', 'Colores que NO quieres') },
      { key: 'estilo', type: 'cards', label: L('Estilo desejado', 'Desired style', 'Estilo deseado'), options: [
        O('moderno', 'Moderno', 'Modern', 'Moderno'), O('minimalista', 'Minimalista', 'Minimalist', 'Minimalista'),
        O('elegante', 'Elegante', 'Elegant', 'Elegante'), O('divertido', 'Divertido', 'Fun', 'Divertido'),
        O('serio', 'Sério / corporativo', 'Serious / corporate', 'Serio / corporativo'), O('tecnologico', 'Tecnológico', 'Technological', 'Tecnológico')
      ] },
      { key: 'tema', type: 'cards', label: L('Tema', 'Theme', 'Tema'), options: [
        O('claro', 'Claro', 'Light', 'Claro'), O('escuro', 'Escuro', 'Dark', 'Oscuro'), O('tanto', 'Tanto faz', 'Either way', 'Da igual')
      ] },
      { key: 'tom', type: 'cards', label: L('Tom dos textos', 'Tone of the texts', 'Tono de los textos'), options: [
        O('profissional', 'Profissional', 'Professional', 'Profesional'), O('proximo', 'Próximo e simpático', 'Warm and friendly', 'Cercano y simpático'),
        O('descontraido', 'Descontraído', 'Casual', 'Desenfadado'), O('tecnico', 'Técnico', 'Technical', 'Técnico')
      ] },
      { key: 'textos', type: 'cards', label: L('Os textos já estão prontos?', 'Are the texts ready?', '¿Los textos ya están listos?'), options: [
        O('prontos', 'Sim, tenho os textos', 'Yes, I have the texts', 'Sí, tengo los textos'), O('escrever', 'Quero que a agência escreva', 'I want the agency to write them', 'Quiero que la agencia los escriba')
      ] },
      { key: 'secoes', type: 'checks', label: L('Páginas ou seções desejadas', 'Desired pages or sections', 'Páginas o secciones deseadas'), options: [
        O('inicio', 'Início', 'Home', 'Inicio'), O('sobre', 'Sobre', 'About', 'Sobre'), O('servicos', 'Serviços', 'Services', 'Servicios'),
        O('produtos', 'Produtos', 'Products', 'Productos'), O('portfolio', 'Portfólio / galeria', 'Portfolio / gallery', 'Portafolio / galería'),
        O('depoimentos', 'Depoimentos', 'Testimonials', 'Testimonios'), O('faq', 'Perguntas frequentes', 'FAQ', 'Preguntas frecuentes'),
        O('contato', 'Contato', 'Contact', 'Contacto'), O('mapa', 'Localização com mapa', 'Map location', 'Ubicación con mapa'),
        O('blog', 'Blog', 'Blog', 'Blog'), O('area-cliente', 'Área do cliente', 'Client area', 'Área del cliente'), O('outras', 'Outras', 'Others', 'Otras')
      ] },
      { key: 'referencias', type: 'textarea', label: L('Links de referências visuais que você gosta', 'Links to visual references you like', 'Enlaces de referencias visuales que te gustan') }
    ]
  },
  {
    id: 'materiais',
    title: L('Imagens e materiais', 'Images and materials', 'Imágenes y materiales'),
    hint: L('Não precisa anexar arquivos aqui.', 'No need to attach files here.', 'No hay que adjuntar archivos aquí.'),
    fields: [
      { key: 'matHelp', type: 'note', text: 'materialsIntro' },
      { key: 'linkPasta', type: 'url', label: L('Link da pasta com os materiais', 'Link to the folder with materials', 'Enlace de la carpeta con los materiales'), ph: L('https://drive.google.com/...', 'https://drive.google.com/...', 'https://drive.google.com/...'), help: L('Dica: deixe como "qualquer pessoa com o link pode ver".', 'Tip: set it to "anyone with the link can view".', 'Consejo: configura como "cualquiera con el enlace puede ver".') },
      { key: 'materiais', type: 'checks', label: L('O que você já tem?', 'What do you already have?', '¿Qué tienes ya?'), options: [
        O('logo', 'Logo', 'Logo', 'Logo'), O('fotosEmpresa', 'Fotos da empresa', 'Company photos', 'Fotos de la empresa'),
        O('fotosProdutos', 'Fotos de produtos', 'Product photos', 'Fotos de productos'), O('videos', 'Vídeos', 'Videos', 'Vídeos'),
        O('textos', 'Textos', 'Texts', 'Textos'), O('catalogo', 'Catálogo / PDF', 'Catalog / PDF', 'Catálogo / PDF'), O('nada', 'Nada ainda', 'Nothing yet', 'Todavía nada')
      ] },
      { key: 'autorizacao', type: 'checkbox', label: L('Tenho autorização para usar estas imagens e textos', 'I have permission to use these images and texts', 'Tengo autorización para usar estas imágenes y textos') }
    ]
  },
  { id: 'especifico', title: L('Detalhes do seu projeto', 'Project details', 'Detalles de tu proyecto'), hint: '', dynamic: true, fields: [] },
  {
    id: 'prazo',
    title: L('Prazo e detalhes finais', 'Timing and final details', 'Plazo y detalles finales'),
    hint: L('Última etapa antes da revisão.', 'Last step before the review.', 'Último paso antes de la revisión.'),
    fields: [
      { key: 'prazo', type: 'cards', required: true, label: L('Prazo desejado', 'Desired timing', 'Plazo deseado'), options: [
        O('urgente', 'Urgente', 'Urgent', 'Urgente'), O('2semanas', 'Até 2 semanas', 'Within 2 weeks', 'Hasta 2 semanas'),
        O('1mes', 'Até 1 mês', 'Within 1 month', 'Hasta 1 mes'), O('semPressa', 'Sem pressa', 'No rush', 'Sin prisa')
      ] },
      { key: 'investimento', type: 'cards', label: L('Faixa de investimento que você pensa fazer', 'Investment range you have in mind', 'Rango de inversión que tienes en mente'), options: [
        O('naoSei', 'Ainda não sei', 'I do not know yet', 'Aún no lo sé'), O('ate1000', 'Até R$ 1.000', 'Up to R$ 1,000', 'Hasta R$ 1.000'),
        O('1000a3000', 'R$ 1.000 a R$ 3.000', 'R$ 1,000 to R$ 3,000', 'R$ 1.000 a R$ 3.000'),
        O('3000a10000', 'R$ 3.000 a R$ 10.000', 'R$ 3,000 to R$ 10,000', 'R$ 3.000 a R$ 10.000'),
        O('acima10000', 'Acima de R$ 10.000', 'Above R$ 10,000', 'Más de R$ 10.000')
      ] },
      { key: 'dominio', type: 'cards', label: L('Já tem domínio e hospedagem?', 'Do you have a domain and hosting?', '¿Tienes dominio y alojamiento?'), options: [
        O('sim', 'Sim', 'Yes', 'Sí'), O('nao', 'Não', 'No', 'No'), O('ajuda', 'Quero ajuda para escolher', 'I want help choosing', 'Quiero ayuda para elegir')
      ] },
      { key: 'atualizacao', type: 'cards', label: L('Quem vai atualizar o conteúdo depois?', 'Who will update the content later?', '¿Quién actualizará el contenido después?'), options: [
        O('eu', 'Eu mesmo', 'Myself', 'Yo mismo'), O('agencia', 'A agência', 'The agency', 'La agencia'), O('naoSei', 'Ainda não sei', 'Not sure yet', 'Aún no lo sé')
      ] },
      { key: 'como', type: 'text', label: L('Como conheceu a Miolix Studio?', 'How did you hear about Miolix Studio?', '¿Cómo conociste a Miolix Studio?') },
      { key: 'algoMais', type: 'textarea', label: L('Algo mais que devemos saber?', 'Anything else we should know?', '¿Algo más que debamos saber?') },
      { key: 'consent', type: 'checkbox', required: true, label: 'consent' }
    ]
  }
];

// Blocos específicos por tipo (etapa 7)
function typeFields(tipo) {
  const F = (key, type, pt, en, es, extra) => Object.assign({ key, type, label: L(pt, en, es) }, extra || {});
  const req = { required: true };
  if (tipo === 'site') return [
    F('endereco', 'text', 'Endereço', 'Address', 'Dirección'),
    F('horario', 'text', 'Horário de funcionamento', 'Opening hours', 'Horario de atención'),
    F('redes', 'text', 'Redes sociais', 'Social media', 'Redes sociales'),
    F('precisaMapa', 'checkbox', 'Precisa de mapa', 'Needs a map', 'Necesita mapa'),
    F('precisaForm', 'checkbox', 'Precisa de formulário de contato', 'Needs a contact form', 'Necesita formulario de contacto'),
    F('precisaBlog', 'checkbox', 'Precisa de blog', 'Needs a blog', 'Necesita blog'),
    F('precisaGaleria', 'checkbox', 'Precisa de galeria de fotos', 'Needs a photo gallery', 'Necesita galería de fotos'),
    F('qtdPaginas', 'text', 'Quantidade aproximada de páginas', 'Approximate number of pages', 'Cantidad aproximada de páginas')
  ];
  if (tipo === 'landing') return [
    F('oferta', 'textarea', 'Qual produto, serviço ou oferta?', 'Which product, service or offer?', '¿Qué producto, servicio u oferta?', req),
    F('publicoCampanha', 'text', 'Público da campanha', 'Campaign audience', 'Público de la campaña'),
    F('cta', 'text', 'Ação principal (chamar no WhatsApp, comprar, agendar...)', 'Main action (chat, buy, book...)', 'Acción principal (hablar, comprar, reservar...)'),
    F('anunciar', 'select', 'Vai anunciar?', 'Will you run ads?', '¿Vas a anunciar?', { options: [O('nao', 'Não', 'No', 'No'), O('google', 'Google', 'Google', 'Google'), O('meta', 'Meta (Facebook/Instagram)', 'Meta (Facebook/Instagram)', 'Meta (Facebook/Instagram)'), O('ambos', 'Ambos', 'Both', 'Ambos')] }),
    F('pixel', 'checkbox', 'Tem pixel ou analytics?', 'Do you have pixel or analytics?', '¿Tienes píxel o analytics?'),
    F('provaSocial', 'text', 'Prova social REAL disponível (depoimentos, resultados)', 'REAL social proof available (testimonials, results)', 'Prueba social REAL disponible (testimonios, resultados)'),
    F('urgencia', 'text', 'Urgência ou bônus (se houver)', 'Urgency or bonus (if any)', 'Urgencia o bonus (si lo hay)')
  ];
  if (tipo === 'trafego-pago') return [
    F('canal', 'select', 'Onde você quer anunciar?', 'Where do you want to advertise?', '¿Dónde quieres anunciar?', { required: true, options: [O('google', 'Google', 'Google', 'Google'), O('meta', 'Meta (Facebook/Instagram)', 'Meta (Facebook/Instagram)', 'Meta (Facebook/Instagram)'), O('ambos', 'Ambos', 'Both', 'Ambos'), O('naoSei', 'Ainda não sei', 'Not sure yet', 'Aún no lo sé')] }),
    F('lead', 'textarea', 'Qual lead você quer gerar? (ex.: pedido de orçamento, agendamento, cadastro)', 'What lead do you want? (e.g. quote request, booking, sign-up)', '¿Qué lead quieres generar? (ej. presupuesto, reserva, registro)', req),
    F('publico', 'text', 'Quem é seu cliente ideal? (cidade, idade, interesse)', 'Who is your ideal customer? (city, age, interest)', '¿Quién es tu cliente ideal? (ciudad, edad, interés)'),
    F('pagina', 'text', 'Para onde o lead vai chegar? (site, landing, WhatsApp)', 'Where should the lead go? (site, landing, WhatsApp)', '¿A dónde llega el lead? (sitio, landing, WhatsApp)'),
    F('orcamento', 'text', 'Orçamento mensal aproximado para mídia', 'Approximate monthly media budget', 'Presupuesto mensual aproximado para medios'),
    F('prazo', 'text', 'Quando quer começar?', 'When do you want to start?', '¿Cuándo quieres empezar?'),
    F('pixel', 'checkbox', 'Já tem pixel e analytics instalados?', 'Do you already have pixel and analytics installed?', '¿Ya tienes píxel y analytics instalados?'),
    F('crm', 'text', 'Onde você quer receber e acompanhar os leads?', 'Where do you want to receive and track leads?', '¿Dónde quieres recibir y seguir los leads?')
  ];
  if (tipo === 'loja') return [
    F('qtdProdutos', 'text', 'Quantidade aproximada de produtos', 'Approximate number of products', 'Cantidad aproximada de productos', req),
    F('categorias', 'text', 'Categorias', 'Categories', 'Categorías'),
    F('pagamento', 'text', 'Formas de pagamento desejadas', 'Desired payment methods', 'Formas de pago deseadas'),
    F('frete', 'text', 'Como será o frete ou a entrega?', 'How will shipping or delivery work?', '¿Cómo será el envío o la entrega?'),
    F('estoque', 'checkbox', 'Controla estoque?', 'Do you control stock?', '¿Controlas el inventario?'),
    F('notaFiscal', 'checkbox', 'Emite nota fiscal?', 'Do you issue invoices?', '¿Emite facturas?'),
    F('marketplace', 'text', 'Já vende em marketplace? Qual?', 'Do you sell on a marketplace? Which?', '¿Vendes en un marketplace? ¿Cuál?'),
    F('fotosProdutos', 'checkbox', 'Tem fotos e descrições dos produtos?', 'Do you have product photos and descriptions?', '¿Tienes fotos y descripciones de los productos?')
  ];
  if (tipo === 'app-web') return [
    F('funcionalidades', 'list', 'O que o app deve fazer (uma funcionalidade por linha)', 'What should the app do (one feature per line)', '¿Qué debe hacer la app (una función por línea)?', req),
    F('perfis', 'text', 'Quem vai usar (cliente, funcionário, administrador)', 'Who will use it (customer, staff, admin)', 'Quiénes la usarán (cliente, empleado, administrador)'),
    F('login', 'select', 'Precisa de login e cadastro?', 'Need login and sign-up?', '¿Necesita inicio de sesión y registro?', { options: [O('nao', 'Não', 'No', 'No'), O('sim', 'Sim', 'Yes', 'Sí'), O('naoSei', 'Não sei', 'Not sure', 'No lo sé')] }),
    F('painel', 'checkbox', 'Precisa de painel administrativo?', 'Need an admin dashboard?', '¿Necesita panel de administración?'),
    F('relatorios', 'checkbox', 'Precisa de relatórios ou gráficos?', 'Need reports or charts?', '¿Necesita informes o gráficos?'),
    F('integracoes', 'text', 'Integrações (WhatsApp, pagamento, e-mail, planilhas)', 'Integrations (WhatsApp, payments, e-mail, spreadsheets)', 'Integraciones (WhatsApp, pagos, correo, hojas de cálculo)'),
    F('usuarios', 'text', 'Quantidade aproximada de usuários', 'Approximate number of users', 'Cantidad aproximada de usuarios'),
    F('hoje', 'text', 'Como você faz isso hoje? (papel, planilha, outro sistema)', 'How do you do this today? (paper, spreadsheet, another system)', '¿Cómo lo haces hoy? (papel, hoja de cálculo, otro sistema)'),
    F('dados', 'text', 'Há dados sensíveis envolvidos?', 'Are sensitive data involved?', '¿Hay datos sensibles implicados?')
  ];
  if (tipo === 'app-windows') return [
    F('automatiza', 'textarea', 'O que o programa deve automatizar ou controlar?', 'What should the program automate or control?', '¿Qué debe automatizar o controlar el programa?', req),
    F('usuarios', 'text', 'Quem usa e quantos computadores?', 'Who uses it and on how many computers?', '¿Quién lo usa y en cuántos equipos?'),
    F('computadores', 'text', 'Quantos computadores?', 'How many computers?', '¿Cuántos equipos?'),
    F('offline', 'select', 'Precisa funcionar sem internet?', 'Need to work offline?', '¿Necesita funcionar sin internet?', { options: [O('sim', 'Sim', 'Yes', 'Sí'), O('nao', 'Não', 'No', 'No'), O('naoSei', 'Não sei', 'Not sure', 'No lo sé')] }),
    F('banco', 'text', 'Banco de dados local ou em rede?', 'Local or network database?', '¿Base de datos local o en red?'),
    F('importar', 'text', 'Importar/exportar planilhas e PDF?', 'Import/export spreadsheets and PDFs?', '¿Importar/exportar hojas de cálculo y PDF?'),
    F('impressora', 'checkbox', 'Precisa de impressora?', 'Need a printer?', '¿Necesita impresora?'),
    F('codigoBarras', 'checkbox', 'Precisa de leitor de código de barras?', 'Need a barcode reader?', '¿Necesita lector de código de barras?'),
    F('windows', 'text', 'Versão do Windows em uso', 'Windows version in use', 'Versión de Windows en uso'),
    F('sistemaAtual', 'text', 'Tem sistema atual para substituir?', 'Is there a current system to replace?', '¿Hay un sistema actual que reemplazar?')
  ];
  // "Ainda não sei" — mini-quiz simples
  return [
    F('d1', 'cards', 'Precisa vender produtos online?', 'Do you need to sell products online?', '¿Necesitas vender productos online?', { options: [O('sim', 'Sim', 'Yes', 'Sí'), O('nao', 'Não', 'No', 'No'), O('naoSei', 'Não sei', 'Not sure', 'No lo sé')] }),
    F('d2', 'cards', 'Precisa de área com login?', 'Do you need a login area?', '¿Necesitas un área con inicio de sesión?', { options: [O('sim', 'Sim', 'Yes', 'Sí'), O('nao', 'Não', 'No', 'No'), O('naoSei', 'Não sei', 'Not sure', 'No lo sé')] }),
    F('d3', 'cards', 'Vai usar em vários computadores ou celulares?', 'Will you use it on several devices?', '¿Lo usarás en varios equipos o móviles?', { options: [O('sim', 'Sim', 'Yes', 'Sí'), O('nao', 'Não', 'No', 'No'), O('naoSei', 'Não sei', 'Not sure', 'No lo sé')] }),
    F('d4', 'cards', 'Precisa funcionar sem internet?', 'Need it to work without internet?', '¿Necesita funcionar sin internet?', { options: [O('sim', 'Sim', 'Yes', 'Sí'), O('nao', 'Não', 'No', 'No'), O('naoSei', 'Não sei', 'Not sure', 'No lo sé')] })
  ];
}

// ---------- Estado ----------
let answers = {};
let step = 0;
let started = false;
let finished = false;
let screen = 'step'; // step | review | done | resume
let code = '';
let briefingText = '';

function save() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ answers, step, code })); } catch (e) {} }
function load() { try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null'); } catch (e) { return null; } }
function wipe() { try { localStorage.removeItem(STORAGE_KEY); } catch (e) {} }

function fieldsOf(index) {
  const s = STEPS[index];
  if (!s) return [];
  return s.dynamic ? typeFields(answers.tipo || 'nao-sei') : s.fields;
}

// ---------- DOM ----------
const $ = sel => document.querySelector(sel);
function el(tag, cls, text) { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
function applyStatic() {
  document.querySelectorAll('[data-br]').forEach(node => {
    const key = node.getAttribute('data-br');
    if (node.tagName === 'META') node.setAttribute('content', u(key));
    else node.textContent = u(key);
  });
  const meta = $('meta[name=description]');
  if (meta) meta.setAttribute('content', u('metaDesc'));
}

function displayValue(key) {
  const v = answers[key];
  if (v === DNS) return u('dnsValue');
  if (Array.isArray(v)) return v.map(x => x === DNS ? u('dnsValue') : String(x)).join(', ');
  if (v == null || v === '') return '';
  if (TIPOS[v]) return tr(TIPOS[v]);
  for (const s of STEPS) for (const f of fieldsOf(STEPS.indexOf(s))) {
    if (f.key === key && f.options) {
      const opt = f.options.find(o => o.value === v);
      if (opt) return tr(opt.label);
    }
  }
  return String(v);
}

function addError(input, key, msg) {
  const err = document.getElementById(key + '-error');
  if (err) err.textContent = msg;
  input.setAttribute('aria-invalid', 'true');
  return false;
}

function buildField(f) {
  const wrap = el('div', 'field');
  if (f.type === 'note') { wrap.append(el('p', 'wizard-note', u(f.text))); return wrap; }
  const label = el('label', 'field-label');
  if (f.type !== 'cards' && f.type !== 'checks') label.setAttribute('for', 'f-' + f.key);
  label.textContent = fieldLabel(f);
  if (!f.required) { const op = el('span', 'field-optional', ' ' + u('optional')); label.append(op); }
  wrap.append(label);
  let input;

  if (f.type === 'textarea' || f.type === 'list') {
    input = el('textarea');
    input.rows = f.type === 'list' ? 5 : 4;
    input.value = answers[f.key] || '';
    input.placeholder = f.type === 'list' ? (lang() === 'en' ? 'One per line' : lang() === 'es' ? 'Uno por línea' : 'Um por linha') : (tr(f.ph) || '');
  } else if (f.type === 'select') {
    input = el('select');
    const ph = el('option', '', lang() === 'en' ? 'Select an option' : lang() === 'es' ? 'Selecciona una opción' : 'Selecione uma opção');
    ph.value = ''; input.append(ph);
    (f.options || []).forEach(o => { const opt = el('option', '', tr(o.label)); opt.value = o.value; input.append(opt); });
    input.value = answers[f.key] || '';
  } else if (f.type === 'cards' || f.type === 'checks') {
    const grid = el('div', f.type === 'cards' ? 'choice-grid' : 'check-grid');
    grid.setAttribute('role', 'group'); grid.setAttribute('aria-label', fieldLabel(f));
    (f.options || []).forEach((o, i) => {
      const btn = el('button', 'choice', tr(o.label));
      btn.type = 'button';
      btn.id = 'f-' + f.key + '-' + i;
      const sel = f.type === 'cards' ? answers[f.key] === o.value : (answers[f.key] || []).indexOf(o.value) !== -1;
      btn.setAttribute('aria-pressed', String(sel));
      btn.addEventListener('click', () => {
        if (f.type === 'cards') {
          answers[f.key] = o.value;
          grid.querySelectorAll('.choice').forEach(b => b.setAttribute('aria-pressed', 'false'));
          btn.setAttribute('aria-pressed', 'true');
        } else {
          const arr = answers[f.key] || [];
          const idx = arr.indexOf(o.value);
          if (idx === -1) arr.push(o.value); else arr.splice(idx, 1);
          answers[f.key] = arr;
          btn.setAttribute('aria-pressed', String(idx === -1));
        }
        const err = document.getElementById(f.key + '-error'); if (err) err.textContent = '';
        save();
      });
      grid.append(btn);
    });
    wrap.append(grid);
    const err = el('small', 'field-error', ''); err.id = f.key + '-error'; err.setAttribute('aria-live', 'polite'); wrap.append(err);
    if (f.type === 'cards' && !f.required) {
      const dns = el('button', 'dns-button', u('dns')); dns.type = 'button';
      dns.addEventListener('click', () => { answers[f.key] = DNS; grid.querySelectorAll('.choice').forEach(b => b.setAttribute('aria-pressed', 'false')); const e = document.getElementById(f.key + '-error'); if (e) e.textContent = ''; save(); });
      wrap.append(dns);
    }
    return wrap;
  } else if (f.type === 'checkbox') {
    const line = el('label', 'check');
    input = el('input'); input.type = 'checkbox'; input.id = 'f-' + f.key; input.checked = answers[f.key] === true;
    line.append(input, el('span', '', fieldLabel(f)));
    wrap.append(line);
    const err = el('small', 'field-error', ''); err.id = f.key + '-error'; err.setAttribute('aria-live', 'polite'); wrap.append(err);
    return wrap;
  } else {
    input = el('input');
    input.type = f.type === 'tel' ? 'tel' : f.type === 'email' ? 'email' : f.type === 'url' ? 'url' : 'text';
    input.value = answers[f.key] || '';
    input.placeholder = tr(f.ph) || '';
    input.autocomplete = f.key === 'nome' ? 'name' : f.key === 'whatsapp' ? 'tel' : f.key === 'email' ? 'email' : 'off';
    if (f.key === 'whatsapp') input.addEventListener('input', () => { input.value = maskPhone(input.value); });
  }

  input.id = 'f-' + f.key;
  input.setAttribute('aria-describedby', f.key + '-error');
  const errEl = el('small', 'field-error', ''); errEl.id = f.key + '-error'; errEl.setAttribute('aria-live', 'polite');
  wrap.append(input);
  if (f.help) wrap.append(el('span', 'field-help', tr(f.help)));
  wrap.append(errEl);
  return wrap;
}

function maskPhone(v) {
  const d = String(v).replace(/\D/g, '').slice(0, 11);
  if (d.length <= 2) return d ? '(' + d : '';
  if (d.length <= 6) return '(' + d.slice(0, 2) + ') ' + d.slice(2);
  if (d.length <= 10) return '(' + d.slice(0, 2) + ') ' + d.slice(2, 6) + '-' + d.slice(6);
  return '(' + d.slice(0, 2) + ') ' + d.slice(2, 7) + '-' + d.slice(7);
}

function collectDom() {
  fieldsOf(step).forEach(f => {
    const input = document.getElementById('f-' + f.key);
    if (!input) return;
    if (f.type === 'checkbox') answers[f.key] = input.checked;
    else if (f.type === 'cards' || f.type === 'checks' || f.type === 'note') return;
    else answers[f.key] = input.value.trim();
  });
}

function validateStep() {
  let ok = true;
  fieldsOf(step).forEach(f => {
    if (!f.required || f.type === 'note') return;
    const v = answers[f.key];
    const input = document.getElementById('f-' + f.key);
    if (f.type === 'checkbox') { if (v !== true) { if (input) { const e = document.getElementById(f.key + '-error'); if (e) e.textContent = u('errRequired'); } ok = false; } return; }
    if (f.type === 'cards' || f.type === 'checks') {
      const empty = Array.isArray(v) ? !v.length : !v;
      if (empty) { const e = document.getElementById(f.key + '-error'); if (e) e.textContent = u('errRequired'); ok = false; }
      return;
    }
    if (!v) { if (input) addError(input, f.key, u('errRequired')); ok = false; return; }
    if (f.key === 'whatsapp' && !/^\d{10,11}$/.test(String(v).replace(/\D/g, ''))) { if (input) addError(input, f.key, u('errPhone')); ok = false; }
    if (f.key === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { if (input) addError(input, f.key, u('errEmail')); ok = false; }
  });
  return ok;
}

// ---------- Telas ----------
function renderProgress(mode) {
  const box = $('#progress');
  if (mode === 'review' || mode === 'done') { box.hidden = true; return; }
  box.hidden = false;
  const pct = Math.round(((step + 1) / STEPS.length) * 100);
  $('#progress-label').textContent = u('step').replace('{c}', String(step + 1)).replace('{t}', String(STEPS.length));
  $('#progress-percent').textContent = pct + '%';
  $('#progress-bar').style.width = pct + '%';
}

function renderStep() {
  finished = false; screen = 'step';
  const s = STEPS[step];
  if (!s) { renderReview(); return; }
  const root = $('#wizard');
  root.replaceChildren();
  const card = el('div', 'wizard-card');
  const h = el('h2', '', tr(s.title)); card.append(h);
  if (s.hint) card.append(el('p', 'wizard-hint', tr(s.hint)));
  const form = el('div', 'wizard-fields');
  fieldsOf(step).forEach(f => form.append(buildField(f)));
  card.append(form);
  const actions = el('div', 'wizard-actions');
  if (step > 0) {
    const back = el('button', 'btn-back', u('prev')); back.type = 'button';
    back.addEventListener('click', () => { collectDom(); step--; save(); renderStep(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    actions.append(back);
  }
  actions.append(el('span', 'spacer'));
  const next = el('button', 'button btn-next', u('next')); next.type = 'button';
  next.addEventListener('click', () => { collectDom(); if (!validateStep()) return; save(); if (step === STEPS.length - 1) renderReview(); else { step++; renderStep(); } window.scrollTo({ top: 0, behavior: 'smooth' }); });
  actions.append(next);
  card.append(actions);
  card.append(el('p', 'wizard-note', u('privacy')));
  root.append(card);
  renderProgress('step');
  const first = card.querySelector('input,textarea,select,.choice');
  if (first) setTimeout(() => { try { first.focus({ preventScroll: true }); } catch (e) {} }, 60);
}

function renderResume() {
  screen = 'resume';
  const root = $('#wizard'); root.replaceChildren();
  const box = el('div', 'resume-box');
  box.append(el('h2', '', u('resumeTitle')), el('p', 'briefing-lead', u('resumeDesc')));
  const act = el('div', 'resume-actions');
  const yes = el('button', 'button', u('resumeYes')); yes.type = 'button';
  yes.addEventListener('click', () => { started = true; renderStep(); });
  const no = el('button', 'button button-outline', u('resumeNo')); no.type = 'button';
  no.addEventListener('click', () => { answers = {}; step = 0; wipe(); started = true; renderStep(); });
  act.append(yes, no); box.append(act); root.append(box);
  renderProgress('review');
}

function renderReview() {
  finished = true; screen = 'review';
  const root = $('#wizard'); root.replaceChildren();
  const box = el('div', 'wizard-card');
  box.append(el('h2', '', u('reviewTitle')), el('p', 'wizard-hint', u('reviewDesc')));
  STEPS.forEach((s, i) => {
    const block = el('div', 'review-block');
    const head = el('div', 'review-head');
    head.append(el('h3', '', tr(s.title)));
    const edit = el('button', 'edit-link', u('reviewEdit')); edit.type = 'button';
    edit.addEventListener('click', () => { step = i; renderStep(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    head.append(edit); block.append(head);
    const list = el('ul', 'review-list');
    fieldsOf(i).forEach(f => {
      const val = displayValue(f.key);
      if (!val) return;
      const li = el('li'); li.append(el('b', '', fieldLabel(f) + ': '), document.createTextNode(val)); list.append(li);
    });
    if (answers.tipo === 'nao-sei' && i === 6) {
      const rec = recommend();
      if (rec) { const li = el('li'); li.append(el('b', '', (lang() === 'en' ? 'Suggestion: ' : lang() === 'es' ? 'Sugerencia: ' : 'Sugestão: ')), document.createTextNode(rec)); list.append(li); }
    }
    if (!list.children.length) list.append(el('li', '', u('empty')));
    block.append(list); box.append(block);
  });
  const send = el('button', 'button', u('doneTitle') + ' →'); send.type = 'button';
  send.addEventListener('click', finish);
  box.append(send);
  root.append(box); renderProgress('review');
}

function recommend() {
  if (answers.tipo !== 'nao-sei') return '';
  if (answers.d1 === 'sim' || answers.d1 === 'naoSei' && answers.d2 === 'sim') return tr(L('Loja virtual', 'Online store', 'Tienda virtual'));
  if (answers.d2 === 'sim') return tr(L('Aplicativo web com login', 'Web app with login', 'Aplicación web con inicio de sesión'));
  if (answers.d4 === 'sim') return tr(L('Aplicativo para Windows', 'Windows app', 'Aplicación para Windows'));
  return tr(L('Site institucional ou landing page', 'Institutional website or landing page', 'Sitio institucional o landing page'));
}

// ---------- Geração do briefing (sempre em português para o dono) ----------
function val(key) {
  const v = answers[key];
  if (v === DNS) return 'Preciso de ajuda para definir';
  if (Array.isArray(v)) {
    const labels = v.map(x => {
      if (x === DNS) return 'Preciso de ajuda para definir';
      for (const o of TYPE_OPTIONS) if (o.value === x) return o.pt;
      return String(x);
    });
    return labels.length ? labels.join(', ') : 'Não informado';
  }
  return (v && String(v).trim()) || 'Não informado';
}
const TYPE_OPTIONS = [];
function collectOptions(list) {
  (list || []).forEach(f => (f.options || []).forEach(o => {
    if (!TYPE_OPTIONS.some(x => x.value === o.value)) TYPE_OPTIONS.push({ value: o.value, pt: o.label['pt-BR'] });
  }));
}
STEPS.forEach(s => collectOptions(s.fields));
Object.keys(TIPOS).forEach(k => collectOptions(typeFields(k)));
function tipoTexto() { return TIPOS[answers.tipo] ? TIPOS[answers.tipo]['pt-BR'] : 'Não informado'; }
function secoesTexto() { return val('secoes'); }
function objectives() { return val('objetivo'); }

function gerar() {
  const now = new Date();
  const pad = n => String(n).padStart(2, '0');
  const data = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate());
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  code = 'MX-' + now.getFullYear() + pad(now.getMonth() + 1) + pad(now.getDate()) + '-' + rand;
  const linhas = [];
  const add = (k, v) => linhas.push('- ' + k + ': ' + v);
  linhas.push('# BRIEFING MIOLIX STUDIO', '', '**Código:** ' + code, '**Recebido em:** ' + data + ' ' + pad(now.getHours()) + ':' + pad(now.getMinutes()), '**Tipo de projeto:** ' + tipoTexto(), '');
  linhas.push('## 1. Contato', '');
  add('Nome', val('nome')); add('WhatsApp', val('whatsapp')); add('E-mail', val('email')); add('Cidade/estado', val('cidade')); add('Como conheceu', val('como')); linhas.push('');
  linhas.push('## 2. Empresa', '');
  add('Empresa', val('empresa')); add('Tamanho', val('tamanho')); add('Segmento', val('segmento')); add('Tempo de existência', val('tempo')); add('Links atuais', val('links')); linhas.push('');
  linhas.push('## 3. Negócio e público', '');
  add('O que faz/vende', val('faz')); add('Serviços/produtos', val('servicos')); add('Diferencial', val('diferencial')); add('Público', val('publico')); add('Área de atuação', val('area')); add('Concorrências/referências', val('concorrentes')); linhas.push('');
  linhas.push('## 4. Objetivo', '');
  add('Objetivo principal', objectives()); add('Ação do visitante', val('acao')); add('Problema a resolver', val('problema')); add('Como medir sucesso', val('sucesso')); linhas.push('');
  linhas.push('## 5. Visual e conteúdo', '');
  add('Logo', val('logo')); add('Cores da marca', val('cores')); add('Cores a evitar', val('coresEvitar')); add('Estilo', val('estilo')); add('Tema', val('tema')); add('Tom dos textos', val('tom')); add('Textos', val('textos')); add('Seções desejadas', secoesTexto()); add('Referências visuais', val('referencias')); linhas.push('');
  linhas.push('## 6. Materiais (links e o que o cliente tem)', '');
  add('Link da pasta', val('linkPasta')); add('Materiais', val('materiais')); add('Autorização para uso', answers.autorizacao ? 'Sim' : 'Não informado'); linhas.push('');
  linhas.push('## 7. Detalhes do tipo de projeto', '');
  typeFields(answers.tipo || 'nao-sei').forEach(f => add((f.label && f.label['pt-BR']) || fieldLabel(f), val(f.key)));
  if (answers.tipo === 'nao-sei') add('Recomendação sugerida', recommend() || 'Não informado');
  linhas.push('');
  linhas.push('## 8. Prazo e investimento', '');
  add('Prazo', val('prazo')); add('Faixa de investimento (escolha do cliente)', val('investimento')); add('Domínio/hospedagem', val('dominio')); add('Atualização de conteúdo', val('atualizacao')); linhas.push('');
  linhas.push('## 9. Observações', '');
  add('Algo mais', val('algoMais')); add('Consentimento LGPD', answers.consent ? 'Autorizado' : 'Não autorizado'); linhas.push('');
  linhas.push('## RESUMO PARA IA', '');
  add('Tipo', tipoTexto()); add('Segmento', val('segmento')); add('Público', val('publico')); add('Objetivo', objectives()); add('Seções', secoesTexto()); add('Estilo', val('estilo')); add('Cores', val('cores')); add('Tom', val('tom'));
  const funcs = val('funcionalidades') !== 'Não informado' ? val('funcionalidades') : val('servicos');
  add('Funcionalidades', funcs); add('Integrações', val('integracoes')); add('Prazo', val('prazo')); linhas.push('');
  linhas.push('---', 'DADOS_JSON', '', '```json', JSON.stringify(answers, null, 2), '```');
  briefingText = linhas.join('\n');
  save();
}

function shortWhatsapp() {
  const lines = [
    u('code') + ': ' + code,
    firstLang('Name', 'Nombre', 'Nome') + ': ' + val('nome'),
    firstLang('Company', 'Empresa', 'Empresa') + ': ' + val('empresa'),
    firstLang('Type', 'Tipo', 'Tipo') + ': ' + tipoTexto(),
    firstLang('Goal', 'Objetivo', 'Objetivo') + ': ' + objectives(),
    firstLang('Contact', 'Contacto', 'Contato') + ': ' + val('whatsapp') + (answers.email ? ' / ' + answers.email : ''),
    u('waFull'),
    u('waImages')
  ];
  let text = lines.join('\n');
  if (text.length > 1400) text = text.slice(0, 1397) + '...';
  return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text);
}

function deliver(kind, statusEl) {
  if (kind === 'wa') { window.open(shortWhatsapp(), '_blank', 'noopener,noreferrer'); return; }
  if (kind === 'md' || kind === 'txt') {
    const type = kind === 'md' ? 'text/markdown;charset=utf-8' : 'text/plain;charset=utf-8';
    const blob = new Blob([briefingText], { type });
    const url = URL.createObjectURL(blob);
    const a = el('a'); a.href = url; a.download = 'miolix-briefing-' + code + '.' + kind;
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return;
  }
  if (kind === 'copy') {
    const done = () => { statusEl.textContent = u('copyOk'); statusEl.removeAttribute('data-kind'); };
    const fail = () => { statusEl.textContent = u('copyFail'); statusEl.setAttribute('data-kind', 'error'); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(briefingText).then(done).catch(fallbackCopy);
    else fallbackCopy();
    function fallbackCopy() {
      const ta = el('textarea'); ta.value = briefingText; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.append(ta); ta.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
      ta.remove(); ok ? done() : fail();
    }
    return;
  }
  if (kind === 'email') {
    if (!EMAIL_ENDPOINT) {
      if (!EMAIL_RECEBIMENTO) { statusEl.textContent = u('emailMissing'); statusEl.setAttribute('data-kind', 'error'); return; }
      statusEl.textContent = u('emailFail'); statusEl.removeAttribute('data-kind');
      window.location.href = 'mailto:' + EMAIL_RECEBIMENTO + '?subject=' + encodeURIComponent('Briefing ' + code) + '&body=' + encodeURIComponent(briefingText);
      return;
    }
    statusEl.textContent = u('sending'); statusEl.removeAttribute('data-kind');
    const fd = new FormData();
    fd.append('message', briefingText);
    fd.append('assunto', 'Briefing ' + code);
    if (answers.email) fd.append('_replyto', answers.email);
    fd.append('_gotcha', document.getElementById('honeypot') ? document.getElementById('honeypot').value : '');
    fetch(EMAIL_ENDPOINT, { method: 'POST', body: fd, headers: { Accept: 'application/json' } })
      .then(r => { if (!r.ok) throw new Error('http'); statusEl.textContent = u('emailOk'); statusEl.removeAttribute('data-kind'); })
      .catch(() => { statusEl.textContent = u('emailFail'); statusEl.setAttribute('data-kind', 'error'); if (EMAIL_RECEBIMENTO) window.location.href = 'mailto:' + EMAIL_RECEBIMENTO + '?subject=' + encodeURIComponent('Briefing ' + code) + '&body=' + encodeURIComponent(briefingText); });
  }
}

function persistBriefing() {
  const store = window.MIOLIX_BRIEFING_STORE;
  const box = document.getElementById('save-status');
  if (!store || !store.configured() || !box) return; // scaffold sem chaves: segue funcionando
  box.textContent = u('saving');
  store.save({
    code: code,
    markdown: briefingText,
    tipo: answers.tipo || null,
    nome: answers.nome || null,
    email: answers.email || null,
    whatsapp: answers.whatsapp || null,
    answers: answers
  }).then(function () {
    box.textContent = u('saved');
  }).catch(function () {
    box.textContent = u('saveFail'); box.style.color = 'var(--danger)';
  });
}

function finish() {
  collectDom(); gerar(); renderDone(); persistBriefing();
}

function renderDone() {
  screen = 'done';
  const root = $('#wizard'); root.replaceChildren();
  const box = el('div', 'done-box');
  box.append(el('h2', '', u('doneTitle')), el('p', 'briefing-lead', u('doneDesc')));
  box.append(el('span', 'code-chip', u('code') + ': ' + code));
  const saveStatus = el('p', 'wizard-note', ''); saveStatus.id = 'save-status';
  saveStatus.setAttribute('role', 'status'); saveStatus.setAttribute('aria-live', 'polite');
  box.append(saveStatus);
  box.append(el('p', 'wizard-note', u('langNote')));
  const pre = el('pre', 'briefing-out'); pre.textContent = briefingText; box.append(pre);
  const hp = el('input'); hp.type = 'text'; hp.className = 'honeypot'; hp.id = 'honeypot'; hp.tabIndex = -1; hp.autocomplete = 'off'; box.append(hp);
  const acts = el('div', 'done-actions');
  [['wa', 'wa', 'button'], ['email', 'email', 'button'], ['md', 'md', 'button button-outline'], ['txt', 'txt', 'button button-outline'], ['copy', 'copy', 'button button-outline']].forEach(([k, label, cls]) => {
    const b = el('button', cls, u(label)); b.type = 'button';
    b.addEventListener('click', () => deliver(k, status)); acts.append(b);
  });
  box.append(acts);
  const status = el('p', 'send-status', ''); status.setAttribute('role', 'status'); status.setAttribute('aria-live', 'polite'); box.append(status);
  box.append(el('p', 'wizard-note', u('images')));
  box.append(el('p', 'wizard-note', u('nextStep')));
  const clr = el('button', 'mini-link', u('clear')); clr.type = 'button';
  let confirming = false;
  clr.addEventListener('click', () => {
    if (!confirming) { confirming = true; clr.textContent = u('clearConfirm'); return; }
    wipe(); clr.textContent = u('cleared'); confirming = false;
  });
  box.append(clr);
  root.append(box); renderProgress('done');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ---------- Inicialização ----------
function setupMenu() {
  const btn = $('.menu-toggle'), menu = $('#menu');
  if (!btn || !menu) return;
  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', window.MIOLIX_I18N.t(open ? 'header.menuClose' : 'header.menuOpen'));
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { menu.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }));
}

function setupWhatsapp() {
  const link = $('.whatsapp-floating');
  if (link) { link.href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(window.MIOLIX_I18N.t('wa.default')); link.target = '_blank'; link.rel = 'noopener noreferrer'; }
}

function initPage() {
  const year = $('#year'); if (year) year.textContent = String(new Date().getFullYear());
  const i18n = window.MIOLIX_I18N;
  if (!i18n) return;
  i18n.init();
  const setTitle = () => { document.title = u('metaTitle'); };
  applyStatic(); setTitle(); setupWhatsapp(); setupMenu();
  i18n.onChange(() => {
    applyStatic(); setTitle(); setupWhatsapp();
    if (screen === 'done') renderDone();
    else if (screen === 'review') renderReview();
    else if (screen === 'step') { collectDom(); renderStep(); }
    else renderResume();
  });

  const saved = load();
  if (saved && saved.answers && Object.keys(saved.answers).length) {
    answers = saved.answers; step = Math.min(saved.step || 0, STEPS.length - 1); started = false; renderResume();
  } else {
    const params = new URLSearchParams(location.search);
    const preset = params.get('tipo');
    if (preset && TIPOS[preset]) { answers = { tipo: preset }; step = 1; }
    started = true; renderStep();
  }
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initPage);
else initPage();
