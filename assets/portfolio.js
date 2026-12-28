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
     1. HERO COPY & KINETIC INFINITE TECH MARQUEE STRIP
     ======================================================================== */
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
          <span class="tech-logo">
            ${icons[t.kind] || ""}
            <span>${escapeHtml(t.name)}</span>
          </span>
        `
      )
      .join("");

    stripEl.innerHTML = `
      <div class="tech-marquee-track">
        <div class="tech-marquee-group">${itemsHtml}</div>
        <div class="tech-marquee-group" aria-hidden="true">${itemsHtml}</div>
      </div>
    `;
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
     4. RENDER ASYMMETRIC BENTO GRID ("WHY PARTNER WITH ME") — ALIVE SVGS
     ======================================================================== */
  function buildHalftoneGlobeSvg() {
    return `
      <svg class="bento-svg bento-svg-globe" viewBox="0 0 480 245" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="globeGlow" cx="50%" cy="86%" r="68%">
            <stop offset="0%" stop-color="#df583b" stop-opacity="0.46"/>
            <stop offset="65%" stop-color="#a53724" stop-opacity="0.12"/>
            <stop offset="100%" stop-color="#141416" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="arcGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#df583b" stop-opacity="0"/>
            <stop offset="48%" stop-color="#ff8a62" stop-opacity="0.95"/>
            <stop offset="100%" stop-color="#df583b" stop-opacity="0"/>
          </linearGradient>
          <filter id="orbBlur" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="3.2" result="b"/>
            <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <ellipse class="globe-aura" cx="240" cy="220" rx="206" ry="158" fill="url(#globeGlow)"/>
        <path class="globe-orbit-path" id="globe-orbit-path" d="M48 242 A194 194 0 0 1 404 106" stroke="url(#arcGrad)" stroke-width="1.75" stroke-dasharray="10 6"/>
        <circle cx="240" cy="228" r="181" stroke="rgba(223, 88, 59, 0.28)" stroke-width="1"/>
        <g id="globe-dots-layer"></g>
        <g id="globe-pings-layer"></g>
        <circle id="globe-sat-halo" cx="240" cy="48" r="9" fill="#ff7a52" opacity="0.28"/>
        <circle id="globe-sat-dot" cx="240" cy="48" r="3.4" fill="#ffd2c2" filter="url(#orbBlur)"/>
      </svg>
    `;
  }

  function buildBentoGraphic(kind) {
    if (kind === "code-beam") {
      const nodes = [
        { id: "TS", x: 234, y: 62 },
        { id: "PG", x: 284, y: 62 },
        { id: "PY", x: 334, y: 62 },
        { id: "JS", x: 234, y: 112 },
        { id: "AI", x: 284, y: 112 },
        { id: "GQL", x: 334, y: 112 },
        { id: "N", x: 384, y: 86 }
      ];
      return `
        <svg class="bento-svg bento-svg-codebeam" viewBox="0 0 460 210" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="laserLine" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#df583b" stop-opacity="0"/>
              <stop offset="50%" stop-color="#ff7a57" stop-opacity="0.98"/>
              <stop offset="100%" stop-color="#df583b" stop-opacity="0"/>
            </linearGradient>
            <radialGradient id="beamMist" cx="38%" cy="50%" r="58%">
              <stop offset="0%" stop-color="#df583b" stop-opacity="0.38"/>
              <stop offset="55%" stop-color="#a53724" stop-opacity="0.14"/>
              <stop offset="100%" stop-color="#df583b" stop-opacity="0"/>
            </radialGradient>
            <filter id="beamGlow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="4" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
          <ellipse class="beam-mist-aura" id="beam-mist-aura" cx="206" cy="105" rx="96" ry="76" fill="url(#beamMist)"/>
          <g class="code-card-group">
            <rect x="82" y="52" width="80" height="106" rx="16" fill="#18181b" stroke="rgba(255,255,255,0.18)" stroke-width="1.2"/>
            <path class="code-glyph" d="M111 95l-13 10 13 10m14-24l-8 28m16-24l13 10-13 10" stroke="rgba(255,255,255,0.82)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
            <rect class="code-cursor" x="115" y="132" width="14" height="2.4" rx="1.2" fill="#ff7a57"/>
          </g>
          <!-- Scanning vertical laser + moving focal energy orb -->
          <line x1="165" y1="16" x2="165" y2="194" stroke="url(#laserLine)" stroke-width="2.2"/>
          <circle id="laser-orb-halo" cx="165" cy="105" r="14" fill="#ff6f4c" opacity="0.22"/>
          <circle id="laser-orb" cx="165" cy="105" r="3.4" fill="#ffccb8" filter="url(#beamGlow)"/>
          <!-- Animated particle stream -->
          <g id="beam-sparks"></g>
          <!-- Interactive tech verification tiles -->
          <g id="beam-nodes">
            ${nodes
              .map(
                (n, i) => `
                  <g class="beam-node" data-node-idx="${i}" data-node-label="${n.id}" transform="translate(${n.x}, ${n.y})">
                    <rect width="40" height="40" rx="9" fill="#19191d" stroke="rgba(255,255,255,0.1)" stroke-width="1.1"/>
                    <text x="20" y="24" fill="rgba(255,255,255,0.42)" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600" text-anchor="middle">${n.id}</text>
                  </g>
                `
              )
              .join("")}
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
              <stop offset="26%" stop-color="#df583b" stop-opacity="0.85"/>
              <stop offset="68%" stop-color="#ff8e69" stop-opacity="1"/>
              <stop offset="100%" stop-color="#df583b" stop-opacity="0"/>
            </linearGradient>
            <linearGradient id="waveArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#df583b" stop-opacity="0.22"/>
              <stop offset="100%" stop-color="#df583b" stop-opacity="0"/>
            </linearGradient>
            <linearGradient id="waveB" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#ffffff" stop-opacity="0"/>
              <stop offset="50%" stop-color="#d8826e" stop-opacity="0.56"/>
              <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
            </linearGradient>
            <linearGradient id="vertGuide" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#ff7a5c" stop-opacity="0"/>
              <stop offset="50%" stop-color="#ff7a5c" stop-opacity="0.55"/>
              <stop offset="100%" stop-color="#ff7a5c" stop-opacity="0"/>
            </linearGradient>
          </defs>
          <path id="wave-area-path" d="M10 64 L450 64 L450 120 L10 120 Z" fill="url(#waveArea)"/>
          <line id="wave-guide" x1="305" y1="10" x2="305" y2="114" stroke="url(#vertGuide)" stroke-width="1.2"/>
          <path id="wave-path-b" d="M10 56 C72 98, 120 26, 178 68 C236 106, 260 32, 305 56 C352 80, 392 32, 450 64" stroke="url(#waveB)" stroke-width="1.35"/>
          <path id="wave-path-a" d="M10 66 C65 26, 98 102, 154 62 C210 22, 248 92, 305 56 C355 24, 396 86, 450 58" stroke="url(#waveA)" stroke-width="2.25"/>
          <circle id="wave-ring" class="wave-pulse-ring" cx="305" cy="56" r="14" fill="none" stroke="#ff7a5c" stroke-width="1.2" opacity="0.45"/>
          <circle id="wave-glow" cx="305" cy="56" r="13" fill="#df583b" opacity="0.24"/>
          <circle id="wave-dot" cx="305" cy="56" r="4.8" fill="#ff734e"/>
          <g id="wave-readout" transform="translate(262, 16)">
            <rect width="88" height="20" rx="6" fill="rgba(20,16,17,0.86)" stroke="rgba(255,138,102,0.38)" stroke-width="1"/>
            <text id="wave-readout-text" x="44" y="13.5" fill="#ffc4b3" font-family="JetBrains Mono, monospace" font-size="9.5" text-anchor="middle">p99 · 14ms</text>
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
              <stop offset="0%" stop-color="rgba(255,120,86,0.44)"/>
              <stop offset="100%" stop-color="rgba(217,86,56,0.03)"/>
            </linearGradient>
            <radialGradient id="chipGlow" cx="50%" cy="28%" r="58%">
              <stop offset="0%" stop-color="#df583b" stop-opacity="0.54"/>
              <stop offset="100%" stop-color="#df583b" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <ellipse id="servers-chip-glow" class="chip-glow-aura" cx="230" cy="40" rx="146" ry="66" fill="url(#chipGlow)"/>
          <g id="server-columns">
            ${cols
              .map(
                (c, i) => `
                  <g class="server-col" data-col="${i}">
                    <rect x="${c.x}" y="44" width="${c.w}" height="82" rx="6" fill="url(#colFade)" stroke="rgba(255,255,255,0.07)"/>
                    <rect class="server-col-fill" x="${c.x + 2}" y="86" width="${c.w - 4}" height="38" rx="4" fill="url(#colActive)"/>
                    <rect class="server-col-cap" x="${c.x + 6}" y="84" width="${c.w - 12}" height="2.4" rx="1.2" fill="#ff8463" opacity="0.82"/>
                    <circle class="server-packet" cx="${c.x + c.w / 2}" cy="84" r="2.2" fill="#ffad94" opacity="0"/>
                  </g>
                `
              )
              .join("")}
          </g>
          <g class="server-chip-icon" id="server-chip-icon">
            <rect x="207" y="14" width="46" height="46" rx="11" fill="#181313" stroke="#eb6b47" stroke-width="1.6"/>
            <rect class="chip-core-pulse" x="226" y="34" width="8" height="6" rx="1.5" fill="rgba(255,122,87,0.35)"/>
            <path d="M222 30h16v14h-16zM226 34h8v6h-8zM226 26v4m8-4v4m-8 14v4m8-4v4m-12-10h-4m20 0h4" stroke="#ff9d82" stroke-width="1.45" stroke-linecap="round"/>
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
          <article class="bento-card is-${card.size} reveal" data-visual="${card.visual}" data-spotlight>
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
     5. LIVING & INTERACTIVE GRAPHICS ENGINE (60FPS RAF + POINTER TRACKING)
     ======================================================================== */
  function initLivingGraphics() {
    const SVG_NS = "http://www.w3.org/2000/svg";

    // A. Hero interactive cursor glow + portrait/mesh parallax
    const heroSection = $(".hero-section");
    const heroCursorGlow = $("#hero-cursor-glow");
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

      const tickHero = () => {
        curX += (targetX - curX) * 0.08;
        curY += (targetY - curY) * 0.08;
        if (heroCursorGlow) {
          heroCursorGlow.style.setProperty("--hx", `${(curX * 100).toFixed(2)}%`);
          heroCursorGlow.style.setProperty("--hy", `${(curY * 100).toFixed(2)}%`);
          heroCursorGlow.style.opacity = heroHover ? "1" : "0.55";
        }
        if (heroPortrait) {
          const dx = (curX - 0.5) * -14;
          const dy = (curY - 0.5) * -10;
          heroPortrait.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
        }
        if (heroMesh) {
          const mx = (curX - 0.5) * 16;
          const my = (curY - 0.5) * 12;
          heroMesh.style.transform = `translate3d(${mx.toFixed(2)}px, ${my.toFixed(2)}px, 0)`;
        }
        requestAnimationFrame(tickHero);
      };
      requestAnimationFrame(tickHero);
    }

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
        card.style.setProperty("--tilt-x", `${(-ny * 2.4).toFixed(2)}deg`);
        card.style.setProperty("--tilt-y", `${(nx * 2.8).toFixed(2)}deg`);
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

    // C. BENTO 1: Code-Beam — scanning laser, particle stream, sequential node health & pointer control
    const beamCard = $('.bento-card[data-visual="code-beam"]');
    if (beamCard) {
      const sparksLayer = $("#beam-sparks", beamCard);
      const laserOrb = $("#laser-orb", beamCard);
      const laserOrbHalo = $("#laser-orb-halo", beamCard);
      const beamMist = $("#beam-mist-aura", beamCard);
      const nodeEls = $$(".beam-node", beamCard);

      const sparks = [];
      for (let i = 0; i < 14; i++) {
        const c = document.createElementNS(SVG_NS, "circle");
        c.setAttribute("fill", i % 3 === 0 ? "#ffb499" : "#ff7856");
        sparksLayer.appendChild(c);
        sparks.push({
          el: c,
          phase: i / 14,
          speed: 0.24 + (i % 5) * 0.055,
          yOff: ((i * 37) % 74) - 37,
          amp: 4 + (i % 4) * 3,
          r: 1.0 + (i % 3) * 0.45
        });
      }

      let pointerActive = false;
      let pointerY = 105;
      let hoveredNode = -1;

      beamCard.addEventListener("pointermove", (e) => {
        const svg = $(".bento-svg", beamCard);
        if (!svg) return;
        const rect = svg.getBoundingClientRect();
        pointerY = Math.max(30, Math.min(180, ((e.clientY - rect.top) / rect.height) * 210));
        pointerActive = true;
      });
      beamCard.addEventListener("pointerleave", () => {
        pointerActive = false;
        hoveredNode = -1;
      });
      nodeEls.forEach((n, idx) => {
        n.style.cursor = "pointer";
        n.addEventListener("pointerenter", () => {
          hoveredNode = idx;
        });
        n.addEventListener("pointerleave", () => {
          if (hoveredNode === idx) hoveredNode = -1;
        });
      });

      const renderBeamFrame = (t) => {
        const scanY = pointerActive ? pointerY : 105 + Math.sin(t * 1.45) * 62;
        if (laserOrb) laserOrb.setAttribute("cy", scanY.toFixed(1));
        if (laserOrbHalo) {
          laserOrbHalo.setAttribute("cy", scanY.toFixed(1));
          laserOrbHalo.setAttribute("r", (13 + Math.sin(t * 4) * 3).toFixed(1));
        }
        if (beamMist) {
          beamMist.setAttribute("cy", (105 + (scanY - 105) * 0.35).toFixed(1));
        }

        const speedBoost = pointerActive ? 1.55 : 1.0;
        sparks.forEach((sp) => {
          const p = (sp.phase + t * sp.speed * speedBoost) % 1;
          const x = 166 + p * 82;
          const y = scanY * 0.45 + 105 * 0.55 + sp.yOff * (0.55 + p * 0.65) + Math.sin(p * Math.PI * 2 + t * 2) * sp.amp;
          const alpha = Math.sin(p * Math.PI) * 0.92;
          sp.el.setAttribute("cx", x.toFixed(1));
          sp.el.setAttribute("cy", y.toFixed(1));
          sp.el.setAttribute("r", (sp.r * (0.7 + 0.5 * Math.sin(p * Math.PI))).toFixed(2));
          sp.el.setAttribute("opacity", alpha.toFixed(2));
        });

        const activeSeq = Math.floor(t * 1.65) % nodeEls.length;
        nodeEls.forEach((n, idx) => {
          const isLit = hoveredNode >= 0 ? idx === hoveredNode : idx === activeSeq || idx === (activeSeq + 3) % nodeEls.length;
          n.classList.toggle("is-lit", isLit);
        });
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

    // D. BENTO 2: Live Dual Harmonic Oscilloscope Wave + Interactive Cursor Scrubbing
    const waveCard = $('.bento-card[data-visual="wave"]');
    if (waveCard) {
      const pathA = $("#wave-path-a", waveCard);
      const pathB = $("#wave-path-b", waveCard);
      const areaPath = $("#wave-area-path", waveCard);
      const guide = $("#wave-guide", waveCard);
      const dot = $("#wave-dot", waveCard);
      const glow = $("#wave-glow", waveCard);
      const ring = $("#wave-ring", waveCard);
      const readout = $("#wave-readout", waveCard);
      const readoutText = $("#wave-readout-text", waveCard);

      let scrubActive = false;
      let targetScrubX = 305;
      let curScrubX = 305;

      waveCard.addEventListener("pointermove", (e) => {
        const svg = $(".bento-svg", waveCard);
        if (!svg) return;
        const rect = svg.getBoundingClientRect();
        targetScrubX = Math.max(46, Math.min(414, ((e.clientX - rect.left) / rect.width) * 460));
        scrubActive = true;
      });
      waveCard.addEventListener("pointerleave", () => {
        scrubActive = false;
      });

      const evalWaveA = (x, t, ampBoost) => {
        const u = x / 460;
        const env = Math.sin(u * Math.PI);
        const y =
          62 +
          Math.sin(u * Math.PI * 4.4 - t * 2.15) * (22 + ampBoost * 6) * (0.45 + 0.55 * env) +
          Math.cos(u * Math.PI * 8.2 + t * 1.1) * 5.5 * env;
        return y;
      };

      const evalWaveB = (x, t) => {
        const u = x / 460;
        const env = Math.sin(u * Math.PI);
        return (
          62 +
          Math.sin(u * Math.PI * 3.6 + t * 1.65 + 1.2) * 20 * (0.4 + 0.6 * env) +
          Math.sin(u * Math.PI * 7.0 - t * 1.3) * 4 * env
        );
      };

      const renderWaveFrame = (t) => {
        const autoX = 240 + Math.sin(t * 0.72) * 118;
        const goalX = scrubActive ? targetScrubX : autoX;
        curScrubX += (goalX - curScrubX) * 0.14;

        let dA = "";
        let dB = "";
        const steps = 46;
        for (let i = 0; i <= steps; i++) {
          const x = 10 + (440 * i) / steps;
          const dist = Math.abs(x - curScrubX);
          const ampBoost = scrubActive ? Math.exp(-(dist * dist) / 3600) : 0.25;
          const yA = evalWaveA(x, t, ampBoost);
          const yB = evalWaveB(x, t);
          dA += (i === 0 ? "M" : " L") + `${x.toFixed(1)} ${yA.toFixed(1)}`;
          dB += (i === 0 ? "M" : " L") + `${x.toFixed(1)} ${yB.toFixed(1)}`;
        }
        pathA.setAttribute("d", dA);
        pathB.setAttribute("d", dB);
        areaPath.setAttribute("d", `${dA} L450 124 L10 124 Z`);

        const fx = curScrubX;
        const fy = evalWaveA(fx, t, scrubActive ? 1 : 0.25);
        guide.setAttribute("x1", fx.toFixed(1));
        guide.setAttribute("x2", fx.toFixed(1));
        dot.setAttribute("cx", fx.toFixed(1));
        dot.setAttribute("cy", fy.toFixed(1));
        glow.setAttribute("cx", fx.toFixed(1));
        glow.setAttribute("cy", fy.toFixed(1));
        ring.setAttribute("cx", fx.toFixed(1));
        ring.setAttribute("cy", fy.toFixed(1));
        const ringR = 8 + ((t * 14) % 16);
        ring.setAttribute("r", ringR.toFixed(1));
        ring.setAttribute("opacity", Math.max(0, 0.55 * (1 - (ringR - 8) / 16)).toFixed(2));

        const rx = Math.max(12, Math.min(360, fx - 44));
        readout.setAttribute("transform", `translate(${rx.toFixed(1)}, 8)`);
        const ms = Math.max(6, Math.round(14 - (62 - fy) * 0.18));
        readoutText.textContent = `p99 · ${ms}ms`;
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

    // E. BENTO 3: Scalable Cloud Server Rack Equalizer + Rising Data Packets into CPU
    const serversCard = $('.bento-card[data-visual="servers"]');
    if (serversCard) {
      const colEls = $$(".server-col", serversCard);
      const chipGlow = $("#servers-chip-glow", serversCard);
      let hoverCol = -1;

      colEls.forEach((col, i) => {
        col.style.cursor = "pointer";
        col.addEventListener("pointerenter", () => {
          hoverCol = i;
        });
        col.addEventListener("pointerleave", () => {
          if (hoverCol === i) hoverCol = -1;
        });
      });

      const colCenters = [83, 131, 179, 230, 281, 329, 377];
      const renderServers = (t) => {
        colEls.forEach((col, i) => {
          const fill = $(".server-col-fill", col);
          const cap = $(".server-col-cap", col);
          const pkt = $(".server-packet", col);
          const isHov = hoverCol === i;
          const wave = 0.5 + 0.5 * Math.sin(t * 2.1 + i * 0.85) * Math.cos(t * 0.7 - i * 0.4);
          const baseH = isHov ? 66 : 24 + wave * 38;
          const topY = 124 - baseH;
          fill.setAttribute("y", topY.toFixed(1));
          fill.setAttribute("height", baseH.toFixed(1));
          cap.setAttribute("y", (topY - 2).toFixed(1));
          cap.setAttribute("opacity", isHov ? "1" : (0.45 + wave * 0.5).toFixed(2));

          // Upward packet pulse traveling from bar cap toward chip height
          const p = (t * (isHov ? 1.15 : 0.52) + i * 0.19) % 1;
          const py = topY - p * (topY - 40);
          pkt.setAttribute("cy", py.toFixed(1));
          pkt.setAttribute("opacity", (Math.sin(p * Math.PI) * (isHov ? 1 : 0.72)).toFixed(2));
          pkt.setAttribute("r", (isHov ? 3.1 : 2.1).toFixed(1));
        });

        if (chipGlow) {
          const targetCx = hoverCol >= 0 ? 230 + (colCenters[hoverCol] - 230) * 0.35 : 230 + Math.sin(t * 0.9) * 18;
          chipGlow.setAttribute("cx", targetCx.toFixed(1));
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

    // F. BENTO 4: Real 3D Rotating Halftone Dot-Matrix Globe + Orbital Satellite + Click Ping
    const globeCard = $('.bento-card[data-visual="globe"]');
    if (globeCard) {
      const dotsLayer = $("#globe-dots-layer", globeCard);
      const pingsLayer = $("#globe-pings-layer", globeCard);
      const orbitPath = $("#globe-orbit-path", globeCard);
      const satDot = $("#globe-sat-dot", globeCard);
      const satHalo = $("#globe-sat-halo", globeCard);

      const cx = 240, cy = 228, R = 175;
      // Pre-compute spherical point lattice (lat, lon) once, then rotate in 3D every frame
      const points = [];
      for (let lat = -52; lat <= 80; lat += 7.5) {
        const phi = (lat * Math.PI) / 180;
        const cosPhi = Math.cos(phi);
        const sinPhi = Math.sin(phi);
        const count = Math.max(10, Math.round(cosPhi * 44));
        for (let i = 0; i < count; i++) {
          const lon = (i / count) * Math.PI * 2;
          // Synthetic continental density field in sphere coordinates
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

      // 3 active signal ping rings
      const pings = [];
      for (let k = 0; k < 3; k++) {
        const c = document.createElementNS(SVG_NS, "circle");
        c.setAttribute("fill", "none");
        c.setAttribute("stroke", "#ff9170");
        c.setAttribute("stroke-width", "1.3");
        pingsLayer.appendChild(c);
        pings.push({ el: c, lat: 18 + k * 19, lon: k * 2.1, phase: k * 0.33 });
      }

      // Click shockwave ring
      const shockEl = document.createElementNS(SVG_NS, "circle");
      shockEl.setAttribute("fill", "none");
      shockEl.setAttribute("stroke", "#ffb8a3");
      shockEl.setAttribute("stroke-width", "1.6");
      shockEl.setAttribute("opacity", "0");
      pingsLayer.appendChild(shockEl);
      let shock = null;

      let rotLon = 0;
      let rotVel = 0.24;
      let targetVel = 0.24;
      let tiltX = 0.14;
      let targetTiltX = 0.14;

      globeCard.addEventListener("pointermove", (e) => {
        const rect = globeCard.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        targetVel = 0.24 + nx * 1.35;
        targetTiltX = 0.14 - ny * 0.35;
      });
      globeCard.addEventListener("pointerleave", () => {
        targetVel = 0.24;
        targetTiltX = 0.14;
      });
      globeCard.addEventListener("click", (e) => {
        const svg = $(".bento-svg", globeCard);
        if (!svg) return;
        const rect = svg.getBoundingClientRect();
        const sx = ((e.clientX - rect.left) / rect.width) * 480;
        const sy = ((e.clientY - rect.top) / rect.height) * 245;
        shock = { x: sx, y: sy, age: 0 };
      });

      const orbitLen = orbitPath ? orbitPath.getTotalLength() : 420;
      let lastTs = performance.now();

      const renderGlobeFrame = (now) => {
        const dt = Math.min(0.05, (now - lastTs) * 0.001);
        lastTs = now;
        const t = now * 0.001;

        rotVel += (targetVel - rotVel) * 0.07;
        tiltX += (targetTiltX - tiltX) * 0.08;
        rotLon += rotVel * dt;

        const cosTilt = Math.cos(tiltX);
        const sinTilt = Math.sin(tiltX);

        for (let i = 0; i < points.length; i++) {
          const p = points[i];
          const a = p.lon + rotLon;
          const x0 = p.cosPhi * Math.sin(a);
          const y0 = p.sinPhi;
          const z0 = p.cosPhi * Math.cos(a);

          // Tilt around X axis
          const y1 = y0 * cosTilt - z0 * sinTilt;
          const z1 = y0 * sinTilt + z0 * cosTilt;

          const sx = cx + x0 * R;
          const sy = cy - y1 * R;

          if (z1 > -0.04 && sy > 24 && sy < 245) {
            const depth = Math.max(0, Math.min(1, (z1 + 0.04) / 1.04));
            const alpha = (p.isLand ? 0.9 : 0.24) * (0.18 + 0.82 * depth);
            const rad = (p.isLand ? 2.2 : 1.3) * (0.72 + 0.36 * depth);
            p.el.setAttribute("cx", sx.toFixed(1));
            p.el.setAttribute("cy", sy.toFixed(1));
            p.el.setAttribute("r", rad.toFixed(2));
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
          const cycle = (t * 0.42 + pg.phase) % 1;
          if (z1 > 0.22 && sy > 36 && sy < 236) {
            pg.el.setAttribute("cx", sx.toFixed(1));
            pg.el.setAttribute("cy", sy.toFixed(1));
            pg.el.setAttribute("r", (3 + cycle * 15).toFixed(1));
            pg.el.setAttribute("opacity", ((1 - cycle) * 0.78 * z1).toFixed(2));
          } else {
            pg.el.setAttribute("opacity", "0");
          }
        });

        // Satellite gliding smoothly along orbital arc
        if (orbitPath && satDot && satHalo) {
          const prog = (t * 0.14) % 1;
          const pt = orbitPath.getPointAtLength(prog * orbitLen);
          satDot.setAttribute("cx", pt.x.toFixed(1));
          satDot.setAttribute("cy", pt.y.toFixed(1));
          satHalo.setAttribute("cx", pt.x.toFixed(1));
          satHalo.setAttribute("cy", pt.y.toFixed(1));
          orbitPath.setAttribute("stroke-dashoffset", (-t * 16).toFixed(1));
        }

        // Click shockwave
        if (shock) {
          shock.age += dt;
          const p = shock.age / 0.75;
          if (p >= 1) {
            shockEl.setAttribute("opacity", "0");
            shock = null;
          } else {
            shockEl.setAttribute("cx", shock.x.toFixed(1));
            shockEl.setAttribute("cy", shock.y.toFixed(1));
            shockEl.setAttribute("r", (4 + p * 42).toFixed(1));
            shockEl.setAttribute("opacity", ((1 - p) * 0.85).toFixed(2));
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

    // Toast helper
    let toastTimer = null;
    function showToast(msg) {
      const toast = $("#site-toast");
      if (!toast) return;
      toast.textContent = msg;
      toast.hidden = false;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toast.hidden = true;
      }, 2800);
    }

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
