'use strict';
// Persistência dos briefings no Supabase via REST (sem dependências e sem build).
// A chave anon é PÚBLICA e pode ficar no front: a RLS só permite INSERT para anônimos.
// NUNCA colocar service_role aqui.
// Configuração pública do projeto Supabase (fornecida pelo usuário em 2026-12-07).
// A chave publishable/anon é pública: a RLS é que impede leitura por visitantes.
const SUPABASE_URL = 'https://cgwotxblhbldfdslgire.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_8iAhRo3NnBraE9mfFzQ_Yg_nKz0bRwr';

function configured() {
  return SUPABASE_URL.indexOf('http') === 0 &&
    SUPABASE_ANON_KEY.indexOf('PREENCHER') === -1 &&
    SUPABASE_ANON_KEY.length > 10;
}

async function save(payload) {
  if (!configured()) throw new Error('Supabase não configurado');
  const response = await fetch(SUPABASE_URL + '/rest/v1/briefings', {
    method: 'POST',
    headers: {
      'apikey': SUPABASE_ANON_KEY,
      'Authorization': 'Bearer ' + SUPABASE_ANON_KEY,
      'Content-Type': 'application/json',
      'Prefer': 'return=minimal'
    },
    body: JSON.stringify(payload)
  });
  if (!response.ok) throw new Error('HTTP ' + response.status);
  return true;
}

window.MIOLIX_BRIEFING_STORE = { configured, save, url: SUPABASE_URL, key: SUPABASE_ANON_KEY };
