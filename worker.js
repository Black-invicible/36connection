const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
});

const clean = (value, max) => {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health" && request.method === "GET") {
      return json({ ok: true, service: "36 Connection API", database: "connected" });
    }

    if (url.pathname === "/api/enquiries") {
      if (request.method !== "POST") {
        return json({ ok: false, error: "Method not allowed" }, 405);
      }

      const origin = request.headers.get("Origin");
      if (origin && origin !== url.origin) {
        return json({ ok: false, error: "Request origin not allowed" }, 403);
      }

      if (!request.headers.get("content-type")?.includes("application/json")) {
        return json({ ok: false, error: "Expected JSON request" }, 415);
      }

      const length = Number(request.headers.get("content-length") || 0);
      if (length > 12000) return json({ ok: false, error: "Request too large" }, 413);

      let body;
      try {
        body = await request.json();
      } catch {
        return json({ ok: false, error: "Invalid request body" }, 400);
      }

      const name = clean(body.name, 120);
      const phone = clean(body.phone, 40);
      const email = clean(body.email, 254) || null;
      const service = clean(body.service, 120);
      const message = clean(body.message, 5000) || null;

      if (name.length < 2 || phone.length < 5 || service.length < 2) {
        return json({ ok: false, error: "Please provide your name, phone number and service." }, 400);
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return json({ ok: false, error: "Please provide a valid email address." }, 400);
      }

      try {
        await env.DB.prepare(
          "INSERT INTO enquiries (id, name, phone, email, service, message) VALUES (?, ?, ?, ?, ?, ?)"
        ).bind(crypto.randomUUID(), name, phone, email, service, message).run();

        return json({ ok: true, message: "Enquiry received." }, 201);
      } catch (error) {
        console.error("Enquiry insert failed:", error);
        return json({ ok: false, error: "We could not save your enquiry. Please call +234 808 555 7969 or +234 705 524 4956." }, 500);
      }
    }

    // Serve the homepage explicitly at the root path, then fall back to the
    // uploaded static asset bundle for every other public page and asset.
    const assetUrl = new URL(request.url);
    if (assetUrl.pathname === "/" || assetUrl.pathname === "") {
      assetUrl.pathname = "/index.html";
    }
    return env.ASSETS.fetch(new Request(assetUrl.toString(), request));
  }
};
