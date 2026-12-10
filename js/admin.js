'use strict';
// Área administrativa: só aparece dados depois de login no Supabase Auth.
// A proteção real é o RLS no banco — esconder a página por CSS/JS não é segurança.
const store = window.MIOLIX_BRIEFING_STORE;
const TOKEN_KEY = 'miolix_admin_token';
// Nem e-mail nem senha ficam no código: as credenciais estão em C:\Vault\Segredos\Miolix-Admin.md.
// O usuário digita as duas no login (ou usa o gerenciador de senhas do navegador).
const $ = selector => document.querySelector(selector);
let token = '';
let currentRows = [];

function setStatus(el, message, isError) {
  el.textContent = message || '';
  if (isError) el.setAttribute('data-kind', 'error'); else el.removeAttribute('data-kind');
}

function headers(withAuth) {
  const h = { apikey: store ? store.key : '', 'Content-Type': 'application/json' };
  if (withAuth && token) h.Authorization = 'Bearer ' + token;
  return h;
}

async function api(path, options) {
  const response = await fetch(store.url + path, Object.assign({ headers: headers(true) }, options || {}));
  if (!response.ok) {
    if (response.status === 401) { sessionStorage.removeItem(TOKEN_KEY); showLogin('Sessão expirada. Entre novamente.', true); }
    throw new Error('HTTP ' + response.status);
  }
  return response;
}

function showLogin(message, isError) {
  $('#login-view').hidden = false;
  $('#list-view').hidden = true;
  $('#logout').hidden = true;
  if (message) setStatus($('#login-status'), message, isError);
}

function showList() {
  $('#login-view').hidden = true;
  $('#list-view').hidden = false;
  $('#logout').hidden = false;
  setStatus($('#login-status'), '');
  loadRows();
}

async function login(event) {
  event.preventDefault();
  const status = $('#login-status');
  if (!store || !store.configured()) { setStatus(status, 'Configure SUPABASE_URL e a chave anon em js/briefing-store.js.', true); return; }
  setStatus(status, 'Entrando...');
  let data;
  try {
    const response = await fetch(store.url + '/auth/v1/token?grant_type=password', {
      method: 'POST', headers: headers(false),
      body: JSON.stringify({ email: $('#admin-email').value.trim(), password: $('#admin-password').value })
    });
    data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const code = data.error_code || '';
      if (code === 'email_not_confirmed') setStatus(status, 'E-mail ainda não confirmado. Clique no link enviado ao seu e-mail ou use "Reenviar e-mail de confirmação" abaixo.', true);
      else if (code === 'invalid_credentials') setStatus(status, 'E-mail ou senha incorretos.', true);
      else setStatus(status, 'Não foi possível entrar: ' + (data.msg || response.status), true);
      return;
    }
    token = data.access_token || '';
    if (!token) { setStatus(status, 'O Supabase não devolveu um token de acesso.', true); return; }
    sessionStorage.setItem(TOKEN_KEY, token);
    $('#admin-password').value = '';
    showList();
  } catch (e) {
    setStatus(status, 'Erro de conexão com o Supabase. Tente novamente.', true);
  }
}

async function resendConfirmation() {
  const status = $('#login-status');
  const email = $('#admin-email').value.trim();
  if (!store || !store.configured()) { setStatus(status, 'Configure Supabase antes de reenviar.', true); return; }
  if (!email) { setStatus(status, 'Informe o e-mail acima para reenviar a confirmação.', true); return; }
  setStatus(status, 'Enviando e-mail de confirmação...');
  try {
    const response = await fetch(store.url + '/auth/v1/resend', {
      method: 'POST', headers: headers(false),
      body: JSON.stringify({ email, type: 'signup' })
    });
    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      setStatus(status, 'Não foi possível reenviar: ' + (data.msg || response.status) + '. Aguarde alguns minutos.', true);
      return;
    }
    setStatus(status, 'E-mail de confirmação enviado. Verifique a caixa de entrada e o Spam.');
  } catch (e) {
    setStatus(status, 'Erro de conexão ao reenviar.', true);
  }
}

function download(name, text, mime) {
  const blob = new Blob([text], { type: mime + ';charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url; link.download = name;
  document.body.append(link); link.click(); link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function typeLabel(value) {
  const map = { site: 'Site institucional', landing: 'Landing page', loja: 'Loja virtual', 'app-web': 'Aplicativo web', 'app-windows': 'Aplicativo para Windows', 'nao-sei': 'Ainda não sei' };
  return map[value] || value || 'Não informado';
}

function button(label, kind, handler) {
  const b = document.createElement('button');
  b.type = 'button'; b.textContent = label;
  if (kind === 'danger') b.className = 'danger';
  b.addEventListener('click', handler);
  return b;
}

function renderRows(rows) {
  const root = $('#rows'); root.replaceChildren();
  $('#admin-count').textContent = rows.length + (rows.length === 1 ? ' briefing' : ' briefings');
  if (!rows.length) { root.append(Object.assign(document.createElement('p'), { className: 'admin-empty', textContent: 'Nenhum briefing recebido ainda.' })); return; }

  rows.forEach(row => {
    const item = document.createElement('article'); item.className = 'admin-row';
    const top = document.createElement('div'); top.className = 'admin-row-top';
    const title = document.createElement('h2'); title.textContent = (row.nome || 'Sem nome') + ' — ' + typeLabel(row.tipo);
    const code = document.createElement('code'); code.textContent = row.code;
    top.append(title, code); item.append(top);

    const meta = document.createElement('p'); meta.className = 'admin-meta';
    const date = new Date(row.created_at).toLocaleString('pt-BR');
    meta.textContent = date + (row.email ? ' · ' + row.email : '') + (row.whatsapp ? ' · ' + row.whatsapp : '');
    item.append(meta);

    const preview = document.createElement('pre'); preview.className = 'admin-preview'; preview.hidden = true;
    preview.textContent = row.markdown || JSON.stringify(row.answers, null, 2);
    item.append(preview);

    const actions = document.createElement('div'); actions.className = 'admin-actions';
    actions.append(
      button('Ver', '', () => { preview.hidden = !preview.hidden; }),
      button('Baixar .md', '', () => download('miolix-briefing-' + row.code + '.md', row.markdown || '', 'text/markdown')),
      button('Baixar .txt', '', () => download('miolix-briefing-' + row.code + '.txt', row.markdown || '', 'text/plain')),
      button('Baixar .json', '', () => download('miolix-briefing-' + row.code + '.json', JSON.stringify(row, null, 2), 'application/json')),
      button('Excluir', 'danger', async () => {
        if (!window.confirm('Excluir o briefing ' + row.code + '?')) return;
        try {
          await api('/rest/v1/briefings?id=eq.' + encodeURIComponent(row.id), { method: 'DELETE' });
          await loadRows();
        } catch (e) { setStatus($('#list-status'), 'Não foi possível excluir.', true); }
      })
    );
    item.append(actions); root.append(item);
  });
}

async function loadRows() {
  const status = $('#list-status');
  if (!store || !store.configured()) { setStatus(status, 'Configure js/briefing-store.js.', true); return; }
  setStatus(status, 'Carregando...');
  try {
    const response = await api('/rest/v1/briefings?select=*&order=created_at.desc');
    currentRows = await response.json();
    renderRows(currentRows);
    setStatus(status, '');
  } catch (e) { setStatus(status, 'Não foi possível carregar os briefings.', true); }
}

function init() {
  $('#login-form').addEventListener('submit', login);
  $('#resend').addEventListener('click', resendConfirmation);
  $('#refresh').addEventListener('click', loadRows);
  $('#logout').addEventListener('click', () => {
    token = ''; sessionStorage.removeItem(TOKEN_KEY); showLogin('');
  });
  try { token = sessionStorage.getItem(TOKEN_KEY) || ''; } catch (e) {}
  if (token) showList(); else showLogin('');
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
