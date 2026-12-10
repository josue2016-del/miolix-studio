'use strict';
// Internacionalização: PT-BR / EN / ES.
// Idioma principal: PT-BR. A troca automática depende SOMENTE do país de origem.
// Precedência: escolha manual > idioma salvo (auto) > geolocalização > pt-BR.
// navigator.language NÃO é usado. Geo é consultado no máximo uma vez por visitante (cache localStorage).

var I18N_DICTS = {
  'pt-BR': {
    'lang.label': 'Idioma',
    'skip': 'Ir para o conteúdo',
    'header.menuOpen': 'Abrir menu',
    'header.menuClose': 'Fechar menu',
    'nav.servicos': 'Serviços',
    'nav.portfolio': 'Portfólio',
    'nav.processo': 'Como funciona',
    'nav.sobre': 'Sobre',
    'nav.contato': 'Contato',
    'nav.orcamento': 'Pedir orçamento',
    'hero.eyebrow': 'DESIGN + TECNOLOGIA + INTELIGÊNCIA ARTIFICIAL',
    'hero.t1': 'Sites e aplicativos web.',
    'hero.t2': 'Inteligência artificial,',
    'hero.t3': 'identidade real.',
    'hero.desc': 'Presença digital profissional para microempreendedores e empresas que querem transformar ideias em experiências.',
    'hero.cta1': 'Ver portfólio',
    'hero.cta2': 'Pedir orçamento',
    'hero.scroll': 'Explore o que criamos',
    'services.eyebrow': 'O QUE FAZEMOS',
    'services.title': 'Seu próximo passo digital.',
    'services.desc': 'Da primeira presença online a ferramentas para o dia a dia do seu negócio.',
    'services.s1.title': 'Sites institucionais',
    'services.s1.desc': 'Uma presença profissional que apresenta seu negócio com clareza e personalidade.',
    'services.s2.title': 'Landing pages',
    'services.s2.desc': 'Páginas focadas na sua oferta, com uma jornada direta até o contato.',
    'services.s3.title': 'Lojas virtuais',
    'services.s3.desc': 'Seu catálogo em uma experiência de compra organizada e pensada para o celular.',
    'services.s4.title': 'Apps web, sistemas e painéis',
    'services.s4.desc': 'Ferramentas digitais que organizam processos e tornam a rotina mais prática.',
    'services.s5.title': 'Tráfego pago para geração de leads',
    'services.s5.desc': 'Campanhas em Google e Meta com criativos, público e palavras-chave pensados para atrair contatos qualificados. Você acompanha cada lead em um painel simples, sem planilha perdida.',
    'services.startBriefing': 'Começar briefing',
    'contact.briefingCall': 'Quer um orçamento mais preciso? Responda nosso briefing rápido.',
    'contact.briefingLink': 'Abrir briefing',
    'portfolio.eyebrow': 'PORTFÓLIO',
    'portfolio.title': 'Ideias que ganham forma.',
    'portfolio.desc': 'Uma seleção visual de sites e aplicativos web.',
    'portfolio.label': 'Portfólio de projetos',
    'portfolio.prev': 'Projeto anterior',
    'portfolio.next': 'Próximo projeto',
    'portfolio.dot': 'Mostrar projeto: ',
    'portfolio.viewProject': 'Ver projeto',
    'portfolio.status': 'Projeto {current} de {total}: {title}',
    'process.eyebrow': 'COMO FUNCIONA',
    'process.title': 'Da conversa à publicação.',
    'process.p1.title': 'Entendemos seu negócio',
    'process.p1.desc': 'Conversamos sobre sua ideia, seu público e o que o projeto precisa resolver.',
    'process.p2.title': 'Criamos com IA',
    'process.p2.desc': 'Unimos direção visual e inteligência artificial para dar forma ao seu projeto.',
    'process.p3.title': 'Ajustamos juntos',
    'process.p3.desc': 'Você acompanha a proposta e compartilha seus comentários até a aprovação.',
    'process.p4.title': 'Colocamos no ar',
    'process.p4.desc': 'Preparamos a publicação do site ou aplicativo para seu público acessar.',
    'about.eyebrow': 'SOBRE A MIOLIX STUDIO',
    'about.t1': 'Tecnologia com direção.',
    'about.t2': 'Design com propósito.',
    'about.p1': 'A Miolix Studio cria sites e aplicativos web com ajuda da inteligência artificial. Trabalhamos com microempreendedores e empresas consolidadas que buscam uma presença digital profissional.',
    'about.p2': 'A tecnologia faz parte do processo. O foco está no seu negócio: visual moderno, navegação clara e uma experiência que funciona bem no celular.',
    'about.p3': 'Cada projeto parte de uma conversa para entender o que você precisa e transformar essa ideia em algo prático.',
    'contact.eyebrow': 'VAMOS CONVERSAR',
    'contact.t1': 'O próximo projeto',
    'contact.t2': 'pode ser o seu.',
    'contact.desc': 'Conte um pouco sobre sua ideia. Vamos entender o que faz sentido para seu negócio.',
    'contact.wa': 'Chamar no WhatsApp',
    'form.name': 'Nome',
    'form.phone': 'WhatsApp',
    'form.type': 'Tipo de projeto',
    'form.message': 'Mensagem',
    'form.select': 'Selecione uma opção',
    'form.other': 'Outro',
    'form.namePh': 'Seu nome',
    'form.phonePh': '(00) 00000-0000',
    'form.msgPh': 'O que você quer criar?',
    'form.submit': 'Pedir orçamento no WhatsApp',
    'form.err.name': 'Informe seu nome.',
    'form.err.phone': 'Informe o WhatsApp com DDD.',
    'form.err.type': 'Selecione o tipo de projeto.',
    'form.err.message': 'Conte um pouco sobre sua ideia.',
    'form.status.redirect': 'Continue no WhatsApp para enviar sua mensagem.',
    'form.status.noNumber': 'O contato por WhatsApp ainda não foi configurado. Nenhum dado foi enviado.',
    'form.status.linkNoNumber': 'O contato por WhatsApp ainda não foi configurado.',
    'wa.default': 'Olá, Miolix Studio! Quero conversar sobre um projeto e pedir um orçamento.',
    'wa.template': 'Olá, Miolix Studio! Gostaria de pedir um orçamento.\n\nNome: {name}\nWhatsApp: {phone}\nTipo de projeto: {type}\nMensagem: {message}',
    'wa.float': 'Chamar a Miolix Studio no WhatsApp',
    'footer.tagline': 'Ideias reais. Experiências digitais.',
    'footer.rights': 'Miolix Studio. Todos os direitos reservados.',
    'type.site': 'Site',
    'type.app': 'App',
    'projects.miolixApp.title': 'Miolix Agenda',
    'projects.miolixApp.desc': 'Gerador de miolos de agenda em PDF',
    'projects.hebrom1.title': 'Hebrom',
    'projects.hebrom1.desc': 'Site institucional de assistência técnica',
    'projects.miolixLanding.title': 'Miolix Agenda',
    'projects.miolixLanding.desc': 'Apresentação do gerador de miolos',
    'projects.hebrom2.title': 'Hebrom',
    'projects.hebrom2.desc': 'Site institucional de equipamentos profissionais',
    'projects.portfolioNovo1.title': 'Miolix Studio',
    'projects.portfolioNovo1.desc': 'Home do site institucional da Miolix Studio',
    'projects.portfolioNovo2.title': 'Agência Lampago',
    'projects.portfolioNovo2.desc': 'Site institucional da agência relacional',
    'projects.advocacia.title': 'FAS Advocacia',
    'projects.advocacia.desc': 'Site institucional com foco em estratégia jurídica',
    'meta.title': 'Miolix Studio — Sites e aplicativos web com IA',
    'meta.desc': 'Sites institucionais, landing pages, lojas virtuais e aplicativos web. Conheça o portfólio da Miolix Studio e peça seu orçamento.',
    'meta.ogDesc': 'Presença digital profissional para microempreendedores e empresas. Conheça nossos projetos.',
    'meta.twitterDesc': 'Conheça nossos projetos e peça um orçamento para seu site ou aplicativo web.'
  },
  en: {
    'lang.label': 'Language',
    'skip': 'Skip to content',
    'header.menuOpen': 'Open menu',
    'header.menuClose': 'Close menu',
    'nav.servicos': 'Services',
    'nav.portfolio': 'Portfolio',
    'nav.processo': 'How it works',
    'nav.sobre': 'About',
    'nav.contato': 'Contact',
    'nav.orcamento': 'Request a quote',
    'hero.eyebrow': 'DESIGN + TECHNOLOGY + ARTIFICIAL INTELLIGENCE',
    'hero.t1': 'Websites and web apps.',
    'hero.t2': 'Artificial intelligence,',
    'hero.t3': 'real identity.',
    'hero.desc': 'Professional digital presence for entrepreneurs and companies that want to turn ideas into experiences.',
    'hero.cta1': 'View portfolio',
    'hero.cta2': 'Request a quote',
    'hero.scroll': 'Explore what we create',
    'services.eyebrow': 'WHAT WE DO',
    'services.title': 'Your next digital step.',
    'services.desc': 'From a first online presence to tools for your everyday business.',
    'services.s1.title': 'Institutional websites',
    'services.s1.desc': 'A professional presence that presents your business with clarity and personality.',
    'services.s2.title': 'Landing pages',
    'services.s2.desc': 'Pages focused on your offer, with a direct path to contact.',
    'services.s3.title': 'Online stores',
    'services.s3.desc': 'Your catalog in a shopping experience that is organized and built for mobile.',
    'services.s4.title': 'Web apps, systems and dashboards',
    'services.s4.desc': 'Digital tools that organize processes and make everyday work more practical.',
    'services.s5.title': 'Paid traffic for lead generation',
    'services.s5.desc': 'Google and Meta campaigns with creative, audience and keywords built to attract qualified contacts. You follow every lead in a simple dashboard, no lost spreadsheets.',
    'services.startBriefing': 'Start briefing',
    'contact.briefingCall': 'Want a more accurate quote? Answer our quick briefing.',
    'contact.briefingLink': 'Open briefing',
    'portfolio.eyebrow': 'PORTFOLIO',
    'portfolio.title': 'Ideas take shape.',
    'portfolio.desc': 'A visual selection of websites and web apps.',
    'portfolio.label': 'Project portfolio',
    'portfolio.prev': 'Previous project',
    'portfolio.next': 'Next project',
    'portfolio.dot': 'Show project: ',
    'portfolio.viewProject': 'View project',
    'portfolio.status': 'Project {current} of {total}: {title}',
    'process.eyebrow': 'HOW IT WORKS',
    'process.title': 'From conversation to launch.',
    'process.p1.title': 'We understand your business',
    'process.p1.desc': 'We talk about your idea, your audience and what the project needs to solve.',
    'process.p2.title': 'We build with AI',
    'process.p2.desc': 'We combine visual direction and artificial intelligence to shape your project.',
    'process.p3.title': 'We adjust together',
    'process.p3.desc': 'You follow the proposal and share feedback until it is approved.',
    'process.p4.title': 'We go live',
    'process.p4.desc': 'We prepare the website or app so your audience can access it.',
    'about.eyebrow': 'ABOUT MIOLIX STUDIO',
    'about.t1': 'Technology with direction.',
    'about.t2': 'Design with purpose.',
    'about.p1': 'Miolix Studio creates websites and web apps with the help of artificial intelligence. We work with entrepreneurs and established companies looking for a professional digital presence.',
    'about.p2': 'Technology is part of the process. The focus is your business: modern visuals, clear navigation and an experience that works well on mobile.',
    'about.p3': 'Every project starts with a conversation to understand what you need and turn that idea into something practical.',
    'contact.eyebrow': 'LET’S TALK',
    'contact.t1': 'Your next project',
    'contact.t2': 'could be the one.',
    'contact.desc': 'Tell us a bit about your idea. Let’s understand what makes sense for your business.',
    'contact.wa': 'Chat on WhatsApp',
    'form.name': 'Name',
    'form.phone': 'WhatsApp',
    'form.type': 'Project type',
    'form.message': 'Message',
    'form.select': 'Select an option',
    'form.other': 'Other',
    'form.namePh': 'Your name',
    'form.phonePh': '(00) 00000-0000',
    'form.msgPh': 'What do you want to create?',
    'form.submit': 'Request a quote on WhatsApp',
    'form.err.name': 'Please enter your name.',
    'form.err.phone': 'Please enter your WhatsApp with area code.',
    'form.err.type': 'Please select a project type.',
    'form.err.message': 'Tell us a bit about your idea.',
    'form.status.redirect': 'Continue on WhatsApp to send your message.',
    'form.status.noNumber': 'WhatsApp contact is not configured yet. No data was sent.',
    'form.status.linkNoNumber': 'WhatsApp contact is not configured yet.',
    'wa.default': 'Hello, Miolix Studio! I would like to talk about a project and request a quote.',
    'wa.template': 'Hello, Miolix Studio! I would like to request a quote.\n\nName: {name}\nWhatsApp: {phone}\nProject type: {type}\nMessage: {message}',
    'wa.float': 'Chat with Miolix Studio on WhatsApp',
    'footer.tagline': 'Real ideas. Digital experiences.',
    'footer.rights': 'Miolix Studio. All rights reserved.',
    'type.site': 'Website',
    'type.app': 'App',
    'projects.miolixApp.title': 'Miolix Agenda',
    'projects.miolixApp.desc': 'Agenda filler generator in PDF',
    'projects.hebrom1.title': 'Hebrom',
    'projects.hebrom1.desc': 'Institutional website for technical assistance',
    'projects.miolixLanding.title': 'Miolix Agenda',
    'projects.miolixLanding.desc': 'Presentation of the filler generator',
    'projects.hebrom2.title': 'Hebrom',
    'projects.hebrom2.desc': 'Institutional website for professional equipment',
    'projects.portfolioNovo1.title': 'Miolix Studio',
    'projects.portfolioNovo1.desc': 'Homepage of the Miolix Studio institutional website',
    'projects.portfolioNovo2.title': 'Lampago Agency',
    'projects.portfolioNovo2.desc': 'Institutional website for the relational agency',
    'projects.advocacia.title': 'FAS Advocacia',
    'projects.advocacia.desc': 'Institutional website focused on legal strategy',
    'meta.title': 'Miolix Studio — Websites and web apps with AI',
    'meta.desc': 'Institutional websites, landing pages, online stores and web apps. Explore the Miolix Studio portfolio and request a quote.',
    'meta.ogDesc': 'Professional digital presence for entrepreneurs and companies. Explore our projects.',
    'meta.twitterDesc': 'Explore our projects and request a quote for your website or web app.'
  },
  es: {
    'lang.label': 'Idioma',
    'skip': 'Ir al contenido',
    'header.menuOpen': 'Abrir menú',
    'header.menuClose': 'Cerrar menú',
    'nav.servicos': 'Servicios',
    'nav.portfolio': 'Portafolio',
    'nav.processo': 'Cómo funciona',
    'nav.sobre': 'Sobre nosotros',
    'nav.contato': 'Contacto',
    'nav.orcamento': 'Pedir presupuesto',
    'hero.eyebrow': 'DISEÑO + TECNOLOGÍA + INTELIGENCIA ARTIFICIAL',
    'hero.t1': 'Sitios y aplicaciones web.',
    'hero.t2': 'Inteligencia artificial,',
    'hero.t3': 'identidad real.',
    'hero.desc': 'Presencia digital profesional para emprendedores y empresas que quieren convertir ideas en experiencias.',
    'hero.cta1': 'Ver portafolio',
    'hero.cta2': 'Pedir presupuesto',
    'hero.scroll': 'Explora lo que creamos',
    'services.eyebrow': 'QUÉ HACEMOS',
    'services.title': 'Tu próximo paso digital.',
    'services.desc': 'Desde una primera presencia online hasta herramientas para el día a día de tu negocio.',
    'services.s1.title': 'Sitios institucionales',
    'services.s1.desc': 'Una presencia profesional que presenta tu negocio con claridad y personalidad.',
    'services.s2.title': 'Landing pages',
    'services.s2.desc': 'Páginas enfocadas en tu oferta, con un camino directo hasta el contacto.',
    'services.s3.title': 'Tiendas virtuales',
    'services.s3.desc': 'Tu catálogo en una experiencia de compra organizada y pensada para el móvil.',
    'services.s4.title': 'Apps web, sistemas y paneles',
    'services.s4.desc': 'Herramientas digitales que organizan procesos y hacen la rutina más práctica.',
    'services.s5.title': 'Tráfico pago para generar leads',
    'services.s5.desc': 'Campañas en Google y Meta con creatividades, público y palabras clave pensadas para atraer contactos cualificados. Sigues cada lead en un panel sencillo, sin hojas de cálculo perdidas.',
    'services.startBriefing': 'Empezar briefing',
    'contact.briefingCall': '¿Quieres un presupuesto más preciso? Responde nuestro briefing rápido.',
    'contact.briefingLink': 'Abrir briefing',
    'portfolio.eyebrow': 'PORTAFOLIO',
    'portfolio.title': 'Ideas que toman forma.',
    'portfolio.desc': 'Una selección visual de sitios y aplicaciones web.',
    'portfolio.label': 'Portafolio de proyectos',
    'portfolio.prev': 'Proyecto anterior',
    'portfolio.next': 'Proyecto siguiente',
    'portfolio.dot': 'Mostrar proyecto: ',
    'portfolio.viewProject': 'Ver proyecto',
    'portfolio.status': 'Proyecto {current} de {total}: {title}',
    'process.eyebrow': 'CÓMO FUNCIONA',
    'process.title': 'De la conversa al lanzamiento.',
    'process.p1.title': 'Entendemos tu negocio',
    'process.p1.desc': 'Hablamos de tu idea, tu público y lo que el proyecto necesita resolver.',
    'process.p2.title': 'Creamos con IA',
    'process.p2.desc': 'Unimos dirección visual e inteligencia artificial para dar forma a tu proyecto.',
    'process.p3.title': 'Ajustamos juntos',
    'process.p3.desc': 'Tú sigues la propuesta y compartes tus comentarios hasta la aprobación.',
    'process.p4.title': 'Lo publicamos',
    'process.p4.desc': 'Preparamos la publicación del sitio o aplicación para que tu público acceda.',
    'about.eyebrow': 'SOBRE MIOLIX STUDIO',
    'about.t1': 'Tecnología con dirección.',
    'about.t2': 'Diseño con propósito.',
    'about.p1': 'Miolix Studio crea sitios y aplicaciones web con ayuda de la inteligencia artificial. Trabajamos con emprendedores y empresas consolidadas que buscan una presencia digital profesional.',
    'about.p2': 'La tecnología es parte del proceso. El foco está en tu negocio: diseño moderno, navegación clara y una experiencia que funciona bien en el móvil.',
    'about.p3': 'Cada proyecto empieza con una conversación para entender lo que necesitas y convertir esa idea en algo práctico.',
    'contact.eyebrow': 'HABLEMOS',
    'contact.t1': 'Tu próximo proyecto',
    'contact.t2': 'puede ser este.',
    'contact.desc': 'Cuéntanos un poco sobre tu idea. Vamos a entender qué tiene sentido para tu negocio.',
    'contact.wa': 'Hablar por WhatsApp',
    'form.name': 'Nombre',
    'form.phone': 'WhatsApp',
    'form.type': 'Tipo de proyecto',
    'form.message': 'Mensaje',
    'form.select': 'Selecciona una opción',
    'form.other': 'Otro',
    'form.namePh': 'Tu nombre',
    'form.phonePh': '(00) 00000-0000',
    'form.msgPh': '¿Qué quieres crear?',
    'form.submit': 'Pedir presupuesto por WhatsApp',
    'form.err.name': 'Indica tu nombre.',
    'form.err.phone': 'Indica tu WhatsApp con código de área.',
    'form.err.type': 'Selecciona el tipo de proyecto.',
    'form.err.message': 'Cuéntanos un poco sobre tu idea.',
    'form.status.redirect': 'Continúa en WhatsApp para enviar tu mensaje.',
    'form.status.noNumber': 'El contacto por WhatsApp aún no está configurado. No se enviaron datos.',
    'form.status.linkNoNumber': 'El contacto por WhatsApp aún no está configurado.',
    'wa.default': 'Hola, Miolix Studio! Quiero hablar de un proyecto y pedir un presupuesto.',
    'wa.template': 'Hola, Miolix Studio! Me gustaría pedir un presupuesto.\n\nNombre: {name}\nWhatsApp: {phone}\nTipo de proyecto: {type}\nMensaje: {message}',
    'wa.float': 'Hablar con Miolix Studio por WhatsApp',
    'footer.tagline': 'Ideas reales. Experiencias digitales.',
    'footer.rights': 'Miolix Studio. Todos los derechos reservados.',
    'type.site': 'Sitio web',
    'type.app': 'App',
    'projects.miolixApp.title': 'Miolix Agenda',
    'projects.miolixApp.desc': 'Generador de miolos de agenda en PDF',
    'projects.hebrom1.title': 'Hebrom',
    'projects.hebrom1.desc': 'Sitio institucional de asistencia técnica',
    'projects.miolixLanding.title': 'Miolix Agenda',
    'projects.miolixLanding.desc': 'Presentación del generador de miolos',
    'projects.hebrom2.title': 'Hebrom',
    'projects.hebrom2.desc': 'Sitio institucional de equipos profesionales',
    'projects.portfolioNovo1.title': 'Miolix Studio',
    'projects.portfolioNovo1.desc': 'Inicio del sitio institucional de Miolix Studio',
    'projects.portfolioNovo2.title': 'Agencia Lampago',
    'projects.portfolioNovo2.desc': 'Sitio institucional de la agencia relacional',
    'projects.advocacia.title': 'FAS Advocacia',
    'projects.advocacia.desc': 'Sitio institucional enfocado en estrategia jurídica',
    'meta.title': 'Miolix Studio — Sitios y aplicaciones web con IA',
    'meta.desc': 'Sitios institucionales, landing pages, tiendas virtuales y aplicaciones web. Conoce el portafolio de Miolix Studio y pide tu presupuesto.',
    'meta.ogDesc': 'Presencia digital profesional para emprendedores y empresas. Conoce nuestros proyectos.',
    'meta.twitterDesc': 'Conoce nuestros proyectos y pide un presupuesto para tu sitio o aplicación web.'
  }
};

var MIOLIX_LANGS = ['pt-BR', 'en', 'es'];
var MIOLIX_LISTENERS = [];
var currentLang = 'pt-BR';

function t(key, vars) {
  var value = (I18N_DICTS[currentLang] && I18N_DICTS[currentLang][key]) || I18N_DICTS['pt-BR'][key] || key;
  if (vars) Object.keys(vars).forEach(function (k) {
    value = value.split('{' + k + '}').join(vars[k]);
  });
  return value;
}

// O idioma principal é PT-BR. Só muda quando o PAÍS de origem mapping explicitamente para outro idioma.
// navigator.language NÃO decide o idioma.
function countryToLang(code) {
  if (!code) return 'pt-BR';
  var c = String(code).toUpperCase();
  if (['ES','MX','AR','CO','CL','PE','VE','UY','PY','BO','EC','CR','PA','GT','HN','SV','NI','DO','CU','PR'].indexOf(c) !== -1) return 'es';
  if (['US','GB','CA','AU','NZ','IE'].indexOf(c) !== -1) return 'en';
  return 'pt-BR';
}

function applyLang(lang) {
  if (!I18N_DICTS[lang]) return;
  currentLang = lang;
  document.documentElement.lang = lang;
  document.title = t('meta.title');

  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    el.textContent = t(el.getAttribute('data-i18n'));
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
    el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph')));
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
    el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
  });
  document.querySelectorAll('[data-i18n-content]').forEach(function (el) {
    el.setAttribute('content', t(el.getAttribute('data-i18n-content')));
  });

  document.querySelectorAll('.lang-switch button').forEach(function (button) {
    if (button.getAttribute('data-lang') === lang) button.setAttribute('aria-current', 'true');
    else button.removeAttribute('aria-current');
  });

  MIOLIX_LISTENERS.forEach(function (fn) { try { fn(lang); } catch (e) {} });
}

function setLang(lang, manual) {
  if (!I18N_DICTS[lang]) return;
  if (manual) localStorage.setItem('miolix_lang', lang);
  applyLang(lang);
}

function detectLang() {
  var manual = localStorage.getItem('miolix_lang');
  if (I18N_DICTS[manual]) { applyLang(manual); return; }

  var cached = localStorage.getItem('miolix_auto_lang');
  if (I18N_DICTS[cached]) { applyLang(cached); return; }

  // Padrão absoluto: pt-BR. O navegador não influencia.
  applyLang('pt-BR');

  var controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  var timer = setTimeout(function () { if (controller) controller.abort(); }, 2500);
  fetch('https://ipapi.co/json/', { signal: controller ? controller.signal : undefined, cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (data) {
      clearTimeout(timer);
      var geo = data && !data.error ? countryToLang(data.country_code) : null;
      if (geo && geo !== currentLang) applyLang(geo);
      localStorage.setItem('miolix_auto_lang', geo || currentLang);
    })
    .catch(function () { clearTimeout(timer); });
}

function onChange(fn) { MIOLIX_LISTENERS.push(fn); }

document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.lang-switch button').forEach(function (button) {
    button.addEventListener('click', function () { setLang(button.getAttribute('data-lang'), true); });
  });
});

window.MIOLIX_I18N = {
  t: t,
  init: detectLang,
  setLang: setLang,
  onChange: onChange,
  current: function () { return currentLang; }
};
