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

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    const method = request.method.toUpperCase();
    const context = { request, env };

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

    return env.ASSETS.fetch(request);
  }
};
