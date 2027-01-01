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
