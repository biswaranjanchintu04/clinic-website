/**
 * ============================================================================
 * CLINIC WEBSITE TEMPLATE — MULTI-PAGE UI & CONFIG HYDRATION (main.js)
 * ============================================================================
 * Renders shared header/footer from window.CLINIC_CONFIG, hydrates each HTML
 * page inside html/, handles mobile navigation, scroll reveals, asset path
 * resolution, and WhatsApp URL generation.
 * ============================================================================
 */

(function () {
  "use strict";

  const CFG = window.CLINIC_CONFIG;
  if (!CFG) {
    console.error("CLINIC_CONFIG is missing. Ensure config.js is loaded before main.js.");
    return;
  }

  // Resolve asset paths cleanly when HTML files live inside /html/
  function resolveAsset(path) {
    const raw = String(path || "");
    if (!raw) return "";
    if (/^(?:https?:|data:|\/|\.\.\/)/i.test(raw)) return raw;
    const inHtmlFolder = /\/html\/[^/]*$/i.test(window.location.pathname) || /\\html\\[^\\]*$/i.test(window.location.pathname);
    return inHtmlFolder ? `../${raw}` : raw;
  }

  // Clean inline SVG icon library with explicit dimensions
  const ICONS = {
    phone:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    clock:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    mapPin:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    mail:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
    calendar:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    whatsapp:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
    check:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    shieldCheck:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    award:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>',
    arrowRight:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
    arrowUp:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>',
    menu:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
    close:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    alert:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
    stethoscope:
      '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/></svg>',
    heart:
      '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    droplet:
      '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>',
    baby:
      '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12h.01"/><path d="M15 12h.01"/><path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/></svg>',
    shield:
      '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    sparkles:
      '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>',
    microscope:
      '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/></svg>',
    clipboard:
      '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/></svg>',
    building:
      '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/></svg>'
  };

  function getIcon(name) {
    return ICONS[name] || ICONS.stethoscope;
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function buildWhatsAppUrl(message) {
    const cleanNum = String(CFG.contact.whatsappNumber || "").replace(/[^\d]/g, "");
    const text = message || CFG.contact.whatsappDefaultGreeting;
    return `https://wa.me/${cleanNum}?text=${encodeURIComponent(text)}`;
  }

  function buildDoctorWhatsAppUrl(doctor) {
    const msg = [
      `Hello ${CFG.clinic.name},`,
      `I would like to request an appointment with:`,
      `Patient Name: [Your Name]`,
      `Mobile Number: [Your 10-digit Mobile]`,
      `Selected Doctor: ${doctor.name} (${doctor.department})`,
      `Preferred Date: [DD/MM/YYYY]`,
      `Preferred Time: [Morning / Evening]`,
      `Reason for Visit: [Brief Symptoms / Checkup]`
    ].join("\n");
    return buildWhatsAppUrl(msg);
  }

  window.ClinicUtils = {
    getIcon,
    escapeHtml,
    resolveAsset,
    buildWhatsAppUrl,
    buildDoctorWhatsAppUrl
  };

  // --------------------------------------------------------------------------
  // SHARED CHROME: TOP BAR, HEADER, FOOTER, FLOATING CONTROLS
  // --------------------------------------------------------------------------
  const NAV_ITEMS = [
    { id: "home", label: "Home", href: "index.html" },
    { id: "about", label: "About Us", href: "about.html" },
    { id: "doctors", label: "Doctors", href: "doctors.html" },
    { id: "services", label: "Services", href: "services.html" },
    { id: "licence", label: "Licence & Registration", href: "licence.html" },
    { id: "contact", label: "Contact", href: "contact.html" }
  ];

  function renderTopBar() {
    const el = document.getElementById("site-top-bar");
    if (!el) return;
    el.innerHTML = `
      <div class="top-bar">
        <div class="container top-bar-inner">
          <div class="top-bar-group">
            <span class="top-bar-item">${getIcon("mapPin")} ${escapeHtml(CFG.clinic.city)}, ${escapeHtml(CFG.clinic.state)}</span>
            <span class="top-bar-item">${getIcon("clock")} ${escapeHtml(CFG.contact.timings[0].days)}: ${escapeHtml(CFG.contact.timings[0].hours)}</span>
          </div>
          <div class="top-bar-group">
            <a class="top-bar-item" href="tel:${escapeHtml(CFG.contact.phonePrimary.replace(/\s+/g, ""))}">${getIcon("phone")} ${escapeHtml(CFG.contact.phonePrimary)}</a>
            <span class="demo-pill">Reusable Clinic Demo Template</span>
          </div>
        </div>
      </div>
    `;
  }

  function renderHeader(activePage) {
    const el = document.getElementById("site-header");
    if (!el) return;

    const navLinksHtml = NAV_ITEMS.map(
      (item) =>
        `<a class="nav-link${item.id === activePage ? " active" : ""}" href="${item.href}">${escapeHtml(item.label)}</a>`
    ).join("");

    const logoSrc = resolveAsset(CFG.clinic.logo);

    el.innerHTML = `
      <header class="site-header" id="mainHeader">
        <div class="container header-inner">
          <a href="index.html" class="brand-link" aria-label="${escapeHtml(CFG.clinic.name)} Home">
            <img src="${escapeHtml(logoSrc)}" alt="${escapeHtml(CFG.clinic.logoAlt)}" class="brand-logo" width="42" height="42">
            <div class="brand-text">
              <span class="brand-name">${escapeHtml(CFG.clinic.name)}</span>
              <span class="brand-tagline">${escapeHtml(CFG.clinic.tagline)}</span>
            </div>
          </a>

          <nav class="nav-desktop" aria-label="Primary Navigation">
            ${navLinksHtml}
          </nav>

          <div class="header-actions">
            <a href="appointment.html" class="btn btn-primary btn-sm">
              ${getIcon("calendar")}
              <span>Book Appointment</span>
            </a>
            <button type="button" class="menu-toggle" id="mobileMenuBtn" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobileDrawer">
              ${getIcon("menu")}
            </button>
          </div>
        </div>

        <div class="mobile-drawer" id="mobileDrawer" aria-hidden="true">
          <nav class="mobile-nav-list" aria-label="Mobile Navigation">
            ${navLinksHtml}
          </nav>
          <div class="mobile-nav-actions">
            <a href="appointment.html" class="btn btn-primary">
              ${getIcon("calendar")}
              <span>Book Appointment</span>
            </a>
            <a href="${buildWhatsAppUrl()}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">
              ${getIcon("whatsapp")}
              <span>WhatsApp Booking</span>
            </a>
          </div>
        </div>
      </header>
    `;

    const menuBtn = document.getElementById("mobileMenuBtn");
    const drawer = document.getElementById("mobileDrawer");
    if (menuBtn && drawer) {
      menuBtn.addEventListener("click", () => {
        const isOpen = drawer.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
        drawer.setAttribute("aria-hidden", String(!isOpen));
        menuBtn.innerHTML = isOpen ? getIcon("close") : getIcon("menu");
      });
    }

    const header = document.getElementById("mainHeader");
    if (header) {
      window.addEventListener(
        "scroll",
        () => {
          header.classList.toggle("scrolled", window.scrollY > 12);
        },
        { passive: true }
      );
    }
  }

  function renderFooter() {
    const el = document.getElementById("site-footer");
    if (!el) return;

    const year = new Date().getFullYear();
    const quickLinks = NAV_ITEMS.map(
      (i) => `<li><a href="${i.href}">${escapeHtml(i.label)}</a></li>`
    ).join("");

    const serviceLinks = CFG.services
      .slice(0, 6)
      .map(
        (s) =>
          `<li><a href="services.html#${escapeHtml(s.id)}">${escapeHtml(s.name)}</a></li>`
      )
      .join("");

    el.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <div class="footer-brand-row">
                <img src="${escapeHtml(resolveAsset(CFG.clinic.logo))}" alt="${escapeHtml(CFG.clinic.logoAlt)}" width="40" height="40">
                <div>
                  <div class="footer-brand-title">${escapeHtml(CFG.clinic.name)}</div>
                  <div style="font-size:0.78rem;color:#93c5fd;">${escapeHtml(CFG.clinic.tagline)}</div>
                </div>
              </div>
              <p style="font-size:0.88rem;color:rgba(255,255,255,0.74);">
                ${escapeHtml(CFG.clinic.subTagline)} serving patients in ${escapeHtml(CFG.clinic.city)}, ${escapeHtml(CFG.clinic.state)}.
              </p>
              <div class="social-row" aria-label="Social Media Links">
                <a class="social-btn" href="${escapeHtml(CFG.social.facebook)}" target="_blank" rel="noopener noreferrer" aria-label="Facebook">FB</a>
                <a class="social-btn" href="${escapeHtml(CFG.social.instagram)}" target="_blank" rel="noopener noreferrer" aria-label="Instagram">IG</a>
                <a class="social-btn" href="${escapeHtml(CFG.social.linkedin)}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">IN</a>
                <a class="social-btn" href="${escapeHtml(CFG.social.youtube)}" target="_blank" rel="noopener noreferrer" aria-label="YouTube">YT</a>
              </div>
            </div>

            <div>
              <div class="footer-heading">Quick Links</div>
              <ul class="footer-links">
                ${quickLinks}
                <li><a href="appointment.html">Book Appointment</a></li>
              </ul>
            </div>

            <div>
              <div class="footer-heading">Medical Services</div>
              <ul class="footer-links">
                ${serviceLinks}
              </ul>
            </div>

            <div>
              <div class="footer-heading">Clinic Contact</div>
              <ul class="footer-contact-list">
                <li>${getIcon("mapPin")} <span>${escapeHtml(CFG.contact.addressLine1)}, ${escapeHtml(CFG.contact.addressLine2)}</span></li>
                <li>${getIcon("phone")} <span><a href="tel:${escapeHtml(CFG.contact.phonePrimary.replace(/\s+/g, ""))}">${escapeHtml(CFG.contact.phonePrimary)}</a> / <a href="tel:${escapeHtml(CFG.contact.phoneSecondary.replace(/\s+/g, ""))}">${escapeHtml(CFG.contact.phoneSecondary)}</a></span></li>
                <li>${getIcon("mail")} <span><a href="mailto:${escapeHtml(CFG.contact.email)}">${escapeHtml(CFG.contact.email)}</a></span></li>
                <li>${getIcon("clock")} <span>${escapeHtml(CFG.contact.timings[0].days)}: ${escapeHtml(CFG.contact.timings[0].hours)}</span></li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <span>&copy; ${year} ${escapeHtml(CFG.clinic.name)}. Demo Healthcare Template — Replace sample details before live launch.</span>
            <span><a href="licence.html" style="text-decoration:underline;">Licence &amp; Registration Verification (Demo)</a> &middot; <a href="#quick-callback" id="reopenPopupLink" style="text-decoration:underline;">Quick Consultation Popup</a></span>
          </div>
        </div>
      </footer>
    `;

    const reopenLink = document.getElementById("reopenPopupLink");
    if (reopenLink) {
      reopenLink.addEventListener("click", (e) => {
        e.preventDefault();
        if (window.ClinicPopup) window.ClinicPopup.open();
      });
    }
  }

  function renderFloatingActions() {
    const el = document.getElementById("floating-actions");
    if (!el) return;

    el.innerHTML = `
      <button type="button" class="back-to-top" id="backToTopBtn" aria-label="Back to top">
        ${getIcon("arrowUp")}
      </button>
      <a href="${buildWhatsAppUrl()}" target="_blank" rel="noopener noreferrer" class="floating-whatsapp" aria-label="Book Appointment on WhatsApp">
        ${getIcon("whatsapp")}
        <span>WhatsApp Booking</span>
      </a>
    `;

    const backBtn = document.getElementById("backToTopBtn");
    if (backBtn) {
      window.addEventListener(
        "scroll",
        () => {
          backBtn.classList.toggle("visible", window.scrollY > 360);
        },
        { passive: true }
      );
      backBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  // --------------------------------------------------------------------------
  // COMPONENT RENDERERS
  // --------------------------------------------------------------------------
  function renderServiceCard(service, compact) {
    const highlightsHtml = compact
      ? ""
      : `<ul class="service-highlights">${service.highlights
          .map((h) => `<li>${escapeHtml(h)}</li>`)
          .join("")}</ul>`;

    return `
      <article class="card service-card reveal" id="${escapeHtml(service.id)}">
        <div class="icon-box">${getIcon(service.icon)}</div>
        <h3>${escapeHtml(service.name)}</h3>
        <p>${escapeHtml(service.shortDesc)}</p>
        ${highlightsHtml}
        <a href="appointment.html?service=${encodeURIComponent(service.name)}" class="card-link">
          <span>Book Consultation</span>
          ${getIcon("arrowRight")}
        </a>
      </article>
    `;
  }

  function renderDoctorCard(doc, showFullBio) {
    return `
      <article class="doctor-card reveal" data-department="${escapeHtml(doc.department)}">
        <div class="doctor-photo-wrap">
          <img src="${escapeHtml(resolveAsset(doc.photo))}" alt="${escapeHtml(doc.name)} — ${escapeHtml(doc.speciality)}" loading="lazy">
          <span class="doctor-dept-badge">${escapeHtml(doc.department)}</span>
        </div>
        <div class="doctor-body">
          <h3>${escapeHtml(doc.name)}</h3>
          <div class="doctor-qual">${escapeHtml(doc.qualification)}</div>
          <div class="doctor-speciality">${escapeHtml(doc.speciality)}</div>
          ${showFullBio ? `<p class="doctor-bio">${escapeHtml(doc.bio)}</p>` : ""}
          <div class="doctor-meta">
            <div class="doctor-meta-row">${getIcon("award")} <span><strong>Experience:</strong> ${escapeHtml(doc.experience)}</span></div>
            <div class="doctor-meta-row">${getIcon("shieldCheck")} <span><strong>Reg. No.:</strong> ${escapeHtml(doc.registrationNumber)}</span></div>
            <div class="doctor-meta-row">${getIcon("clock")} <span><strong>Timings:</strong> ${escapeHtml(doc.timings)}</span></div>
          </div>
          <div class="doctor-actions">
            <a href="appointment.html?doctor=${encodeURIComponent(doc.id)}" class="btn btn-primary btn-sm">
              ${getIcon("calendar")}
              <span>Book Appointment</span>
            </a>
            <a href="${buildDoctorWhatsAppUrl(doc)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm" aria-label="WhatsApp booking for ${escapeHtml(doc.name)}" title="Book via WhatsApp">
              ${getIcon("whatsapp")}
            </a>
          </div>
        </div>
      </article>
    `;
  }

  // --------------------------------------------------------------------------
  // PAGE HYDRATORS
  // --------------------------------------------------------------------------
  function hydrateHomePage() {
    const badge = document.getElementById("hero-badge");
    const headline = document.getElementById("hero-headline");
    const intro = document.getElementById("hero-intro");
    const heroImg = document.getElementById("hero-image");
    const heroStats = document.getElementById("hero-stats");
    const heroWaBtn = document.getElementById("hero-whatsapp-btn");
    const heroBookBtn = document.getElementById("hero-book-btn");

    if (badge) badge.textContent = CFG.hero.badge;
    if (headline) headline.textContent = CFG.hero.headline;
    if (intro) intro.textContent = CFG.hero.intro;
    if (heroImg) {
      heroImg.src = resolveAsset(CFG.hero.image);
      heroImg.alt = CFG.hero.imageAlt;
    }
    if (heroBookBtn) heroBookBtn.querySelector("span").textContent = CFG.hero.primaryCtaText;
    if (heroWaBtn) {
      heroWaBtn.href = buildWhatsAppUrl();
      heroWaBtn.querySelector("span").textContent = CFG.hero.whatsappCtaText;
    }
    if (heroStats) {
      heroStats.innerHTML = CFG.hero.highlights
        .map(
          (h) => `
        <div>
          <span class="hero-stat-value">${escapeHtml(h.value)}</span>
          <span class="hero-stat-label">${escapeHtml(h.label)}</span>
        </div>`
        )
        .join("");
    }

    const servicesGrid = document.getElementById("home-services-grid");
    if (servicesGrid) {
      servicesGrid.innerHTML = CFG.services.map((s) => renderServiceCard(s, true)).join("");
    }

    const doctorsGrid = document.getElementById("home-doctors-grid");
    if (doctorsGrid) {
      const featured = CFG.doctors.filter((d) => d.featured);
      doctorsGrid.innerHTML = featured.map((d) => renderDoctorCard(d, false)).join("");
    }

    const aboutImg = document.getElementById("home-about-img");
    const aboutText = document.getElementById("home-about-text");
    const aboutPoints = document.getElementById("home-about-points");
    if (aboutImg) {
      aboutImg.src = resolveAsset(CFG.about.interiorImage);
      aboutImg.alt = CFG.about.interiorImageAlt;
    }
    if (aboutText) aboutText.textContent = CFG.about.intro;
    if (aboutPoints) {
      aboutPoints.innerHTML = CFG.about.patientCareApproach
        .slice(0, 3)
        .map((p) => `<li>${getIcon("check")} <span><strong>${escapeHtml(p.title)}:</strong> ${escapeHtml(p.description)}</span></li>`)
        .join("");
    }

    const facilitiesGrid = document.getElementById("home-facilities-grid");
    if (facilitiesGrid) {
      facilitiesGrid.innerHTML = CFG.about.facilities
        .map(
          (f) => `
        <article class="card reveal">
          <div class="icon-box">${getIcon("building")}</div>
          <h3>${escapeHtml(f.title)}</h3>
          <p style="margin-bottom:0;font-size:0.88rem;">${escapeHtml(f.description)}</p>
        </article>`
        )
        .join("");
    }

    const regPreview = document.getElementById("home-reg-preview");
    if (regPreview) {
      regPreview.innerHTML = `
        <div class="reg-grid">
          <div class="reg-field">
            <span class="reg-label">Registration Number (Demo)</span>
            <span class="reg-value">${escapeHtml(CFG.registration.clinicRegNumber)}</span>
          </div>
          <div class="reg-field">
            <span class="reg-label">Registering Authority (Placeholder)</span>
            <span class="reg-value">${escapeHtml(CFG.registration.authority)}</span>
          </div>
          <div class="reg-field">
            <span class="reg-label">Issue Date</span>
            <span class="reg-value">${escapeHtml(CFG.registration.issueDate)}</span>
          </div>
          <div class="reg-field">
            <span class="reg-label">Validity Date</span>
            <span class="reg-value">${escapeHtml(CFG.registration.validityDate)}</span>
          </div>
        </div>
      `;
    }

    const homeContact = document.getElementById("home-contact-grid");
    if (homeContact) {
      homeContact.innerHTML = `
        <article class="card">
          <div class="icon-box">${getIcon("mapPin")}</div>
          <h3>Clinic Address</h3>
          <p style="margin-bottom:8px;">${escapeHtml(CFG.contact.addressLine1)}<br>${escapeHtml(CFG.contact.addressLine2)}</p>
          <a class="card-link" href="${escapeHtml(CFG.googleMaps.directionsUrl)}" target="_blank" rel="noopener noreferrer">Get Directions ${getIcon("arrowRight")}</a>
        </article>
        <article class="card">
          <div class="icon-box">${getIcon("phone")}</div>
          <h3>Phone &amp; WhatsApp</h3>
          <p style="margin-bottom:8px;">Reception: <a href="tel:${escapeHtml(CFG.contact.phonePrimary.replace(/\s+/g, ""))}">${escapeHtml(CFG.contact.phonePrimary)}</a><br>Mobile / WhatsApp: ${escapeHtml(CFG.contact.phoneSecondary)}</p>
          <a class="card-link" href="${buildWhatsAppUrl()}" target="_blank" rel="noopener noreferrer">Chat on WhatsApp ${getIcon("arrowRight")}</a>
        </article>
        <article class="card">
          <div class="icon-box">${getIcon("clock")}</div>
          <h3>Consultation Hours</h3>
          <p style="margin-bottom:8px;">${CFG.contact.timings
            .slice(0, 2)
            .map((t) => `<strong>${escapeHtml(t.days)}:</strong> ${escapeHtml(t.hours)}`)
            .join("<br>")}</p>
          <a class="card-link" href="appointment.html">Request Appointment ${getIcon("arrowRight")}</a>
        </article>
      `;
    }

    const ctaWaBtn = document.getElementById("home-cta-whatsapp");
    if (ctaWaBtn) ctaWaBtn.href = buildWhatsAppUrl();
  }

  function hydrateAboutPage() {
    const intro = document.getElementById("about-intro");
    const img = document.getElementById("about-interior-img");
    const vision = document.getElementById("about-vision");
    const mission = document.getElementById("about-mission");
    const approachGrid = document.getElementById("about-approach-grid");
    const facilitiesGrid = document.getElementById("about-facilities-grid");
    const infraList = document.getElementById("about-infrastructure-list");
    const teamGrid = document.getElementById("about-team-grid");

    if (intro) intro.textContent = CFG.about.intro;
    if (img) {
      img.src = resolveAsset(CFG.about.interiorImage);
      img.alt = CFG.about.interiorImageAlt;
    }
    if (vision) vision.textContent = CFG.about.vision;
    if (mission) mission.textContent = CFG.about.mission;

    if (approachGrid) {
      approachGrid.innerHTML = CFG.about.patientCareApproach
        .map(
          (item) => `
        <article class="card reveal">
          <div class="icon-box">${getIcon("heart")}</div>
          <h3>${escapeHtml(item.title)}</h3>
          <p style="margin-bottom:0;font-size:0.88rem;">${escapeHtml(item.description)}</p>
        </article>`
        )
        .join("");
    }

    if (facilitiesGrid) {
      facilitiesGrid.innerHTML = CFG.about.facilities
        .map(
          (f) => `
        <article class="card reveal">
          <div class="icon-box">${getIcon("building")}</div>
          <h3>${escapeHtml(f.title)}</h3>
          <p style="margin-bottom:0;font-size:0.88rem;">${escapeHtml(f.description)}</p>
        </article>`
        )
        .join("");
    }

    if (infraList) {
      infraList.innerHTML = CFG.about.infrastructure
        .map((item) => `<li>${getIcon("check")} <span>${escapeHtml(item)}</span></li>`)
        .join("");
    }

    if (teamGrid) {
      teamGrid.innerHTML = CFG.doctors.map((d) => renderDoctorCard(d, false)).join("");
    }
  }

  function hydrateDoctorsPage() {
    const filterBar = document.getElementById("doctors-filter-bar");
    const grid = document.getElementById("doctors-grid");
    if (!grid) return;

    function renderList(dept) {
      const list =
        dept === "All"
          ? CFG.doctors
          : CFG.doctors.filter((d) => d.department === dept);
      grid.innerHTML = list.map((d) => renderDoctorCard(d, true)).join("");
      initScrollReveal();
    }

    if (filterBar) {
      const departments = ["All", ...new Set(CFG.doctors.map((d) => d.department))];
      filterBar.innerHTML = departments
        .map(
          (dept, idx) =>
            `<button type="button" class="filter-btn${idx === 0 ? " active" : ""}" data-dept="${escapeHtml(dept)}">${escapeHtml(dept)}</button>`
        )
        .join("");

      filterBar.addEventListener("click", (e) => {
        const btn = e.target.closest(".filter-btn");
        if (!btn) return;
        filterBar.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderList(btn.dataset.dept);
      });
    }

    renderList("All");
  }

  function hydrateServicesPage() {
    const grid = document.getElementById("services-grid");
    if (grid) {
      grid.innerHTML = CFG.services.map((s) => renderServiceCard(s, false)).join("");
    }
    const ctaWa = document.getElementById("services-cta-whatsapp");
    if (ctaWa) ctaWa.href = buildWhatsAppUrl();
  }

  function hydrateLicencePage() {
    const disclaimerEl = document.getElementById("licence-disclaimer-text");
    const detailsEl = document.getElementById("licence-details-grid");
    const doctorRows = document.getElementById("doctor-registrations-tbody");
    const pdfFrame = document.getElementById("certificate-pdf-frame");
    const downloadBtn = document.getElementById("download-certificate-btn");
    const openPdfBtn = document.getElementById("open-certificate-btn");
    const notesList = document.getElementById("verification-notes-list");

    if (disclaimerEl) disclaimerEl.textContent = CFG.registration.disclaimer;

    if (detailsEl) {
      detailsEl.innerHTML = `
        <div class="reg-field">
          <span class="reg-label">Clinic Name (Demo)</span>
          <span class="reg-value">${escapeHtml(CFG.clinic.name)}</span>
        </div>
        <div class="reg-field">
          <span class="reg-label">Registration Number (Demo Sample)</span>
          <span class="reg-value">${escapeHtml(CFG.registration.clinicRegNumber)}</span>
        </div>
        <div class="reg-field">
          <span class="reg-label">Registering Authority (Placeholder)</span>
          <span class="reg-value">${escapeHtml(CFG.registration.authority)}</span>
        </div>
        <div class="reg-field">
          <span class="reg-label">Establishment Category</span>
          <span class="reg-value">${escapeHtml(CFG.registration.establishmentCategory)}</span>
        </div>
        <div class="reg-field">
          <span class="reg-label">Issue Date</span>
          <span class="reg-value">${escapeHtml(CFG.registration.issueDate)}</span>
        </div>
        <div class="reg-field">
          <span class="reg-label">Validity Date</span>
          <span class="reg-value">${escapeHtml(CFG.registration.validityDate)}</span>
        </div>
      `;
    }

    if (doctorRows) {
      doctorRows.innerHTML = CFG.doctors
        .map(
          (d) => `
        <tr>
          <td><strong>${escapeHtml(d.name)}</strong></td>
          <td>${escapeHtml(d.qualification)}</td>
          <td>${escapeHtml(d.speciality)}</td>
          <td>${escapeHtml(d.registrationNumber)}</td>
        </tr>`
        )
        .join("");
    }

    const pdfSrc = resolveAsset(CFG.registration.certificatePdfPath);
    if (pdfFrame) pdfFrame.src = pdfSrc;
    if (downloadBtn) {
      downloadBtn.href = pdfSrc;
      downloadBtn.setAttribute("download", CFG.registration.certificateFileName);
    }
    if (openPdfBtn) openPdfBtn.href = pdfSrc;
    if (notesList) {
      notesList.innerHTML = CFG.registration.verificationNotes
        .map((n) => `<li>${getIcon("check")} <span>${escapeHtml(n)}</span></li>`)
        .join("");
    }
  }

  function hydrateContactPage() {
    const cards = document.getElementById("contact-cards-grid");
    const mapFrame = document.getElementById("clinic-map-iframe");
    const directionsBtn = document.getElementById("get-directions-btn");
    const emergencyEl = document.getElementById("contact-emergency-note");
    const timingsList = document.getElementById("contact-timings-list");

    if (cards) {
      cards.innerHTML = `
        <article class="card">
          <div class="icon-box">${getIcon("mapPin")}</div>
          <h3>Clinic Address</h3>
          <p>${escapeHtml(CFG.contact.addressLine1)}<br>${escapeHtml(CFG.contact.addressLine2)}</p>
          <p style="font-size:0.84rem;color:var(--text-muted);margin-bottom:0;">Landmark: ${escapeHtml(CFG.contact.landmark)}</p>
        </article>
        <article class="card">
          <div class="icon-box">${getIcon("phone")}</div>
          <h3>Phone Numbers</h3>
          <p style="margin-bottom:8px;">
            <strong>Reception:</strong> <a href="tel:${escapeHtml(CFG.contact.phonePrimary.replace(/\s+/g, ""))}">${escapeHtml(CFG.contact.phonePrimary)}</a><br>
            <strong>Appointment Desk:</strong> <a href="tel:${escapeHtml(CFG.contact.phoneSecondary.replace(/\s+/g, ""))}">${escapeHtml(CFG.contact.phoneSecondary)}</a>
          </p>
          <p style="margin-bottom:0;font-size:0.84rem;color:var(--text-muted);">Email: <a href="mailto:${escapeHtml(CFG.contact.email)}">${escapeHtml(CFG.contact.email)}</a></p>
        </article>
        <article class="card">
          <div class="icon-box">${getIcon("whatsapp")}</div>
          <h3>WhatsApp Desk</h3>
          <p>Message us directly on WhatsApp for appointment queries, timings, or report status.</p>
          <a href="${buildWhatsAppUrl()}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">
            ${getIcon("whatsapp")}
            <span>Message on WhatsApp</span>
          </a>
        </article>
      `;
    }

    if (timingsList) {
      timingsList.innerHTML = CFG.contact.timings
        .map(
          (t) => `
        <div class="reg-field">
          <span class="reg-label">${escapeHtml(t.days)}</span>
          <span class="reg-value">${escapeHtml(t.hours)}</span>
        </div>`
        )
        .join("");
    }

    if (mapFrame) {
      mapFrame.src = CFG.googleMaps.embedUrl;
      mapFrame.title = `Google Map for ${CFG.googleMaps.placeLabel}`;
    }
    if (directionsBtn) directionsBtn.href = CFG.googleMaps.directionsUrl;
    if (emergencyEl) emergencyEl.textContent = CFG.contact.emergencyNote;
  }

  // --------------------------------------------------------------------------
  // SCROLL REVEAL ANIMATION
  // --------------------------------------------------------------------------
  function initScrollReveal() {
    const items = document.querySelectorAll(".reveal:not(.is-visible)");
    if (!items.length) return;

    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -20px 0px" }
    );

    items.forEach((el) => observer.observe(el));
  }

  // --------------------------------------------------------------------------
  // FIRST-VISIT CONSULTATION POPUP MODAL
  // --------------------------------------------------------------------------
  function initWelcomePopup() {
    const P = CFG.popup;
    if (!P || !P.enabled || P.triggerMode === "disabled") return;

    const storage =
      P.triggerMode === "per_session" ? window.sessionStorage : window.localStorage;
    const storageKey = P.storageKey || "clinic_welcome_popup_seen";

    const stepIcons = ["phone", "stethoscope", "calendar"];
    const stepsHtml = (P.steps || [])
      .map(
        (step, i) => `
      <li>
        <span class="clinic-step-icon">${getIcon(stepIcons[i] || "check")}</span>
        <span>${escapeHtml(step)}</span>
      </li>`
      )
      .join("");

    const statsHtml = (P.stats || [])
      .map(
        (st) => `
      <div>
        <span class="clinic-modal-stat-val">${escapeHtml(st.value)}</span>
        <span class="clinic-modal-stat-lbl">${escapeHtml(st.label)}</span>
      </div>`
      )
      .join("");

    const cityOptions = (P.cities || [])
      .map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`)
      .join("");

    const cityChips = (P.cities || [])
      .map(
        (c) =>
          `<button type="button" class="city-chip" data-city="${escapeHtml(c)}">${escapeHtml(c)}</button>`
      )
      .join("");

    const serviceOptions = CFG.services
      .map((s) => `<option value="${escapeHtml(s.name)}">${escapeHtml(s.name)}</option>`)
      .join("");

    const overlay = document.createElement("div");
    overlay.className = "clinic-modal-overlay";
    overlay.id = "clinicWelcomeOverlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-labelledby", "clinicModalTitle");
    overlay.setAttribute("aria-hidden", "true");

    overlay.innerHTML = `
      <div class="clinic-modal">
        <div class="clinic-modal-header" id="clinicModalTitle">
          <span>${escapeHtml(P.headerPrefix)} <span class="clinic-modal-highlight">${escapeHtml(P.headerHighlight)}</span> ${escapeHtml(P.headerSuffix)}</span>
          <button type="button" class="clinic-modal-close" id="clinicModalCloseBtn" aria-label="Close consultation popup">
            ${getIcon("close")}
          </button>
        </div>

        <div class="clinic-modal-body">
          <div class="clinic-modal-left">
            <h2>${escapeHtml(P.title)}</h2>
            <p class="clinic-modal-subtitle">${escapeHtml(P.subtitle)}</p>

            <div class="clinic-steps-heading">${escapeHtml(P.stepsHeading)}</div>
            <ul class="clinic-modal-steps">${stepsHtml}</ul>

            <div class="clinic-modal-stats">${statsHtml}</div>
          </div>

          <div class="clinic-modal-right">
            <form id="popupConsultForm" class="clinic-modal-form" novalidate>
              <div>
                <label class="sr-only" for="popupPatientName">Patient Name</label>
                <input type="text" id="popupPatientName" class="form-control" placeholder="Patient Name" autocomplete="name" required>
              </div>
              <div>
                <label class="sr-only" for="popupPatientMobile">Enter 10 Digit mobile number</label>
                <input type="tel" id="popupPatientMobile" class="form-control" placeholder="Enter 10 Digit mobile number" autocomplete="tel" required>
              </div>
              <div>
                <label class="sr-only" for="popupCity">Select City</label>
                <select id="popupCity" class="form-control" required>
                  <option value="">Select City</option>
                  ${cityOptions}
                  <option value="Other Odisha Location">Other Odisha Location</option>
                </select>
              </div>
              <div class="city-chips" id="popupCityChips">${cityChips}</div>
              <div>
                <label class="sr-only" for="popupService">Select Speciality / Concern</label>
                <select id="popupService" class="form-control" required>
                  <option value="">Select Department / Concern</option>
                  ${serviceOptions}
                </select>
              </div>

              <div class="popup-cta-wrap">
                ${P.ctaRibbon ? `<span class="popup-ribbon">${escapeHtml(P.ctaRibbon)}</span>` : ""}
                <button type="submit" class="btn-popup-cta">${escapeHtml(P.ctaText)}</button>
              </div>

              <p class="popup-demo-note">${escapeHtml(P.demoNotice)}</p>
              <div id="popupFormStatus" class="form-status" role="status" aria-live="polite" style="margin-top:4px;"></div>
            </form>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);

    const closeBtn = document.getElementById("clinicModalCloseBtn");
    const form = document.getElementById("popupConsultForm");
    const nameEl = document.getElementById("popupPatientName");
    const mobileEl = document.getElementById("popupPatientMobile");
    const cityEl = document.getElementById("popupCity");
    const chipsWrap = document.getElementById("popupCityChips");
    const serviceEl = document.getElementById("popupService");
    const statusBox = document.getElementById("popupFormStatus");

    function markSeen() {
      try {
        storage.setItem(storageKey, "1");
      } catch (_) {}
    }

    function openPopup() {
      overlay.classList.add("open");
      overlay.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      markSeen();
      setTimeout(() => {
        if (nameEl) nameEl.focus();
      }, 80);
    }

    function closePopup() {
      overlay.classList.remove("open");
      overlay.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      markSeen();
    }

    window.ClinicPopup = {
      open: openPopup,
      close: closePopup,
      reset: () => {
        try {
          storage.removeItem(storageKey);
        } catch (_) {}
      }
    };

    if (closeBtn) closeBtn.addEventListener("click", closePopup);

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closePopup();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && overlay.classList.contains("open")) {
        closePopup();
      }
    });

    if (chipsWrap && cityEl) {
      chipsWrap.addEventListener("click", (e) => {
        const chip = e.target.closest(".city-chip");
        if (!chip) return;
        cityEl.value = chip.dataset.city;
        chipsWrap.querySelectorAll(".city-chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
      });

      cityEl.addEventListener("change", () => {
        chipsWrap.querySelectorAll(".city-chip").forEach((c) => {
          c.classList.toggle("active", c.dataset.city === cityEl.value);
        });
      });
    }

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = nameEl.value.trim();
        const mobileRaw = mobileEl.value.trim().replace(/[\s\-()]/g, "");
        const mobileValid = /^(?:\+91|91|0)?([6-9]\d{9})$/.exec(mobileRaw);
        const city = cityEl.value;
        const service = serviceEl.value;

        [nameEl, mobileEl, cityEl, serviceEl].forEach((el) => el.classList.remove("is-invalid"));

        if (name.length < 2) nameEl.classList.add("is-invalid");
        if (!mobileValid) mobileEl.classList.add("is-invalid");
        if (!city) cityEl.classList.add("is-invalid");
        if (!service) serviceEl.classList.add("is-invalid");

        if (name.length < 2 || !mobileValid || !city || !service) {
          statusBox.className = "form-status notice notice-warning show";
          statusBox.innerHTML = `${getIcon("alert")} <span>Please enter your name, a valid 10-digit Indian mobile number, city, and department.</span>`;
          return;
        }

        const formattedMobile = `+91${mobileValid[1]}`;
        const waMsg = [
          `Hello ${CFG.clinic.name},`,
          `I would like a consultation callback:`,
          `Patient Name: ${name}`,
          `Mobile Number: ${formattedMobile}`,
          `City: ${city}`,
          `Department / Concern: ${service}`
        ].join("\n");

        statusBox.className = "form-status notice notice-success show";
        statusBox.innerHTML = `
          ${getIcon("check")}
          <div>
            <strong>Request Prepared (Demo Mode)</strong>
            <p style="margin:4px 0 8px;font-size:0.82rem;">Validated for ${escapeHtml(name)} (${escapeHtml(service)}, ${escapeHtml(city)}). Send directly on WhatsApp to reach the clinic:</p>
            <a href="${buildWhatsAppUrl(waMsg)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">
              ${getIcon("whatsapp")}
              <span>Send on WhatsApp</span>
            </a>
          </div>
        `;
      });
    }

    // Open automatically only on first visit / first time
    let alreadySeen = false;
    try {
      alreadySeen = storage.getItem(storageKey) === "1";
    } catch (_) {}

    if (!alreadySeen) {
      setTimeout(openPopup, Number(P.delayMs) || 600);
    }
  }

  // --------------------------------------------------------------------------
  // BOOTSTRAP ON DOM READY
  // --------------------------------------------------------------------------
  document.addEventListener("DOMContentLoaded", () => {
    const page = document.body.dataset.page || "home";

    renderTopBar();
    renderHeader(page);
    renderFooter();
    renderFloatingActions();

    if (page === "home") hydrateHomePage();
    if (page === "about") hydrateAboutPage();
    if (page === "doctors") hydrateDoctorsPage();
    if (page === "services") hydrateServicesPage();
    if (page === "licence") hydrateLicencePage();
    if (page === "contact") hydrateContactPage();

    initScrollReveal();
    initWelcomePopup();
  });
})();
