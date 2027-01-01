const current = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll("nav a").forEach(a => {
  if (a.getAttribute("href") === current) a.classList.add("active");
});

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
          name: data.name,
          phone: data.phone,
          email: data.email || null,
          service: data.service,
          message: data.message || null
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
