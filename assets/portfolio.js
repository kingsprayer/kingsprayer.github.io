(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const ARROW_SVG = `
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4.25 11.75L11.75 4.25M11.75 4.25H5.75M11.75 4.25V10.25" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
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
     1. HERO COPY & MONOCHROME TECH STRIP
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

    stripEl.innerHTML = DATA.techStrip
      .map(
        (t) => `
          <span class="tech-logo">
            ${icons[t.kind] || ""}
            <span>${escapeHtml(t.name)}</span>
          </span>
        `
      )
      .join("");
  }

  /* ========================================================================
     2. BESPOKE UI MOCKUPS FOR THE 4 FLAGSHIP PROJECTS
     ======================================================================== */
  function buildProjectMockup(type) {
    if (type === "b2b-portal") {
      return `
        <div class="mockup-window" aria-hidden="true">
          <div class="mockup-chrome">
            <div class="mockup-dots"><span></span><span></span><span></span></div>
            <span class="mockup-url">b2b-wholesale-portal.app/admin</span>
            <span class="mockup-badge">LIVE · VERCEL</span>
          </div>
          <div class="mockup-body">
            <div class="mock-row">
              <div class="mock-kpi">
                <span class="mock-kpi-label">B2B Catalog</span>
                <span class="mock-kpi-val">91 Styles</span>
                <span class="mock-kpi-sub">691 colours · XS–4XL</span>
              </div>
              <div class="mock-kpi">
                <span class="mock-kpi-label">Margin Slabs</span>
                <span class="mock-kpi-val">25%–45%</span>
                <span class="mock-kpi-sub">50+ pcs Draft Order</span>
              </div>
              <div class="mock-kpi">
                <span class="mock-kpi-label">Shopify Sync</span>
                <span class="mock-kpi-val">30s Live</span>
                <span class="mock-kpi-sub">2026-01 SKU Stock</span>
              </div>
            </div>
            <div class="mock-panel">
              <div class="mock-panel-head">
                <span>Multi-Department Fulfillment Hub</span>
                <span style="color:#86efac;font-family:var(--font-mono);font-size:.56rem;">Neon Postgres · RBAC</span>
              </div>
              <div class="mock-tag-row">
                <span class="mock-chip is-warm">Admin Gate</span>
                <span class="mock-chip">Finance &amp; GST PDF</span>
                <span class="mock-chip">Dispatch Handoff</span>
                <span class="mock-chip">4-Call CRM</span>
                <span class="mock-chip is-live">Storefront Liquid Mount</span>
                <span class="mock-chip">Supabase OTP</span>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (type === "hotel-ops") {
      const rooms = [
        { n: "101", s: "is-occ" }, { n: "102", s: "is-ready" }, { n: "103", s: "is-occ" }, { n: "104", s: "is-ready" }, { n: "105*", s: "is-occ" },
        { n: "201", s: "is-ready" }, { n: "202", s: "is-occ" }, { n: "203", s: "is-occ" }, { n: "204", s: "is-ready" }, { n: "205", s: "is-occ" },
        { n: "301", s: "is-occ" }, { n: "302", s: "is-ready" }, { n: "303", s: "is-occ" }, { n: "304", s: "is-occ" }, { n: "305", s: "is-ready" }
      ];
      return `
        <div class="mockup-window" aria-hidden="true">
          <div class="mockup-chrome">
            <div class="mockup-dots"><span></span><span></span><span></span></div>
            <span class="mockup-url">127.0.0.1:8765/control-plane</span>
            <span class="mockup-badge">19/19 TESTS</span>
          </div>
          <div class="mockup-body">
            <div class="mock-row">
              <div class="mock-kpi">
                <span class="mock-kpi-label">Rate Guard</span>
                <span class="mock-kpi-val">≤ 3.5/s</span>
                <span class="mock-kpi-sub">Token Bucket</span>
              </div>
              <div class="mock-kpi">
                <span class="mock-kpi-label">Optimizer</span>
                <span class="mock-kpi-val">2-Opt</span>
                <span class="mock-kpi-sub">Scarcity Aware</span>
              </div>
              <div class="mock-kpi">
                <span class="mock-kpi-label">SLA Queues</span>
                <span class="mock-kpi-val">2h / 4h</span>
                <span class="mock-kpi-sub">Safety First</span>
              </div>
            </div>
            <div class="mock-panel">
              <div class="mock-panel-head">
                <span>20-Room Live Floor State (Event-Sourced)</span>
                <span style="color:#ff9c85;font-family:var(--font-mono);font-size:.55rem;">Hybrid NLU Guard</span>
              </div>
              <div class="mock-room-grid">
                ${rooms.map((r) => `<span class="mock-room ${r.s}">${r.n}</span>`).join("")}
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (type === "content-vault") {
      return `
        <div class="mockup-window" aria-hidden="true">
          <div class="mockup-chrome">
            <div class="mockup-dots"><span></span><span></span><span></span></div>
            <span class="mockup-url">content-vault.app/admin?panel=publish</span>
            <span class="mockup-badge is-crimson">5-GATE GRAPHQL</span>
          </div>
          <div class="mockup-body">
            <div class="mock-row-2">
              <div class="mock-kpi">
                <span class="mock-kpi-label">Provenance Ledger</span>
                <span class="mock-kpi-val">1,000+ WebP</span>
                <span class="mock-kpi-sub">IndexedDB SHA-256</span>
              </div>
              <div class="mock-kpi">
                <span class="mock-kpi-label">PDP Slot Diff</span>
                <span class="mock-kpi-val">15 Slots</span>
                <span class="mock-kpi-sub">KEEP · REPLACE · ADD</span>
              </div>
            </div>
            <div class="mock-panel">
              <div class="mock-panel-head">
                <span>Verified Shopify Admin GraphQL Publish</span>
                <span style="color:#86efac;font-family:var(--font-mono);font-size:.55rem;">Read-Back Proof</span>
              </div>
              <div class="mock-gate-row">
                <span class="mock-gate"><strong>403</strong>Vault Auth</span>
                <span class="mock-gate"><strong>422</strong>Approved</span>
                <span class="mock-gate"><strong>409</strong>SKU Match</span>
                <span class="mock-gate"><strong>POLL</strong>READY</span>
                <span class="mock-gate"><strong>200</strong>Verified</span>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="mockup-window" aria-hidden="true">
        <div class="mockup-chrome">
          <div class="mockup-dots"><span></span><span></span><span></span></div>
          <span class="mockup-url">workflow.internal/campaigns</span>
          <span class="mockup-badge">199 VITEST PASS</span>
        </div>
        <div class="mockup-body">
          <div class="mock-row">
            <div class="mock-kpi">
              <span class="mock-kpi-label">Schema</span>
              <span class="mock-kpi-val">30+ Tables</span>
              <span class="mock-kpi-sub">Supabase RLS</span>
            </div>
            <div class="mock-kpi">
              <span class="mock-kpi-label">Access</span>
              <span class="mock-kpi-val">12 Roles</span>
              <span class="mock-kpi-sub">OAuth + RBAC</span>
            </div>
            <div class="mock-kpi">
              <span class="mock-kpi-label">Jobs</span>
              <span class="mock-kpi-val">5 Crons</span>
              <span class="mock-kpi-sub">Vercel Sched</span>
            </div>
          </div>
          <div class="mock-panel">
            <div class="mock-panel-head">
              <span>Advisory-Locked Asset Pipeline</span>
              <span style="color:#ff9c85;font-family:var(--font-mono);font-size:.55rem;">Zero ID Collisions</span>
            </div>
            <div class="mock-bar-list">
              <div class="mock-bar-item">
                <span>Briefs → Shoot</span>
                <span class="mock-track"><span class="mock-fill" style="width:92%"></span></span>
                <span style="font-family:var(--font-mono)">92%</span>
              </div>
              <div class="mock-bar-item">
                <span>Edit → Approval</span>
                <span class="mock-track"><span class="mock-fill" style="width:84%"></span></span>
                <span style="font-family:var(--font-mono)">84%</span>
              </div>
              <div class="mock-bar-item">
                <span>Vitest Coverage</span>
                <span class="mock-track"><span class="mock-fill" style="width:100%"></span></span>
                <span style="font-family:var(--font-mono)">48 files</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /* ========================================================================
     3. RENDER FEATURED PROJECTS (STAGGERED 2x2) + MORE SYSTEMS
     ======================================================================== */
  function renderFeaturedProjects() {
    const grid = $("#featured-grid");
    if (!grid) return;

    grid.innerHTML = DATA.featuredProjects
      .map(
        (proj) => `
          <article class="featured-card reveal" data-project-id="${proj.id}" tabindex="0" role="button" aria-label="Inspect ${escapeHtml(proj.title)} case study">
            <div class="project-stage">
              ${buildProjectMockup(proj.mockupType)}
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
          <article class="system-card" data-project-id="${proj.id}" tabindex="0" role="button" aria-label="Inspect ${escapeHtml(proj.title)} details">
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
          </article>
        `
      )
      .join("");
  }

  /* ========================================================================
     4. RENDER ASYMMETRIC BENTO GRID ("WHY PARTNER WITH ME")
     ======================================================================== */
  function buildHalftoneGlobeSvg() {
    // Generate crisp dot-matrix globe hemisphere + burnt crimson orbital arc
    const dots = [];
    const cx = 240;
    const cy = 228;
    const r = 175;
    for (let lat = -65; lat <= 78; lat += 6.5) {
      const phi = (lat * Math.PI) / 180;
      const ringR = Math.cos(phi) * r;
      const y = cy - Math.sin(phi) * r;
      const count = Math.max(8, Math.round((ringR / r) * 38));
      for (let i = 0; i <= count; i++) {
        const theta = -Math.PI / 2 + (i / count) * Math.PI;
        const x = cx + Math.sin(theta) * ringR;
        const depth = Math.cos(theta);
        if (y > 26 && y < 245) {
          // Subtle continental density modulation
          const wave = Math.sin(lat * 0.14 + theta * 2.2) * Math.cos(lat * 0.08 - theta * 1.4);
          const isLand = wave > -0.15;
          const opacity = (isLand ? 0.85 : 0.22) * (0.35 + 0.65 * depth);
          const radius = isLand ? 2.15 : 1.35;
          dots.push(
            `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${radius}" fill="#de603e" opacity="${opacity.toFixed(2)}"/>`
          );
        }
      }
    }

    return `
      <svg class="bento-svg" viewBox="0 0 480 245" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="globeGlow" cx="52%" cy="85%" r="65%">
            <stop offset="0%" stop-color="#df583b" stop-opacity="0.4"/>
            <stop offset="100%" stop-color="#141416" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="arcGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#df583b" stop-opacity="0"/>
            <stop offset="50%" stop-color="#ff7a52" stop-opacity="0.85"/>
            <stop offset="100%" stop-color="#df583b" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <ellipse cx="240" cy="220" rx="200" ry="155" fill="url(#globeGlow)"/>
        <path d="M52 240 A192 192 0 0 1 398 112" stroke="url(#arcGrad)" stroke-width="1.6"/>
        <circle cx="240" cy="228" r="181" stroke="rgba(223, 88, 59, 0.24)" stroke-width="1"/>
        ${dots.join("")}
      </svg>
    `;
  }

  function buildBentoGraphic(kind) {
    if (kind === "code-beam") {
      return `
        <svg class="bento-svg" viewBox="0 0 460 210" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="laserLine" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#df583b" stop-opacity="0"/>
              <stop offset="50%" stop-color="#ff7452" stop-opacity="0.95"/>
              <stop offset="100%" stop-color="#df583b" stop-opacity="0"/>
            </linearGradient>
            <radialGradient id="beamMist" cx="38%" cy="50%" r="58%">
              <stop offset="0%" stop-color="#df583b" stop-opacity="0.34"/>
              <stop offset="55%" stop-color="#a53724" stop-opacity="0.12"/>
              <stop offset="100%" stop-color="#df583b" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <ellipse cx="206" cy="105" rx="92" ry="74" fill="url(#beamMist)"/>
          <rect x="86" y="54" width="78" height="102" rx="16" fill="#18181b" stroke="rgba(255,255,255,0.16)" stroke-width="1.2"/>
          <path d="M114 95l-13 10 13 10m14-24l-8 28m16-24l13 10-13 10" stroke="rgba(255,255,255,0.72)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="165" y1="18" x2="165" y2="192" stroke="url(#laserLine)" stroke-width="2"/>
          <!-- Particle sparks -->
          <circle cx="176" cy="94" r="1.4" fill="#ff8466" opacity="0.9"/>
          <circle cx="186" cy="106" r="1.1" fill="#ff8466" opacity="0.7"/>
          <circle cx="179" cy="117" r="1.3" fill="#ff8466" opacity="0.8"/>
          <circle cx="195" cy="99" r="1" fill="#ff8466" opacity="0.5"/>
          <circle cx="190" cy="122" r="0.9" fill="#ff8466" opacity="0.45"/>
          <circle cx="204" cy="109" r="0.9" fill="#ff8466" opacity="0.35"/>
          <!-- Dimmed stack badges -->
          <g fill="#19191d" stroke="rgba(255,255,255,0.09)">
            <rect x="234" y="62" width="40" height="40" rx="9"/>
            <rect x="284" y="62" width="40" height="40" rx="9"/>
            <rect x="334" y="62" width="40" height="40" rx="9"/>
            <rect x="234" y="112" width="40" height="40" rx="9"/>
            <rect x="284" y="112" width="40" height="40" rx="9"/>
            <rect x="334" y="112" width="40" height="40" rx="9"/>
            <rect x="384" y="86" width="40" height="40" rx="9"/>
          </g>
          <g fill="rgba(255,255,255,0.34)" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600" text-anchor="middle">
            <text x="254" y="86">TS</text>
            <text x="304" y="86">PG</text>
            <text x="354" y="86">PY</text>
            <text x="254" y="136">JS</text>
            <text x="304" y="136">AI</text>
            <text x="354" y="136">GQL</text>
            <text x="404" y="110">N</text>
          </g>
        </svg>
      `;
    }

    if (kind === "wave") {
      return `
        <svg class="bento-svg" viewBox="0 0 460 120" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="waveA" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#df583b" stop-opacity="0"/>
              <stop offset="30%" stop-color="#df583b" stop-opacity="0.8"/>
              <stop offset="66%" stop-color="#ff8a66" stop-opacity="1"/>
              <stop offset="100%" stop-color="#df583b" stop-opacity="0"/>
            </linearGradient>
            <linearGradient id="waveB" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#ffffff" stop-opacity="0"/>
              <stop offset="50%" stop-color="#d8826e" stop-opacity="0.5"/>
              <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
            </linearGradient>
            <linearGradient id="vertGuide" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#ff7a5c" stop-opacity="0"/>
              <stop offset="50%" stop-color="#ff7a5c" stop-opacity="0.45"/>
              <stop offset="100%" stop-color="#ff7a5c" stop-opacity="0"/>
            </linearGradient>
          </defs>
          <line x1="305" y1="12" x2="305" y2="108" stroke="url(#vertGuide)" stroke-width="1"/>
          <path d="M10 66 C65 26, 98 102, 154 62 C210 22, 248 92, 305 56 C355 24, 396 86, 450 58" stroke="url(#waveA)" stroke-width="2.1"/>
          <path d="M10 56 C72 98, 120 26, 178 68 C236 106, 260 32, 305 56 C352 80, 392 32, 450 64" stroke="url(#waveB)" stroke-width="1.3"/>
          <circle cx="305" cy="56" r="14" fill="#df583b" opacity="0.22"/>
          <circle cx="305" cy="56" r="5" fill="#ff6644"/>
        </svg>
      `;
    }

    if (kind === "servers") {
      return `
        <svg class="bento-svg" viewBox="0 0 460 130" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="colFade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="rgba(255,255,255,0.09)"/>
              <stop offset="100%" stop-color="rgba(255,255,255,0.01)"/>
            </linearGradient>
            <radialGradient id="chipGlow" cx="50%" cy="28%" r="55%">
              <stop offset="0%" stop-color="#df583b" stop-opacity="0.48"/>
              <stop offset="100%" stop-color="#df583b" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <ellipse cx="230" cy="40" rx="140" ry="64" fill="url(#chipGlow)"/>
          <g fill="url(#colFade)" stroke="rgba(255,255,255,0.06)">
            <rect x="64" y="42" width="38" height="84" rx="6"/>
            <rect x="112" y="42" width="38" height="84" rx="6"/>
            <rect x="160" y="42" width="38" height="84" rx="6"/>
            <rect x="208" y="42" width="44" height="84" rx="6"/>
            <rect x="262" y="42" width="38" height="84" rx="6"/>
            <rect x="310" y="42" width="38" height="84" rx="6"/>
            <rect x="358" y="42" width="38" height="84" rx="6"/>
          </g>
          <rect x="207" y="14" width="46" height="46" rx="11" fill="#181313" stroke="#eb6b47" stroke-width="1.5"/>
          <path d="M222 30h16v14h-16zM226 34h8v6h-8zM226 26v4m8-4v4m-8 14v4m8-4v4m-12-10h-4m20 0h4" stroke="#ff9d82" stroke-width="1.4" stroke-linecap="round"/>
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
          <article class="bento-card is-${card.size} reveal" data-visual="${card.visual}">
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
     5. RENDER EXPERIENCE & STACK MATRIX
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
          <article class="stack-card reveal">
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
     6. CASE STUDY ARCHITECTURE MODAL
     ======================================================================== */
  function findProjectById(id) {
    return (
      DATA.featuredProjects.find((p) => p.id === id) ||
      DATA.moreProjects.find((p) => p.id === id) ||
      null
    );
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
    if (proj.storefrontUrl) {
      actions.push(
        `<a class="btn btn-outline btn-sm" href="${proj.storefrontUrl}" target="_blank" rel="noopener noreferrer">Shopify Storefront ↗</a>`
      );
    }
    if (proj.repoUrl) {
      actions.push(
        `<a class="btn ${proj.liveUrl ? "btn-outline" : "btn-primary"} btn-sm" href="${proj.repoUrl}" target="_blank" rel="noopener noreferrer">View GitHub Repo ↗</a>`
      );
    }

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
    document.body.style.overflow = "";
  }

  /* ========================================================================
     7. INTERACTIONS, FILTERS, CONTACT FORM & SCROLL REVEAL
     ======================================================================== */
  function initInteractions() {
    // Card click / Enter key opens Case Study Modal (unless clicking an inner external link)
    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-stop-modal]")) return;
      const card = e.target.closest("[data-project-id]");
      if (card) {
        openProjectModal(card.dataset.projectId);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeProjectModal();
      if ((e.key === "Enter" || e.key === " ") && document.activeElement?.dataset?.projectId) {
        if (document.activeElement.tagName !== "A" && document.activeElement.tagName !== "BUTTON") {
          e.preventDefault();
          openProjectModal(document.activeElement.dataset.projectId);
        }
      }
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

    // Contact CTA form -> mailto + clipboard feedback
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
  initInteractions();
})();
