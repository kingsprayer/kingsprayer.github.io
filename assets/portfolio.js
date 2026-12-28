(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const REDUCED_MOTION = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const ARROW_SVG = `
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4.25 11.75L11.75 4.25M11.75 4.25H5.75M11.75 4.25V10.25" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `;

  const EXPAND_SVG = `
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M9.5 2.5h4v4M13.5 2.5L8.75 7.25M6.5 13.5h-4v-4M2.5 13.5l4.75-4.75" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `;

  let toastTimer = null;
  function showToast(msg) {
    const toast = $("#site-toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 3000);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatInlineCode(str) {
    return escapeHtml(str).replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
  }

  /* ========================================================================
     1. HERO COPY & INTERACTIVE KINETIC TECH MARQUEE STRIP
     ======================================================================== */
  const TECH_PROJECT_MAP = {
    TypeScript: "B2B Wholesale Portal, Unified Content Vault & Content Workflow Platform",
    "Next.js": "Content Workflow & Asset Platform (30+ tables, 199 Vitest tests)",
    React: "B2B Wholesale Portal (React 19), Unified Content Vault & Workflow Platform",
    "Node.js": "B2B Vercel Serverless API, Colour Calibrator MCP & Daily ERP KPI ETL",
    PostgreSQL: "Neon PostgreSQL B2B Portal & Supabase Advisory-Locked Workflow Platform",
    FastAPI: "Autonomous Hotel Operations Engine, Local AI Photo Studio & Marketing Intel",
    GraphQL: "Unified Content Vault 5-Gate Verified Shopify Admin GraphQL Publisher",
    PyTorch: "Local AI Photo Studio (Apple Silicon MPS, SDXL, ControlNet, SAM 2.1)",
    Docker: "Human-in-the-Loop AI Auto-Reply Bot & containerized automation services",
    Vercel: "Live B2B Wholesale Portal Serverless API & 5 scheduled Cron workflows"
  };

  function renderHeroAndStrip() {
    const subtitleEl = $("#hero-subtitle");
    if (subtitleEl) subtitleEl.textContent = DATA.profile.subtitle;

    const stripEl = $("#tech-strip");
    if (!stripEl) return;

    const icons = {
      ts: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" stroke-width="1.7"/><path d="M7.5 11h5m-2.5 0v6.5m4.5-4.7c0-1.1.9-1.8 2.1-1.8 1 0 1.8.4 2.1 1.2m-4.2 3.8c.3.9 1.1 1.5 2.2 1.5 1.3 0 2.2-.7 2.2-1.8 0-1-.7-1.5-2.1-1.8-1.4-.3-2.1-.8-2.1-1.7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
      nextjs: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.7"/><path d="M9 15.5V8.5l7.2 9.4M15 8.5v4.8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      react: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="2" fill="currentColor"/><ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="currentColor" stroke-width="1.5"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" stroke="currentColor" stroke-width="1.5"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" stroke="currentColor" stroke-width="1.5"/></svg>`,
      nodejs: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 3l7.8 4.5v9L12 21l-7.8-4.5v-9L12 3z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9.5 14.5v-5l5 5v-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      postgres: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><ellipse cx="12" cy="6.5" rx="7.5" ry="3.2" stroke="currentColor" stroke-width="1.6"/><path d="M4.5 6.5v11c0 1.8 3.4 3.2 7.5 3.2s7.5-1.4 7.5-3.2v-11" stroke="currentColor" stroke-width="1.6"/><path d="M4.5 12c0 1.8 3.4 3.2 7.5 3.2s7.5-1.4 7.5-3.2" stroke="currentColor" stroke-width="1.5"/></svg>`,
      fastapi: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.6"/><path d="M13 6.5L8.2 13h3.6l-.8 4.5L15.8 11h-3.6l.8-4.5z" fill="currentColor"/></svg>`,
      graphql: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><polygon points="12,3.2 19.6,7.6 19.6,16.4 12,20.8 4.4,16.4 4.4,7.6" stroke="currentColor" stroke-width="1.5"/><polygon points="12,3.2 19.6,16.4 4.4,16.4" stroke="currentColor" stroke-width="1.2"/></svg>`,
      pytorch: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M16.6 7.4a6.5 6.5 0 1 1-9.2 0L12 2.8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="15" cy="5.8" r="1.3" fill="currentColor"/></svg>`,
      docker: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M4 13.5h15.5c-.5 4.2-3.5 6.5-8 6.5-4.8 0-7.5-2.6-7.5-6.5z" stroke="currentColor" stroke-width="1.6"/><path d="M7 10.5h2.5v3H7zm3.5 0H13v3h-2.5zm3.5 0h2.5v3H14zm-3.5-3H13v3h-2.5z" stroke="currentColor" stroke-width="1.4"/></svg>`,
      vercel: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="12,4 21,20 3,20"/></svg>`
    };

    const itemsHtml = DATA.techStrip
      .map(
        (t) => `
          <button type="button" class="tech-logo" data-tech="${escapeHtml(t.name)}" title="Click to see projects using ${escapeHtml(t.name)}">
            ${icons[t.kind] || ""}
            <span>${escapeHtml(t.name)}</span>
          </button>
        `
      )
      .join("");

    stripEl.innerHTML = `
      <div class="tech-marquee-track">
        <div class="tech-marquee-group">${itemsHtml}</div>
        <div class="tech-marquee-group" aria-hidden="true">${itemsHtml}</div>
      </div>
    `;

    stripEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".tech-logo");
      if (!btn) return;
      const tech = btn.dataset.tech;
      $$(".tech-logo", stripEl).forEach((el) => el.classList.remove("is-clicked"));
      btn.classList.add("is-clicked");
      setTimeout(() => btn.classList.remove("is-clicked"), 950);
      const detail = TECH_PROJECT_MAP[tech] || "Used across featured production systems";
      showToast(`${tech} — ${detail}`);
    });
  }

  /* ========================================================================
     2. REAL SCREENSHOT BROWSER FRAME FOR THE 4 FLAGSHIP PROJECTS
     ======================================================================== */
  function buildProjectScreenshotWindow(proj) {
    const badgeCls = proj.screenshotBadgeTone === "crimson" ? "mockup-badge is-crimson" : "mockup-badge";
    return `
      <div class="mockup-window is-screenshot">
        <div class="mockup-chrome">
          <div class="mockup-dots"><span></span><span></span><span></span></div>
          <span class="mockup-url">${escapeHtml(proj.screenshotUrlBar || proj.id)}</span>
          <span class="${badgeCls}">${escapeHtml(proj.screenshotBadge || proj.status)}</span>
        </div>
        <div class="mockup-shot-wrap">
          <img
            src="${escapeHtml(proj.screenshot)}"
            alt="${escapeHtml(proj.title)} — ${escapeHtml(proj.screenshotCaption || "Application interface screenshot")}"
            class="mockup-shot-img"
            width="1280"
            height="800"
            loading="lazy"
            decoding="async"
          />
          <button
            type="button"
            class="shot-zoom-btn"
            data-stop-modal
            data-lightbox-src="${escapeHtml(proj.screenshot)}"
            data-lightbox-title="${escapeHtml(proj.title)}"
            data-lightbox-caption="${escapeHtml(proj.screenshotCaption || proj.summary)}"
            aria-label="Zoom ${escapeHtml(proj.title)} screenshot"
            title="Expand screenshot"
          >
            ${EXPAND_SVG}
            <span>Preview</span>
          </button>
        </div>
      </div>
    `;
  }

  /* ========================================================================
     3. RENDER FEATURED PROJECTS (STAGGERED 2x2) + MORE SYSTEMS WITH SCREENSHOTS
     ======================================================================== */
  function renderFeaturedProjects() {
    const grid = $("#featured-grid");
    if (!grid) return;

    grid.innerHTML = DATA.featuredProjects
      .map(
        (proj) => `
          <article class="featured-card reveal" data-project-id="${proj.id}" tabindex="0" role="button" aria-label="Inspect ${escapeHtml(proj.title)} case study">
            <div class="project-stage" data-spotlight data-tilt>
              ${buildProjectScreenshotWindow(proj)}
            </div>

            <div class="project-meta-row">
              <div>
                <h3 class="project-title">${escapeHtml(proj.title)}</h3>
                <p class="project-desc">${escapeHtml(proj.summary)}</p>
              </div>
              <span class="circle-arrow" aria-hidden="true">${ARROW_SVG}</span>
            </div>

            <div class="project-pills">
              <span class="pill pill-role">${escapeHtml(proj.rolePill)}</span>
              <span class="pill pill-stack">${escapeHtml(proj.stackPill)}</span>
              ${
                proj.liveUrl
                  ? `<a class="pill pill-live" href="${proj.liveUrl}" target="_blank" rel="noopener noreferrer" data-stop-modal>
                      <span class="pill-dot" aria-hidden="true"></span>
                      <span>Live Portal ↗</span>
                    </a>`
                  : ""
              }
            </div>
          </article>
        `
      )
      .join("");
  }

  function renderMoreSystems(filter = "all") {
    const grid = $("#systems-grid");
    if (!grid) return;

    const list =
      filter === "all"
        ? DATA.moreProjects
        : DATA.moreProjects.filter((item) => item.category === filter);

    grid.innerHTML = list
      .map(
        (proj) => `
          <article class="system-card" data-project-id="${proj.id}" data-spotlight tabindex="0" role="button" aria-label="Inspect ${escapeHtml(proj.title)} details">
            ${
              proj.screenshot
                ? `
              <div class="system-shot-frame">
                <div class="system-shot-bar">
                  <div class="mockup-dots"><span></span><span></span><span></span></div>
                  <span class="system-shot-url">${escapeHtml(proj.screenshotUrlBar || proj.categoryLabel)}</span>
                  <button
                    type="button"
                    class="shot-mini-zoom"
                    data-stop-modal
                    data-lightbox-src="${escapeHtml(proj.screenshot)}"
                    data-lightbox-title="${escapeHtml(proj.title)}"
                    data-lightbox-caption="${escapeHtml(proj.screenshotCaption || proj.summary)}"
                    aria-label="Zoom ${escapeHtml(proj.title)} screenshot"
                    title="Expand screenshot"
                  >
                    ${EXPAND_SVG}
                  </button>
                </div>
                <div class="system-shot-media">
                  <img
                    src="${escapeHtml(proj.screenshot)}"
                    alt="${escapeHtml(proj.title)} screenshot"
                    class="system-shot-img"
                    width="1280"
                    height="800"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            `
                : ""
            }

            <div class="system-card-content">
              <div class="system-card-top">
                <div>
                  <h4 class="system-card-title">${escapeHtml(proj.title)}</h4>
                  <p class="system-card-desc">${escapeHtml(proj.summary)}</p>
                </div>
                <span class="circle-arrow" aria-hidden="true">${ARROW_SVG}</span>
              </div>
              <div class="project-pills" style="margin-top:0">
                <span class="pill pill-role">${escapeHtml(proj.rolePill)}</span>
                <span class="pill pill-stack">${escapeHtml(proj.stackPill)}</span>
              </div>
            </div>
          </article>
        `
      )
      .join("");
  }

  /* ========================================================================
     4. RENDER ASYMMETRIC BENTO GRID ("WHY PARTNER WITH ME") — INTERACTIVE SVGS
     ======================================================================== */
  function buildHalftoneGlobeSvg() {
    return `
      <svg class="bento-svg bento-svg-globe" viewBox="0 0 480 245" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="globeGlow" cx="50%" cy="86%" r="68%">
            <stop offset="0%" stop-color="#df583b" stop-opacity="0.48"/>
            <stop offset="65%" stop-color="#a53724" stop-opacity="0.14"/>
            <stop offset="100%" stop-color="#141416" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="arcGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#df583b" stop-opacity="0"/>
            <stop offset="48%" stop-color="#ff8a62" stop-opacity="0.98"/>
            <stop offset="100%" stop-color="#df583b" stop-opacity="0"/>
          </linearGradient>
          <filter id="orbBlur" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="3.2" result="b"/>
            <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <g id="globe-camera" transform="translate(240 228) scale(1) translate(-240 -228)">
          <ellipse class="globe-aura" cx="240" cy="220" rx="206" ry="158" fill="url(#globeGlow)"/>
          <path class="globe-orbit-path" id="globe-orbit-path" d="M48 242 A194 194 0 0 1 404 106" stroke="url(#arcGrad)" stroke-width="1.8" stroke-dasharray="10 6"/>
          <circle cx="240" cy="228" r="181" stroke="rgba(223, 88, 59, 0.28)" stroke-width="1"/>
          <g id="globe-dots-layer"></g>
          <g id="globe-pings-layer"></g>
          <circle id="globe-sat-halo" cx="240" cy="48" r="9" fill="#ff7a52" opacity="0.28"/>
          <circle id="globe-sat-dot" cx="240" cy="48" r="3.6" fill="#ffd2c2" filter="url(#orbBlur)"/>
        </g>
        <g id="globe-status" transform="translate(306, 14)" opacity="0.92">
          <rect width="160" height="22" rx="7" fill="rgba(20,16,17,0.9)" stroke="rgba(255,138,102,0.36)" stroke-width="1"/>
          <text id="globe-status-text" x="80" y="14.5" fill="#ffc4b3" font-family="JetBrains Mono, monospace" font-size="9.2" text-anchor="middle">HOVER ZOOM · CLICK PING</text>
        </g>
      </svg>
    `;
  }

  function buildBentoGraphic(kind) {
    if (kind === "code-beam") {
      const nodes = [
        { id: "TS", x: 234, y: 62, check: "TS · STRICT OK" },
        { id: "PG", x: 284, y: 62, check: "PG · ACID LOCK" },
        { id: "PY", x: 334, y: 62, check: "PY · 19/19 PASS" },
        { id: "JS", x: 234, y: 112, check: "JS · ES2025 OK" },
        { id: "AI", x: 284, y: 112, check: "AI · GUARDED" },
        { id: "GQL", x: 334, y: 112, check: "GQL · 5-GATE" },
        { id: "N", x: 384, y: 86, check: "NODE · ZERO-DEP" }
      ];
      return `
        <svg class="bento-svg bento-svg-codebeam" viewBox="0 0 460 210" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="laserLine" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#df583b" stop-opacity="0"/>
              <stop offset="50%" stop-color="#ff7a57" stop-opacity="0.98"/>
              <stop offset="100%" stop-color="#df583b" stop-opacity="0"/>
            </linearGradient>
            <linearGradient id="beamRayGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#ff9978" stop-opacity="0.9"/>
              <stop offset="100%" stop-color="#ff7a57" stop-opacity="0.1"/>
            </linearGradient>
            <radialGradient id="beamMist" cx="38%" cy="50%" r="58%">
              <stop offset="0%" stop-color="#df583b" stop-opacity="0.4"/>
              <stop offset="55%" stop-color="#a53724" stop-opacity="0.14"/>
              <stop offset="100%" stop-color="#df583b" stop-opacity="0"/>
            </radialGradient>
            <filter id="beamGlow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="4" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
          <ellipse class="beam-mist-aura" id="beam-mist-aura" cx="206" cy="105" rx="96" ry="76" fill="url(#beamMist)"/>
          <g class="code-card-group" id="beam-code-card">
            <rect x="82" y="52" width="80" height="106" rx="16" fill="#18181b" stroke="rgba(255,255,255,0.2)" stroke-width="1.2"/>
            <path class="code-glyph" d="M111 95l-13 10 13 10m14-24l-8 28m16-24l13 10-13 10" stroke="rgba(255,255,255,0.84)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
            <rect class="code-cursor" x="115" y="132" width="14" height="2.4" rx="1.2" fill="#ff7a57"/>
          </g>
          <!-- Interactive ray from laser to hovered/clicked node -->
          <line id="beam-target-ray" x1="165" y1="105" x2="254" y2="82" stroke="url(#beamRayGrad)" stroke-width="1.8" stroke-dasharray="5 4" opacity="0"/>
          <!-- Scanning vertical laser + moving focal energy orb + click burst ring -->
          <line id="laser-beam-line" x1="165" y1="16" x2="165" y2="194" stroke="url(#laserLine)" stroke-width="2.2"/>
          <circle id="laser-burst-ring" cx="165" cy="105" r="8" fill="none" stroke="#6ee7b7" stroke-width="1.8" opacity="0"/>
          <circle id="laser-orb-halo" cx="165" cy="105" r="14" fill="#ff6f4c" opacity="0.24"/>
          <circle id="laser-orb" cx="165" cy="105" r="3.6" fill="#ffccb8" filter="url(#beamGlow)"/>
          <!-- Animated particle stream -->
          <g id="beam-sparks"></g>
          <!-- Interactive tech verification tiles -->
          <g id="beam-nodes">
            ${nodes
              .map(
                (n, i) => `
                  <g class="beam-node" data-node-idx="${i}" data-node-label="${n.id}" data-node-check="${n.check}" data-cx="${n.x + 20}" data-cy="${n.y + 20}" transform="translate(${n.x}, ${n.y})">
                    <rect width="40" height="40" rx="9" fill="#19191d" stroke="rgba(255,255,255,0.11)" stroke-width="1.15"/>
                    <text x="20" y="24" fill="rgba(255,255,255,0.46)" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600" text-anchor="middle">${n.id}</text>
                  </g>
                `
              )
              .join("")}
          </g>
          <!-- Live interactive verification status badge -->
          <g id="beam-status" transform="translate(274, 14)">
            <rect id="beam-status-rect" width="166" height="22" rx="7" fill="rgba(20,16,17,0.88)" stroke="rgba(255,138,102,0.34)" stroke-width="1"/>
            <text id="beam-status-text" x="83" y="14.5" fill="#ffc4b3" font-family="JetBrains Mono, monospace" font-size="9.2" text-anchor="middle">CLICK TO RUN CHECKS</text>
          </g>
        </svg>
      `;
    }

    if (kind === "wave") {
      return `
        <svg class="bento-svg bento-svg-wave" viewBox="0 0 460 124" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="waveA" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#df583b" stop-opacity="0"/>
              <stop offset="26%" stop-color="#df583b" stop-opacity="0.88"/>
              <stop offset="68%" stop-color="#ff8e69" stop-opacity="1"/>
              <stop offset="100%" stop-color="#df583b" stop-opacity="0"/>
            </linearGradient>
            <linearGradient id="waveArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#df583b" stop-opacity="0.24"/>
              <stop offset="100%" stop-color="#df583b" stop-opacity="0"/>
            </linearGradient>
            <linearGradient id="waveB" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#ffffff" stop-opacity="0"/>
              <stop offset="50%" stop-color="#d8826e" stop-opacity="0.58"/>
              <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
            </linearGradient>
            <linearGradient id="vertGuide" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#ff7a5c" stop-opacity="0"/>
              <stop offset="50%" stop-color="#ff7a5c" stop-opacity="0.6"/>
              <stop offset="100%" stop-color="#ff7a5c" stop-opacity="0"/>
            </linearGradient>
          </defs>
          <path id="wave-area-path" d="M10 64 L450 64 L450 120 L10 120 Z" fill="url(#waveArea)"/>
          <line id="wave-guide" x1="305" y1="10" x2="305" y2="114" stroke="url(#vertGuide)" stroke-width="1.3"/>
          <path id="wave-path-b" d="M10 56 C72 98, 120 26, 178 68 C236 106, 260 32, 305 56 C352 80, 392 32, 450 64" stroke="url(#waveB)" stroke-width="1.35"/>
          <path id="wave-path-a" d="M10 66 C65 26, 98 102, 154 62 C210 22, 248 92, 305 56 C355 24, 396 86, 450 58" stroke="url(#waveA)" stroke-width="2.35"/>
          <circle id="wave-shock" cx="305" cy="56" r="10" fill="none" stroke="#ffd2c2" stroke-width="1.8" opacity="0"/>
          <circle id="wave-ring" class="wave-pulse-ring" cx="305" cy="56" r="14" fill="none" stroke="#ff7a5c" stroke-width="1.2" opacity="0.45"/>
          <circle id="wave-glow" cx="305" cy="56" r="14" fill="#df583b" opacity="0.26"/>
          <circle id="wave-dot" cx="305" cy="56" r="5" fill="#ff734e"/>
          <g id="wave-readout" transform="translate(248, 8)">
            <rect width="114" height="21" rx="6" fill="rgba(20,16,17,0.88)" stroke="rgba(255,138,102,0.42)" stroke-width="1"/>
            <text id="wave-readout-text" x="57" y="14" fill="#ffc4b3" font-family="JetBrains Mono, monospace" font-size="9.4" text-anchor="middle">p99 · 14ms</text>
          </g>
        </svg>
      `;
    }

    if (kind === "servers") {
      const cols = [
        { x: 64, w: 38 },
        { x: 112, w: 38 },
        { x: 160, w: 38 },
        { x: 208, w: 44 },
        { x: 262, w: 38 },
        { x: 310, w: 38 },
        { x: 358, w: 38 }
      ];
      return `
        <svg class="bento-svg bento-svg-servers" viewBox="0 0 460 132" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="colFade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="rgba(255,255,255,0.09)"/>
              <stop offset="100%" stop-color="rgba(255,255,255,0.015)"/>
            </linearGradient>
            <linearGradient id="colActive" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="rgba(255,120,86,0.5)"/>
              <stop offset="100%" stop-color="rgba(217,86,56,0.04)"/>
            </linearGradient>
            <radialGradient id="chipGlow" cx="50%" cy="28%" r="58%">
              <stop offset="0%" stop-color="#df583b" stop-opacity="0.56"/>
              <stop offset="100%" stop-color="#df583b" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <ellipse id="servers-chip-glow" class="chip-glow-aura" cx="230" cy="40" rx="146" ry="66" fill="url(#chipGlow)"/>
          <g id="server-columns">
            ${cols
              .map(
                (c, i) => `
                  <g class="server-col" data-col="${i}">
                    <rect class="server-col-bg" x="${c.x}" y="44" width="${c.w}" height="82" rx="6" fill="url(#colFade)" stroke="rgba(255,255,255,0.07)"/>
                    <rect class="server-col-fill" x="${c.x + 2}" y="86" width="${c.w - 4}" height="38" rx="4" fill="url(#colActive)"/>
                    <rect class="server-col-cap" x="${c.x + 6}" y="84" width="${c.w - 12}" height="2.6" rx="1.3" fill="#ff8463" opacity="0.85"/>
                    <circle class="server-packet" cx="${c.x + c.w / 2}" cy="84" r="2.4" fill="#ffad94" opacity="0"/>
                  </g>
                `
              )
              .join("")}
          </g>
          <circle id="chip-burst-ring" cx="230" cy="37" r="20" fill="none" stroke="#ff9d82" stroke-width="1.8" opacity="0"/>
          <g class="server-chip-icon" id="server-chip-icon">
            <rect x="207" y="14" width="46" height="46" rx="11" fill="#181313" stroke="#eb6b47" stroke-width="1.6"/>
            <rect class="chip-core-pulse" x="226" y="34" width="8" height="6" rx="1.5" fill="rgba(255,122,87,0.4)"/>
            <path d="M222 30h16v14h-16zM226 34h8v6h-8zM226 26v4m8-4v4m-8 14v4m8-4v4m-12-10h-4m20 0h4" stroke="#ff9d82" stroke-width="1.45" stroke-linecap="round"/>
          </g>
          <g id="servers-status" transform="translate(274, 12)">
            <rect id="servers-status-rect" width="166" height="22" rx="7" fill="rgba(20,16,17,0.88)" stroke="rgba(255,138,102,0.34)" stroke-width="1"/>
            <text id="servers-status-text" x="83" y="14.5" fill="#ffc4b3" font-family="JetBrains Mono, monospace" font-size="9.2" text-anchor="middle">CLICK TO AUTO-SCALE</text>
          </g>
        </svg>
      `;
    }

    return buildHalftoneGlobeSvg();
  }

  function renderBento() {
    const grid = $("#bento-grid");
    if (!grid) return;

    grid.innerHTML = DATA.principles
      .map(
        (card) => `
          <article class="bento-card is-${card.size} reveal" data-visual="${card.visual}" data-spotlight tabindex="0">
            <div class="bento-visual">
              ${buildBentoGraphic(card.visual)}
            </div>
            <div class="bento-copy">
              <h3 class="bento-title">${escapeHtml(card.title)}</h3>
              <p class="bento-desc">${escapeHtml(card.description)}</p>
            </div>
          </article>
        `
      )
      .join("");
  }

  /* ========================================================================
     5. LIVING & INTERACTIVE GRAPHICS ENGINE (HOVER + CLICK + 60FPS RAF)
     ======================================================================== */
  function spawnDomRipple(container, x, y) {
    if (!container || REDUCED_MOTION) return;
    const ripple = document.createElement("span");
    ripple.className = "motion-ripple";
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    container.appendChild(ripple);
    setTimeout(() => ripple.remove(), 900);
  }

  function initLivingGraphics() {
    const SVG_NS = "http://www.w3.org/2000/svg";

    // A. Hero interactive cursor glow, portrait/mesh parallax, hover boost & click ripple
    const heroSection = $(".hero-section");
    const heroCursorGlow = $("#hero-cursor-glow");
    const heroRippleLayer = $("#hero-ripple-layer");
    const heroPortrait = $(".hero-portrait-stage");
    const heroMesh = $(".hero-grid-mesh");

    if (heroSection && !REDUCED_MOTION) {
      let targetX = 0.68, targetY = 0.45, curX = 0.68, curY = 0.45;
      let heroHover = false;

      heroSection.addEventListener("pointermove", (e) => {
        const rect = heroSection.getBoundingClientRect();
        targetX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        targetY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
        heroHover = true;
      });
      heroSection.addEventListener("pointerleave", () => {
        heroHover = false;
        targetX = 0.72;
        targetY = 0.45;
      });
      heroSection.addEventListener("click", (e) => {
        if (e.target.closest("a, button")) return;
        const rect = heroSection.getBoundingClientRect();
        spawnDomRipple(heroRippleLayer, e.clientX - rect.left, e.clientY - rect.top);
        if (heroPortrait) {
          heroPortrait.classList.add("is-pulsing");
          setTimeout(() => heroPortrait.classList.remove("is-pulsing"), 650);
        }
      });

      const tickHero = () => {
        curX += (targetX - curX) * 0.09;
        curY += (targetY - curY) * 0.09;
        if (heroCursorGlow) {
          heroCursorGlow.style.setProperty("--hx", `${(curX * 100).toFixed(2)}%`);
          heroCursorGlow.style.setProperty("--hy", `${(curY * 100).toFixed(2)}%`);
          heroCursorGlow.style.opacity = heroHover ? "1" : "0.52";
        }
        if (heroPortrait) {
          const dx = (curX - 0.5) * -16;
          const dy = (curY - 0.5) * -11;
          heroPortrait.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
        }
        if (heroMesh) {
          const mx = (curX - 0.5) * 18;
          const my = (curY - 0.5) * 14;
          heroMesh.style.transform = `translate3d(${mx.toFixed(2)}px, ${my.toFixed(2)}px, 0)`;
        }
        requestAnimationFrame(tickHero);
      };
      requestAnimationFrame(tickHero);
    }

    // Interactive 3D Project Atom centered on "ANUJ" with all 14 project branches
    initExperienceAtom();

    // B. Card surface pointer spotlight & subtle 3D tilt on project stages
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest("[data-spotlight]");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--spot-x", `${x.toFixed(1)}px`);
      card.style.setProperty("--spot-y", `${y.toFixed(1)}px`);

      if (!REDUCED_MOTION && card.hasAttribute("data-tilt")) {
        const nx = (x / rect.width - 0.5) * 2;
        const ny = (y / rect.height - 0.5) * 2;
        card.style.setProperty("--tilt-x", `${(-ny * 2.6).toFixed(2)}deg`);
        card.style.setProperty("--tilt-y", `${(nx * 3.0).toFixed(2)}deg`);
      }
    });

    document.addEventListener(
      "pointerout",
      (e) => {
        const card = e.target.closest("[data-tilt]");
        if (card && !card.contains(e.relatedTarget)) {
          card.style.setProperty("--tilt-x", "0deg");
          card.style.setProperty("--tilt-y", "0deg");
        }
      },
      true
    );

    // Track visibility of #principles bento section so RAF loops stay ultra-efficient
    let bentoInView = true;
    const principlesSec = $("#principles");
    if (principlesSec && "IntersectionObserver" in window) {
      const bentoIo = new IntersectionObserver(
        (entries) => {
          bentoInView = entries[0].isIntersecting;
        },
        { rootMargin: "160px 0px" }
      );
      bentoIo.observe(principlesSec);
    }

    // C. BENTO 1: Code-Beam — hover tracks laser & ray to tile, click runs emerald verification cascade!
    const beamCard = $('.bento-card[data-visual="code-beam"]');
    if (beamCard) {
      const sparksLayer = $("#beam-sparks", beamCard);
      const laserOrb = $("#laser-orb", beamCard);
      const laserOrbHalo = $("#laser-orb-halo", beamCard);
      const laserBurstRing = $("#laser-burst-ring", beamCard);
      const targetRay = $("#beam-target-ray", beamCard);
      const beamMist = $("#beam-mist-aura", beamCard);
      const statusText = $("#beam-status-text", beamCard);
      const statusRect = $("#beam-status-rect", beamCard);
      const codeCardGroup = $("#beam-code-card", beamCard);
      const nodeEls = $$(".beam-node", beamCard);

      const sparks = [];
      for (let i = 0; i < 18; i++) {
        const c = document.createElementNS(SVG_NS, "circle");
        c.setAttribute("fill", i % 3 === 0 ? "#ffb499" : "#ff7856");
        sparksLayer.appendChild(c);
        sparks.push({
          el: c,
          phase: i / 18,
          speed: 0.26 + (i % 5) * 0.06,
          yOff: ((i * 37) % 74) - 37,
          amp: 4 + (i % 4) * 3,
          r: 1.05 + (i % 3) * 0.45
        });
      }

      let pointerActive = false;
      let pointerY = 105;
      let hoveredNode = -1;
      let verifyStart = -10; // timestamp (s) of click verification cascade

      beamCard.addEventListener("pointermove", (e) => {
        const svg = $(".bento-svg", beamCard);
        if (!svg) return;
        const rect = svg.getBoundingClientRect();
        pointerY = Math.max(28, Math.min(182, ((e.clientY - rect.top) / rect.height) * 210));
        pointerActive = true;
      });
      beamCard.addEventListener("pointerleave", () => {
        pointerActive = false;
        hoveredNode = -1;
        if (performance.now() * 0.001 - verifyStart > 2.4 && statusText) {
          statusText.textContent = "CLICK TO RUN CHECKS";
          statusText.setAttribute("fill", "#ffc4b3");
          statusRect?.setAttribute("stroke", "rgba(255,138,102,0.34)");
        }
      });

      nodeEls.forEach((n, idx) => {
        n.style.cursor = "pointer";
        n.addEventListener("pointerenter", () => {
          hoveredNode = idx;
          if (statusText) {
            statusText.textContent = n.dataset.nodeCheck || `${n.dataset.nodeLabel} · VERIFIED`;
            statusText.setAttribute("fill", "#ffe1d6");
            statusRect?.setAttribute("stroke", "rgba(255,138,102,0.72)");
          }
        });
        n.addEventListener("pointerleave", () => {
          if (hoveredNode === idx) hoveredNode = -1;
        });
      });

      const triggerBeamVerify = (clickedIdx = -1) => {
        verifyStart = performance.now() * 0.001;
        if (statusText) {
          statusText.textContent =
            clickedIdx >= 0
              ? `✓ ${nodeEls[clickedIdx].dataset.nodeCheck}`
              : "✓ ALL 7 CHECKS PASSED";
          statusText.setAttribute("fill", "#86efac");
          statusRect?.setAttribute("stroke", "rgba(74,222,128,0.68)");
        }
        if (codeCardGroup) {
          codeCardGroup.classList.add("is-firing");
          setTimeout(() => codeCardGroup.classList.remove("is-firing"), 420);
        }
      };

      beamCard.addEventListener("click", (e) => {
        const node = e.target.closest(".beam-node");
        const idx = node ? Number(node.dataset.nodeIdx) : -1;
        triggerBeamVerify(idx);
      });

      const renderBeamFrame = (t) => {
        const verifyAge = t - verifyStart;
        const isVerifying = verifyAge >= 0 && verifyAge < 2.2;

        const scanY = pointerActive ? pointerY : 105 + Math.sin(t * 1.45) * 62;
        if (laserOrb) {
          laserOrb.setAttribute("cy", scanY.toFixed(1));
          laserOrb.setAttribute("fill", isVerifying ? "#86efac" : "#ffccb8");
        }
        if (laserOrbHalo) {
          laserOrbHalo.setAttribute("cy", scanY.toFixed(1));
          laserOrbHalo.setAttribute("fill", isVerifying ? "#34d399" : "#ff6f4c");
          laserOrbHalo.setAttribute("r", ((isVerifying ? 20 : 13) + Math.sin(t * 5) * 3).toFixed(1));
        }
        if (beamMist) {
          beamMist.setAttribute("cy", (105 + (scanY - 105) * 0.35).toFixed(1));
        }

        // Click shockwave ring at laser beam
        if (laserBurstRing) {
          if (verifyAge >= 0 && verifyAge < 0.75) {
            const p = verifyAge / 0.75;
            laserBurstRing.setAttribute("cy", scanY.toFixed(1));
            laserBurstRing.setAttribute("r", (8 + p * 54).toFixed(1));
            laserBurstRing.setAttribute("opacity", ((1 - p) * 0.9).toFixed(2));
          } else {
            laserBurstRing.setAttribute("opacity", "0");
          }
        }

        // Energy ray to hovered node
        if (targetRay) {
          if (hoveredNode >= 0) {
            const target = nodeEls[hoveredNode];
            targetRay.setAttribute("y1", scanY.toFixed(1));
            targetRay.setAttribute("x2", target.dataset.cx);
            targetRay.setAttribute("y2", target.dataset.cy);
            targetRay.setAttribute("stroke-dashoffset", (-t * 42).toFixed(1));
            targetRay.setAttribute("opacity", "0.9");
          } else {
            targetRay.setAttribute("opacity", "0");
          }
        }

        const speedBoost = isVerifying ? 2.4 : pointerActive ? 1.6 : 1.0;
        sparks.forEach((sp, idx) => {
          const p = (sp.phase + t * sp.speed * speedBoost) % 1;
          const x = 166 + p * (isVerifying ? 140 : 86);
          const y =
            scanY * 0.45 +
            105 * 0.55 +
            sp.yOff * (0.55 + p * 0.75) +
            Math.sin(p * Math.PI * 2 + t * 2.2) * sp.amp;
          const alpha = Math.sin(p * Math.PI) * 0.94;
          sp.el.setAttribute("cx", x.toFixed(1));
          sp.el.setAttribute("cy", y.toFixed(1));
          sp.el.setAttribute("r", (sp.r * (0.75 + 0.55 * Math.sin(p * Math.PI))).toFixed(2));
          sp.el.setAttribute("fill", isVerifying && idx % 2 === 0 ? "#6ee7b7" : idx % 3 === 0 ? "#ffb499" : "#ff7856");
          sp.el.setAttribute("opacity", alpha.toFixed(2));
        });

        const activeSeq = Math.floor(t * 1.65) % nodeEls.length;
        nodeEls.forEach((n, idx) => {
          const cascadeOn = isVerifying && verifyAge >= idx * 0.08 && verifyAge < 1.9;
          n.classList.toggle("is-verified", cascadeOn);
          const isLit =
            !cascadeOn &&
            (hoveredNode >= 0 ? idx === hoveredNode : idx === activeSeq || idx === (activeSeq + 3) % nodeEls.length);
          n.classList.toggle("is-lit", isLit);
        });

        if (verifyAge >= 2.2 && verifyAge < 2.35 && hoveredNode < 0 && statusText) {
          statusText.textContent = "CLICK TO RUN CHECKS";
          statusText.setAttribute("fill", "#ffc4b3");
          statusRect?.setAttribute("stroke", "rgba(255,138,102,0.34)");
        }
      };

      renderBeamFrame(0.6);
      if (!REDUCED_MOTION) {
        const loopBeam = (now) => {
          if (bentoInView) renderBeamFrame(now * 0.001);
          requestAnimationFrame(loopBeam);
        };
        requestAnimationFrame(loopBeam);
      }
    }

    // D. BENTO 2: Live Dual Harmonic Wave — hover scrubs reticle, click plucks harmonic shockwave & cycles metric!
    const waveCard = $('.bento-card[data-visual="wave"]');
    if (waveCard) {
      const pathA = $("#wave-path-a", waveCard);
      const pathB = $("#wave-path-b", waveCard);
      const areaPath = $("#wave-area-path", waveCard);
      const guide = $("#wave-guide", waveCard);
      const dot = $("#wave-dot", waveCard);
      const glow = $("#wave-glow", waveCard);
      const ring = $("#wave-ring", waveCard);
      const shock = $("#wave-shock", waveCard);
      const readout = $("#wave-readout", waveCard);
      const readoutText = $("#wave-readout-text", waveCard);

      const METRIC_MODES = [
        (fy) => `p99 · ${Math.max(6, Math.round(14 - (62 - fy) * 0.18))}ms`,
        () => "60fps · 0 jank",
        (fy) => `edge · ${(0.3 + Math.abs(62 - fy) * 0.012).toFixed(2)}ms`,
        () => "99.98% · SLA"
      ];

      let metricIdx = 0;
      let scrubActive = false;
      let targetScrubX = 305;
      let curScrubX = 305;
      let pulseTime = -10;
      let pulseX = 305;

      const svgCoordsX = (e) => {
        const svg = $(".bento-svg", waveCard);
        if (!svg) return 305;
        const rect = svg.getBoundingClientRect();
        return Math.max(46, Math.min(414, ((e.clientX - rect.left) / rect.width) * 460));
      };

      waveCard.addEventListener("pointermove", (e) => {
        targetScrubX = svgCoordsX(e);
        scrubActive = true;
      });
      waveCard.addEventListener("pointerleave", () => {
        scrubActive = false;
      });
      waveCard.addEventListener("click", (e) => {
        pulseX = svgCoordsX(e);
        targetScrubX = pulseX;
        pulseTime = performance.now() * 0.001;
        metricIdx = (metricIdx + 1) % METRIC_MODES.length;
      });

      const evalWaveA = (x, t, ampBoost, pAge) => {
        const u = x / 460;
        const env = Math.sin(u * Math.PI);
        let y =
          62 +
          Math.sin(u * Math.PI * 4.4 - t * 2.2) * (22 + ampBoost * 8) * (0.45 + 0.55 * env) +
          Math.cos(u * Math.PI * 8.2 + t * 1.1) * 5.5 * env;
        if (pAge >= 0 && pAge < 1.35) {
          const decay = Math.exp(-pAge * 2.6);
          const dist = Math.abs(x - pulseX);
          const front = pAge * 360;
          const wavePacket = Math.exp(-((dist - front) ** 2) / 2800);
          y += Math.sin((dist - front) * 0.085) * 26 * decay * wavePacket * env;
        }
        return y;
      };

      const evalWaveB = (x, t, pAge) => {
        const u = x / 460;
        const env = Math.sin(u * Math.PI);
        let y =
          62 +
          Math.sin(u * Math.PI * 3.6 + t * 1.65 + 1.2) * 20 * (0.4 + 0.6 * env) +
          Math.sin(u * Math.PI * 7.0 - t * 1.3) * 4 * env;
        if (pAge >= 0 && pAge < 1.35) {
          const decay = Math.exp(-pAge * 2.8);
          const dist = Math.abs(x - pulseX);
          const front = pAge * 310;
          y -= Math.cos((dist - front) * 0.07) * 18 * decay * Math.exp(-((dist - front) ** 2) / 3400) * env;
        }
        return y;
      };

      const renderWaveFrame = (t) => {
        const pAge = t - pulseTime;
        const autoX = 240 + Math.sin(t * 0.72) * 118;
        const goalX = scrubActive || (pAge >= 0 && pAge < 1.2) ? targetScrubX : autoX;
        curScrubX += (goalX - curScrubX) * 0.16;

        let dA = "";
        let dB = "";
        const steps = 54;
        for (let i = 0; i <= steps; i++) {
          const x = 10 + (440 * i) / steps;
          const dist = Math.abs(x - curScrubX);
          const ampBoost = scrubActive ? Math.exp(-(dist * dist) / 3600) : 0.25;
          const yA = evalWaveA(x, t, ampBoost, pAge);
          const yB = evalWaveB(x, t, pAge);
          dA += (i === 0 ? "M" : " L") + `${x.toFixed(1)} ${yA.toFixed(1)}`;
          dB += (i === 0 ? "M" : " L") + `${x.toFixed(1)} ${yB.toFixed(1)}`;
        }
        pathA.setAttribute("d", dA);
        pathB.setAttribute("d", dB);
        areaPath.setAttribute("d", `${dA} L450 124 L10 124 Z`);

        const fx = curScrubX;
        const fy = evalWaveA(fx, t, scrubActive ? 1 : 0.25, pAge);
        guide.setAttribute("x1", fx.toFixed(1));
        guide.setAttribute("x2", fx.toFixed(1));
        dot.setAttribute("cx", fx.toFixed(1));
        dot.setAttribute("cy", fy.toFixed(1));
        glow.setAttribute("cx", fx.toFixed(1));
        glow.setAttribute("cy", fy.toFixed(1));
        ring.setAttribute("cx", fx.toFixed(1));
        ring.setAttribute("cy", fy.toFixed(1));
        const ringR = 8 + ((t * 15) % 16);
        ring.setAttribute("r", ringR.toFixed(1));
        ring.setAttribute("opacity", Math.max(0, 0.58 * (1 - (ringR - 8) / 16)).toFixed(2));

        // Click shockwave ring
        if (shock) {
          if (pAge >= 0 && pAge < 0.75) {
            const p = pAge / 0.75;
            const sy = evalWaveA(pulseX, t, 1, pAge);
            shock.setAttribute("cx", pulseX.toFixed(1));
            shock.setAttribute("cy", sy.toFixed(1));
            shock.setAttribute("r", (8 + p * 44).toFixed(1));
            shock.setAttribute("opacity", ((1 - p) * 0.92).toFixed(2));
          } else {
            shock.setAttribute("opacity", "0");
          }
        }

        const rx = Math.max(10, Math.min(336, fx - 57));
        readout.setAttribute("transform", `translate(${rx.toFixed(1)}, 8)`);
        readoutText.textContent = METRIC_MODES[metricIdx](fy);
      };

      renderWaveFrame(1.1);
      if (!REDUCED_MOTION) {
        const loopWave = (now) => {
          if (bentoInView) renderWaveFrame(now * 0.001);
          requestAnimationFrame(loopWave);
        };
        requestAnimationFrame(loopWave);
      }
    }

    // E. BENTO 3: Cloud Server Rack Equalizer — hover surges rack, click fires Auto-Scale wave + CPU burst!
    const serversCard = $('.bento-card[data-visual="servers"]');
    if (serversCard) {
      const colEls = $$(".server-col", serversCard);
      const chipIcon = $("#server-chip-icon", serversCard);
      const chipGlow = $("#servers-chip-glow", serversCard);
      const chipBurst = $("#chip-burst-ring", serversCard);
      const statusText = $("#servers-status-text", serversCard);
      const statusRect = $("#servers-status-rect", serversCard);

      let hoverCol = -1;
      let hoverChip = false;
      let surgeTime = -10;
      let surgeOrigin = 3;

      colEls.forEach((col, i) => {
        col.style.cursor = "pointer";
        col.addEventListener("pointerenter", () => {
          hoverCol = i;
          if (statusText) {
            statusText.textContent = `NODE 0${i + 1} · ACTIVE`;
            statusText.setAttribute("fill", "#ffe1d6");
            statusRect?.setAttribute("stroke", "rgba(255,138,102,0.72)");
          }
        });
        col.addEventListener("pointerleave", () => {
          if (hoverCol === i) hoverCol = -1;
        });
      });

      if (chipIcon) {
        chipIcon.style.cursor = "pointer";
        chipIcon.addEventListener("pointerenter", () => {
          hoverChip = true;
          if (statusText) {
            statusText.textContent = "CPU CLUSTER · 7 NODES";
            statusText.setAttribute("fill", "#ffe1d6");
          }
        });
        chipIcon.addEventListener("pointerleave", () => {
          hoverChip = false;
        });
      }

      serversCard.addEventListener("pointerleave", () => {
        hoverCol = -1;
        hoverChip = false;
        if (performance.now() * 0.001 - surgeTime > 1.8 && statusText) {
          statusText.textContent = "CLICK TO AUTO-SCALE";
          statusText.setAttribute("fill", "#ffc4b3");
          statusRect?.setAttribute("stroke", "rgba(255,138,102,0.34)");
        }
      });

      serversCard.addEventListener("click", (e) => {
        const col = e.target.closest(".server-col");
        surgeOrigin = col ? Number(col.dataset.col) : 3;
        surgeTime = performance.now() * 0.001;
        if (statusText) {
          statusText.textContent = "⚡ AUTO-SCALED · 7 NODES";
          statusText.setAttribute("fill", "#86efac");
          statusRect?.setAttribute("stroke", "rgba(74,222,128,0.68)");
        }
      });

      const colCenters = [83, 131, 179, 230, 281, 329, 377];
      const renderServers = (t) => {
        const sAge = t - surgeTime;
        const isSurging = sAge >= 0 && sAge < 1.8;

        colEls.forEach((col, i) => {
          const fill = $(".server-col-fill", col);
          const cap = $(".server-col-cap", col);
          const pkt = $(".server-packet", col);
          const bg = $(".server-col-bg", col);
          const isHov = hoverCol === i || hoverChip;

          const wave = 0.5 + 0.5 * Math.sin(t * 2.1 + i * 0.85) * Math.cos(t * 0.7 - i * 0.4);
          let surgeBoost = 0;
          if (isSurging) {
            const dist = Math.abs(i - surgeOrigin);
            const localAge = sAge - dist * 0.09;
            if (localAge > 0 && localAge < 1.1) {
              surgeBoost = Math.sin((localAge / 1.1) * Math.PI) * 34;
            }
          }

          const baseH = Math.min(76, (isHov ? 66 : 24 + wave * 36) + surgeBoost);
          const topY = 124 - baseH;
          fill.setAttribute("y", topY.toFixed(1));
          fill.setAttribute("height", baseH.toFixed(1));
          cap.setAttribute("y", (topY - 2.2).toFixed(1));
          cap.setAttribute("fill", surgeBoost > 10 ? "#6ee7b7" : "#ff8463");
          cap.setAttribute("opacity", isHov || surgeBoost > 6 ? "1" : (0.48 + wave * 0.5).toFixed(2));
          bg.setAttribute("stroke", isHov || surgeBoost > 8 ? "rgba(255,140,104,0.45)" : "rgba(255,255,255,0.07)");

          const speed = isSurging ? 1.7 : isHov ? 1.25 : 0.52;
          const p = (t * speed + i * 0.19) % 1;
          const py = topY - p * (topY - 38);
          pkt.setAttribute("cy", py.toFixed(1));
          pkt.setAttribute("fill", isSurging ? "#86efac" : "#ffad94");
          pkt.setAttribute("opacity", (Math.sin(p * Math.PI) * (isHov || isSurging ? 1 : 0.72)).toFixed(2));
          pkt.setAttribute("r", (isHov || isSurging ? 3.2 : 2.1).toFixed(1));
        });

        if (chipBurst) {
          if (sAge >= 0 && sAge < 0.8) {
            const p = sAge / 0.8;
            chipBurst.setAttribute("r", (22 + p * 54).toFixed(1));
            chipBurst.setAttribute("stroke", "#86efac");
            chipBurst.setAttribute("opacity", ((1 - p) * 0.92).toFixed(2));
          } else {
            chipBurst.setAttribute("opacity", "0");
          }
        }

        if (chipGlow) {
          const targetCx = hoverCol >= 0 ? 230 + (colCenters[hoverCol] - 230) * 0.42 : 230 + Math.sin(t * 0.9) * 18;
          chipGlow.setAttribute("cx", targetCx.toFixed(1));
        }

        if (sAge >= 1.8 && sAge < 1.95 && hoverCol < 0 && !hoverChip && statusText) {
          statusText.textContent = "CLICK TO AUTO-SCALE";
          statusText.setAttribute("fill", "#ffc4b3");
          statusRect?.setAttribute("stroke", "rgba(255,138,102,0.34)");
        }
      };

      renderServers(0.5);
      if (!REDUCED_MOTION) {
        const loopServers = (now) => {
          if (bentoInView) renderServers(now * 0.001);
          requestAnimationFrame(loopServers);
        };
        requestAnimationFrame(loopServers);
      }
    }

    // F. BENTO 4: Real 3D Rotating Globe — zooms in smoothly on hover & click + steers spin + 3D click pings!
    const globeCard = $('.bento-card[data-visual="globe"]');
    if (globeCard) {
      const cameraGroup = $("#globe-camera", globeCard);
      const dotsLayer = $("#globe-dots-layer", globeCard);
      const pingsLayer = $("#globe-pings-layer", globeCard);
      const orbitPath = $("#globe-orbit-path", globeCard);
      const satDot = $("#globe-sat-dot", globeCard);
      const satHalo = $("#globe-sat-halo", globeCard);
      const statusText = $("#globe-status-text", globeCard);

      const cx = 240, cy = 228, R = 175;
      const points = [];
      for (let lat = -52; lat <= 80; lat += 7.5) {
        const phi = (lat * Math.PI) / 180;
        const cosPhi = Math.cos(phi);
        const sinPhi = Math.sin(phi);
        const count = Math.max(10, Math.round(cosPhi * 44));
        for (let i = 0; i < count; i++) {
          const lon = (i / count) * Math.PI * 2;
          const cont =
            Math.sin(lat * 0.11 + lon * 2.0) * Math.cos(lat * 0.07 - lon * 1.5) +
            0.35 * Math.sin(lat * 0.22 - lon * 3.0);
          const isLand = cont > -0.05;
          const el = document.createElementNS(SVG_NS, "circle");
          el.setAttribute("fill", isLand ? "#e86844" : "#b8492e");
          dotsLayer.appendChild(el);
          points.push({ cosPhi, sinPhi, lon, isLand, el });
        }
      }

      // Active signal ping beacons (including user-pinned click beacons!)
      const pings = [];
      const addPing = (lat, lon, phase, color = "#ff9170") => {
        const c = document.createElementNS(SVG_NS, "circle");
        c.setAttribute("fill", "none");
        c.setAttribute("stroke", color);
        c.setAttribute("stroke-width", "1.45");
        pingsLayer.appendChild(c);
        pings.push({ el: c, lat, lon, phase });
        if (pings.length > 7) {
          const old = pings.shift();
          old.el.remove();
        }
      };
      addPing(22, 0.2, 0.0);
      addPing(44, 2.2, 0.33);
      addPing(58, 4.3, 0.66);

      // Dual click shockwave rings
      const shockOuter = document.createElementNS(SVG_NS, "circle");
      shockOuter.setAttribute("fill", "none");
      shockOuter.setAttribute("stroke", "#ffd2c2");
      shockOuter.setAttribute("stroke-width", "1.8");
      shockOuter.setAttribute("opacity", "0");
      pingsLayer.appendChild(shockOuter);

      const shockInner = document.createElementNS(SVG_NS, "circle");
      shockInner.setAttribute("fill", "none");
      shockInner.setAttribute("stroke", "#ff7a52");
      shockInner.setAttribute("stroke-width", "1.4");
      shockInner.setAttribute("opacity", "0");
      pingsLayer.appendChild(shockInner);

      let shock = null;
      let rotLon = 0;
      let rotVel = 0.26;
      let targetVel = 0.26;
      let tiltX = 0.14;
      let targetTiltX = 0.14;
      let hoverSvg = null;
      let spinImpulse = 0;
      let pingCounter = 3;

      // Interactive 3D camera zoom & pan focus state
      let zoom = 1.0;
      let targetZoom = 1.0;
      let clickZoomBoost = 0;
      let panX = 0, panY = 0, targetPanX = 0, targetPanY = 0;
      let statusHoldUntil = 0;

      const toGlobeSvg = (e) => {
        const svg = $(".bento-svg", globeCard);
        if (!svg) return null;
        const rect = svg.getBoundingClientRect();
        const rawX = ((e.clientX - rect.left) / rect.width) * 480;
        const rawY = ((e.clientY - rect.top) / rect.height) * 245;
        // Convert viewport SVG coords into zoomed camera-local globe coords
        return {
          x: (rawX - cx - panX) / zoom + cx,
          y: (rawY - cy - panY) / zoom + cy,
          rawX,
          rawY
        };
      };

      globeCard.addEventListener("pointerenter", () => {
        targetZoom = 1.24;
        if (performance.now() > statusHoldUntil && statusText) {
          statusText.textContent = "ZOOM 1.2× · CLICK PING";
          statusText.setAttribute("fill", "#ffe1d6");
        }
      });

      globeCard.addEventListener("pointermove", (e) => {
        const rect = globeCard.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        targetVel = 0.26 + nx * 1.65;
        targetTiltX = 0.14 - ny * 0.42;
        targetZoom = 1.24;
        targetPanX = -nx * 36;
        targetPanY = -ny * 22 + 12;
        hoverSvg = toGlobeSvg(e);
      });

      globeCard.addEventListener("pointerleave", () => {
        targetVel = 0.26;
        targetTiltX = 0.14;
        targetZoom = 1.0;
        targetPanX = 0;
        targetPanY = 0;
        hoverSvg = null;
        if (performance.now() > statusHoldUntil && statusText) {
          statusText.textContent = "HOVER ZOOM · CLICK PING";
          statusText.setAttribute("fill", "#ffc4b3");
        }
      });

      globeCard.addEventListener("click", (e) => {
        const pt = toGlobeSvg(e);
        if (!pt) return;
        shock = { x: pt.x, y: pt.y, age: 0 };
        spinImpulse = (pt.x >= cx ? 1 : -1) * 1.45;
        // Surge zoom in to ~1.44x centered toward the clicked coordinates!
        clickZoomBoost = 0.24;
        targetPanX = Math.max(-52, Math.min(52, (cx - pt.x) * 0.28));
        targetPanY = Math.max(-18, Math.min(34, (cy - pt.y) * 0.22));
        const nx = Math.max(-0.92, Math.min(0.92, (pt.x - cx) / R));
        const ny = Math.max(-0.4, Math.min(0.92, (cy - pt.y) / R));
        const latDeg = (Math.asin(ny) * 180) / Math.PI;
        const lonRad = Math.asin(nx / Math.max(0.25, Math.cos((latDeg * Math.PI) / 180))) - rotLon;
        addPing(latDeg, lonRad, 0, "#86efac");
        pingCounter++;
        statusHoldUntil = performance.now() + 1800;
        if (statusText) {
          statusText.textContent = `ZOOM 1.4× · SIGNAL #${pingCounter}`;
          statusText.setAttribute("fill", "#86efac");
          setTimeout(() => {
            if (statusText && performance.now() >= statusHoldUntil - 50) {
              statusText.textContent = hoverSvg ? "ZOOM 1.2× · CLICK PING" : "HOVER ZOOM · CLICK PING";
              statusText.setAttribute("fill", hoverSvg ? "#ffe1d6" : "#ffc4b3");
            }
          }, 1820);
        }
      });

      const orbitLen = orbitPath ? orbitPath.getTotalLength() : 420;
      let lastTs = performance.now();

      const renderGlobeFrame = (now) => {
        const dt = Math.min(0.05, (now - lastTs) * 0.001);
        lastTs = now;
        const t = now * 0.001;

        spinImpulse *= Math.pow(0.08, dt);
        clickZoomBoost *= Math.pow(0.22, dt);
        rotVel += (targetVel + spinImpulse - rotVel) * 0.09;
        tiltX += (targetTiltX - tiltX) * 0.09;
        rotLon += rotVel * dt;

        // Smooth camera zoom & focus pan interpolation
        const desiredZoom = targetZoom + clickZoomBoost;
        zoom += (desiredZoom - zoom) * 0.12;
        panX += (targetPanX - panX) * 0.11;
        panY += (targetPanY - panY) * 0.11;
        if (cameraGroup) {
          cameraGroup.setAttribute(
            "transform",
            `translate(${(cx + panX).toFixed(2)} ${(cy + panY).toFixed(2)}) scale(${zoom.toFixed(4)}) translate(${-cx} ${-cy})`
          );
        }

        const cosTilt = Math.cos(tiltX);
        const sinTilt = Math.sin(tiltX);

        for (let i = 0; i < points.length; i++) {
          const p = points[i];
          const a = p.lon + rotLon;
          const x0 = p.cosPhi * Math.sin(a);
          const y0 = p.sinPhi;
          const z0 = p.cosPhi * Math.cos(a);

          const y1 = y0 * cosTilt - z0 * sinTilt;
          const z1 = y0 * sinTilt + z0 * cosTilt;

          const sx = cx + x0 * R;
          const sy = cy - y1 * R;

          if (z1 > -0.04 && sy > 18 && sy < 252) {
            const depth = Math.max(0, Math.min(1, (z1 + 0.04) / 1.04));
            let boost = 0;
            if (hoverSvg) {
              const d2 = (sx - hoverSvg.x) ** 2 + (sy - hoverSvg.y) ** 2;
              if (d2 < 3600) boost = 1 - Math.sqrt(d2) / 60;
            }
            const alpha = Math.min(1, (p.isLand ? 0.9 : 0.25) * (0.2 + 0.8 * depth) + boost * 0.72);
            const rad = (p.isLand ? 2.2 : 1.3) * (0.74 + 0.36 * depth) + boost * 1.45;
            p.el.setAttribute("cx", sx.toFixed(1));
            p.el.setAttribute("cy", sy.toFixed(1));
            p.el.setAttribute("r", rad.toFixed(2));
            p.el.setAttribute("fill", boost > 0.35 ? "#ffd4c2" : p.isLand ? "#e86844" : "#b8492e");
            p.el.setAttribute("opacity", alpha.toFixed(2));
          } else {
            p.el.setAttribute("opacity", "0");
          }
        }

        // Active ping beacons riding the rotating sphere
        pings.forEach((pg) => {
          const phi = (pg.lat * Math.PI) / 180;
          const a = pg.lon + rotLon;
          const x0 = Math.cos(phi) * Math.sin(a);
          const y0 = Math.sin(phi);
          const z0 = Math.cos(phi) * Math.cos(a);
          const y1 = y0 * cosTilt - z0 * sinTilt;
          const z1 = y0 * sinTilt + z0 * cosTilt;
          const sx = cx + x0 * R;
          const sy = cy - y1 * R;
          const cycle = (t * 0.45 + pg.phase) % 1;
          if (z1 > 0.16 && sy > 24 && sy < 248) {
            pg.el.setAttribute("cx", sx.toFixed(1));
            pg.el.setAttribute("cy", sy.toFixed(1));
            pg.el.setAttribute("r", (3 + cycle * 17).toFixed(1));
            pg.el.setAttribute("opacity", ((1 - cycle) * 0.86 * z1).toFixed(2));
          } else {
            pg.el.setAttribute("opacity", "0");
          }
        });

        // Satellite gliding along orbital arc (accelerates on hover/click!)
        if (orbitPath && satDot && satHalo) {
          const satSpeed = hoverSvg ? 0.24 : 0.14;
          const prog = (t * satSpeed) % 1;
          const pt = orbitPath.getPointAtLength(prog * orbitLen);
          satDot.setAttribute("cx", pt.x.toFixed(1));
          satDot.setAttribute("cy", pt.y.toFixed(1));
          satHalo.setAttribute("cx", pt.x.toFixed(1));
          satHalo.setAttribute("cy", pt.y.toFixed(1));
          satHalo.setAttribute("r", hoverSvg ? "12" : "9");
          orbitPath.setAttribute("stroke-dashoffset", (-t * (hoverSvg ? 28 : 16)).toFixed(1));
        }

        // Click dual shockwave
        if (shock) {
          shock.age += dt;
          const p = shock.age / 0.8;
          if (p >= 1) {
            shockOuter.setAttribute("opacity", "0");
            shockInner.setAttribute("opacity", "0");
            shock = null;
          } else {
            shockOuter.setAttribute("cx", shock.x.toFixed(1));
            shockOuter.setAttribute("cy", shock.y.toFixed(1));
            shockOuter.setAttribute("r", (6 + p * 54).toFixed(1));
            shockOuter.setAttribute("opacity", ((1 - p) * 0.92).toFixed(2));
            shockInner.setAttribute("cx", shock.x.toFixed(1));
            shockInner.setAttribute("cy", shock.y.toFixed(1));
            shockInner.setAttribute("r", (3 + p * 30).toFixed(1));
            shockInner.setAttribute("opacity", ((1 - p) * 0.72).toFixed(2));
          }
        }
      };

      renderGlobeFrame(performance.now());
      if (!REDUCED_MOTION) {
        const loopGlobe = (now) => {
          if (bentoInView) renderGlobeFrame(now);
          else lastTs = now;
          requestAnimationFrame(loopGlobe);
        };
        requestAnimationFrame(loopGlobe);
      }
    }
  }

  /* ========================================================================
     5B. INTERACTIVE 3D PROJECT ATOM ("ANUJ" NUCLEUS + ALL 14 PROJECT BRANCHES)
     ======================================================================== */
  function initExperienceAtom() {
    const card = $("#experience-atom-card");
    const canvas = $("#experience-atom-canvas");
    if (!card || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const statusEl = $("#exp-atom-status");
    const countEl = $("#exp-atom-count");
    const srListEl = $("#exp-atom-sr-list");

    const SHORT_LABELS = {
      "b2b-wholesale-portal": "B2B Wholesale Portal",
      "autonomous-hotel-ops": "Hotel Ops Engine",
      "unified-content-vault": "Content Vault GraphQL",
      "internal-content-workflow": "Content Workflow Hub",
      "colour-calibrator-mcp": "Colour Calibrator MCP",
      "local-ai-photo-studio-mps": "Local AI Photo Studio",
      "clipsort-ai-video-studio": "ClipSort AI Studio",
      "multilingual-neural-video-dubbing": "9-Lang Neural Dubbing",
      "hitl-ai-auto-reply-bot": "HITL Auto-Reply Bot",
      "daily-erp-kpi-etl": "ERP KPI ETL Pipeline",
      "multi-agent-marketing-intel": "Multi-Agent Growth OS",
      "autonomous-social-content-agent": "Social Content Agent",
      "procedural-motion-graphics-toolkit": "Motion Graphics Kit",
      "spectracraft-color-studio": "SpectraCraft Studio"
    };

    const makeBasis = (rollDeg, pitchDeg, yawDeg) => {
      const r = (rollDeg * Math.PI) / 180;
      const p = (pitchDeg * Math.PI) / 180;
      const y = (yawDeg * Math.PI) / 180;
      const cr = Math.cos(r), sr = Math.sin(r);
      const cp = Math.cos(p), sp = Math.sin(p);
      const cy = Math.cos(y), sy = Math.sin(y);
      const rot = (vx, vy, vz) => {
        const x1 = vx * cr - vy * sr;
        const y1 = vx * sr + vy * cr;
        const y2 = y1 * cp - vz * sp;
        const z2 = y1 * sp + vz * cp;
        return {
          x: x1 * cy + z2 * sy,
          y: y2,
          z: -x1 * sy + z2 * cy
        };
      };
      return { u: rot(1, 0, 0), v: rot(0, 1, 0) };
    };

    // 4 tilted 3D atomic orbital shells grouping all 14 portfolio systems cleanly
    const shells = [
      {
        key: "flagship",
        label: "FLAGSHIP",
        rx: 1.0,
        ry: 0.56,
        speed: 0.14,
        color: "#ff7a52",
        glow: "rgba(255, 122, 82, 0.65)",
        sparkAngle: 0.4,
        sparkSpeed: 1.05,
        ...makeBasis(-22, 20, 8)
      },
      {
        key: "ai",
        label: "AI & MCP",
        rx: 1.06,
        ry: 0.52,
        speed: -0.115,
        color: "#ff9e74",
        glow: "rgba(255, 158, 116, 0.6)",
        sparkAngle: 2.1,
        sparkSpeed: -0.92,
        ...makeBasis(34, -26, -16)
      },
      {
        key: "media",
        label: "MEDIA & CV",
        rx: 1.03,
        ry: 0.5,
        speed: 0.125,
        color: "#ffd1be",
        glow: "rgba(255, 209, 190, 0.58)",
        sparkAngle: 3.9,
        sparkSpeed: 0.88,
        ...makeBasis(84, 24, 28)
      },
      {
        key: "automation",
        label: "OPS & AUTO",
        rx: 0.98,
        ry: 0.52,
        speed: -0.13,
        color: "#f2613b",
        glow: "rgba(242, 97, 59, 0.62)",
        sparkAngle: 5.2,
        sparkSpeed: -1.0,
        ...makeBasis(-72, -24, -30)
      }
    ];

    const grouped = {
      flagship: DATA.featuredProjects.slice(),
      ai: [],
      media: [],
      automation: []
    };

    DATA.moreProjects.forEach((p) => {
      const bucket = grouped[p.category] ? p.category : "automation";
      grouped[bucket].push(p);
    });

    const nodes = [];
    const phaseOffsets = [0.35, 1.05, 0.65, 1.48];
    shells.forEach((shell, sIdx) => {
      const list = grouped[shell.key] || [];
      list.forEach((proj, idx) => {
        const shortName =
          SHORT_LABELS[proj.id] ||
          (proj.title.length > 22 ? `${proj.title.slice(0, 21).trim()}…` : proj.title);
        nodes.push({
          id: proj.id,
          shortName,
          fullTitle: proj.title,
          stackPill: proj.stackPill,
          isFlagship: sIdx === 0,
          shellIdx: sIdx,
          shellLabel: shell.label,
          color: shell.color,
          baseTheta: phaseOffsets[sIdx] + (idx / Math.max(1, list.length)) * Math.PI * 2,
          pulseOffset: (sIdx * 0.27 + idx * 0.19) % 1,
          // Live screen-space state
          sx: 0,
          sy: 0,
          sz: 0,
          depth: 0.5,
          scale: 1,
          lx: 0,
          ly: 0,
          lw: 90,
          lh: 18,
          initLabel: false
        });
      });
    });

    if (countEl) countEl.textContent = `${nodes.length} BRANCHES`;
    if (srListEl) {
      srListEl.innerHTML = nodes
        .map(
          (n) =>
            `<li><button type="button" data-project-id="${escapeHtml(n.id)}">${escapeHtml(n.fullTitle)}</button></li>`
        )
        .join("");
    }

    const drawRoundRect = (x, y, w, h, r) => {
      const rad = Math.min(r, w * 0.5, h * 0.5);
      ctx.beginPath();
      if (typeof ctx.roundRect === "function") {
        ctx.roundRect(x, y, w, h, rad);
      } else {
        ctx.moveTo(x + rad, y);
        ctx.lineTo(x + w - rad, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
        ctx.lineTo(x + w, y + h - rad);
        ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
        ctx.lineTo(x + rad, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
        ctx.lineTo(x, y + rad);
        ctx.quadraticCurveTo(x, y, x + rad, y);
        ctx.closePath();
      }
    };

    let width = 500;
    let height = 530;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    resize();
    if ("ResizeObserver" in window) {
      const ro = new ResizeObserver(() => {
        resize();
        if (REDUCED_MOTION) renderAtom(performance.now(), true);
      });
      ro.observe(card);
    } else {
      window.addEventListener("resize", resize);
    }

    // 3D orbital camera & interaction state
    let camYaw = 0.28;
    let camPitch = -0.14;
    let velYaw = 0;
    let velPitch = 0;
    let orbitTime = 0;
    let hoverNode = null;
    let hoverNucleus = false;
    let pointerPos = null;
    let isDragging = false;
    let dragStart = null;
    let dragMoved = 0;
    let lastPointer = null;
    let corePulseAge = 99;
    let inView = true;

    const defaultStatusHtml = "DRAG TO ORBIT &middot; CLICK ANY PROJECT";

    const updateStatus = () => {
      if (!statusEl) return;
      if (hoverNode) {
        statusEl.classList.add("is-active");
        statusEl.innerHTML = `<span class="atom-status-tag">${escapeHtml(hoverNode.shellLabel)}</span> &middot; <strong>${escapeHtml(hoverNode.fullTitle)}</strong> <span class="atom-status-cta">&middot; Inspect ↗</span>`;
      } else if (hoverNucleus) {
        statusEl.classList.add("is-active");
        statusEl.innerHTML = `<strong>ANUJ SHARMA</strong> &middot; CLICK CORE TO PULSE ${nodes.length} BRANCHES`;
      } else {
        statusEl.classList.remove("is-active");
        statusEl.innerHTML = defaultStatusHtml;
      }
    };

    const getCanvasPoint = (e) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };
    };

    const hitTest = (mx, my) => {
      const cx = width * 0.5;
      const cy = height * 0.505;
      const nucleusR = Math.max(28, Math.min(37, Math.min(width, height) * 0.07));

      // Check project nodes front-to-back first (pill box or electron node)
      const byFront = nodes.slice().sort((a, b) => b.sz - a.sz);
      for (let i = 0; i < byFront.length; i++) {
        const n = byFront[i];
        const inLabel =
          mx >= n.lx - 4 &&
          mx <= n.lx + n.lw + 4 &&
          my >= n.ly - 4 &&
          my <= n.ly + n.lh + 4;
        const distNode = Math.hypot(mx - n.sx, my - n.sy);
        if (inLabel || distNode <= 13) {
          return { type: "node", node: n };
        }
      }

      if (Math.hypot(mx - cx, my - cy) <= nucleusR + 8) {
        return { type: "nucleus", node: null };
      }
      return { type: "empty", node: null };
    };

    canvas.addEventListener("pointerdown", (e) => {
      const pt = getCanvasPoint(e);
      isDragging = true;
      dragStart = pt;
      lastPointer = pt;
      dragMoved = 0;
      canvas.style.cursor = "grabbing";
      if (canvas.setPointerCapture) {
        try {
          canvas.setPointerCapture(e.pointerId);
        } catch {
          // ignore capture failure on synthetic pointers
        }
      }
    });

    canvas.addEventListener("pointermove", (e) => {
      const pt = getCanvasPoint(e);
      pointerPos = pt;

      if (isDragging && lastPointer) {
        const dx = pt.x - lastPointer.x;
        const dy = pt.y - lastPointer.y;
        dragMoved += Math.hypot(dx, dy);
        camYaw += dx * 0.0085;
        camPitch = Math.max(-0.85, Math.min(0.85, camPitch + dy * 0.0075));
        velYaw = dx * 0.0045;
        velPitch = dy * 0.0035;
        lastPointer = pt;
        return;
      }

      const hit = hitTest(pt.x, pt.y);
      const prevNode = hoverNode;
      const prevNuc = hoverNucleus;
      hoverNode = hit.type === "node" ? hit.node : null;
      hoverNucleus = hit.type === "nucleus";
      canvas.style.cursor = hoverNode || hoverNucleus ? "pointer" : "grab";
      if (hoverNode !== prevNode || hoverNucleus !== prevNuc) {
        updateStatus();
      }
    });

    const endDrag = (e) => {
      if (!isDragging) return;
      const pt = getCanvasPoint(e);
      const wasClick = dragMoved < 7;
      isDragging = false;
      dragStart = null;
      lastPointer = null;

      if (wasClick) {
        const hit = hitTest(pt.x, pt.y);
        if (hit.type === "node" && hit.node) {
          openProjectModal(hit.node.id);
        } else {
          corePulseAge = 0;
          velYaw += 0.022;
        }
      }

      const postHit = hitTest(pt.x, pt.y);
      hoverNode = postHit.type === "node" ? postHit.node : null;
      hoverNucleus = postHit.type === "nucleus";
      canvas.style.cursor = hoverNode || hoverNucleus ? "pointer" : "grab";
      updateStatus();
    };

    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", () => {
      isDragging = false;
      dragStart = null;
      lastPointer = null;
      canvas.style.cursor = "grab";
    });

    canvas.addEventListener("pointerleave", () => {
      pointerPos = null;
      if (!isDragging) {
        hoverNode = null;
        hoverNucleus = false;
        canvas.style.cursor = "grab";
        updateStatus();
      }
    });

    if ("IntersectionObserver" in window) {
      const atomIo = new IntersectionObserver(
        (entries) => {
          inView = entries[0].isIntersecting;
        },
        { rootMargin: "160px 0px" }
      );
      atomIo.observe(card);
    }

    const project3D = (px, py, pz, yaw, pitch, cx, cy, baseR) => {
      const cyaw = Math.cos(yaw), syaw = Math.sin(yaw);
      const x1 = px * cyaw + pz * syaw;
      const z1 = -px * syaw + pz * cyaw;
      const cpitch = Math.cos(pitch), spitch = Math.sin(pitch);
      const y2 = py * cpitch - z1 * spitch;
      const z2 = py * spitch + z1 * cpitch;
      const fov = baseR * 3.8;
      const scale = fov / Math.max(baseR * 1.25, fov - z2 * baseR);
      return {
        x: cx + x1 * baseR * scale,
        y: cy + y2 * baseR * scale,
        z: z2,
        scale,
        depth: Math.max(0, Math.min(1, (z2 + 1.15) / 2.3))
      };
    };

    let lastTs = performance.now();

    const renderAtom = (now, forceStatic = false) => {
      const dt = forceStatic ? 0 : Math.min(0.05, Math.max(0, (now - lastTs) * 0.001));
      lastTs = now;
      const t = now * 0.001;

      if (!forceStatic && !REDUCED_MOTION) {
        const hoverSlow = hoverNode ? 0.14 : pointerPos ? 0.55 : 1.0;
        orbitTime += dt * hoverSlow;

        if (!isDragging) {
          camYaw += (0.14 * hoverSlow) * dt + velYaw;
          camPitch = Math.max(-0.85, Math.min(0.85, camPitch + velPitch));
          velYaw *= Math.pow(0.06, dt);
          velPitch *= Math.pow(0.06, dt);
          // Subtle return toward balanced viewing tilt when idle
          const idlePitch = -0.14 + Math.sin(t * 0.35) * 0.07;
          if (!pointerPos && Math.abs(velPitch) < 0.001) {
            camPitch += (idlePitch - camPitch) * Math.min(1, dt * 0.9);
          }
        }
        if (corePulseAge < 1.8) corePulseAge += dt;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.505;
      const minDim = Math.min(width, height);
      const baseR = Math.min(width * 0.365, height * 0.355);
      const nucleusR = Math.max(28, Math.min(37, minDim * 0.07));
      const compact = width < 430;

      // Gentle cursor parallax offset on camera angle
      let viewYaw = camYaw;
      let viewPitch = camPitch;
      if (pointerPos && !isDragging) {
        const nx = (pointerPos.x / width - 0.5) * 2;
        const ny = (pointerPos.y / height - 0.5) * 2;
        viewYaw += nx * 0.12;
        viewPitch = Math.max(-0.88, Math.min(0.88, viewPitch - ny * 0.09));
      }

      // 1. Sample 3D points for all 4 atomic orbital rings
      const RING_SEGS = 84;
      const ringSamples = shells.map((s) => {
        const pts = [];
        for (let i = 0; i <= RING_SEGS; i++) {
          const a = (i / RING_SEGS) * Math.PI * 2;
          const ca = Math.cos(a) * s.rx;
          const sa = Math.sin(a) * s.ry;
          const px = s.u.x * ca + s.v.x * sa;
          const py = s.u.y * ca + s.v.y * sa;
          const pz = s.u.z * ca + s.v.z * sa;
          pts.push(project3D(px, py, pz, viewYaw, viewPitch, cx, cy, baseR));
        }
        return pts;
      });

      // 2. Project all 14 project nodes on their 3D orbital rings
      nodes.forEach((n) => {
        const s = shells[n.shellIdx];
        const theta = n.baseTheta + orbitTime * s.speed;
        const ca = Math.cos(theta) * s.rx;
        const sa = Math.sin(theta) * s.ry;
        const px = s.u.x * ca + s.v.x * sa;
        const py = s.u.y * ca + s.v.y * sa;
        const pz = s.u.z * ca + s.v.z * sa;
        const proj = project3D(px, py, pz, viewYaw, viewPitch, cx, cy, baseR);
        n.sx = proj.x;
        n.sy = proj.y;
        n.sz = proj.z;
        n.depth = proj.depth;
        n.scale = proj.scale;
      });

      // 3. Project swift orbital photon sparks (one per ring)
      const sparks = shells.map((s, idx) => {
        const a = s.sparkAngle + (REDUCED_MOTION ? 0 : t * s.sparkSpeed);
        const ca = Math.cos(a) * s.rx;
        const sa = Math.sin(a) * s.ry;
        const px = s.u.x * ca + s.v.x * sa;
        const py = s.u.y * ca + s.v.y * sa;
        const pz = s.u.z * ca + s.v.z * sa;
        return {
          shellIdx: idx,
          color: s.color,
          ...project3D(px, py, pz, viewYaw, viewPitch, cx, cy, baseR)
        };
      });

      const drawOrbitalHalf = (isFront) => {
        ringSamples.forEach((pts, sIdx) => {
          const s = shells[sIdx];
          const isHighlighted = hoverNode && hoverNode.shellIdx === sIdx;
          for (let i = 0; i < RING_SEGS; i++) {
            const p0 = pts[i];
            const p1 = pts[i + 1];
            const zMid = (p0.z + p1.z) * 0.5;
            if (isFront ? zMid < 0 : zMid >= 0) continue;
            const d = (p0.depth + p1.depth) * 0.5;
            const baseAlpha = isFront ? 0.24 + d * 0.36 : 0.08 + d * 0.14;
            const alpha = isHighlighted ? Math.min(0.92, baseAlpha * 1.85) : baseAlpha;
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.strokeStyle = isHighlighted ? s.color : "rgba(255, 134, 98, 1)";
            ctx.globalAlpha = alpha;
            ctx.lineWidth = (isFront ? 1.15 : 0.85) + (isHighlighted ? 0.65 : 0);
            ctx.stroke();
          }
        });
        ctx.globalAlpha = 1;
      };

      const drawBranchAndNode = (n) => {
        const isHov = hoverNode === n;
        const isSameShell = hoverNode && hoverNode.shellIdx === n.shellIdx;
        const dx = n.sx - cx;
        const dy = n.sy - cy;
        const dist = Math.hypot(dx, dy) || 1;
        const ux = dx / dist;
        const uy = dy / dist;

        // Start branch from rim of central "ANUJ" nucleus
        const startX = cx + ux * (nucleusR * 0.88);
        const startY = cy + uy * (nucleusR * 0.88);
        // Subtle organic 3D curve control point
        const bend = (n.shellIdx % 2 === 0 ? 1 : -1) * Math.min(20, dist * 0.11);
        const ctrlX = (startX + n.sx) * 0.5 - uy * bend;
        const ctrlY = (startY + n.sy) * 0.5 + ux * bend;

        // Branch stroke from central ANUJ nucleus to project electron
        const pulseWave = corePulseAge < 1.4 ? Math.sin(Math.min(1, corePulseAge / 1.4) * Math.PI) : 0;
        const branchAlpha = isHov
          ? 0.95
          : isSameShell
          ? 0.5 + n.depth * 0.25
          : 0.16 + n.depth * 0.32 + pulseWave * 0.35;

        const grad = ctx.createLinearGradient(startX, startY, n.sx, n.sy);
        grad.addColorStop(0, `rgba(255, 134, 98, ${(branchAlpha * 0.88).toFixed(3)})`);
        grad.addColorStop(0.55, isHov ? "rgba(255, 198, 174, 0.95)" : `rgba(235, 112, 78, ${(branchAlpha * 0.72).toFixed(3)})`);
        grad.addColorStop(1, isHov ? "#ffffff" : `rgba(255, 180, 154, ${branchAlpha.toFixed(3)})`);

        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.quadraticCurveTo(ctrlX, ctrlY, n.sx, n.sy);
        ctx.strokeStyle = grad;
        ctx.lineWidth = isHov ? 2.0 : n.isFlagship ? 1.25 : 0.95;
        ctx.stroke();

        // Traveling signal pulse along the branch from ANUJ -> project node
        const prog = corePulseAge < 1.1
          ? Math.min(1, corePulseAge / 0.85)
          : (t * 0.32 + n.pulseOffset) % 1;
        const inv = 1 - prog;
        const bx = inv * inv * startX + 2 * inv * prog * ctrlX + prog * prog * n.sx;
        const by = inv * inv * startY + 2 * inv * prog * ctrlY + prog * prog * n.sy;
        ctx.beginPath();
        ctx.arc(bx, by, isHov ? 2.4 : 1.55, 0, Math.PI * 2);
        ctx.fillStyle = corePulseAge < 1.1 ? "#86efac" : isHov ? "#ffffff" : "#ffbfa6";
        ctx.globalAlpha = Math.sin(prog * Math.PI) * (isHov ? 0.98 : 0.45 + n.depth * 0.45);
        ctx.fill();
        ctx.globalAlpha = 1;

        // Orbiting electron node glow + sphere
        const nodeR = (n.isFlagship ? 4.4 : 3.5) * (0.76 + 0.36 * n.depth) + (isHov ? 2.2 : 0);
        const haloR = nodeR * (isHov ? 3.8 : 2.7);
        const halo = ctx.createRadialGradient(n.sx, n.sy, 0, n.sx, n.sy, haloR);
        halo.addColorStop(0, isHov ? "rgba(255, 224, 210, 0.95)" : `rgba(255, 130, 94, ${(0.42 + n.depth * 0.4).toFixed(2)})`);
        halo.addColorStop(1, "rgba(255, 130, 94, 0)");
        ctx.beginPath();
        ctx.arc(n.sx, n.sy, haloR, 0, Math.PI * 2);
        ctx.fillStyle = halo;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(n.sx, n.sy, nodeR, 0, Math.PI * 2);
        ctx.fillStyle = isHov ? "#ffffff" : n.color;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(n.sx, n.sy, nodeR * 0.45, 0, Math.PI * 2);
        ctx.fillStyle = "#ffffff";
        ctx.globalAlpha = 0.55 + n.depth * 0.45;
        ctx.fill();
        ctx.globalAlpha = 1;
      };

      const drawSpark = (sp) => {
        const sr = 2.1 * (0.7 + 0.4 * sp.depth);
        const sg = ctx.createRadialGradient(sp.x, sp.y, 0, sp.x, sp.y, sr * 4.2);
        sg.addColorStop(0, "rgba(255, 232, 222, 0.92)");
        sg.addColorStop(0.5, "rgba(255, 132, 96, 0.35)");
        sg.addColorStop(1, "rgba(255, 132, 96, 0)");
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sr * 4.2, 0, Math.PI * 2);
        ctx.fillStyle = sg;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sr, 0, Math.PI * 2);
        ctx.fillStyle = "#fff5f0";
        ctx.fill();
      };

      // 4. BACK LAYER (behind central ANUJ nucleus)
      drawOrbitalHalf(false);
      sparks.filter((sp) => sp.z < 0).forEach(drawSpark);
      nodes
        .filter((n) => n.sz < 0)
        .sort((a, b) => a.sz - b.sz)
        .forEach(drawBranchAndNode);

      // 5. CENTRAL 3D ATOM NUCLEUS ("ANUJ")
      const breathe = REDUCED_MOTION ? 0 : Math.sin(t * 2.1) * 2.5;
      const auraR = nucleusR * 2.95 + breathe + (hoverNucleus ? 12 : 0);
      const auraGrad = ctx.createRadialGradient(cx, cy, nucleusR * 0.4, cx, cy, auraR);
      auraGrad.addColorStop(0, "rgba(235, 96, 62, 0.55)");
      auraGrad.addColorStop(0.42, "rgba(168, 44, 28, 0.28)");
      auraGrad.addColorStop(1, "rgba(168, 44, 28, 0)");
      ctx.beginPath();
      ctx.arc(cx, cy, auraR, 0, Math.PI * 2);
      ctx.fillStyle = auraGrad;
      ctx.fill();

      // Inner spinning quantum halo rings tightly hugging the ANUJ core
      for (let k = 0; k < 2; k++) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate((k === 0 ? 0.52 : -0.68) + (REDUCED_MOTION ? 0 : t * (k === 0 ? 0.55 : -0.45)));
        ctx.beginPath();
        ctx.ellipse(0, 0, nucleusR * (1.3 + k * 0.14), nucleusR * 0.46, 0, 0, Math.PI * 2);
        ctx.strokeStyle = hoverNucleus ? "rgba(255, 206, 186, 0.55)" : "rgba(255, 146, 114, 0.32)";
        ctx.lineWidth = 1.0;
        ctx.stroke();
        ctx.restore();
      }

      // Click quantum shockwave expanding from ANUJ core
      if (corePulseAge < 1.15) {
        const p = corePulseAge / 1.15;
        ctx.beginPath();
        ctx.arc(cx, cy, nucleusR + p * (baseR * 1.18), 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 198, 174, ${((1 - p) * 0.72).toFixed(3)})`;
        ctx.lineWidth = 1.8 * (1 - p * 0.5);
        ctx.stroke();
      }

      // 3D shaded glossy sphere for the ANUJ nucleus
      const sphereGrad = ctx.createRadialGradient(
        cx - nucleusR * 0.32,
        cy - nucleusR * 0.34,
        nucleusR * 0.08,
        cx,
        cy,
        nucleusR
      );
      sphereGrad.addColorStop(0, "#ff9b79");
      sphereGrad.addColorStop(0.28, "#c74429");
      sphereGrad.addColorStop(0.68, "#5c1711");
      sphereGrad.addColorStop(1, "#1e0807");

      ctx.save();
      ctx.shadowColor = "rgba(217, 86, 56, 0.55)";
      ctx.shadowBlur = hoverNucleus ? 28 : 18;
      ctx.beginPath();
      ctx.arc(cx, cy, nucleusR, 0, Math.PI * 2);
      ctx.fillStyle = sphereGrad;
      ctx.fill();
      ctx.restore();

      // Rim highlight around nucleus sphere
      ctx.beginPath();
      ctx.arc(cx, cy, nucleusR, 0, Math.PI * 2);
      ctx.strokeStyle = hoverNucleus ? "rgba(255, 224, 212, 0.85)" : "rgba(255, 186, 162, 0.52)";
      ctx.lineWidth = hoverNucleus ? 1.6 : 1.15;
      ctx.stroke();

      // Centered "ANUJ" label inside the atomic core
      ctx.save();
      ctx.font = `800 ${compact ? 12.5 : 14.5}px "Plus Jakarta Sans", "Inter", sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#ffffff";
      ctx.shadowColor = "rgba(0, 0, 0, 0.65)";
      ctx.shadowBlur = 6;
      ctx.fillText("ANUJ", cx, cy + 0.5);
      ctx.restore();

      // 6. FRONT LAYER (in front of central ANUJ nucleus)
      drawOrbitalHalf(true);
      sparks.filter((sp) => sp.z >= 0).forEach(drawSpark);
      nodes
        .filter((n) => n.sz >= 0)
        .sort((a, b) => a.sz - b.sz)
        .forEach(drawBranchAndNode);

      // 7. COMPUTE NON-OVERLAPPING SMALL-FONT PROJECT LABELS
      const padLeft = 10;
      const padRight = 10;
      const padTop = 48;
      const padBottom = 46;
      const fontSizeBase = compact ? 8.6 : 9.6;

      const labelTargets = nodes.map((n) => {
        const isHov = hoverNode === n;
        const fSize = fontSizeBase + (n.depth - 0.5) * 1.1 + (isHov ? 0.9 : 0);
        ctx.font = `${isHov ? 600 : 500} ${fSize.toFixed(1)}px "Inter", -apple-system, sans-serif`;
        const textW = ctx.measureText(n.shortName).width;
        const padX = compact ? 6 : 7;
        const lw = textW + padX * 2 + 8; // includes tiny colored status dot
        const lh = compact ? 17 : 18.5;

        // Place radially outward from center so branches fan out harmoniously
        const dx = n.sx - cx;
        const dy = n.sy - cy;
        const dist = Math.hypot(dx, dy) || 1;
        const ux = dx / dist;
        const uy = dy / dist;

        let tx;
        if (Math.abs(ux) > 0.28) {
          tx = ux > 0 ? n.sx + 9 : n.sx - lw - 9;
        } else {
          tx = n.sx - lw * 0.5;
        }
        let ty = n.sy + uy * 13 - lh * 0.5;

        // Clamp within safe viewport margins
        tx = Math.max(padLeft, Math.min(width - padRight - lw, tx));
        ty = Math.max(padTop, Math.min(height - padBottom - lh, ty));

        return { n, fSize, padX, lw, lh, tx, ty };
      });

      // Keep all labels outside the central ANUJ nucleus safe zone & resolve pairwise overlaps
      const safeCoreR = nucleusR + 14;
      for (let iter = 0; iter < 5; iter++) {
        // Push away from central ANUJ nucleus
        for (let i = 0; i < labelTargets.length; i++) {
          const L = labelTargets[i];
          const lcx = L.tx + L.lw * 0.5;
          const lcy = L.ty + L.lh * 0.5;
          const closestX = Math.max(L.tx, Math.min(cx, L.tx + L.lw));
          const closestY = Math.max(L.ty, Math.min(cy, L.ty + L.lh));
          const dCore = Math.hypot(closestX - cx, closestY - cy);
          if (dCore < safeCoreR) {
            const vx = lcx - cx;
            const vy = lcy - cy;
            const vLen = Math.hypot(vx, vy) || 1;
            const push = safeCoreR - dCore + 2;
            L.tx += (vx / vLen) * push * 0.65;
            L.ty += (vy / vLen) * push * 0.85;
          }
        }

        // Pairwise vertical/horizontal separation so all 14 project names stay legible
        for (let i = 0; i < labelTargets.length; i++) {
          for (let j = i + 1; j < labelTargets.length; j++) {
            const a = labelTargets[i];
            const b = labelTargets[j];
            const gapX = 4;
            const gapY = 3;
            const ox = Math.min(a.tx + a.lw + gapX, b.tx + b.lw + gapX) - Math.max(a.tx, b.tx);
            const oy = Math.min(a.ty + a.lh + gapY, b.ty + b.lh + gapY) - Math.max(a.ty, b.ty);
            if (ox > 0 && oy > 0) {
              // Favor vertical nudging to preserve radial left/right grouping
              if (oy <= ox * 1.6) {
                const dir = a.ty + a.lh * 0.5 <= b.ty + b.lh * 0.5 ? -1 : 1;
                const shift = oy * 0.52;
                a.ty += dir * shift;
                b.ty -= dir * shift;
              } else {
                const dir = a.tx + a.lw * 0.5 <= b.tx + b.lw * 0.5 ? -1 : 1;
                const shift = ox * 0.45;
                a.tx += dir * shift;
                b.tx -= dir * shift;
              }
            }
          }
        }

        // Re-clamp inside safe card bounds
        for (let i = 0; i < labelTargets.length; i++) {
          const L = labelTargets[i];
          L.tx = Math.max(padLeft, Math.min(width - padRight - L.lw, L.tx));
          L.ty = Math.max(padTop, Math.min(height - padBottom - L.lh, L.ty));
        }
      }

      // Smoothly ease label boxes so there is zero jitter while orbiting
      labelTargets.forEach((L) => {
        const n = L.n;
        n.lw = L.lw;
        n.lh = L.lh;
        if (!n.initLabel || forceStatic || REDUCED_MOTION) {
          n.lx = L.tx;
          n.ly = L.ty;
          n.initLabel = true;
        } else {
          n.lx += (L.tx - n.lx) * 0.24;
          n.ly += (L.ty - n.ly) * 0.24;
        }
      });

      // 8. DRAW ALL 14 SMALL-FONT PROJECT LABEL BRANCHES (BACK-TO-FRONT, HOVERED ON TOP)
      labelTargets
        .slice()
        .sort((a, b) => {
          if (a.n === hoverNode) return 1;
          if (b.n === hoverNode) return -1;
          return a.n.sz - b.n.sz;
        })
        .forEach((L) => {
          const n = L.n;
          const isHov = hoverNode === n;
          const isDimmed = hoverNode && !isHov && hoverNode.shellIdx !== n.shellIdx;
          const alpha = isHov ? 1 : isDimmed ? 0.36 + n.depth * 0.24 : 0.62 + n.depth * 0.38;

          // Subtle leader stem connecting orbiting electron dot to its label pill
          const anchorX = Math.max(n.lx, Math.min(n.sx, n.lx + n.lw));
          const anchorY = Math.max(n.ly, Math.min(n.sy, n.ly + n.lh));
          const stemDist = Math.hypot(anchorX - n.sx, anchorY - n.sy);
          if (stemDist > 3) {
            ctx.beginPath();
            ctx.moveTo(n.sx, n.sy);
            ctx.lineTo(anchorX, anchorY);
            ctx.strokeStyle = isHov ? "rgba(255, 206, 186, 0.92)" : `rgba(255, 146, 114, ${(alpha * 0.45).toFixed(2)})`;
            ctx.lineWidth = isHov ? 1.25 : 0.8;
            ctx.stroke();
          }

          ctx.save();
          ctx.globalAlpha = alpha;

          // Dark obsidian micro-capsule behind small-font project name
          drawRoundRect(n.lx, n.ly, n.lw, n.lh, 6);
          ctx.fillStyle = isHov ? "rgba(38, 16, 14, 0.94)" : "rgba(13, 11, 12, 0.84)";
          ctx.fill();
          ctx.strokeStyle = isHov
            ? "rgba(255, 162, 132, 0.88)"
            : n.isFlagship
            ? "rgba(255, 134, 98, 0.36)"
            : "rgba(255, 255, 255, 0.14)";
          ctx.lineWidth = isHov ? 1.2 : 0.8;
          ctx.stroke();

          // Tiny category accent dot inside pill
          const dotX = n.lx + L.padX + 2;
          const dotY = n.ly + n.lh * 0.5;
          ctx.beginPath();
          ctx.arc(dotX, dotY, isHov ? 2.4 : 1.9, 0, Math.PI * 2);
          ctx.fillStyle = isHov ? "#86efac" : n.color;
          ctx.fill();

          // Crisp small-font project label
          ctx.font = `${isHov ? 600 : 500} ${L.fSize.toFixed(1)}px "Inter", -apple-system, sans-serif`;
          ctx.textAlign = "left";
          ctx.textBaseline = "middle";
          ctx.fillStyle = isHov ? "#ffffff" : n.depth > 0.45 ? "#f5f5f7" : "#cfc7c5";
          ctx.fillText(n.shortName, dotX + 6, n.ly + n.lh * 0.5 + 0.4);
          ctx.restore();
        });

      ctx.restore();
    };

    renderAtom(performance.now(), REDUCED_MOTION);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (REDUCED_MOTION) renderAtom(performance.now(), true);
      });
    }

    if (!REDUCED_MOTION) {
      const loopAtom = (now) => {
        if (inView) renderAtom(now, false);
        else lastTs = now;
        requestAnimationFrame(loopAtom);
      };
      requestAnimationFrame(loopAtom);
    }
  }

  /* ========================================================================
     6. RENDER EXPERIENCE & STACK MATRIX
     ======================================================================== */
  function renderExperience() {
    const wrap = $("#experience-timeline");
    if (!wrap) return;

    wrap.innerHTML = DATA.experience
      .map(
        (item) => `
          <article class="exp-item reveal">
            <p class="exp-org">${escapeHtml(item.org)}</p>
            <div class="exp-role-row">
              <h3 class="exp-role">${escapeHtml(item.title)}</h3>
              <span class="exp-period">${escapeHtml(item.period)}</span>
            </div>
            <ul class="exp-bullets">
              ${item.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
            </ul>
          </article>
        `
      )
      .join("");
  }

  function renderStack() {
    const grid = $("#stack-grid");
    if (!grid) return;

    grid.innerHTML = DATA.stackGroups
      .map(
        (group) => `
          <article class="stack-card reveal" data-spotlight>
            <div>
              <span class="stack-index">${escapeHtml(group.index)}</span>
              <h3 class="stack-card-title">${escapeHtml(group.title)}</h3>
              <p class="stack-card-sub">${escapeHtml(group.subtitle)}</p>
            </div>
            <div class="stack-tags">
              ${group.items.map((tech) => `<span class="stack-tag">${escapeHtml(tech)}</span>`).join("")}
            </div>
          </article>
        `
      )
      .join("");
  }

  /* ========================================================================
     7. CASE STUDY ARCHITECTURE MODAL + FULLSCREEN SCREENSHOT LIGHTBOX
     ======================================================================== */
  function findProjectById(id) {
    return (
      DATA.featuredProjects.find((p) => p.id === id) ||
      DATA.moreProjects.find((p) => p.id === id) ||
      null
    );
  }

  function openLightbox(src, title, caption) {
    const lb = $("#image-lightbox");
    const img = $("#lightbox-img");
    const cap = $("#lightbox-caption");
    if (!lb || !img) return;
    img.src = src;
    img.alt = title || "Project screenshot";
    if (cap) cap.textContent = caption ? `${title} — ${caption}` : title || "";
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    $("#lightbox-close")?.focus();
  }

  function closeLightbox() {
    const lb = $("#image-lightbox");
    if (!lb || lb.hidden) return;
    lb.hidden = true;
    const modal = $("#project-modal");
    if (!modal || modal.hidden) {
      document.body.style.overflow = "";
    }
  }

  function openProjectModal(id) {
    const proj = findProjectById(id);
    if (!proj) return;

    const modal = $("#project-modal");
    const pillsEl = $("#modal-pills");
    const bodyEl = $("#modal-body");

    pillsEl.innerHTML = `
      <span class="pill pill-role">${escapeHtml(proj.rolePill)}</span>
      <span class="pill pill-stack">${escapeHtml(proj.stackPill)}</span>
    `;

    const actions = [];
    if (proj.liveUrl) {
      actions.push(
        `<a class="btn btn-primary btn-sm" href="${proj.liveUrl}" target="_blank" rel="noopener noreferrer">Open Live Portal ↗</a>`
      );
    }

    const screenshotHtml = proj.screenshot
      ? `
        <figure class="modal-screenshot-card">
          <div class="modal-shot-bar">
            <div class="mockup-dots"><span></span><span></span><span></span></div>
            <span class="modal-shot-url">${escapeHtml(proj.screenshotUrlBar || proj.title)}</span>
            <button
              type="button"
              class="shot-mini-zoom"
              data-lightbox-src="${escapeHtml(proj.screenshot)}"
              data-lightbox-title="${escapeHtml(proj.title)}"
              data-lightbox-caption="${escapeHtml(proj.screenshotCaption || proj.summary)}"
              aria-label="Open full-size screenshot"
            >
              ${EXPAND_SVG}
              <span>Full View</span>
            </button>
          </div>
          <button
            type="button"
            class="modal-shot-trigger"
            data-lightbox-src="${escapeHtml(proj.screenshot)}"
            data-lightbox-title="${escapeHtml(proj.title)}"
            data-lightbox-caption="${escapeHtml(proj.screenshotCaption || proj.summary)}"
            aria-label="Zoom ${escapeHtml(proj.title)} screenshot"
          >
            <img src="${escapeHtml(proj.screenshot)}" alt="${escapeHtml(proj.title)} screenshot" width="1280" height="800" />
          </button>
          ${proj.screenshotCaption ? `<figcaption class="modal-shot-caption">${formatInlineCode(proj.screenshotCaption)}</figcaption>` : ""}
        </figure>
      `
      : "";

    const pipelineHtml = proj.pipeline
      ? `
        <p class="modal-section-label">System Flow</p>
        <div class="modal-pipeline">
          ${proj.pipeline
            .map(
              (node, i) => `
                <div class="pipeline-node">
                  <span class="pipeline-step">0${i + 1}</span>
                  <strong>${escapeHtml(node.title)}</strong>
                  <span>${escapeHtml(node.sub)}</span>
                </div>
              `
            )
            .join("")}
        </div>
      `
      : "";

    bodyEl.innerHTML = `
      <h3 class="modal-title" id="modal-title">${escapeHtml(proj.title)}</h3>
      <p class="modal-summary">${escapeHtml(proj.summary)}</p>
      ${actions.length ? `<div class="modal-actions">${actions.join("")}</div>` : ""}
      ${screenshotHtml}
      ${pipelineHtml}
      <p class="modal-section-label">Engineering Highlights</p>
      <ul class="modal-list">
        ${proj.highlights.map((h) => `<li>${formatInlineCode(h)}</li>`).join("")}
      </ul>
      <p class="modal-section-label">Technical Specs</p>
      <dl class="modal-specs">
        ${proj.specs
          .map(
            (s) => `
              <div class="spec-box">
                <dt>${escapeHtml(s.k)}</dt>
                <dd>${escapeHtml(s.v)}</dd>
              </div>
            `
          )
          .join("")}
      </dl>
    `;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    $("#modal-close")?.focus();
  }

  function closeProjectModal() {
    const modal = $("#project-modal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    const lb = $("#image-lightbox");
    if (!lb || lb.hidden) {
      document.body.style.overflow = "";
    }
  }

  /* ========================================================================
     8. INTERACTIONS, FILTERS, CONTACT FORM & SCROLL REVEAL
     ======================================================================== */
  function initInteractions() {
    document.addEventListener("click", (e) => {
      const zoomTrigger = e.target.closest("[data-lightbox-src]");
      if (zoomTrigger) {
        e.stopPropagation();
        openLightbox(
          zoomTrigger.dataset.lightboxSrc,
          zoomTrigger.dataset.lightboxTitle,
          zoomTrigger.dataset.lightboxCaption
        );
        return;
      }

      if (e.target.closest("[data-stop-modal]")) return;
      const card = e.target.closest("[data-project-id]");
      if (card) {
        openProjectModal(card.dataset.projectId);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        const lb = $("#image-lightbox");
        if (lb && !lb.hidden) {
          closeLightbox();
        } else {
          closeProjectModal();
        }
      }
      if ((e.key === "Enter" || e.key === " ") && document.activeElement?.dataset?.projectId) {
        if (document.activeElement.tagName !== "A" && document.activeElement.tagName !== "BUTTON") {
          e.preventDefault();
          openProjectModal(document.activeElement.dataset.projectId);
        }
      }
    });

    $("#lightbox-close")?.addEventListener("click", closeLightbox);
    $("#image-lightbox")?.addEventListener("click", (e) => {
      if (e.target.id === "image-lightbox") closeLightbox();
    });

    $("#modal-close")?.addEventListener("click", closeProjectModal);
    $("#project-modal")?.addEventListener("click", (e) => {
      if (e.target.id === "project-modal") closeProjectModal();
    });

    // Category filter tabs for More Systems
    const countAll = $("#count-all");
    if (countAll) countAll.textContent = String(DATA.moreProjects.length);

    $$("#project-filters .filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$("#project-filters .filter-pill").forEach((b) => {
          b.classList.remove("is-active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-selected", "true");
        renderMoreSystems(btn.dataset.filter || "all");
      });
    });

    // Mobile nav toggle
    const menuBtn = $("#mobile-menu-toggle");
    const drawer = $("#mobile-drawer");
    menuBtn?.addEventListener("click", () => {
      const open = drawer.hidden;
      drawer.hidden = !open;
      menuBtn.setAttribute("aria-expanded", String(open));
    });

    $$("#mobile-drawer a").forEach((a) => {
      a.addEventListener("click", () => {
        if (drawer) drawer.hidden = true;
        menuBtn?.setAttribute("aria-expanded", "false");
      });
    });

    // Focus email input when clicking Let's Talk CTAs
    $$("[data-focus-contact]").forEach((el) => {
      el.addEventListener("click", () => {
        setTimeout(() => $("#contact-email")?.focus({ preventScroll: true }), 420);
      });
    });

    // Contact CTA form -> Gmail compose + feedback
    const form = $("#contact-form");
    const feedback = $("#cta-feedback");
    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = $("#contact-email");
      const visitorEmail = (input?.value || "").trim();
      if (!visitorEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(visitorEmail)) {
        if (feedback) feedback.textContent = "Please enter a valid email address so I can reply.";
        input?.focus();
        return;
      }
      const subject = encodeURIComponent(`Engineering Inquiry from ${visitorEmail}`);
      const body = encodeURIComponent(
        `Hi Anuj,\n\nI saw your portfolio (kingsprayer.github.io) and would love to connect.\n\nReply-to: ${visitorEmail}\n`
      );
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(DATA.profile.email)}&su=${subject}&body=${body}`;
      window.open(gmailUrl, "_blank", "noopener,noreferrer");
      if (feedback) {
        feedback.textContent = `Opened Gmail compose to ${DATA.profile.email} — or click Copy below.`;
      }
    });

    // Footer Email link: copies email + opens Gmail compose cleanly
    const footerEmailLink = $("#footer-email-link");
    footerEmailLink?.addEventListener("click", () => {
      const email = footerEmailLink.dataset.copyEmail || DATA.profile.email;
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(email).catch(() => {});
      }
      showToast(`Email copied (${email}) — opening Gmail compose`);
    });

    // Copy email chip
    const copyBtn = $("#copy-email-btn");
    copyBtn?.addEventListener("click", async () => {
      const email = copyBtn.dataset.email || DATA.profile.email;
      try {
        await navigator.clipboard.writeText(email);
        const hint = copyBtn.querySelector(".chip-hint");
        if (hint) {
          hint.textContent = "Copied!";
          setTimeout(() => {
            hint.textContent = "Copy";
          }, 2000);
        }
        showToast(`Copied ${email} to clipboard`);
      } catch {
        window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`, "_blank", "noopener,noreferrer");
      }
    });

    // Header scroll polish
    const header = $("#site-header");
    const onScroll = () => {
      if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Scroll reveal observer
    const reveals = $$(".reveal");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
      );
      reveals.forEach((el) => io.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("is-visible"));
    }
  }

  renderHeroAndStrip();
  renderFeaturedProjects();
  renderMoreSystems("all");
  renderBento();
  renderExperience();
  renderStack();
  initLivingGraphics();
  initInteractions();
})();
