/**
 * Single Source of Truth for Anuj Sharma's Portfolio (2026)
 * Strict single-home architecture: every project is showcased and described once,
 * solely inside the WORK section. B2B Portal points to the live Vercel/Shopify platform.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Anuj Sharma",
    uppercaseName: "ANUJ SHARMA",
    initials: "AS",
    role: "Full-Stack, Backend & AI Automation Engineer",
    heroLinePrefix: "Engineering",
    heroBoldOne: "scalable architecture",
    heroMiddle: "for modern",
    heroBoldTwo: "web & AI systems",
    subtitle:
      "Full-Stack, Backend & AI Automation Engineer specializing in TypeScript & PostgreSQL web platforms, resilient Python/Node.js services, MCP developer tooling, and self-hosted AI pipelines.",
    location: "Jaipur, Rajasthan, India",
    phone: "+91 83027 87915",
    phoneHref: "tel:+918302787915",
    email: "anuj23012004@gmail.com",
    github: "https://github.com/kingsprayer",
    githubLabel: "github.com/kingsprayer",
    linkedin: "https://www.linkedin.com/in/anuj-sharma-722270290/",
    linkedinLabel: "linkedin.com/in/anuj-sharma-722270290",
    resumePdf: "Anuj_Sharma_Resume_2026.pdf",
    cvPdf: "Anuj_Sharma_CV_2026.pdf",
    resumeHtml: "resume.html",
    cvHtml: "cv.html",
    heroPortrait: "assets/anuj-hero-cutout.png",
    experiencePortrait: "assets/anuj-experience-cutout.png"
  },

  techStrip: [
    { name: "TypeScript", kind: "ts" },
    { name: "Next.js", kind: "nextjs" },
    { name: "React", kind: "react" },
    { name: "Node.js", kind: "nodejs" },
    { name: "PostgreSQL", kind: "postgres" },
    { name: "FastAPI", kind: "fastapi" },
    { name: "GraphQL", kind: "graphql" },
    { name: "PyTorch", kind: "pytorch" },
    { name: "Docker", kind: "docker" },
    { name: "Vercel", kind: "vercel" }
  ],

  /**
   * Top 4 flagship projects rendered in the staggered asymmetric 2x2 showcase.
   * Each project appears ONLY here (never duplicated in More Systems or Experience).
   */
  featuredProjects: [
    {
      id: "saadaa-b2b-portal",
      title: "SAADAA B2B Wholesale Portal",
      rolePill: "Full-Stack Lead",
      stackPill: "React 19 • Vercel API • Neon Postgres • Shopify",
      status: "Live Production",
      liveUrl: "https://saadaa-b2b-catalog.vercel.app/",
      liveLabel: "saadaa-b2b-catalog.vercel.app",
      storefrontUrl: "https://saadaa.in/pages/b2b-wholesale",
      repoUrl: "https://github.com/kingsprayer/b2b-catalog-fulfillment-hub",
      mockupType: "b2b-portal",
      summary:
        "Direct B2B wholesale registration, 91-collection ordering portal & multi-department fulfillment hub deployed on Vercel Serverless, Neon PostgreSQL, and natively embedded onto Shopify.",
      highlights: [
        "Built the unified React 19 + TypeScript + Vite + Tailwind v4 wholesale portal and Express 5 / Vercel Serverless API (`api/index.mjs`) backed by Neon PostgreSQL, supporting GSTIN-verified onboarding, Supabase Email OTP sign-in, and native Shopify Liquid mounting (`saadaa.in/pages/b2b-wholesale` via `shopify-loader.js`).",
        "Engineered live Shopify 2026-01 Admin/Storefront SKU inventory sync (30s automated resync), Shopify Draft Order checkout for 50–100+ pcs orders with 25%–45% tiered wholesale margins, and an over-stock guard.",
        "Architected a scoped multi-department Admin Fulfillment Hub with role-based access control (Admin, Finance/Accounts, Dispatch, Order Tracker), official GST Tax Invoice & Sales Quotation/Proforma PDF/Excel generators, dated 4-call CRM follow-ups, and live Google Sheets sync."
      ],
      specs: [
        { k: "Live Hosting", v: "Vercel Serverless API (api/index.mjs) + Native Shopify Liquid Embed" },
        { k: "Catalog & Sync", v: "91 collections · 691 colours · 30s Shopify 2026-01 live SKU sync" },
        { k: "Database & Auth", v: "Neon PostgreSQL · Supabase Email OTP · Multi-department RBAC" },
        { k: "Fulfillment & Ops", v: "Shopify Draft Orders · GST Tax Invoice PDF/XLSX · Google Sheets sync" }
      ],
      pipeline: [
        { title: "Shopify & Portal UI", sub: "React 19 · Liquid Mount · 25–45% Slabs" },
        { title: "Vercel Serverless API", sub: "Express 5 · Email OTP · Scoped RBAC" },
        { title: "Neon PostgreSQL", sub: "Orders · Registrations · Call CRM Audit" },
        { title: "Fulfillment & Docs", sub: "Shopify Draft Orders · GST PDF · Sheets" }
      ]
    },
    {
      id: "azzurro-hotel-ops",
      title: "Azzurro Hotel Ops Engine",
      rolePill: "Systems Engineer",
      stackPill: "Python 3.11 • FastAPI • Asyncio • Hybrid NLU",
      status: "Open Source · 19 Async Tests",
      liveUrl: null,
      repoUrl: "https://github.com/kingsprayer/azzurro-hotel-ops",
      mockupType: "hotel-ops",
      summary:
        "Event-sourced autonomous hotel operations engine featuring a ≤ 3.5 req/s token-bucket HTTP client, scarcity-aware 2-opt room optimizer, SLA schedulers, and a live FastAPI control plane.",
      highlights: [
        "Designed an event-sourced canonical state engine with crash checkpointing that protects live room & booking mutations against hourly-stale REST polling snapshots.",
        "Implemented a strict ≤ 3.5 req/s token-bucket API client with exponential backoff/jitter, a scarcity-aware global room allocator with 2-opt swap refinement, and dual-worker housekeeping (4h SLA) and repair (2h SLA) schedulers.",
        "Built deterministic safety & no-refund-promise guardrails wrapping multi-provider LLM/rules NLU, paired with a real-time 20-room FastAPI floor dashboard and zero-restart CLI policy overrides (19 passing async Pytest suites)."
      ],
      specs: [
        { k: "State & Resilience", v: "Event-sourced JSON checkpoints · ≤ 3.5 req/s token bucket + backoff" },
        { k: "Optimization", v: "Scarcity-aware room protection + 2-opt cross-booking swap refinement" },
        { k: "AI Safety Gate", v: "Hybrid LLM/rules NLU with hard safety & no-refund escalation rules" },
        { k: "Control Plane", v: "FastAPI live 20-room visual floor grid + zero-restart CLI overrides" }
      ],
      pipeline: [
        { title: "Token-Bucket Client", sub: "≤ 3.5 req/s · Backoff & Jitter" },
        { title: "Event-Sourced State", sub: "Stale-Poll Guard · Checkpoints" },
        { title: "2-Opt & SLA Planner", sub: "Scarcity Rooms · 2h/4h Workers" },
        { title: "FastAPI Control UI", sub: "20-Room Grid · Hot Overrides" }
      ]
    },
    {
      id: "saadaa-content-vault",
      title: "SAADAA Content Vault & Publisher",
      rolePill: "Platform Architect",
      stackPill: "React • TypeScript • IndexedDB • Shopify GraphQL",
      status: "Open Source · 5-Gate Verified",
      liveUrl: null,
      repoUrl: "https://github.com/kingsprayer/saadaa-content-vault",
      mockupType: "content-vault",
      summary:
        "Unified Digital Asset Vault indexing 1,000+ WebP assets in a SHA-256 provenance ledger with a 5-gate serverless Shopify Admin GraphQL publisher enforcing deterministic read-back proof.",
      highlights: [
        "Built a 3-column DAM workspace (React, TypeScript, Vite, Tailwind CSS) indexing 1,000+ WebP product visuals inside an IndexedDB SHA-256 provenance ledger with side-by-side 15-slot PDP media diffing.",
        "Engineered a shared Vite/Vercel serverless Shopify Admin GraphQL proxy locked to Admin Vault governance with 5 verification gates (HTTP 401/403 caller gate, 422 approval/URL checks, 409 SKU alias handshake).",
        "Implemented deterministic KEEP/REPLACE/ADD media diffing, `productCreateMedia` READY-state polling, atomic `productReorderMedia`, safe cleanup, and slot-by-slot read-back placement receipts."
      ],
      specs: [
        { k: "DAM Core", v: "React · TypeScript · Vite · IndexedDB SHA-256 Provenance Ledger" },
        { k: "Governance Gates", v: "5-gate serverless proxy (HTTP 401/403/422/409) + SKU alias verification" },
        { k: "Publishing Loop", v: "Deterministic diff · READY polling · Atomic reorder · Read-back proof" },
        { k: "Scale", v: "1,000+ WebP assets · 15-slot PDP index · Multi-channel SKU studios" }
      ],
      pipeline: [
        { title: "DAM Studio UI", sub: "1,000+ WebP · 15-Slot Index" },
        { title: "SHA-256 Ledger", sub: "IndexedDB Provenance & Approvals" },
        { title: "5-Gate GraphQL Proxy", sub: "403/422/409 Guards · SKU Match" },
        { title: "Verified Shopify Push", sub: "READY Poll · Atomic Reorder" }
      ]
    },
    {
      id: "internal-content-workflow",
      title: "Content Workflow & Asset Platform",
      rolePill: "Full-Stack Lead",
      stackPill: "Next.js • Supabase • PostgreSQL • Vitest",
      status: "Production Platform · 199 Tests",
      liveUrl: null,
      repoUrl: null,
      mockupType: "workflow-platform",
      summary:
        "End-to-end internal campaign, shoot scheduling, and asset approval platform on Supabase PostgreSQL with 30+ tables, 12 RBAC roles, advisory-locked RPCs, and 199 Vitest unit tests.",
      highlights: [
        "Architected a full-lifecycle creative operations web platform in Next.js (App Router), React, strict TypeScript, Tailwind CSS, and Supabase PostgreSQL with Google OAuth / Magic Link authentication and 12 granular RBAC roles.",
        "Authored concurrency-safe Postgres RPCs using advisory locks to guarantee collision-free sequential asset IDs across parallel team submissions.",
        "Integrated Google Docs brief syncing, Google Calendar shoot scheduling, Gmail SMTP alerts, 5 automated Vercel Cron jobs, and 199 Vitest unit tests spanning 48 test files."
      ],
      specs: [
        { k: "Web Architecture", v: "Next.js (App Router) · React · Strict TypeScript · Tailwind CSS" },
        { k: "Database & Security", v: "Supabase PostgreSQL · 30+ tables · RLS · 12 RBAC roles" },
        { k: "Concurrency", v: "Advisory-locked Postgres RPCs for collision-free sequential IDs" },
        { k: "Automation & QA", v: "Google Docs/Calendar/SMTP · 5 Vercel Cron jobs · 199 Vitest tests" }
      ],
      pipeline: [
        { title: "Next.js App Router", sub: "Campaign Briefs · Shoot Queues" },
        { title: "Supabase & RLS", sub: "30+ Tables · 12 RBAC Roles" },
        { title: "Advisory-Lock RPCs", sub: "Collision-Free Sequential IDs" },
        { title: "Cron & Vitest QA", sub: "5 Vercel Crons · 199 Unit Tests" }
      ]
    }
  ],

  /**
   * Additional distinct engineering systems & open-source tools inside the same WORK section.
   * Zero overlap with featuredProjects above — every project is described exactly once.
   */
  moreProjects: [
    {
      id: "colour-calibrator-mcp",
      title: "Colour Calibrator MCP & Agent Telemetry",
      category: "ai",
      categoryLabel: "AI & MCP",
      rolePill: "Tooling Author",
      stackPill: "Node.js • MCP SDK • Sharp • CIEDE2000",
      repoUrl: null,
      summary:
        "10-tool stdio Model Context Protocol (MCP) server, CLI, and interactive sidecar performing ICC-aware CIE L*a*b* garment calibration (CIEDE2000 ΔE₀₀ ≤ 0.35), paired with a live wall-clock task-telemetry ETA sidecar (14 automated tests).",
      highlights: [
        "Engineered a 10-tool stdio MCP server and local HTTP sidecar using `@modelcontextprotocol/sdk`, Sharp, and Zod for hue-preserving gamut mapping with skin/background protection and 2-pass closed-loop convergence (CIEDE2000 ΔE ≤ 0.35).",
        "Built a companion real-time agent task-telemetry sidecar panel forecasting adaptive wall-clock delivery ETAs across live multi-step checklists, verified by 14 Node Test Runner suites."
      ],
      specs: [
        { k: "Protocol", v: "10-tool stdio Model Context Protocol (MCP) Server + CLI" },
        { k: "Color Science", v: "ICC-aware CIE L*a*b* · 2-pass CIEDE2000 convergence (ΔE ≤ 0.35)" },
        { k: "Telemetry Sidecar", v: "Real-time checklist completion & adaptive wall-clock ETA forecast" },
        { k: "Verification", v: "14 passing Node Test Runner automated test suites" }
      ]
    },
    {
      id: "local-ai-photo-studio-mps",
      title: "Local AI Photo Studio (Apple Silicon MPS)",
      category: "ai",
      categoryLabel: "AI & MCP",
      rolePill: "AI / CV Engineer",
      stackPill: "FastAPI • PyTorch MPS • SDXL • ControlNet • Three.js",
      repoUrl: "https://github.com/kingsprayer/local-ai-photo-studio-mps",
      summary:
        "Self-hosted Apple Silicon 4K e-commerce diffusion & CV workstation supporting packshot, scene, and 3D pose-guided generation with SAM, Real-ESRGAN, and local Ollama QA at zero API cost.",
      highlights: [
        "Orchestrated RealVisXL/SDXL, ControlNet OpenPose, SAM 2.1 segmentation, and Real-ESRGAN 4x upscaling locally over Apple Silicon PyTorch MPS with FastAPI WebSocket job progress.",
        "Paired with an interactive Three.js 3D pose rig, local Ollama (gemma3:4b) automated QA checklists, and a browser review gallery eliminating external generative API fees."
      ],
      specs: [
        { k: "Local Inference", v: "PyTorch MPS · RealVisXL/SDXL · ControlNet · SAM 2.1 · Real-ESRGAN" },
        { k: "Interactive Studio", v: "FastAPI WebSockets · Three.js 3D OpenPose rig · Review gallery" },
        { k: "Automated QA", v: "Local Ollama (gemma3:4b) VLM quality checklists" },
        { k: "Economics", v: "100% self-hosted on Apple Silicon · $0 per-image API spend" }
      ]
    },
    {
      id: "clipsort-ai-video-studio",
      title: "ClipSort — Video Clip Segmentation Studio",
      category: "media",
      categoryLabel: "Media & Vision",
      rolePill: "CV & Media",
      stackPill: "Python • Flask • OpenCV • Faster-Whisper • FFmpeg",
      repoUrl: "https://github.com/kingsprayer/clipsort-ai-video-studio",
      summary:
        "Local multimodal Flask workstation that classifies raw shoot footage into 6 structured edit bins (Hooks, A-Roll, B-Roll, CTA, Endscreens, Outtakes) with lossless FFmpeg stream-copy export.",
      highlights: [
        "Fused OpenCV frame signals (face/gaze presence, 32-bin histogram scene cuts, optical motion flow) with Faster-Whisper speech transcripts for complete timeline coverage.",
        "Exports structured editorial folders using lossless `ffmpeg -c copy` via `ThreadPoolExecutor`, avoiding re-encoding quality loss and wait times."
      ],
      specs: [
        { k: "Vision Cues", v: "OpenCV face/gaze tracking · Histogram scene cuts · Optical flow" },
        { k: "Speech NLP", v: "Faster-Whisper local timestamped speech & Hook/CTA detection" },
        { k: "Editorial Bins", v: "Hooks · A-Roll · B-Roll · CTA · Endscreens · Outtakes" },
        { k: "Export Engine", v: "Lossless FFmpeg stream-copy (`-c copy`) with multi-threaded workers" }
      ]
    },
    {
      id: "multilingual-neural-video-dubbing",
      title: "9-Language Neural Video Dubbing Pipeline",
      category: "media",
      categoryLabel: "Media & Vision",
      rolePill: "Media Systems",
      stackPill: "Python • Swift • Demucs • Praat • Edge-TTS • Resolve",
      repoUrl: "https://github.com/kingsprayer/multilingual-neural-video-dubbing",
      summary:
        "Pan-India video localization pipeline combining Demucs stem isolation, Praat pitch/loudness calibration, Edge-TTS regional voices, native Swift CoreGraphics Indic overlays, and DaVinci Resolve scripting.",
      highlights: [
        "Separates clean background music stems with Demucs, normalizes vocal pitch and loudness via Praat, and synthesizes natural regional Indian tracks across 9 languages using Edge-TTS.",
        "Authored a native macOS Swift CoreGraphics text renderer for crisp Indic-script broadcast overlays alongside scripted DaVinci Resolve timeline automation."
      ],
      specs: [
        { k: "Audio DSP", v: "Demucs stem isolation · Praat pitch/loudness lock · Edge-TTS" },
        { k: "Indic Rendering", v: "Native Swift CoreGraphics renderer for glitch-free Indic typography" },
        { k: "Coverage", v: "9-language pan-India localization workflow" },
        { k: "NLE Automation", v: "FFmpeg compositing + scripted DaVinci Resolve timeline builders" }
      ]
    },
    {
      id: "slack-gemini-auto-reply-bot",
      title: "Slack Gemini Auto-Reply Bot",
      category: "automation",
      categoryLabel: "Automation",
      rolePill: "Automation",
      stackPill: "Python • Gemini 2.5 Flash • SQLite WAL • Docker",
      repoUrl: "https://github.com/kingsprayer/slack-gemini-auto-reply-bot",
      summary:
        "24/7 human-in-the-loop Slack assistant powered by Gemini 2.5 Flash, SQLite WAL state persistence, and interactive DM Approve/Edit/Dismiss cards guaranteeing zero unapproved messages.",
      highlights: [
        "Streams Slack Socket Mode channel events into contextual Gemini 2.5 Flash drafts stored in crash-safe SQLite WAL tables and routed to interactive human DM approval cards.",
        "Packaged with health-check endpoints, persistent macOS LaunchAgent supervision, and Docker/Render deployment configurations."
      ],
      specs: [
        { k: "LLM Engine", v: "Gemini 2.5 Flash thread-aware draft synthesis" },
        { k: "Human Gate", v: "Interactive Slack DM cards (Approve / Edit / Dismiss)" },
        { k: "Storage", v: "SQLite WAL ledger for concurrent crash-safe draft tracking" },
        { k: "Runtime", v: "Docker · Render blueprint · macOS LaunchAgent daemon" }
      ]
    },
    {
      id: "easycom-daily-kpi-slack",
      title: "EasyEcom Daily KPI ETL & Slack Alerts",
      category: "automation",
      categoryLabel: "Automation",
      rolePill: "Backend ETL",
      stackPill: "Node.js v22 • Express • GitHub Actions • Slack",
      repoUrl: "https://github.com/kingsprayer/easycom-daily-kpi-slack",
      summary:
        "Zero-dependency Node.js v22 scheduled ERP KPI ETL pipeline paired with an Express monitoring dashboard and automated 08:30 AM IST GitHub Actions Slack Block Kit digests.",
      highlights: [
        "Eliminated brittle manual reporting with a zero-dependency Node.js v22 REST ETL pipeline computing daily commerce KPIs and publishing formatted Slack Block Kit briefings.",
        "Paired with a lightweight Express status dashboard and scheduled GitHub Actions cron orchestration."
      ],
      specs: [
        { k: "ETL Core", v: "Zero-dependency Node.js v22 scheduled REST ingestion" },
        { k: "Alerting", v: "GitHub Actions 08:30 AM IST Slack Block Kit automation" },
        { k: "Observability", v: "Express monitoring dashboard for run health & KPI snapshots" }
      ]
    },
    {
      id: "multi-agent-marketing-intel",
      title: "Multi-Agent Marketing Intelligence",
      category: "ai",
      categoryLabel: "AI & MCP",
      rolePill: "AI Systems",
      stackPill: "Python • FastAPI • Playwright • Multi-Agent",
      repoUrl: "https://github.com/kingsprayer/multi-agent-marketing-intel",
      summary:
        "FastAPI multi-agent research orchestrator automating competitor ad spying, persona synthesis, and creative brief generation with persistent memory and human-in-the-loop governance.",
      highlights: [
        "Coordinated specialized research, competitor ad-spy, and persona-synthesis agents over FastAPI with Playwright extraction and structured memory persistence.",
        "Enforced human approval checkpoints before creative briefs move downstream."
      ],
      specs: [
        { k: "Orchestrator", v: "FastAPI multi-agent runtime with persistent structured memory" },
        { k: "Data Ingest", v: "Playwright web & competitor ad extraction" },
        { k: "Governance", v: "Human-in-the-loop review checkpoints on briefs & insights" }
      ]
    },
    {
      id: "instagram-autonomous-content-agent",
      title: "Autonomous Instagram Content Agent",
      category: "ai",
      categoryLabel: "AI & MCP",
      rolePill: "Agent Builder",
      stackPill: "Python • Claude API • FFmpeg • Meta Graph API",
      repoUrl: "https://github.com/kingsprayer/instagram-autonomous-content-agent",
      summary:
        "Autonomous daily meme, carousel, and reel studio pairing Claude copywriting, procedural FFmpeg music/video synthesis, a human approval dashboard, and Meta Graph API publishing.",
      highlights: [
        "Generates daily visual carousels and reels using Claude copywriting and procedural FFmpeg audio/video rendering.",
        "Routes every asset through a local approval dashboard prior to automated Meta Graph API publication."
      ],
      specs: [
        { k: "Generation", v: "Claude API copywriting + FFmpeg procedural music & reel synth" },
        { k: "Publishing", v: "Approval review dashboard + Meta Graph API delivery" }
      ]
    },
    {
      id: "procedural-motion-graphics-toolkit",
      title: "Procedural Motion Graphics Toolkit",
      category: "media",
      categoryLabel: "Media & Vision",
      rolePill: "Creative Tech",
      stackPill: "Canvas2D • GSAP • Python • FFmpeg",
      repoUrl: "https://github.com/kingsprayer/procedural-motion-graphics-toolkit",
      summary:
        "Interactive HTML5 Canvas2D/GSAP motion graphics lab paired with a zero-dependency Python 60fps procedural video & FFmpeg rendering pipeline.",
      highlights: [
        "Built reusable browser Canvas2D/GSAP kinetic typography and motion templates for rapid creative prototyping.",
        "Paired with a zero-dependency Python 60fps procedural frame generator piping cleanly into FFmpeg."
      ],
      specs: [
        { k: "Interactive Lab", v: "HTML5 Canvas2D + GSAP procedural motion templates" },
        { k: "Batch Renderer", v: "Zero-dependency Python 60fps procedural FFmpeg pipeline" }
      ]
    },
    {
      id: "spectracraft-color-studio",
      title: "SpectraCraft Color Studio",
      category: "automation",
      categoryLabel: "Automation",
      rolePill: "Frontend & A11y",
      stackPill: "Vanilla JS • Canvas API • WCAG AA/AAA",
      repoUrl: "https://github.com/kingsprayer/spectracraft-color-studio",
      summary:
        "Zero-dependency browser color science studio offering precision pixel eyedropper sampling, dominant image palette extraction, and live WCAG AA/AAA contrast verification.",
      highlights: [
        "Runs 100% client-side with zero runtime dependencies for instant color sampling, palette extraction, and accessible contrast auditing.",
        "Built to streamline UI token verification and visual QA across web products."
      ],
      specs: [
        { k: "Capabilities", v: "Precision pixel eyedropper · Dominant palette extractor" },
        { k: "Accessibility", v: "Live WCAG 2.1 AA / AAA contrast ratio verification" }
      ]
    }
  ],

  /**
   * Asymmetric 2x2 Bento Grid ("Why Partner With Me") — pure engineering principles.
   * Zero repeated project descriptions.
   */
  principles: [
    {
      id: "reliability",
      size: "tall",
      visual: "code-beam",
      title: "Production-Grade Reliability",
      description:
        "Deterministic APIs, relational PostgreSQL integrity, crash-safe state recovery, and automated test suites engineered for zero-surprise releases."
    },
    {
      id: "performance",
      size: "compact",
      visual: "wave",
      title: "Performance-First Mindset",
      description:
        "Lean zero-bloat frontends, lossless media processing, strict rate-limit discipline, and responsive edge delivery across every critical path."
    },
    {
      id: "scalable",
      size: "compact",
      visual: "servers",
      title: "Scalable Full-Stack & Cloud",
      description:
        "Serverless APIs, concurrency-safe schemas, scoped multi-department RBAC, and self-hosted Apple Silicon inference built to grow cleanly with load."
    },
    {
      id: "impact",
      size: "tall",
      visual: "globe",
      title: "Applied AI & Business Impact",
      description:
        "End-to-end ownership pairing applied LLMs, computer vision, and protocol tooling with human-in-the-loop guardrails that eliminate manual bottlenecks."
    }
  ],

  /**
   * Experience & Credentials timeline.
   * Deliberately scoped to organizational ownership, outcomes, and academic credentials
   * WITHOUT re-describing individual projects from the WORK section.
   */
  experience: [
    {
      org: "Saadaa Design (saadaa.in)",
      title: "Full-Stack, Backend & AI Automation",
      period: "Aug 2026 – Present",
      location: "Jaipur, Rajasthan",
      bullets: [
        "Own end-to-end engineering architecture across wholesale commerce infrastructure, internal operational platforms, API governance, and relational PostgreSQL data modeling.",
        "Lead applied AI, computer-vision, and multimodal automation initiatives that cut cross-team manual effort and eliminate recurring external inference spend."
      ]
    },
    {
      org: "Cynbit Technologies",
      title: "Software & QA Automation Intern",
      period: "Jun 2024 – Aug 2024",
      location: "Jaipur, Rajasthan",
      bullets: [
        "Automated end-to-end browser UI test and verification suites across client web applications, cutting routine regression turnaround by ~35%.",
        "Built Python structured data-validation scripts and partnered with senior engineers on responsive frontend UI/UX refinements."
      ]
    },
    {
      org: "Poornima College of Engineering",
      title: "B.Tech in Computer Science & Engineering",
      period: "2022 – 2026",
      location: "Jaipur, Rajasthan",
      bullets: [
        "Coursework in Data Structures & Algorithms, Artificial Intelligence & Machine Learning, Web Development, Data Analysis, and UI/UX Design."
      ]
    },
    {
      org: "Technical Certifications",
      title: "Verified Industry Credentials",
      period: "2024 – 2026",
      location: "SmartED · Cynbit",
      bullets: [
        "Data Science — SmartED (ID: CCC7061, Dec 2026) · AI & Prompt Engineering · UI/UX Development."
      ]
    }
  ],

  /**
   * Clean 4-column Technical Architecture Matrix (authentic replacement for fake testimonials).
   */
  stackGroups: [
    {
      index: "01",
      title: "Languages & Frontend",
      subtitle: "Strict types, accessible UI & fast client architectures",
      items: [
        "TypeScript",
        "Python",
        "JavaScript (ES6+)",
        "SQL",
        "Swift",
        "C (arm64)",
        "Next.js (App Router)",
        "React 19",
        "Vite",
        "Tailwind CSS"
      ]
    },
    {
      index: "02",
      title: "Backend, Data & Cloud",
      subtitle: "Fault-tolerant APIs, relational locking & serverless ops",
      items: [
        "Node.js (v22)",
        "Express 5",
        "FastAPI",
        "Flask",
        "PostgreSQL / Neon",
        "Supabase (Auth / RLS)",
        "Shopify GraphQL",
        "Vercel Serverless & Cron",
        "SQLite (WAL)",
        "Docker & GitHub Actions",
        "Vitest & Pytest"
      ]
    },
    {
      index: "03",
      title: "AI, MCP & Vision",
      subtitle: "Local Apple Silicon inference, agents & protocol servers",
      items: [
        "Model Context Protocol",
        "Gemini API",
        "Claude API",
        "Ollama",
        "PyTorch (MPS)",
        "SDXL / RealVisXL",
        "ControlNet",
        "SAM 2.1",
        "Real-ESRGAN",
        "OpenCV",
        "Faster-Whisper"
      ]
    },
    {
      index: "04",
      title: "Media, Color & Ops",
      subtitle: "Perceptual color science, DSP & workflow integrations",
      items: [
        "CIE L*a*b* / CIEDE2000",
        "Sharp",
        "FFmpeg",
        "Demucs & Praat",
        "Edge-TTS",
        "Swift CoreGraphics",
        "DaVinci Resolve API",
        "Three.js / WebGL",
        "GSAP / Canvas2D",
        "Playwright",
        "Google Sheets / OpenXML"
      ]
    }
  ]
};
