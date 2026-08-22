const API = "/api";

const money = (value) => new Intl.NumberFormat("en-US", {
  style: "currency", currency: "USD", maximumFractionDigits: 0
}).format(value);

const escapeHtml = (value = "") => String(value).replace(/[&<>"']/g, c => ({
  "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"
}[c]));

function propertyCard(p) {
  return `
    <article class="property-card">
      <div class="property-image">
        <img src="${escapeHtml(p.images?.[0] || "")}" alt="${escapeHtml(p.title)}" loading="lazy">
        <span class="badge ${p.featured ? "gold" : ""}">${escapeHtml(p.status)}</span>
      </div>
      <div class="property-body">
        <div class="location">${escapeHtml(p.location)}</div>
        <h3>${escapeHtml(p.title)}</h3>
        <div class="price">${money(p.price)}${p.status === "Rent" ? " / month" : ""}</div>
        <div class="specs"><span>${p.bedrooms} Beds</span><span>${p.bathrooms} Baths</span><span>${Number(p.sqft).toLocaleString()} Sq Ft</span></div>
        <div style="margin-top:18px"><a class="btn btn-dark" href="contact.html?propertyId=${encodeURIComponent(p._id)}">View Details</a></div>
      </div>
    </article>`;
}

async function loadFeatured() {
  const el = document.querySelector("#featured-grid");
  if (!el) return;
  try {
    const res = await fetch(`${API}/properties?featured=true`);
    const data = await res.json();
    el.innerHTML = data.slice(0, 3).map(propertyCard).join("") || `<div class="empty">No featured listings are available.</div>`;
  } catch {
    el.innerHTML = `<div class="empty">Unable to load listings. Please try again shortly.</div>`;
  }
}

async function loadProperties(type = "All") {
  const el = document.querySelector("#property-grid");
  if (!el) return;
  el.innerHTML = `<div class="loading">Curating your selection…</div>`;
  try {
    const query = type !== "All" ? `?type=${encodeURIComponent(type)}` : "";
    const res = await fetch(`${API}/properties${query}`);
    const data = await res.json();
    el.innerHTML = data.length ? data.map(propertyCard).join("") : `<div class="empty">No properties match this filter.</div>`;
  } catch {
    el.innerHTML = `<div class="empty">Unable to load properties.</div>`;
  }
}

async function loadDevelopers() {
  const el = document.querySelector("#developer-grid");
  if (!el) return;
  try {
    const res = await fetch(`${API}/developers`);
    const data = await res.json();
    el.innerHTML = data.map(d => `
      <article class="developer">
        <img src="${escapeHtml(d.logoUrl)}" alt="${escapeHtml(d.name)}" loading="lazy">
        <div class="eyebrow">Development Partner</div>
        <h3>${escapeHtml(d.name)}</h3>
        <p>${escapeHtml(d.description)}</p>
        <div class="specs"><span>${d.totalProjectsCompleted}+ Completed</span><span>${d.activeProjects} Active</span></div>
        <h4 style="margin-top:22px">Flagship Projects</h4>
        <ul>${(d.flagshipProjects || []).map(x => `<li>${escapeHtml(x)}</li>`).join("")}</ul>
        <a class="btn btn-dark" href="${escapeHtml(d.website)}" target="_blank" rel="noopener noreferrer">Partner Website</a>
      </article>`).join("");
  } catch {
    el.innerHTML = `<div class="empty">Unable to load developer partners.</div>`;
  }
}

function setupForms() {
  const contact = document.querySelector("#contact-form");
  if (contact) {
    const params = new URLSearchParams(location.search);
    if (params.get("propertyId")) contact.elements.propertyId.value = params.get("propertyId");

    contact.addEventListener("submit", async (e) => {
      e.preventDefault();
      const status = contact.querySelector(".form-status");
      status.textContent = "Sending…";
      const payload = Object.fromEntries(new FormData(contact).entries());
      try {
        const res = await fetch(`${API}/contact`, {
          method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(payload)
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Submission failed");
        status.textContent = data.message;
        contact.reset();
      } catch (err) { status.textContent = err.message; }
    });
  }

  const vip = document.querySelector("#vip-form");
  if (vip) {
    vip.addEventListener("submit", async (e) => {
      e.preventDefault();
      const status = vip.querySelector(".form-status");
      status.textContent = "Submitting…";
      const payload = Object.fromEntries(new FormData(vip).entries());
      try {
        const res = await fetch(`${API}/vip-register`, {
          method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(payload)
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Registration failed");
        status.textContent = data.message;
        vip.reset();
      } catch (err) { status.textContent = err.message; }
    });
  }
}

function setupNav() {
  const menu = document.querySelector(".menu");
  const links = document.querySelector(".nav-links");
  if (menu) menu.addEventListener("click", () => links.classList.toggle("open"));
}

function setupFilters() {
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      loadProperties(btn.dataset.type);
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupNav(); setupForms(); setupFilters(); loadFeatured(); loadProperties(); loadDevelopers();
});
