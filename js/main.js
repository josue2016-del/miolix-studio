'use strict';
// Contato: número real com DDI e DDD, somente dígitos.
const WHATSAPP_NUMBER = '5521976815857';
// Todos os caminhos de imagens e links ficam centralizados aqui.
// Para trocar logo ou projetos, edite apenas este objeto.
const MEDIA = {
  logo: 'assets/logo/logo.webp',
  projects: [
    { key: 'miolixApp', tipo: 'app', imagem: 'assets/portfolio/miolix-agenda-app.webp', link: 'https://miolix-studio.pages.dev/' },
    { key: 'hebrom1', tipo: 'site', imagem: 'assets/portfolio/hebrom-site.webp', link: 'https://clinquant-profiterole-8edc4f.netlify.app/' },
    { key: 'miolixLanding', tipo: 'site', imagem: 'assets/portfolio/miolix-agenda-landing.webp', link: 'https://miolixstudio.netlify.app/' },
    { key: 'hebrom2', tipo: 'site', imagem: 'assets/portfolio/hebrom-equipamentos.webp', link: 'https://clinquant-profiterole-8edc4f.netlify.app/' },
    // Novos projetos (convertidos de PNG para WebP via API Convertio):
    { key: 'portfolioNovo1', tipo: 'site', imagem: 'assets/portfolio/novo1.webp', link: 'https://miolixstudio.netlify.app/' },
    { key: 'portfolioNovo2', tipo: 'site', imagem: 'assets/portfolio/novo2.webp', link: 'https://josue2016-del.github.io/lampago-landing/#topo' },
    { key: 'advocacia', tipo: 'site', imagem: 'assets/portfolio/advocacia.webp', link: 'https://josue2016-del.github.io/fas-advocacia/' },
    { key: 'saborBrasil', tipo: 'site', imagem: 'assets/portfolio/sabor-brasil.webp', link: 'https://josue2016-del.github.io/sabor-brasil-modelo/#top' }
  ]
};
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const $ = selector => document.querySelector(selector);
const i18n = window.MIOLIX_I18N;
document.documentElement.classList.add('js');
$('#year').textContent = String(new Date().getFullYear());
i18n.init();

// Mantém a marca em texto quando a imagem não existe, sem ícone de imagem quebrada.
const logoProbe = new Image();
logoProbe.onload = () => {
  document.querySelectorAll('.brand').forEach(brand => {
    const image = document.createElement('img');
    image.src = MEDIA.logo; image.alt = 'Miolix Studio'; image.width = 140; image.height = 48;
    brand.replaceChildren(image);
  });
};
logoProbe.src = MEDIA.logo;

const menuButton = $('.menu-toggle');
const menu = $('#menu');
function closeMenu() { menu.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false'); menuButton.setAttribute('aria-label', i18n.t('header.menuOpen')); }
menuButton.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', i18n.t(open ? 'header.menuClose' : 'header.menuOpen'));
});
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && menu.classList.contains('open')) { closeMenu(); menuButton.focus(); } });
window.addEventListener('resize', () => { if (window.innerWidth > 800) closeMenu(); });
const header = $('#cabecalho');
function updateHeader() { header.classList.toggle('scrolled', window.scrollY > 20); }
window.addEventListener('scroll', updateHeader, { passive: true }); updateHeader();
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); }
  }), { threshold: .08 });
  document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));
  const sectionObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    menu.querySelectorAll('a:not(.button)').forEach(link => {
      const active = link.hash === '#' + entry.target.id;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current');
    });
  }), { rootMargin: '-20% 0px -55% 0px' });
  document.querySelectorAll('main section[id]').forEach(section => sectionObserver.observe(section));
} else document.querySelectorAll('.reveal').forEach(element => element.classList.add('visible'));

// Carrossel: DOM construído com textContent para aceitar títulos sem injeção de HTML.
const carousel = $('.carousel');
const stage = $('#carousel-stage');
const dots = $('#carousel-dots');
let activeIndex = 0;
const projectTitle = p => i18n.t('projects.' + p.key + '.title');
const projectDesc = p => i18n.t('projects.' + p.key + '.desc');
const projectType = p => i18n.t('type.' + p.tipo);
const cards = MEDIA.projects.map((project, index) => {
  const card = document.createElement('article'); card.className = 'project';
  card.setAttribute('aria-roledescription', 'slide'); card.setAttribute('aria-label', `${index + 1} de ${MEDIA.projects.length} : ${projectTitle(project)}`);
  const placeholder = document.createElement('div'); placeholder.className = 'project-placeholder';
  const title = document.createElement('strong'); title.textContent = projectTitle(project);
  const description = document.createElement('span'); description.textContent = projectDesc(project);
  placeholder.append(title, description); card.append(placeholder);
  const image = document.createElement('img'); image.alt = projectTitle(project); image.width = 960; image.height = 540;
  // opacity em vez de hidden: mantém loading="lazy" funcionando nos cards laterais.
  image.loading = index === 0 ? 'eager' : 'lazy'; image.decoding = 'async'; image.className = 'project-image';
  image.addEventListener('load', () => { image.classList.add('loaded'); placeholder.hidden = true; });
  image.addEventListener('error', () => image.remove()); image.src = project.imagem;
  card.append(image);
  const caption = document.createElement('div'); caption.className = 'project-caption';
  const text = document.createElement('div'); const heading = document.createElement('h3'); heading.textContent = projectTitle(project);
  const type = document.createElement('p'); type.textContent = projectType(project) + ' · ' + projectDesc(project);
  text.append(heading, type); caption.append(text);
  if (/^https?:\/\//i.test(project.link)) {
    const link = document.createElement('a'); link.href = project.link; link.target = '_blank'; link.rel = 'noopener noreferrer'; link.textContent = i18n.t('portfolio.viewProject') + ' ↗'; caption.append(link);
  }
  card.append(caption);
  card.addEventListener('click', () => { if (activeIndex !== index) { setActive(index, true); } });
  stage.append(card);
  const dot = document.createElement('button'); dot.type = 'button'; dot.setAttribute('aria-label', i18n.t('portfolio.dot') + projectTitle(project));
  dot.addEventListener('click', () => setActive(index, true)); dots.append(dot);
  return card;
});
function updateCarouselText() {
  cards.forEach((card, i) => {
    const p = MEDIA.projects[i];
    card.setAttribute('aria-label', `${i + 1} de ${cards.length} : ${projectTitle(p)}`);
    card.querySelector('.project-placeholder strong').textContent = projectTitle(p);
    card.querySelector('.project-placeholder span').textContent = projectDesc(p);
    card.querySelector('img').alt = projectTitle(p);
    card.querySelector('.project-caption h3').textContent = projectTitle(p);
    card.querySelector('.project-caption p').textContent = projectType(p) + ' · ' + projectDesc(p);
    const link = card.querySelector('.project-caption a');
    if (link) link.textContent = i18n.t('portfolio.viewProject') + ' ↗';
    const dot = dots.children[i];
    if (dot) dot.setAttribute('aria-label', i18n.t('portfolio.dot') + projectTitle(p));
  });
}
i18n.onChange(updateCarouselText);
function setActive(index, announce = false) {
  if (!cards.length) return;
  activeIndex = (index + cards.length) % cards.length;
  cards.forEach((card, i) => {
    const isCenter = i === activeIndex;
    const isLeft = i === (activeIndex - 1 + cards.length) % cards.length;
    const isRight = i === (activeIndex + 1) % cards.length;
    card.classList.toggle('is-center', isCenter); card.classList.toggle('is-left', !isCenter && isLeft); card.classList.toggle('is-right', !isCenter && !isLeft && isRight);
    card.setAttribute('aria-hidden', String(!isCenter));
    card.querySelectorAll('a').forEach(link => link.tabIndex = isCenter ? 0 : -1);
    const dot = dots.children[i]; if (dot) dot.setAttribute('aria-current', String(isCenter));
  });
  if (announce) $('#carousel-status').textContent = i18n.t('portfolio.status', { current: activeIndex + 1, total: cards.length, title: projectTitle(MEDIA.projects[activeIndex]) });
}
$('#previous').addEventListener('click', () => setActive(activeIndex - 1, true));
$('#next').addEventListener('click', () => setActive(activeIndex + 1, true));
carousel.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); setActive(activeIndex + (event.key === 'ArrowRight' ? 1 : -1), true); }
});
let pointerStart = null; let suppressClick = false;
stage.addEventListener('pointerdown', event => { if (event.button !== 0) return; pointerStart = { x: event.clientX, y: event.clientY, id: event.pointerId }; });
window.addEventListener('pointerup', event => {
  if (!pointerStart || pointerStart.id !== event.pointerId) return;
  const dx = event.clientX - pointerStart.x; const dy = event.clientY - pointerStart.y; pointerStart = null;
  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) { suppressClick = true; setActive(activeIndex + (dx < 0 ? 1 : -1), true); setTimeout(() => suppressClick = false, 0); }
});
stage.addEventListener('pointercancel', () => { pointerStart = null; });
stage.addEventListener('click', event => { if (suppressClick) { event.preventDefault(); event.stopImmediatePropagation(); } }, true);
stage.addEventListener('dragstart', event => event.preventDefault());
let autoplay = null; let hovered = false; let touched = false; let carouselVisible = false;
function syncAutoplay() {
  clearInterval(autoplay); autoplay = null;
  if (reducedMotion.matches || document.hidden || hovered || touched || carousel.contains(document.activeElement) || !carouselVisible || cards.length < 2) return;
  autoplay = setInterval(() => setActive(activeIndex + 1), 6500);
}
carousel.addEventListener('mouseenter', () => { hovered = true; syncAutoplay(); });
carousel.addEventListener('mouseleave', () => { hovered = false; syncAutoplay(); });
carousel.addEventListener('pointerdown', event => { if (event.pointerType !== 'mouse') touched = true; syncAutoplay(); });
carousel.addEventListener('focusin', syncAutoplay);
carousel.addEventListener('focusout', () => setTimeout(syncAutoplay, 0));
if ('IntersectionObserver' in window) new IntersectionObserver(entries => { carouselVisible = entries[0].isIntersecting; syncAutoplay(); }, { threshold: .2 }).observe(carousel);
else { carouselVisible = true; }
document.addEventListener('visibilitychange', syncAutoplay); reducedMotion.addEventListener('change', syncAutoplay);
setActive(0); syncAutoplay();

// Sem servidor: abre uma conversa somente depois de configurar um número válido.
function whatsappReady() { return /^\d{10,15}$/.test(WHATSAPP_NUMBER); }
function whatsappUrl(message) { return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message); }
function updateWhatsappLinks() {
  document.querySelectorAll('.whatsapp-link').forEach(link => {
    if (whatsappReady()) { link.href = whatsappUrl(i18n.t('wa.default')); link.target = '_blank'; link.rel = 'noopener noreferrer'; }
    else link.addEventListener('click', () => { $('#form-status').textContent = i18n.t('form.status.linkNoNumber'); });
  });
}
updateWhatsappLinks();
i18n.onChange(updateWhatsappLinks);
const phone = $('#telefone');
phone.addEventListener('input', () => {
  const digits = phone.value.replace(/\D/g, '').slice(0, 11);
  phone.value = digits.length <= 2 ? digits : '(' + digits.slice(0, 2) + ') ' + digits.slice(2, digits.length > 10 ? 7 : 6) + (digits.length > (digits.length > 10 ? 7 : 6) ? '-' + digits.slice(digits.length > 10 ? 7 : 6) : '');
});
const form = $('#contact-form');
function validateField(id, error) {
  const input = $('#' + id); const errorNode = $('#' + id + '-error'); errorNode.textContent = error;
  input.setAttribute('aria-invalid', String(Boolean(error))); input.setAttribute('aria-describedby', errorNode.id);
  return !error;
}
// Serviços marcados no formulário: textos vindos das etiquetas traduzidas.
function selectedTypes() {
  return Array.from(document.querySelectorAll('input[name="tipo"]:checked'))
    .map(input => input.closest('label').querySelector('span').textContent.trim());
}
function validateTypes(error) {
  const inputs = document.querySelectorAll('input[name="tipo"]');
  const errorNode = $('#tipo-error'); errorNode.textContent = error;
  inputs.forEach(input => {
    input.setAttribute('aria-invalid', String(Boolean(error))); input.setAttribute('aria-describedby', errorNode.id);
  });
  return !error;
}
form.addEventListener('submit', event => {
  event.preventDefault();
  const name = $('#nome').value.trim(); const digits = phone.value.replace(/\D/g, ''); const types = selectedTypes(); const message = $('#mensagem').value.trim();
  const checks = [validateField('nome', name ? '' : i18n.t('form.err.name')), validateField('telefone', /^\d{10,11}$/.test(digits) ? '' : i18n.t('form.err.phone')), validateTypes(types.length ? '' : i18n.t('form.err.type')), validateField('mensagem', message ? '' : i18n.t('form.err.message'))];
  if (checks.includes(false)) { form.querySelector('[aria-invalid="true"]').focus(); $('#form-status').textContent = ''; return; }
  if (!whatsappReady()) { $('#form-status').textContent = i18n.t('form.status.noNumber'); return; }
  const text = i18n.t('wa.template', { name: name, phone: phone.value, type: types.join(', '), message: message });
  window.open(whatsappUrl(text), '_blank', 'noopener,noreferrer');
  $('#form-status').textContent = i18n.t('form.status.redirect');
});

// Partículas leves, sem brilho sobre o texto, com pausa fora da tela e da aba.
const canvas = $('#particles'); const ctx = canvas.getContext('2d');
if (ctx) {
  let width = 0, height = 0, points = [], frame = 0, lastTime = 0, heroVisible = true;
  const palette = getComputedStyle(document.documentElement);
  const pointColor = palette.getPropertyValue('--accent').trim();
  function resizeParticles() {
    const bounds = canvas.getBoundingClientRect(); width = bounds.width; height = bounds.height;
    const ratio = Math.min(window.devicePixelRatio || 1, width < 768 ? 1.5 : 2); canvas.width = width * ratio; canvas.height = height * ratio; ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    // Deriva para a esquerda: sentido oposto aos anéis orbitais do globo.
    points = Array.from({ length: width < 768 ? 24 : 56 }, () => ({ x: Math.random() * width, y: Math.random() * height, vx: -(.06 + Math.random() * .09), vy: (Math.random() - .5) * .05 }));
    if (reducedMotion.matches) draw(0);
  }
  function draw(step) {
    ctx.clearRect(0, 0, width, height); ctx.fillStyle = pointColor; ctx.strokeStyle = pointColor;
    points.forEach((point, i) => {
      point.x = (point.x + point.vx * step + width) % width; point.y = (point.y + point.vy * step + height) % height;
      ctx.globalAlpha = .3; ctx.beginPath(); ctx.arc(point.x, point.y, 1.2, 0, Math.PI * 2); ctx.fill();
      for (let j = i + 1; j < points.length; j++) {
        const next = points[j]; const distance = Math.hypot(point.x - next.x, point.y - next.y);
        if (distance < 130) { ctx.globalAlpha = .08 * (1 - distance / 130); ctx.lineWidth = .6; ctx.beginPath(); ctx.moveTo(point.x, point.y); ctx.lineTo(next.x, next.y); ctx.stroke(); }
      }
    }); ctx.globalAlpha = 1;
  }
  function tick(time) { const step = lastTime ? Math.min((time - lastTime) / 16.67, 3) : 1; lastTime = time; draw(step); frame = requestAnimationFrame(tick); }
  function syncParticles() { cancelAnimationFrame(frame); lastTime = 0; if (document.hidden || !heroVisible) return; if (reducedMotion.matches) draw(0); else frame = requestAnimationFrame(tick); }
  window.addEventListener('resize', resizeParticles, { passive: true }); document.addEventListener('visibilitychange', syncParticles); reducedMotion.addEventListener('change', syncParticles);
  if ('IntersectionObserver' in window) new IntersectionObserver(entries => { heroVisible = entries[0].isIntersecting; syncParticles(); }).observe($('#inicio'));
  resizeParticles(); syncParticles();
}

// Brilho que segue o cursor nos cards de serviço e nos botões principais.
document.querySelectorAll('.service, .button').forEach(element => {
  element.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch') return;
    const rect = element.getBoundingClientRect();
    element.style.setProperty('--mx', ((event.clientX - rect.left) / rect.width * 100).toFixed(1) + '%');
    element.style.setProperty('--my', ((event.clientY - rect.top) / rect.height * 100).toFixed(1) + '%');
  });
  element.addEventListener('pointerleave', () => {
    element.style.removeProperty('--mx'); element.style.removeProperty('--my');
  });
});

// Visual do hero: globo de IA desenhado em Canvas, sem imagens externas.
// Para trocar por uma imagem do Higgsfield, basta substituir este bloco por um <img> em .hero-visual.
const orbitCanvas = $('#hero-orbit');
if (orbitCanvas) {
  const octx = orbitCanvas.getContext('2d');
  if (octx) {
    const ACCENT = '#8fd0ff'; const PRIMARY = '#4f8cff';
    let ow = 0, oh = 0, radius = 0, oFrame = 0, oVisible = true;
    const nodes = Array.from({ length: 10 }, (_, i) => ({ angle: i * Math.PI * 2 / 10, dist: .78 + (i % 3) * .12, size: .8 + (i % 4) * .3 }));
    function resizeOrbit() {
      const bounds = orbitCanvas.getBoundingClientRect(); ow = bounds.width; oh = bounds.height;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      orbitCanvas.width = ow * ratio; orbitCanvas.height = oh * ratio;
      octx.setTransform(ratio, 0, 0, ratio, 0, 0);
      radius = Math.min(ow, oh) * .31;
    }
    function drawOrbit(clock) {
      octx.clearRect(0, 0, ow, oh);
      const cx = ow * .5, cy = oh * .5, spin = clock * .00016;
      const halo = octx.createRadialGradient(cx, cy, radius * .2, cx, cy, radius * 1.55);
      halo.addColorStop(0, 'rgba(79,140,255,.12)'); halo.addColorStop(1, 'rgba(79,140,255,0)');
      octx.fillStyle = halo; octx.beginPath(); octx.arc(cx, cy, radius * 1.55, 0, Math.PI * 2); octx.fill();
      octx.lineWidth = 1;
      for (let i = -3; i <= 3; i++) {
        const off = i / 3.4; const rx = radius * Math.sqrt(Math.max(0, 1 - off * off));
        octx.globalAlpha = .2; octx.strokeStyle = PRIMARY;
        octx.beginPath(); octx.ellipse(cx, cy, rx, radius, 0, 0, Math.PI * 2); octx.stroke();
      }
      for (let i = -2; i <= 2; i++) {
        const off = i * .31; const rx = radius * Math.sqrt(Math.max(0, 1 - off * off));
        octx.globalAlpha = .14; octx.strokeStyle = ACCENT;
        octx.beginPath(); octx.ellipse(cx, cy + off * radius, rx, radius * .12, 0, 0, Math.PI * 2); octx.stroke();
      }
      octx.globalAlpha = .4; octx.strokeStyle = ACCENT;
      octx.beginPath(); octx.ellipse(cx, cy, radius * 1.3, radius * .44, spin * .35, 0, Math.PI * 2); octx.stroke();
      nodes.forEach((node, i) => {
        const angle = node.angle + spin * (i % 2 ? -1 : 1);
        const x = cx + Math.cos(angle) * radius * 1.3 * node.dist;
        const y = cy + Math.sin(angle) * radius * .44 * node.dist;
        if (i % 3 === 0) { octx.globalAlpha = .18; octx.strokeStyle = ACCENT; octx.beginPath(); octx.moveTo(cx, cy); octx.lineTo(x, y); octx.stroke(); }
        octx.globalAlpha = .95; octx.fillStyle = ACCENT;
        octx.beginPath(); octx.arc(x, y, 1.8 * node.size, 0, Math.PI * 2); octx.fill();
      });
      octx.globalAlpha = 1;
    }
    function orbitTick(clock) { drawOrbit(clock); oFrame = requestAnimationFrame(orbitTick); }
    function syncOrbit() {
      cancelAnimationFrame(oFrame); oFrame = 0;
      if (!oVisible || document.hidden || reducedMotion.matches) { drawOrbit(0); return; }
      oFrame = requestAnimationFrame(orbitTick);
    }
    window.addEventListener('resize', resizeOrbit, { passive: true });
    document.addEventListener('visibilitychange', syncOrbit);
    reducedMotion.addEventListener('change', syncOrbit);
    if ('IntersectionObserver' in window) new IntersectionObserver(entries => { oVisible = entries[0].isIntersecting; syncOrbit(); }).observe($('#inicio'));
    resizeOrbit(); syncOrbit();
  }
}
