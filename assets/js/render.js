// Injecte le contenu des fichiers data/*.json dans la page.
// Modifiable depuis /admin (CMS) sans toucher au code.

const ICONS = {
  web: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="18" height="14" rx="1"/><line x1="3" y1="8" x2="21" y2="8"/><circle cx="6" cy="6" r="0.6" fill="currentColor" stroke="none"/></svg>`,
  app: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="3" width="16" height="18" rx="1"/><line x1="8" y1="8" x2="16" y2="8"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="8" y1="16" x2="12" y2="16"/></svg>`,
  shield: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 2l8 4v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6l8-4z"/></svg>`,
  chat: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/></svg>`,
  plane: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10.5 13.5L3 11l1.5-1.5 8 .5 4-4a2 2 0 013 3l-4 4 .5 8L10.5 22 10 15"/></svg>`,
  pharmacy: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 7v10M7 12h10"/></svg>`,
  school: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/><path d="M22 9v6"/></svg>`,
  chart: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V4M4 20h16"/><path d="M8 16v-5M12 16V8M16 16v-3"/></svg>`,
  gear: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></svg>`,
  cart: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.6 12.4a1 1 0 001 .6h9.2a1 1 0 001-.8L20.5 8H6"/></svg>`,
  building: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M5 21V10m14 11V10M9 21V10m6 11V10M2 10l10-6 10 6z"/></svg>`,
  phone: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></svg>`,
  wallet: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="12" rx="1"/><circle cx="12" cy="12" r="2.5"/><path d="M6 9v.01M18 15v.01"/></svg>`
};

const CATEGORY_STYLE = {
  "Gestion scolaire": { bg: "bg-scolaire", icon: "🏫" },
  "Santé": { bg: "bg-sante", icon: "💊" },
  "SaaS": { bg: "bg-saas", icon: "💻" },
  "Paie": { bg: "bg-paie", icon: "💼" },
  "Site institutionnel": { bg: "bg-institutionnel", icon: "🏛️" },
  "Automatisation": { bg: "bg-auto", icon: "⚙️" },
  "Site vitrine": { bg: "bg-sante", icon: "🩺" },
  "Hôtellerie": { bg: "bg-hotel", icon: "🏨" },
  "E-commerce": { bg: "bg-ecommerce", icon: "🛒" },
  "Logistique": { bg: "bg-logistique", icon: "🚚" },
  "Gestion": { bg: "bg-gestion", icon: "🏬" },
  "Voyage": { bg: "bg-voyage", icon: "✈️" }
};
const DEFAULT_CATEGORY_STYLE = { bg: "bg-saas", icon: "💡" };

function setText(id, value) {
  const el = document.getElementById(id);
  if (el && value !== undefined && value !== null) el.textContent = value;
}

function setHTML(id, value) {
  const el = document.getElementById(id);
  if (el && value !== undefined && value !== null) el.innerHTML = value;
}

// Texte avec **gras** et ++grand++ : échappe le HTML puis transforme **mot** en <strong>mot</strong>
function richText(value) {
  const esc = String(value)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return esc
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\+\+(.+?)\+\+/g, '<span class="txt-big">$1</span>');
}

function setRich(id, value) {
  const el = document.getElementById(id);
  if (el && value !== undefined && value !== null) el.innerHTML = richText(value);
}

async function loadJSON(path) {
  try {
    const res = await fetch(path, { cache: 'no-store' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return await res.json();
  } catch (err) {
    console.warn('Contenu introuvable, valeurs par défaut conservées :', path, err);
    return null;
  }
}

function renderSite(data) {
  if (!data) return;

  if (data.brand) {
    setText('brand-name-header', data.brand.name);
    setText('brand-name-footer', data.brand.name);
    setText('brand-tagline', data.brand.tagline);
  }

  if (data.hero) {
    setText('hero-location', data.hero.location);
    if (data.hero.title_line1 || data.hero.title_accent) {
      setHTML('hero-title', `${data.hero.title_line1 || ''} <em>${data.hero.title_accent || ''}</em>`);
    }
    setRich('hero-lead', data.hero.lead);
    setText('hero-cta-primary', data.hero.cta_primary_label);
    setText('hero-cta-secondary', data.hero.cta_secondary_label);
  }

  if (data.services_intro) {
    setText('services-kicker', data.services_intro.kicker);
    setText('services-title', data.services_intro.title);
    setRich('services-text', data.services_intro.text);
  }

  if (data.work_intro) {
    setText('work-kicker', data.work_intro.kicker);
    setText('work-title', data.work_intro.title);
    setRich('work-text', data.work_intro.text);
  }

  if (data.about) {
    const a = data.about;
    setText('about-big-stat', a.big_stat);
    setText('about-stat-label', a.stat_label);
    setText('about-chantier-label', a.chantier_label);
    setText('about-chantier-value', a.chantier_value);
    setText('about-ecran-label', a.ecran_label);
    setText('about-ecran-value', a.ecran_value);
    setText('about-kicker', a.kicker);
    setText('about-title', a.title);
    const wrap = document.getElementById('about-paragraphs');
    if (wrap && Array.isArray(a.paragraphs)) {
      wrap.innerHTML = a.paragraphs.map(p => `<p>${p}</p>`).join('');
    }
  }

  if (data.contact) {
    const c = data.contact;
    setText('contact-kicker', c.kicker);
    setText('contact-title', c.title);
    setRich('contact-lead', c.lead);
    const wa = document.getElementById('contact-whatsapp');
    if (wa) {
      if (c.whatsapp_number) {
        const msg = c.whatsapp_message ? `?text=${encodeURIComponent(c.whatsapp_message)}` : '';
        wa.href = `https://wa.me/${c.whatsapp_number}${msg}`;
      }
      if (c.whatsapp_label) wa.textContent = c.whatsapp_label;
    }
    const email = document.getElementById('contact-email');
    if (email) {
      if (c.email) email.href = `mailto:${c.email}`;
      if (c.email_label) email.textContent = c.email_label;
    }
    const card = document.getElementById('contact-card-rows');
    if (card && Array.isArray(c.card_rows)) {
      card.innerHTML = c.card_rows.map(row =>
        `<div class="row"><span class="k">${row.key}</span><span class="v">${row.value}</span></div>`
      ).join('');
    }
  }

  if (data.footer) {
    setText('footer-copyright', data.footer.copyright);
  }
}

function renderServices(data) {
  const list = document.getElementById('services-list');
  if (!list || !data || !Array.isArray(data.items)) return;
  list.innerHTML = data.items.map(s => `
    <div class="service-row">
      <div>
        <div class="icn">${ICONS[s.icon] || ICONS.web}</div>
        <h3>${s.title}</h3>
        <div class="sub">${richText(s.sub)}</div>
      </div>
      <div class="desc">
        <p>${richText(s.desc)}</p>
        <ul>${(s.tags || []).map(t => `<li>${t}</li>`).join('')}</ul>
      </div>
    </div>
  `).join('');
}

function renderRealisations(data) {
  const grid = document.getElementById('work-grid');
  if (!grid || !data || !Array.isArray(data.items)) return;
  grid.innerHTML = data.items.map(r => {
    const isFait = r.status === 'fait';
    const statusBadge = `<span class="status-badge ${isFait ? 'fait' : 'en-cours'}">${isFait ? 'Fait' : 'En cours'}</span>`;
    const tagKey = Object.keys(CATEGORY_STYLE).find(k => k.toLowerCase() === String(r.tag).trim().toLowerCase());
    const style = CATEGORY_STYLE[tagKey] || DEFAULT_CATEGORY_STYLE;
    return `
    <div class="portfolio-card">
      <div class="card-image-placeholder ${style.bg}">
        <span class="project-icon">${style.icon}</span>
      </div>
      <div class="card-content">
        <div class="card-badges">
          <span class="badge">${r.tag}</span>
          ${statusBadge}
        </div>
        <h3>${r.title}</h3>
        <p>${r.desc}</p>
        <span class="loc">${r.loc}</span>
      </div>
    </div>
  `;
  }).join('');
}

(async function init() {
  const [site, services, realisations] = await Promise.all([
    loadJSON('data/site.json'),
    loadJSON('data/services.json'),
    loadJSON('data/realisations.json')
  ]);
  renderSite(site);
  renderServices(services);
  renderRealisations(realisations);
})();
