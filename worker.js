const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
});

const homePage = () => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Home | 36 Connection Integrated Services</title>
<link rel="stylesheet" href="/css/style.css">
<style>
body{margin:0;background:#fff;color:#102a50;font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif}
.fallback-home{min-height:100vh;display:flex;flex-direction:column}
.fallback-home .topbar{width:min(1180px,calc(100% - 36px));margin:16px auto;padding:16px 20px;display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap;background:#fff;border:1px solid #e4e8ef;border-radius:16px}
.fallback-home .brand{display:flex;align-items:center;gap:12px;color:#102a50;text-decoration:none}
.fallback-home .mark{display:grid;place-items:center;width:48px;height:48px;border:1px solid #c69a35;border-radius:12px;font-weight:900}
.fallback-home .brand b{display:block;letter-spacing:.12em}.fallback-home .brand small{display:block;font-size:10px;letter-spacing:.16em}
.fallback-home nav{display:flex;flex-wrap:wrap;gap:8px}.fallback-home nav a{color:#102a50;text-decoration:none;font-size:13px;font-weight:700;padding:8px}
.fallback-home main{width:min(1040px,calc(100% - 36px));margin:50px auto 70px;flex:1}
.fallback-home .eyebrow{color:#c69a35;font-size:12px;font-weight:800;letter-spacing:.14em;text-transform:uppercase}
.fallback-home h1{margin:14px 0;color:#091b35;font-size:clamp(38px,7vw,68px);line-height:1.05}
.fallback-home .lead{max-width:700px;color:#102a50;font-size:18px;line-height:1.7}
.fallback-home .tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;margin:34px 0}
.fallback-home .tile{display:flex;flex-direction:column;min-height:220px;padding:16px;border:1px solid #e4e8ef;border-radius:16px;color:#102a50;text-decoration:none;background:#fff;box-shadow:0 10px 28px rgba(16,42,80,.06)}
.fallback-home .tile-photo{width:100%;height:120px;object-fit:cover;border-radius:10px}
.fallback-home .num{margin-top:12px;color:#c69a35;font-weight:900}.fallback-home h3{font-size:18px;margin:8px 0}
.fallback-home .btn{display:inline-block;background:#102a50;color:#fff;padding:13px 20px;border-radius:9px;text-decoration:none;font-weight:800}
.fallback-home .footer{width:min(1180px,calc(100% - 36px));margin:0 auto 18px;padding:18px 0;border-top:1px solid #e4e8ef;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;color:#102a50;font-size:12px}
.fallback-home .footer a{color:#102a50;text-decoration:none}
@media(max-width:600px){.fallback-home .topbar{align-items:flex-start}.fallback-home nav{gap:2px}.fallback-home nav a{font-size:11px;padding:6px}.fallback-home main{margin-top:34px}.fallback-home .tiles{grid-template-columns:1fr 1fr;gap:10px}.fallback-home .tile{padding:10px;min-height:180px}.fallback-home .tile-photo{height:85px}.fallback-home h3{font-size:15px}}
</style>
</head>
<body><div class="screen fallback-home">
<header class="topbar"><a class="brand" href="/"><span class="mark">36</span><span><b>CONNECTION</b><small>INTEGRATED SERVICES</small></span></a>
<nav><a href="/real-estate.html">Real Estate</a><a href="/marketing.html">Marketing</a><a href="/sand-dredging.html">Sand &amp; Dredging</a><a href="/agriculture.html">Agriculture</a><a href="/cleaning.html">Cleaning</a><a href="/contact.html">Contact</a></nav></header>
<main><div class="eyebrow">Integrated Solutions · Reliable Service</div><h1>Our Services</h1>
<p class="lead">Equipment and services across five divisions. Choose a division to see what we offer.</p>
<div class="tiles">
<a class="tile" href="/real-estate.html"><img class="tile-photo" src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&amp;fit=crop&amp;w=1400&amp;q=85" alt="Modern residential property"><span class="num">01</span><h3>Real Estate Agent</h3></a>
<a class="tile" href="/marketing.html"><img class="tile-photo" src="https://research.com/resized/uploads/e0984e73_11698_7dbfd98a69.webp?format=large" alt="Marketing professionals"><span class="num">02</span><h3>General Marketing &amp; Merchandising</h3></a>
<a class="tile" href="/sand-dredging.html"><img class="tile-photo" src="https://ck-otto.ru/assets/mgr/technics/img2.jpg" alt="Sand dredging equipment"><span class="num">03</span><h3>Sand Dredging &amp; Supply</h3></a>
<a class="tile" href="/agriculture.html"><img class="tile-photo" src="https://soilqualityknowledgebase.org.au/wp-content/uploads/2023/12/CTF1-e1702028518901.png" alt="Agriculture field"><span class="num">04</span><h3>Agriculture</h3></a>
<a class="tile" href="/cleaning.html"><img class="tile-photo" src="https://www.magitec.it/images/s-pulizie.webp" alt="Professional cleaning"><span class="num">05</span><h3>House &amp; Fumigation Cleaning</h3></a>
</div><a class="btn" href="/contact.html">Contact us →</a></main>
<footer class="footer"><span><strong>36 Connection Integrated Services</strong> · Lagos &amp; Ogun State, Nigeria</span><span><a href="tel:+2348085557969">+234 808 555 7969</a> · <a href="tel:+2347055244956">+234 705 524 4956</a> · <a href="mailto:ayoolu47@gmail.com">ayoolu47@gmail.com</a></span></footer>
</div></body></html>`;

const clean = (value, max) => {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/" || url.pathname === "/index.html") {\n      return new Response(homePage(), { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });\n    }\n\n    if (url.pathname === "/api/health" && request.method === "GET") {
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

    // Pass the original URL to Static Assets. Rewriting "/" to "/index.html"
    // conflicts with automatic trailing-slash handling and can cause a
    // redirect loop between "/" and "/index.html".
    return env.ASSETS.fetch(request);
  }
};
