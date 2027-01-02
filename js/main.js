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
  "Real Estate Agent": "https://images.squarespace-cdn.com/content/v1/5bf1f2e531d4dfc4671fb81f/1551745132425-949IAGZT04DUBDRCLIGZ/Fort-Lauderdale-Architecture-Residential-Luxury-Real-Estate.jpg?format=1000w",
  "General Marketing & Merchandising": "https://i0.wp.com/bestfitdigital.co/wp-content/uploads/2025/12/diverse-digital-marketing-team-collaborating-in-a-modern-office-setting-db439888-ca0b-4c79-8797-b16ed9af65b5.jpg?fit=1024%2C1024&ssl=1",
  "Sand Dredging & Supply": "https://img.sbs.co.kr/newimg/news/20231130/201864391_1280.jpg",
  "Agriculture": "https://www.leaderbrand.co.nz/app/uploads/2023/05/First-GCP-crop-harvest-smaller-004-scaled.jpg",
  "House & Fumigation Cleaning": "https://superbosscommercialcleaning.com.au/images/13171e4c-3a01-4cfb-86f3-4b9404da9af3.jpg"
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
