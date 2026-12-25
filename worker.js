import { handleColette } from './functions/colette.js';
import { onRequestGet as inviteGet } from './functions/api/invite.js';
import { onRequestPost as rsvpPost } from './functions/api/rsvp.js';
import {
  onRequestGet as guestsGet,
  onRequestPost as guestsPost,
  onRequestPut as guestsPut,
  onRequestDelete as guestsDelete
} from './functions/api/admin/guests.js';
import { onRequestPost as loginPost } from './functions/api/admin/login.js';
import { onRequestPost as logoutPost } from './functions/api/admin/logout.js';
import { onRequestGet as exportGet } from './functions/api/admin/export.js';

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff'
    }
  });
}


const GATE_PASSWORD = 'bonjour';
const GATE_COOKIE = 'lm_gate';
function hasGateCookie(request) {
  const cookie = request.headers.get('Cookie') || '';
  return cookie.split(';').some(p => p.trim() === GATE_COOKIE + '=ok');
}
function gateCookieHeader() {
  return GATE_COOKIE + '=ok; Path=/; Max-Age=15552000; HttpOnly; Secure; SameSite=Lax';
}
function gatePage(error) {
  const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Lisa &amp; Martin</title><style>
  body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#f6f1e7;font-family:Georgia,serif;color:#3a2e2a;padding:24px;box-sizing:border-box}
  .card{text-align:center;max-width:380px;width:100%}
  .mono{letter-spacing:.35em;color:#b08d3e;font-size:14px}
  h1{font-weight:400;font-size:34px;margin:14px 0 6px}
  p{color:#7a6a60;font-size:15px;line-height:1.6}
  input{width:100%;box-sizing:border-box;padding:14px 16px;border:1px solid #d8c9a8;border-radius:10px;background:#fff;font-size:16px;text-align:center;margin:14px 0 10px}
  button{width:100%;padding:14px;border:0;border-radius:10px;background:#5e2129;color:#f6f1e7;font-size:16px;cursor:pointer}
  .err{color:#a33;font-size:14px;min-height:20px}
  </style></head><body><div class="card">
  <div class="mono">L &amp; M</div><h1>Lisa &amp; Martin</h1>
  <p>Ce site est réservé à nos invités.<br>Merci d'entrer le mot de passe indiqué sur votre invitation.<br><br>This site is for our guests only — please enter the password from your invitation.<br>本网站仅供受邀宾客访问，请输入邀请函上的密码。</p>
  <form method="POST" action="/__gate"><input type="password" name="password" autocomplete="current-password" autofocus placeholder="Mot de passe / Password / 密码"><div class="err">${error ? "Mot de passe incorrect, réessayez. / Incorrect password, try again." : ""}</div><button type="submit">Entrer / Enter / 进入</button></form>
  </div></body></html>`;
  return new Response(html, { status: error ? 401 : 200, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
}
async function validInvite(env, token) {
  if (!token || token.length > 100 || !env.DB) return false;
  try {
    const row = await env.DB.prepare('SELECT household_name FROM guests WHERE token = ?').bind(token).first();
    return !!row;
  } catch { return false; }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    const method = request.method.toUpperCase();
    const context = { request, env };
    if (url.hostname.startsWith('colette.')) return handleColette(request, env);

    if (path === '/api/invite' && method === 'GET') return inviteGet(context);
    if (path === '/api/rsvp' && method === 'POST') return rsvpPost(context);
    if (path === '/api/admin/login' && method === 'POST') return loginPost(context);
    if (path === '/api/admin/logout' && method === 'POST') return logoutPost(context);
    if (path === '/api/admin/guests') {
      if (method === 'GET') return guestsGet(context);
      if (method === 'POST') return guestsPost(context);
      if (method === 'PUT') return guestsPut(context);
      if (method === 'DELETE') return guestsDelete(context);
      return json({ error: 'Method not allowed' }, 405);
    }
    if (path === '/api/admin/export' && method === 'GET') return exportGet(context);
    if (path.startsWith('/api/')) return json({ error: 'API endpoint not found' }, 404);

    if (path === '/__gate' && method === 'POST') {
      const form = await request.formData().catch(() => null);
      const pw = String((form && form.get('password')) || '').trim().toLowerCase();
      if (pw === GATE_PASSWORD) {
        return new Response(null, { status: 303, headers: { Location: '/', 'Set-Cookie': gateCookieHeader() } });
      }
      await new Promise(r => setTimeout(r, 1000));
      return gatePage(true);
    }
    if (!hasGateCookie(request)) {
      const invite = url.searchParams.get('invite') || '';
      if (invite && await validInvite(env, invite)) {
        const res = await env.ASSETS.fetch(request);
        const headers = new Headers(res.headers);
        headers.append('Set-Cookie', gateCookieHeader());
        return new Response(res.body, { status: res.status, headers });
      }
      if (path === '/assets/favicon.svg') return env.ASSETS.fetch(request);
      return gatePage(false);
    }
    return env.ASSETS.fetch(request);
  }
};
