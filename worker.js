
import { onRequestGet as inviteGet } from "./functions/api/invite.js";
import { onRequestPost as rsvpPost } from "./functions/api/rsvp.js";

import { onRequestGet as guestsGet, onRequestPost as guestsPost, onRequestPut as guestsPut, onRequestDelete as guestsDelete } from "./functions/api/admin/guests.js";

import { onRequestPost as loginPost } from "./functions/api/admin/login.js";
import { onRequestPost as logoutPost } from "./functions/api/admin/logout.js";
import { onRequestGet as exportGet } from "./functions/api/admin/export.js";

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;
    const method = request.method.toUpperCase();

    // Public invitation lookup
    if (path === "/api/invite" && method === "GET") {
      return inviteGet({ request, env });
    }

    // Public RSVP submission
    if (path === "/api/rsvp" && method === "POST") {
      return rsvpPost({ request, env });
    }

    // Administrator login
    if (path === "/api/admin/login" && method === "POST") {
      return loginPost({ request, env });
    }

    // Administrator logout
    if (path === "/api/admin/logout" && method === "POST") {
      return logoutPost({ request, env });
    }

    // Guest management
    if (path === "/api/admin/guests") {
      if (method === "GET") return guestsGet({ request, env });
      if (method === "POST") return guestsPost({ request, env });
      if (method === "PUT") return guestsPut({ request, env });
      if (method === "DELETE") return guestsDelete({ request, env });
    }

    // RSVP export
    if (path === "/api/admin/export" && method === "GET") {
      return exportGet({ request, env });
    }

    // Unknown API endpoint
    if (path.startsWith("/api/")) {
      return json({ error: "API endpoint not found" }, 404);
    }

    // Serve the wedding website and static files
    return env.ASSETS.fetch(request);
  }
};
