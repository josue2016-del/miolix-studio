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
    'hero.eyebrow': 'SITES, APPS E SISTEMAS SOB MEDIDA',
    'hero.t1': 'TECNOLOGIA E',
    'hero.t2': 'SOLUÇÕES DIGITAIS',
    'hero.t3': 'PARA EMPRESAS',
    'hero.descLead': 'Sua empresa merece uma presença digital à altura do seu negócio.',
    'hero.desc': 'Criamos sites, lojas virtuais e sistemas personalizados para empresas que querem se destacar, conquistar clientes e crescer no digital. Tecnologia e inteligência artificial aplicadas com estratégia.',
    'hero.cta1': 'Pedir orçamento',
    'hero.cta2': 'Falar no WhatsApp',
    'hero.scroll': 'Conheça nossos serviços',
    'services.eyebrow': 'O QUE FAZEMOS',
    'services.title': 'O que a Miolix Studio cria para o seu negócio.',
    'services.desc': 'Escolha um serviço ou combine vários no mesmo pedido.',
    'services.s1.title': 'Sites institucionais',
    'services.s1.desc': 'Uma presença profissional que apresenta seu negócio com clareza e personalidade.',
    'services.s2.title': 'Landing pages',
    'services.s2.desc': 'Páginas focadas na sua oferta, com uma jornada direta até o contato.',
    'services.s3.title': 'Lojas virtuais',
    'services.s3.desc': 'Seu catálogo em uma experiência de compra organizada e pensada para o celular.',
    'services.s4.title': 'Apps web, sistemas e painéis',
    'services.s4.desc': 'Ferramentas digitais que organizam processos e tornam a rotina mais prática.',
    'services.s5.title': 'Apps para Windows',
    'services.s5.desc': 'Programas instalados no computador para automatizar tarefas e organizar a rotina da sua empresa.',
    'services.s6.title': 'Tráfego pago para geração de leads',
    'services.s6.desc': 'Campanhas em Google e Meta com criativos, público e palavras-chave pensados para atrair contatos qualificados. Você acompanha cada lead em um painel simples, sem planilha perdida.',
    'services.startBriefing': 'Começar briefing',
    'services.addon': 'Complemento',
    'audience.eyebrow': 'PARA QUEM É',
    'audience.title': 'Para quem é.',
    'audience.desc': 'Soluções digitais para negócios de todos os portes.',
    'audience.i1': 'Comércio',
    'audience.i2': 'Prestadores de serviço',
    'audience.i3': 'Empresas',
    'audience.i4': 'Grandes empresas',
    'contact.briefingCall': 'Quer um orçamento mais preciso? Responda nosso briefing rápido.',
    'contact.briefingLink': 'Abrir briefing',
    'portfolio.eyebrow': 'PORTFÓLIO',
    'portfolio.title': 'Alguns projetos que criamos.',
    'portfolio.desc': 'Sites e aplicativos desenvolvidos pela Miolix Studio. Clique para ver cada projeto.',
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
    'process.p2.title': 'Criamos o projeto',
    'process.p2.desc': 'Unimos direção visual e inteligência artificial para desenvolver seu site ou app.',
    'process.p3.title': 'Ajustamos juntos',
    'process.p3.desc': 'Você acompanha a proposta e compartilha seus comentários até a aprovação.',
    'process.p4.title': 'Colocamos no ar',
    'process.p4.desc': 'Preparamos a publicação do site ou aplicativo para seu público acessar.',
    'about.eyebrow': 'SOBRE A MIOLIX STUDIO',
    'about.t1': 'Tecnologia com direção.',
    'about.t2': 'Design com propósito.',
    'about.p1': 'A Miolix Studio cria sites, lojas virtuais, aplicativos web, programas para Windows e campanhas de tráfego pago para comércios, prestadores de serviço e empresas de todos os portes.',
    'about.p2': 'A inteligência artificial acelera o desenvolvimento, mas o foco é o seu negócio: visual profissional, navegação clara e algo que funciona bem no celular e no computador.',
    'about.p3': 'Por trás do estúdio está um empresário há 9 anos, que gerencia o próprio negócio e usa no dia a dia sistemas que ele mesmo desenvolve. Por isso, cada projeto começa entendendo como a sua operação realmente funciona.',
    'contact.eyebrow': 'VAMOS CONVERSAR',
    'contact.t1': 'O próximo projeto',
    'contact.t2': 'pode ser o seu.',
    'contact.desc': 'Conte o que você precisa. Vamos conversar pelo WhatsApp para esclarecer dúvidas e montar o seu orçamento.',
    'contact.wa': 'Chamar no WhatsApp',
    'form.name': 'Nome',
    'form.phone': 'WhatsApp',
    'form.type': 'Tipo de projeto',
    'form.message': 'Mensagem',
    'form.select': 'Selecione uma opção',
    'form.other': 'Outro',
    'form.namePh': 'Seu nome',
    'form.phonePh': '(00) 00000-0000',
    'form.msgPh': 'Conte o que você precisa e qual é o seu tipo de negócio.',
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
    'projects.saborBrasil.title': 'Sabor Brasil Market',
    'projects.saborBrasil.desc': 'Loja-modelo demonstrativa para mercados brasileiros na Irlanda, com painel administrativo e compra simulada.',
    'meta.title': 'Miolix Studio — Sites, lojas virtuais e sistemas sob medida',
    'meta.desc': 'Criamos sites, lojas virtuais, apps web, programas para Windows e campanhas de tráfego pago para o seu negócio. Peça seu orçamento.',
    'meta.ogDesc': 'Criamos sites, lojas virtuais, apps web, programas para Windows e campanhas de tráfego pago para o seu negócio. Peça seu orçamento.',
    'meta.twitterDesc': 'Criamos sites, lojas virtuais, apps web, programas para Windows e campanhas de tráfego pago para o seu negócio. Peça seu orçamento.'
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
    'hero.eyebrow': 'WEBSITES, APPS AND CUSTOM SYSTEMS',
    'hero.t1': 'TECHNOLOGY AND',
    'hero.t2': 'DIGITAL SOLUTIONS',
    'hero.t3': 'FOR BUSINESSES',
    'hero.descLead': 'Your business deserves a digital presence that lives up to it.',
    'hero.desc': 'We build websites, online stores and custom systems for companies that want to stand out, win customers and grow online. Technology and artificial intelligence applied with strategy.',
    'hero.cta1': 'Request a quote',
    'hero.cta2': 'Chat on WhatsApp',
    'hero.scroll': 'See our services',
    'services.eyebrow': 'WHAT WE DO',
    'services.title': 'What Miolix Studio creates for your business.',
    'services.desc': 'Choose one service or combine several in the same request.',
    'services.s1.title': 'Institutional websites',
    'services.s1.desc': 'A professional presence that presents your business with clarity and personality.',
    'services.s2.title': 'Landing pages',
    'services.s2.desc': 'Pages focused on your offer, with a direct path to contact.',
    'services.s3.title': 'Online stores',
    'services.s3.desc': 'Your catalog in a shopping experience that is organized and built for mobile.',
    'services.s4.title': 'Web apps, systems and dashboards',
    'services.s4.desc': 'Digital tools that organize processes and make everyday work more practical.',
    'services.s5.title': 'Windows apps',
    'services.s5.desc': 'Programs installed on the computer to automate tasks and organize the routine of your company.',
    'services.s6.title': 'Paid traffic for lead generation',
    'services.s6.desc': 'Google and Meta campaigns with creative, audience and keywords built to attract qualified contacts. You follow every lead in a simple dashboard, no lost spreadsheets.',
    'services.startBriefing': 'Start briefing',
    'services.addon': 'Add-on',
    'audience.eyebrow': 'WHO IT IS FOR',
    'audience.title': 'Who it is for.',
    'audience.desc': 'Digital solutions for businesses of all sizes.',
    'audience.i1': 'Retail',
    'audience.i2': 'Service providers',
    'audience.i3': 'Companies',
    'audience.i4': 'Large enterprises',
    'contact.briefingCall': 'Want a more accurate quote? Answer our quick briefing.',
    'contact.briefingLink': 'Open briefing',
    'portfolio.eyebrow': 'PORTFOLIO',
    'portfolio.title': 'Some projects we have created.',
    'portfolio.desc': 'Websites and apps developed by Miolix Studio. Click to view each project.',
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
    'process.p2.title': 'We build the project',
    'process.p2.desc': 'We combine visual direction and artificial intelligence to develop your website or app.',
    'process.p3.title': 'We adjust together',
    'process.p3.desc': 'You follow the proposal and share feedback until it is approved.',
    'process.p4.title': 'We go live',
    'process.p4.desc': 'We prepare the website or app so your audience can access it.',
    'about.eyebrow': 'ABOUT MIOLIX STUDIO',
    'about.t1': 'Technology with direction.',
    'about.t2': 'Design with purpose.',
    'about.p1': 'Miolix Studio creates websites, online stores, web apps, Windows programs and paid traffic campaigns for retail businesses, service providers and companies of all sizes.',
    'about.p2': 'Artificial intelligence speeds up development, but the focus is your business: professional visuals, clear navigation and something that works well on mobile and desktop.',
    'about.p3': 'Behind the studio is an entrepreneur of 9 years, who runs his own business and uses systems he developed himself every day. That is why every project starts by understanding how your operation really works.',
    'contact.eyebrow': 'LET’S TALK',
    'contact.t1': 'Your next project',
    'contact.t2': 'could be the one.',
    'contact.desc': 'Tell us what you need. Let’s talk on WhatsApp to clarify questions and put together your quote.',
    'contact.wa': 'Chat on WhatsApp',
    'form.name': 'Name',
    'form.phone': 'WhatsApp',
    'form.type': 'Project type',
    'form.message': 'Message',
    'form.select': 'Select an option',
    'form.other': 'Other',
    'form.namePh': 'Your name',
    'form.phonePh': '(00) 00000-0000',
    'form.msgPh': 'Tell us what you need and what kind of business you have.',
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
    'projects.saborBrasil.title': 'Sabor Brasil Market',
    'projects.saborBrasil.desc': 'Demo online store for Brazilian markets in Ireland, with an admin panel and simulated checkout.',
    'meta.title': 'Miolix Studio — Websites, online stores and custom systems',
    'meta.desc': 'We build websites, online stores, web apps, Windows programs and paid traffic campaigns for your business. Request a quote.',
    'meta.ogDesc': 'We build websites, online stores, web apps, Windows programs and paid traffic campaigns for your business. Request a quote.',
    'meta.twitterDesc': 'We build websites, online stores, web apps, Windows programs and paid traffic campaigns for your business. Request a quote.'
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
    'hero.eyebrow': 'SITIOS WEB, APPS Y SISTEMAS A MEDIDA',
    'hero.t1': 'TECNOLOGÍA Y',
    'hero.t2': 'SOLUCIONES DIGITALES',
    'hero.t3': 'PARA EMPRESAS',
    'hero.descLead': 'Su empresa merece una presencia digital a la altura de su negocio.',
    'hero.desc': 'Creamos sitios web, tiendas virtuales y sistemas personalizados para empresas que quieren destacar, conquistar clientes y crecer en el ámbito digital. Tecnología e inteligencia artificial aplicadas con estrategia.',
    'hero.cta1': 'Solicitar presupuesto',
    'hero.cta2': 'Hablar por WhatsApp',
    'hero.scroll': 'Conozca nuestros servicios',
    'services.eyebrow': 'QUÉ HACEMOS',
    'services.title': 'Lo que Miolix Studio crea para su negocio.',
    'services.desc': 'Elija un servicio o combine varios en el mismo pedido.',
    'services.s1.title': 'Sitios institucionales',
    'services.s1.desc': 'Una presencia profesional que presenta tu negocio con claridad y personalidad.',
    'services.s2.title': 'Landing pages',
    'services.s2.desc': 'Páginas enfocadas en tu oferta, con un camino directo hasta el contacto.',
    'services.s3.title': 'Tiendas virtuales',
    'services.s3.desc': 'Tu catálogo en una experiencia de compra organizada y pensada para el móvil.',
    'services.s4.title': 'Apps web, sistemas y paneles',
    'services.s4.desc': 'Herramientas digitales que organizan procesos y hacen la rutina más práctica.',
    'services.s5.title': 'Aplicaciones para Windows',
    'services.s5.desc': 'Programas instalados en el ordenador para automatizar tareas y organizar la rutina de su empresa.',
    'services.s6.title': 'Tráfico pago para generar leads',
    'services.s6.desc': 'Campañas en Google y Meta con creatividades, público y palabras clave pensadas para atraer contactos cualificados. Sigues cada lead en un panel sencillo, sin hojas de cálculo perdidas.',
    'services.startBriefing': 'Empezar briefing',
    'services.addon': 'Complemento',
    'audience.eyebrow': 'PARA QUIÉN ES',
    'audience.title': 'Para quién es.',
    'audience.desc': 'Soluciones digitales para negocios de todos los tamaños.',
    'audience.i1': 'Comercio',
    'audience.i2': 'Prestadores de servicio',
    'audience.i3': 'Empresas',
    'audience.i4': 'Grandes empresas',
    'contact.briefingCall': '¿Quieres un presupuesto más preciso? Responde nuestro briefing rápido.',
    'contact.briefingLink': 'Abrir briefing',
    'portfolio.eyebrow': 'PORTAFOLIO',
    'portfolio.title': 'Algunos proyectos que hemos creado.',
    'portfolio.desc': 'Sitios y aplicaciones desarrollados por Miolix Studio. Haga clic para ver cada proyecto.',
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
    'process.p2.title': 'Creamos el proyecto',
    'process.p2.desc': 'Unimos dirección visual e inteligencia artificial para desarrollar su sitio o aplicación.',
    'process.p3.title': 'Ajustamos juntos',
    'process.p3.desc': 'Tú sigues la propuesta y compartes tus comentarios hasta la aprobación.',
    'process.p4.title': 'Lo publicamos',
    'process.p4.desc': 'Preparamos la publicación del sitio o aplicación para que tu público acceda.',
    'about.eyebrow': 'SOBRE MIOLIX STUDIO',
    'about.t1': 'Tecnología con dirección.',
    'about.t2': 'Diseño con propósito.',
    'about.p1': 'Miolix Studio crea sitios web, tiendas virtuales, aplicaciones web, programas para Windows y campañas de tráfico pago para comercios, prestadores de servicio y empresas de todos los tamaños.',
    'about.p2': 'La inteligencia artificial acelera el desarrollo, pero el foco está en su negocio: una imagen profesional, navegación clara y algo que funcione bien en el móvil y en el ordenador.',
    'about.p3': 'Detrás del estudio hay un empresario desde hace 9 años, que gestiona su propio negocio y usa a diario sistemas que él mismo desarrolla. Por eso, cada proyecto empieza entendiendo cómo funciona realmente su operación.',
    'contact.eyebrow': 'HABLEMOS',
    'contact.t1': 'Tu próximo proyecto',
    'contact.t2': 'puede ser este.',
    'contact.desc': 'Cuéntanos qué necesitas. Hablemos por WhatsApp para aclarar dudas y preparar tu presupuesto.',
    'contact.wa': 'Hablar por WhatsApp',
    'form.name': 'Nombre',
    'form.phone': 'WhatsApp',
    'form.type': 'Tipo de proyecto',
    'form.message': 'Mensaje',
    'form.select': 'Selecciona una opción',
    'form.other': 'Otro',
    'form.namePh': 'Tu nombre',
    'form.phonePh': '(00) 00000-0000',
    'form.msgPh': 'Cuéntanos qué necesitas y qué tipo de negocio tienes.',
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
    'projects.saborBrasil.title': 'Sabor Brasil Market',
    'projects.saborBrasil.desc': 'Tienda de demostración para mercados brasileños en Irlanda, con panel administrativo y compra simulada.',
    'meta.title': 'Miolix Studio — Sitios web, tiendas online y sistemas a medida',
    'meta.desc': 'Creamos sitios web, tiendas online, apps web, programas para Windows y campañas de tráfico pago para tu negocio. Pide tu presupuesto.',
    'meta.ogDesc': 'Creamos sitios web, tiendas online, apps web, programas para Windows y campañas de tráfico pago para tu negocio. Pide tu presupuesto.',
    'meta.twitterDesc': 'Creamos sitios web, tiendas online, apps web, programas para Windows y campañas de tráfico pago para tu negocio. Pide tu presupuesto.'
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
