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

/* Persistent quick-contact actions for mobile and desktop. */
if (!document.querySelector(".quick-contact")) {
  const quick = document.createElement("aside");
  quick.className = "quick-contact";
  quick.setAttribute("aria-label", "Quick contact");
  quick.innerHTML = '<a class="quick-call" href="tel:+2348085557969"><span aria-hidden="true">☎</span><span>Call us</span></a><a class="quick-whatsapp" href="https://wa.me/2348085557969?text=Hello%2036%20Connection%2C%20I%20would%20like%20to%20make%20an%20enquiry." target="_blank" rel="noopener noreferrer"><span aria-hidden="true">◉</span><span>WhatsApp</span></a>';
  document.body.appendChild(quick);
}
