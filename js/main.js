const current = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll("nav a").forEach(a => {
  if (a.getAttribute("href") === current) a.classList.add("active");
});

const iconMap = {
  "Real Estate": "building-2",
  "Marketing": "megaphone",
  "Sand & Dredging": "truck",
  "Agriculture": "sprout",
  "Cleaning": "sparkles",
  "Contact": "phone",
  "Real Estate Agent": "building-2",
  "General Marketing & Merchandising": "megaphone",
  "Sand Dredging & Supply": "truck",
  "Agriculture": "sprout",
  "House & Fumigation Cleaning": "sparkles"
};
function addIcon(parent, name, className = "") {
  const icon = document.createElement("i");
  icon.setAttribute("data-lucide", name);
  if (className) icon.className = className;
  parent.prepend(icon);
}
document.querySelectorAll("nav a").forEach(a => {
  const key = a.textContent.trim();
  if (iconMap[key]) addIcon(a, iconMap[key], "nav-icon");
});
document.querySelectorAll(".tile").forEach(tile => {
  const heading = tile.querySelector("h3")?.textContent.trim();
  if (iconMap[heading]) addIcon(tile, iconMap[heading], "tile-icon");
});
document.querySelectorAll(".btn").forEach(btn => {
  const label = btn.textContent.toLowerCase();
  addIcon(btn, label.includes("send") ? "send" : label.includes("contact") ? "phone" : "arrow-right");
});
document.querySelectorAll(".info div").forEach((item, index) => {
  addIcon(item, index < 2 ? "phone" : "mail");
});
document.querySelectorAll(".location-card").forEach((item, index) => {
  const heading = item.querySelector("h3");
  if (heading) addIcon(heading, index === 0 ? "map-pin" : "map-pinned");
});
if (window.lucide) window.lucide.createIcons();

const form = document.getElementById("enquiry-form");
if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const status = document.getElementById("status");
    const btn = form.querySelector("button");
    const data = Object.fromEntries(new FormData(form).entries());
    btn.disabled = true;
    status.textContent = "Sending...";
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name, phone: data.phone, email: data.email || null,
          service: data.service, message: data.message || null
        })
      });
      const result = await res.json();
      if (!res.ok || !result.ok) throw new Error(result.error || "Submission failed");
      form.reset();
      status.textContent = "Thank you! We have received your enquiry and will contact you shortly.";
    } catch (err) {
      console.error(err);
      status.textContent = "Sorry, something went wrong. Please call 08085557969.";
    } finally {
      btn.disabled = false;
    }
  });
}


// Service photography and accessible reveal-on-scroll motion.
const tilePhotos = {
  "Real Estate Agent": "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85",
  "General Marketing & Merchandising": "https://research.com/resized/uploads/e0984e73_11698_7dbfd98a69.webp?format=large",
  "Sand Dredging & Supply": "https://ck-otto.ru/assets/mgr/technics/img2.jpg",
  "Agriculture": "https://soilqualityknowledgebase.org.au/wp-content/uploads/2023/12/CTF1-e1702028518901.png",
  "House & Fumigation Cleaning": "https://www.magitec.it/images/s-pulizie.webp"
};
document.querySelectorAll(".tile").forEach(tile => {
  const heading = tile.querySelector("h3")?.textContent.trim();
  const src = tilePhotos[heading];
  if (src && !tile.querySelector(".tile-photo")) {
    const photo = document.createElement("img");
    photo.className = "tile-photo";
    photo.src = src;
    photo.alt = heading + " service photography";
    photo.loading = "lazy";
    photo.decoding = "async";
    tile.insertBefore(photo, tile.querySelector(".tile-icon") || tile.firstChild);
  }
});
const revealTargets = document.querySelectorAll("main > *, .service-visual, .card, .enq, .contact-details, .location-card, .tile");
revealTargets.forEach((el, index) => {
  if (!el.classList.contains("reveal")) el.classList.add("reveal");
  el.style.transitionDelay = Math.min(index % 5, 4) * 65 + "ms";
});
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
  revealTargets.forEach(el => revealObserver.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add("is-visible"));
}

/* WhatsApp message centre */
if (!document.querySelector(".quick-contact")) {
 const holder = document.createElement("div");
 holder.innerHTML = "<aside class=\"quick-contact\" aria-label=\"Contact 36 Connection\"><a class=\"quick-call\" href=\"tel:+2348085557969\"><span aria-hidden=\"true\">☎</span><span>Call us</span></a><details class=\"quick-chat\"><summary><span aria-hidden=\"true\">◉</span><span>WhatsApp us</span></summary><div class=\"quick-chat-panel\"><strong>What would you like to discuss?</strong><a href=\"https://wa.me/2348085557969?text=Hello%2036%20Connection%2C%20I%20would%20like%20to%20make%20a%20general%20enquiry.%20Please%20assist%20me.\" target=\"_blank\" rel=\"noopener noreferrer\">General enquiry</a><a href=\"https://wa.me/2348085557969?text=Hello%2036%20Connection%2C%20I%20would%20like%20to%20request%20a%20quotation%20for%20your%20services.%20Please%20let%20me%20know%20the%20details%20you%20need%20from%20me.\" target=\"_blank\" rel=\"noopener noreferrer\">Request a quotation</a><a href=\"https://wa.me/2348085557969?text=Hello%2036%20Connection%2C%20I%20am%20interested%20in%20your%20real%20estate%20services.%20Please%20share%20available%20property%20options%20and%20the%20next%20steps.\" target=\"_blank\" rel=\"noopener noreferrer\">Real estate</a><a href=\"https://wa.me/2348085557969?text=Hello%2036%20Connection%2C%20I%20need%20help%20with%20marketing%20and%20merchandising.%20Please%20tell%20me%20about%20your%20services%20and%20pricing.\" target=\"_blank\" rel=\"noopener noreferrer\">Marketing</a><a href=\"https://wa.me/2348085557969?text=Hello%2036%20Connection%2C%20I%20need%20information%20about%20your%20sand%20supply%2C%20dredging%20or%20excavation%20services.%20Please%20contact%20me.\" target=\"_blank\" rel=\"noopener noreferrer\">Sand & dredging</a><a href=\"https://wa.me/2348085557969?text=Hello%2036%20Connection%2C%20I%20would%20like%20to%20enquire%20about%20your%20agriculture%20and%20farm%20services.%20Please%20share%20more%20information.\" target=\"_blank\" rel=\"noopener noreferrer\">Agriculture</a><a href=\"https://wa.me/2348085557969?text=Hello%2036%20Connection%2C%20I%20need%20a%20cleaning%20or%20fumigation%20service.%20Please%20let%20me%20know%20your%20available%20options%20and%20pricing.\" target=\"_blank\" rel=\"noopener noreferrer\">Cleaning & fumigation</a><a href=\"https://wa.me/2348085557969?text=Hello%2036%20Connection%2C%20I%20would%20like%20to%20arrange%20a%20consultation.%20Please%20let%20me%20know%20your%20available%20days%20and%20times.\" target=\"_blank\" rel=\"noopener noreferrer\">Book a consultation</a><a href=\"https://wa.me/2348085557969?text=Hello%2036%20Connection%2C%20I%20am%20following%20up%20on%20an%20enquiry%20I%20previously%20sent.%20Could%20you%20please%20provide%20an%20update%3F\" target=\"_blank\" rel=\"noopener noreferrer\">Follow up on an enquiry</a><a href=\"https://wa.me/2348085557969?text=Hello%2036%20Connection%2C%20I%20would%20like%20to%20speak%20with%20a%20team%20member.%20Please%20let%20me%20know%20who%20I%20can%20speak%20with.\" target=\"_blank\" rel=\"noopener noreferrer\">Speak to your team</a><small>Choose a message to open WhatsApp. Review it and tap Send.</small></div></details></aside>";
 document.body.appendChild(holder.firstElementChild);
}
