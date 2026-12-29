import type { Locale } from "@/types/i18n";

export interface Dictionary {
  preloader: {
    words: string[];
    skipHint: string;
  };
  nav: {
    home: string;
    projects: string;
    coreStack: string;
    about: string;
    experience: string;
    activity: string;
    contact: string;
    cv: string;
    menu: string;
    close: string;
    navLabel: string;
    socialsTitle: string;
    downloadCv: string;
  };
  hero: {
    headlineLine1Sans: string;
    headlineLine1Serif: string;
    headlineLine2Prefix: string;
    rotatingKeywords: string[];
    keywordHint: string;
    intro: string;
    downloadCv: string;
    selectedWorks: string;
    copyEmail: string;
    emailCopied: string;
    ledgerRoleLabel: string;
    ledgerRoleValue: string;
    ledgerFocusLabel: string;
    ledgerFocusValue: string;
    ledgerProfilesLabel: string;
    catAria: string;
    catMessages: string[];
  };
  coreStack: {
    tag: string;
    titleSans: string;
    titleSerif: string;
    indexStrip: string;
    categoryMeta: {
      number: string;
      titleSans: string;
      titleSerif: string;
    }[];
    keycapDeck: {
      hint: string;
      keyBadgePrefix: string;
      keys: {
        id:
          | "git"
          | "docker"
          | "actions"
          | "vercel"
          | "linux"
          | "postman"
          | "vitest"
          | "playwright"
          | "figma"
          | "sentry";
        keyLabel: string;
        name: string;
        category: string;
        note: string;
      }[];
    };
    patchbay: {
      tag: string;
      titleSans: string;
      titleSerif: string;
      hint: string;
      routesLabel: string;
      liveCountSuffix: string;
      disconnected: string;
      resetLabel: string;
      idleTargetDetail: string;
      sources: {
        id: "frontend" | "backend" | "database";
        name: string;
        detail: string;
      }[];
      targets: {
        id: "ux" | "security" | "scale";
        name: string;
        detail: string;
      }[];
      insights: Record<string, string>;
    };
    frontendShowcase: {
      filename: string;
      badge: string;
      pillars: { label: string; value: string }[];
    };
    dbPreview: {
      tag: string;
      engine: string;
      rows: { key: string; value: string }[];
    };
    backendCalls: {
      tag: string;
      replay: string;
      hintRunning: string;
      hintRetry: string;
      hintAllGood: string;
    };
    aiLattice: {
      phases: [string, string, string];
      doneLabel: string;
      replay: string;
    };
  };
  about: {
    tag: string;
    titleSans: string;
    titleSerif: string;
    markerBio: {
      prefix: string;
      underline: string;
      mid1: string;
      circle: string;
      mid2: string;
      box: string;
      mid3: string;
      strike: string;
      suffix: string;
    };
    replayMarks: string;
    lanyardHint: string;
    facts: { label: string; value: string }[];
    principlesHeading: string;
    findMeHeading: string;
  };
  works: {
    tag: string;
    titleSans: string;
    titleSerif: string;
    viewAll: string;
    featuredTag: string;
    readCaseStudy: string;
    emptyState: string;
    coverSlot: string;
    folderDossier: {
      tag: string;
      title: string;
      hint: string;
      modeFlap: string;
      modeBook: string;
      activeBadge: string;
      pages: {
        tab: string;
        title: string;
        subtitle: string;
        ctaLabel: string;
      }[];
    };
  };
  archive: {
    tag: string;
    titleSans: string;
    titleSerif: string;
    subtitle: string;
    filters: {
      all: string;
      fullstack: string;
      backend: string;
      frontend: string;
      mobile: string;
      opensource: string;
    };
    live: string;
    repo: string;
    emptyCategory: string;
  };
  caseStudy: {
    backToProjects: string;
    liveDemo: string;
    sourceCode: string;
    tldrLabel: string;
    problem: string;
    solution: string;
    outcomes: string;
    role: string;
    timeline: string;
    previous: string;
    next: string;
    galleryLabel: string;
  };
  experience: {
    tag: string;
    titleSans: string;
    titleSerif: string;
    canopyTag: string;
    rootTag: string;
    educationTag: string;
  };
  activity: {
    tag: string;
    titleSans: string;
    titleSerif: string;
    subtitle: string;
    last12Months: string;
    contributionsLabel: string;
    contributionSingular: string;
    contributionPlural: string;
    inLast12: string;
    inYear: string;
    emptyNotice: string;
  };
  receipt: {
    headerSub: string;
    role: string;
    status: string;
    open: string;
    busy: string;
    total: string;
    ready: string;
    tearHint: string;
    tornCopied: string;
    tornDone: string;
    print: string;
    printing: string;
    reprint: string;
    idlePrompt: string;
    msgDispatched: string;
    msgFrom: string;
    msgCompany: string;
    msgReplyTo: string;
    msgTopic: string;
    msgNote: string;
    msgDelivered: string;
    msgTearHint: string;
    viewCandidateCard: string;
  };
  cta: {
    tag: string;
    titleSans: string;
    titleSerif: string;
    subtitle: string;
    formTag: string;
    topicLabel: string;
    topics: {
      id: "fulltime" | "project" | "consulting" | "general";
      label: string;
    }[];
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    submittingLabel: string;
    successTitle: string;
    successSub: string;
    sendAnother: string;
    genericError: string;
    emailNote: string;
  };
  bannerCta: {
    eyebrow: string;
    titleSans: string;
    titleSerif: string;
    subtitle: string;
    consoleTag: string;
    timelineLabel: string;
    timelines: {
      id: "asap" | "quarter" | "exploring";
      label: string;
      note: string;
    }[];
    statusOpen: string;
    statusBusy: string;
    locationPill: string;
    previewLabel: string;
    toLabel: string;
    subjectLabel: string;
    timingPrefix: string;
    deliverablesLabel: string;
    stackLabel: string;
    bestForLabel: string;
    sendEmailPrefix: string;
    copyEmail: string;
    copiedLabel: string;
    downloadCv: string;
    jumpPrinter: string;
    modes: {
      id: string;
      number: string;
      tab: string;
      pagerLine1: string;
      pagerLine2: string;
      headline: string;
      summary: string;
      deliverables: string[];
      stack: string[];
      bestFor: string;
      mailSubject: string;
      mailBody: string;
    }[];
  };
  footer: {
    closingNote: string;
    navHeading: string;
    connectHeading: string;
    sayHiTitle: string;
    sayHiSubtitle: string;
    sayHiCta: string;
    statusOpen: string;
    statusBusy: string;
    backToTop: string;
    mascotAria: string;
    mascotQuips: string[];
  };
  scrollMask: {
    tag: string;
    titleSans: string;
    titleSerif: string;
    subtitle: string;
    scrollCue: string;
    imageAlt: string;
  };
  ribbons: {
    front: string[];
    back: string[];
  };
  dividers: {
    about: string;
    works: string;
    experience: string;
    cta: string;
    contact: string;
  };
}

export const dictionary: Record<Locale, Dictionary> = {
  en: {
    preloader: {
      words: ["hello", "halo", "bonjour"],
      skipHint: "Click or press Esc to skip · plays once per session",
    },
    nav: {
      home: "Home",
      projects: "Projects",
      coreStack: "Core Stack",
      about: "About Me",
      experience: "Experience",
      activity: "Activity",
      contact: "Contact",
      cv: "CV",
      menu: "Menu",
      close: "Close",
      navLabel: "[ NAVIGATION ]",
      socialsTitle: "Connect",
      downloadCv: "Download CV",
    },
    hero: {
      headlineLine1Sans: "Engineering",
      headlineLine1Serif: "software",
      headlineLine2Prefix: "that feels",
      rotatingKeywords: ["effortless.", "reliable.", "scalable.", "memorable."],
      keywordHint: "Hover or drag letters",
      intro:
        "I'm Dhandi Fajar (Fajar Ramadhandi Hidayat) — a Fullstack Software Engineer & Information Systems student crafting fast web and mobile products with Next.js, Laravel, Flutter, and AI.",
      downloadCv: "Download CV",
      selectedWorks: "Selected Works",
      copyEmail: "Copy Email",
      emailCopied: "Email copied!",
      ledgerRoleLabel: "ROLE",
      ledgerRoleValue: "Fullstack SWE",
      ledgerFocusLabel: "CORE FOCUS",
      ledgerFocusValue: "Next.js · Laravel · Flutter · AI",
      ledgerProfilesLabel: "PROFILES",
      catAria: "Dhandi's ASCII cat companion — click to chat",
      catMessages: [
        "hi! welcome to Dhandi's portfolio 👋",
        "try hovering or clicking 'effortless.' ↑",
        "looking for a Fullstack SWE? scroll ↓",
        "psst... I'm also hiding in the footer!",
        "click me anytime for a quick hello ✦",
      ],
    },
    coreStack: {
      tag: "[ TECHNICAL ARSENAL ]",
      titleSans: "Core",
      titleSerif: "Stack",
      indexStrip: "01 FRONTEND · 02 BACKEND · 03 DATABASE · 04 TOOLS · 05 AI & AGENTS",
      categoryMeta: [
        { number: "01", titleSans: "Frontend", titleSerif: "Engineering" },
        { number: "02", titleSans: "Backend", titleSerif: "& APIs" },
        { number: "03", titleSans: "Database", titleSerif: "& Data" },
        { number: "04", titleSans: "Tools", titleSerif: "& Workflow" },
        { number: "05", titleSans: "AI &", titleSerif: "Agents" },
      ],
      keycapDeck: {
        hint: "Hover, click, or tap a key",
        keyBadgePrefix: "KEY",
        keys: [
          {
            id: "git",
            keyLabel: "G",
            name: "Git & GitHub",
            category: "VERSIONING",
            note: "Clean commits, PR reviews, and branching workflows built for teams.",
          },
          {
            id: "docker",
            keyLabel: "D",
            name: "Docker",
            category: "CONTAINERS",
            note: "Reproducible local and production parity without environment drift.",
          },
          {
            id: "actions",
            keyLabel: "A",
            name: "GitHub Actions",
            category: "CI / CD",
            note: "Automated lint, typecheck, and test gates on every pull request.",
          },
          {
            id: "vercel",
            keyLabel: "V",
            name: "Vercel",
            category: "EDGE DEPLOY",
            note: "Preview URLs per branch and fast zero-downtime edge releases.",
          },
          {
            id: "linux",
            keyLabel: "L",
            name: "Linux / Bash",
            category: "SHELL",
            note: "Comfortable scripting builds, logs, SSH ops, and server diagnostics.",
          },
          {
            id: "postman",
            keyLabel: "P",
            name: "Postman",
            category: "API QA",
            note: "Structured endpoint collections to verify auth flows and edge cases.",
          },
          {
            id: "vitest",
            keyLabel: "T",
            name: "Vitest / Jest",
            category: "UNIT TESTS",
            note: "Fast unit and integration checks guarding core business logic.",
          },
          {
            id: "playwright",
            keyLabel: "W",
            name: "Playwright",
            category: "E2E QA",
            note: "End-to-end browser verification across critical user flows.",
          },
          {
            id: "figma",
            keyLabel: "F",
            name: "Figma",
            category: "DESIGN SYNC",
            note: "Translating spacing, typography, and tokens accurately into code.",
          },
          {
            id: "sentry",
            keyLabel: "S",
            name: "Sentry",
            category: "MONITORING",
            note: "Actionable stack traces and runtime alerts before users report bugs.",
          },
        ],
      },
      patchbay: {
        tag: "[ INTERACTIVE · ARCHITECTURE PATCHBAY ]",
        titleSans: "Wire the stack",
        titleSerif: "end-to-end",
        hint: "Drag any plug to unplug or re-route a layer into a different outcome — or brush across the cables.",
        routesLabel: "[ ACTIVE SIGNAL ROUTES ]",
        liveCountSuffix: "LIVE",
        disconnected: "Unplugged",
        resetLabel: "Reset wiring",
        idleTargetDetail: "Waiting for signal",
        sources: [
          { id: "frontend", name: "Frontend UI", detail: "RSC & Typed UI" },
          { id: "backend", name: "Backend API", detail: "Node · Auth · Zod" },
          { id: "database", name: "PostgreSQL", detail: "Indexed SQL & RLS" },
        ],
        targets: [
          { id: "ux", name: "Fast UX", detail: "Waiting for signal" },
          { id: "security", name: "Data Guard", detail: "Waiting for signal" },
          { id: "scale", name: "Ship Ready", detail: "Waiting for signal" },
        ],
        insights: {
          "frontend:ux": "Server Components & lean bundles keep interactions snappy.",
          "frontend:security": "Strict TypeScript & Zod schemas guard every user input.",
          "frontend:scale": "Modular component boundaries keep UI iteration fast.",
          "backend:ux": "Low-latency APIs & smart caching cut waiting states.",
          "backend:security": "Validated endpoints, auth middleware, and clear error contracts.",
          "backend:scale": "Predictable services & CI checks keep releases dependable.",
          "database:ux": "Targeted SQL indexes eliminate slow page queries.",
          "database:security": "Normalized schemas & Row Level Security isolate data safely.",
          "database:scale": "Versioned migrations & pooling handle growth cleanly.",
        },
      },
      frontendShowcase: {
        filename: "ui/design-system.tsx",
        badge: "RSC · WCAG AA",
        pillars: [
          { label: "RENDERING", value: "Server + Client" },
          { label: "STYLING", value: "Design Tokens" },
          { label: "MOTION", value: "GPU · 60 FPS" },
        ],
      },
      dbPreview: {
        tag: "[ SCHEMA & RLS ]",
        engine: "POSTGRES 16",
        rows: [
          { key: "INDEX", value: "btree (status, sort_order)" },
          { key: "POLICY", value: "RLS: public read · auth write" },
          { key: "MIGRATE", value: "versioned SQL · zero drift" },
        ],
      },
      backendCalls: {
        tag: "[ LIVE API PIPELINE ]",
        replay: "Replay",
        hintRunning: "Running request lifecycle...",
        hintRetry: "Cold cache miss — click REDIS chip to retry",
        hintAllGood: "All checks passed cleanly.",
      },
      aiLattice: {
        phases: [
          "Routing via AI Gateway",
          "Embedding RAG context",
          "Invoking MCP tools",
        ],
        doneLabel: "Agent ready in",
        replay: "Replay",
      },
    },
    about: {
      tag: "[ 02 / ABOUT ME ]",
      titleSans: "The engineer",
      titleSerif: "behind the craft",
      markerBio: {
        prefix: "I bridge ",
        underline: "product goals",
        mid1: ", crisp user experience, and ",
        circle: "solid architecture",
        mid2: ". I care deeply about shipping ",
        box: "fast, readable code",
        mid3: " — built for real teams, with no ",
        strike: "bloated",
        suffix: " over-engineering.",
      },
      replayMarks: "Replay marks",
      lanyardHint: "Drag, swing, or click the badge to flip",
      facts: [
        { label: "BASE", value: "Surabaya, ID (WIB)" },
        { label: "DISCIPLINE", value: "Fullstack & UI/UX" },
        { label: "ACADEMIC", value: "IS · GPA 3.79 / 4.00" },
      ],
      principlesHeading: "[ ENGINEERING PRINCIPLES ]",
      findMeHeading: "Find me at",
    },
    works: {
      tag: "[ SELECTED ]",
      titleSans: "Selected",
      titleSerif: "Works",
      viewAll: "View all projects →",
      featuredTag: "[ 01 / FEATURED ]",
      readCaseStudy: "Read Case Study →",
      emptyState: "Projects are being curated. Check back soon or add one via /admin.",
      coverSlot: "16:10 COVER SLOT",
      folderDossier: {
        tag: "[ INTERACTIVE DOSSIER ]",
        title: "Open the project & CV folder",
        hint: "Click the folder to open, hover or drag pages out, or switch Flap / Book mode.",
        modeFlap: "Flap",
        modeBook: "Book",
        activeBadge: "SELECTED PAGE",
        pages: [
          {
            tab: "Case Studies",
            title: "Curated Case Studies",
            subtitle: "Fullstack systems, APIs, and measurable engineering outcomes.",
            ctaLabel: "Browse all projects →",
          },
          {
            tab: "Resume / CV",
            title: "Dhandi Fajar — Resume",
            subtitle: "HR-ready overview covering roles, core stack, and direct contact.",
            ctaLabel: "Open / Request CV →",
          },
          {
            tab: "Architecture",
            title: "System Blueprint",
            subtitle: "How Next.js App Router, APIs, and PostgreSQL RLS connect end-to-end.",
            ctaLabel: "Inspect Core Stack →",
          },
        ],
      },
    },
    archive: {
      tag: "[ ARCHIVE ]",
      titleSans: "All",
      titleSerif: "Projects",
      subtitle:
        "Selected fullstack, backend, and frontend case studies — filter by focus area. Every published item is managed directly from /admin.",
      filters: {
        all: "All",
        fullstack: "Fullstack",
        backend: "Backend",
        frontend: "Frontend",
        mobile: "Mobile",
        opensource: "Open Source",
      },
      live: "Live",
      repo: "GitHub",
      emptyCategory: "No published projects in this category yet.",
    },
    caseStudy: {
      backToProjects: "← Back to Projects",
      liveDemo: "Live Demo ↗",
      sourceCode: "Source Code",
      tldrLabel: "[ HR TL;DR — EXECUTIVE SUMMARY ]",
      problem: "Problem",
      solution: "Solution",
      outcomes: "Outcomes",
      role: "ROLE",
      timeline: "YEAR",
      previous: "Previous",
      next: "Next",
      galleryLabel: "[ PROJECT GALLERY ]",
    },
    experience: {
      tag: "[ TRACK RECORD ]",
      titleSans: "Experience",
      titleSerif: "& Leadership",
      canopyTag: "[ CAREER BRANCHES ]",
      rootTag: "[ ROOTS & FOUNDATION ]",
      educationTag: "[ EDUCATION ]",
    },
    activity: {
      tag: "[ 05 / ACTIVITY ]",
      titleSans: "Code footprint",
      titleSerif: "on GitHub",
      subtitle:
        "Each bar represents a single day of public GitHub commits. Taller bars mean heavier shipping days.",
      last12Months: "Last 12 mo",
      contributionsLabel: "contributions",
      contributionSingular: "contribution",
      contributionPlural: "contributions",
      inLast12: "in the last 12 months",
      inYear: "in",
      emptyNotice: "Offline fallback — connect network to load live data",
    },
    receipt: {
      headerSub: "CANDIDATE SUMMARY · #2026-01",
      role: "ROLE",
      status: "STATUS",
      open: "OPEN TO WORK",
      busy: "AVAILABLE SOON",
      total: "SUMMARY",
      ready: "READY TO SHIP",
      tearHint: "TEAR OFF TO COPY EMAIL",
      tornCopied: "Torn & email copied!",
      tornDone: "Receipt torn off!",
      print: "PRINT",
      printing: "PRINTING...",
      reprint: "PRINT ANOTHER",
      idlePrompt: "PRESS PRINT TO DISPENSE",
      msgDispatched: "MESSAGE DISPATCHED",
      msgFrom: "FROM",
      msgCompany: "COMPANY",
      msgReplyTo: "REPLY TO",
      msgTopic: "TOPIC",
      msgNote: "NOTE",
      msgDelivered: "DELIVERED ✓",
      msgTearHint: "TEAR & COPY MY EMAIL",
      viewCandidateCard: "PRINT SUMMARY CARD",
    },
    cta: {
      tag: "[ 07 / DIRECT CONTACT ]",
      titleSans: "Send a message",
      titleSerif: "directly.",
      subtitle:
        "Hiring for a Fullstack SWE role or planning a build? Drop a note below — your confirmation receipt prints live on the right.",
      formTag: "[ QUICK DISPATCH · NO LOGIN ]",
      topicLabel: "TOPIC",
      topics: [
        { id: "fulltime", label: "Full-Time Role" },
        { id: "project", label: "Project / MVP" },
        { id: "consulting", label: "Technical Chat" },
        { id: "general", label: "Other" },
      ],
      nameLabel: "Name",
      namePlaceholder: "Rina Pratama",
      emailLabel: "Work Email",
      emailPlaceholder: "rina@company.com",
      companyLabel: "Company / Role (optional)",
      companyPlaceholder: "Tech Recruiter · Company Name",
      messageLabel: "Message",
      messagePlaceholder: "Share a brief intro, role details, or timeline...",
      submitLabel: "Send & Print Receipt",
      submittingLabel: "Dispatching...",
      successTitle: "Message delivered",
      successSub: "Saved directly to Dhandi's inbox · confirmation printed →",
      sendAnother: "Send another message",
      genericError: "Could not send right now. Please try again or copy my email.",
      emailNote: "or reach out via",
    },
    bannerCta: {
      eyebrow: "[ 06 / LET'S TALK ]",
      titleSans: "How we can",
      titleSerif: "work together",
      subtitle:
        "Pick a track and timing on the console — your tailored scope and email brief update live.",
      consoleTag: "[ 01 · SELECT TRACK ]",
      timelineLabel: "[ 02 · TARGET TIMING ]",
      timelines: [
        { id: "asap", label: "ASAP", note: "Immediate start / intro this week" },
        { id: "quarter", label: "This Quarter", note: "Planning within 1–3 months" },
        { id: "exploring", label: "Exploring", note: "Early technical chat" },
      ],
      statusOpen: "OPEN TO WORK",
      statusBusy: "LIMITED SLOTS",
      locationPill: "SURABAYA, ID · WIB",
      previewLabel: "LIVE BRIEF PREVIEW",
      toLabel: "TO",
      subjectLabel: "SUBJ",
      timingPrefix: "Target timing:",
      deliverablesLabel: "KEY DELIVERABLES",
      stackLabel: "CORE STACK",
      bestForLabel: "BEST FOR",
      sendEmailPrefix: "Discuss",
      copyEmail: "Copy Email",
      copiedLabel: "Copied!",
      downloadCv: "Download CV",
      jumpPrinter: "Contact card below",
      modes: [
        {
          id: "fulltime",
          number: "01",
          tab: "Full-Time SWE",
          pagerLine1: "MODE: 01/SWE",
          pagerLine2: "STATUS: OPEN",
          headline: "End-to-end ownership from schema to UI.",
          summary:
            "Plug straight into a product engineering team — translating specs into clean database models, resilient APIs, and accessible interfaces.",
          deliverables: [
            "Fullstack feature delivery with strict TypeScript contracts",
            "Clean PR reviews, maintainable architecture, and automated checks",
            "Close collaboration with Product, Design, and QA teams",
          ],
          stack: ["TypeScript", "Next.js", "Node.js", "PostgreSQL"],
          bestFor: "Hiring teams & engineering leads",
          mailSubject: "Fullstack SWE Opportunity — Dhandi Fajar",
          mailBody:
            "Hi Dhandi,\n\nWe're hiring for a Fullstack Software Engineer role and would love to schedule a quick chat.\n\nRole / Team:\nLocation / Mode:\n",
        },
        {
          id: "mvp",
          number: "02",
          tab: "Web App & MVP",
          pagerLine1: "MODE: 02/MVP",
          pagerLine2: "READY TO SHIP",
          headline: "Production web apps built to scale from day one.",
          summary:
            "Turn product ideas into fast, bilingual web platforms with authentication, admin CMS workflows, and clean media handling.",
          deliverables: [
            "App Router storefront paired with a secured admin dashboard",
            "Authentication, Role/RLS guardrails, and file upload pipelines",
            "Responsive editorial UI tuned for Core Web Vitals",
          ],
          stack: ["Next.js App Router", "Tailwind CSS", "Supabase", "Zod"],
          bestFor: "Founders & product builders",
          mailSubject: "Web App / MVP Collaboration — Dhandi Fajar",
          mailBody:
            "Hi Dhandi,\n\nI'd like to discuss building a web app / MVP together.\n\nProject summary:\nTarget timeline:\n",
        },
        {
          id: "backend",
          number: "03",
          tab: "Backend & API",
          pagerLine1: "MODE: 03/API",
          pagerLine2: "DATA & AUTH",
          headline: "Resilient APIs, clean schemas, and tight security.",
          summary:
            "Design predictable server logic, relational PostgreSQL migrations, indexing, and low-latency caching that hold up in production.",
          deliverables: [
            "Validated REST / GraphQL endpoints with clear error contracts",
            "Normalized PostgreSQL schemas, migrations, and RLS policies",
            "Caching layers, background jobs, and Dockerized local parity",
          ],
          stack: ["Node.js", "PostgreSQL", "Redis", "Docker"],
          bestFor: "Systems & backend reliability",
          mailSubject: "Backend & API Architecture — Dhandi Fajar",
          mailBody:
            "Hi Dhandi,\n\nWe need help designing or hardening our backend / API layer.\n\nCurrent stack:\nMain challenge:\n",
        },
        {
          id: "perf",
          number: "04",
          tab: "Perf & SEO Audit",
          pagerLine1: "MODE: 04/PERF",
          pagerLine2: "CWV & A11Y",
          headline: "Faster loads, cleaner rendering, stronger discoverability.",
          summary:
            "Diagnose slow bundles, caching bottlenecks, and metadata gaps so pages feel instant to users and clear to search engines.",
          deliverables: [
            "Core Web Vitals audit (LCP, CLS, INP) with prioritized fixes",
            "RSC / ISR cache strategy to cut unnecessary client JavaScript",
            "Technical SEO (canonical, hreflang, JSON-LD, sitemap) & WCAG AA",
          ],
          stack: ["Core Web Vitals", "ISR / Caching", "Technical SEO", "WCAG AA"],
          bestFor: "Existing Next.js / React apps",
          mailSubject: "Performance & SEO Audit — Dhandi Fajar",
          mailBody:
            "Hi Dhandi,\n\nWe'd love a performance, caching, or SEO review on our web app.\n\nSite URL:\nMain concern:\n",
        },
      ],
    },
    footer: {
      closingNote:
        "Thank you for exploring my work. If you have any questions, ideas, or projects in mind, don't hesitate to get in touch. I'd love to bring your vision to life.",
      navHeading: "Navigation",
      connectHeading: "Connect",
      sayHiTitle: "Say Hi!",
      sayHiSubtitle: "Interested in working together or hiring a Fullstack SWE?",
      sayHiCta: "Let's Talk",
      statusOpen: "Open to work · Surabaya, ID (WIB)",
      statusBusy: "Available soon · Surabaya, ID (WIB)",
      backToTop: "Back to top ↑",
      mascotAria: "Interactive ASCII mascot peeking over the footer — click to say hi",
      mascotQuips: [
        "psst... click DHANDI ↓",
        "hi recruiter! 👋",
        "open to work · 2026",
        "0 bugs (probably)",
        "shipped with care ✦",
      ],
    },
    scrollMask: {
      tag: "[ 03 · SELECTED WORKS ]",
      titleSans: "Crafted for",
      titleSerif: "real users.",
      subtitle: "Architecture, performance, and design working in lockstep.",
      scrollCue: "Scroll to open",
      imageAlt:
        "Minimalist architectural horizon bathed in warm terracotta and golden dusk light",
    },
    ribbons: {
      front: [
        "FULLSTACK ENGINEERING",
        "NEXT.JS & TYPESCRIPT",
        "API ARCHITECTURE",
        "POSTGRESQL & RLS",
        "CORE WEB VITALS",
        "CLEAN SYSTEMS",
      ],
      back: [
        "SUB-SECOND INTERFACES",
        "SCALABLE BACKENDS",
        "DESIGN TO PRODUCTION",
        "TYPE-SAFE CONTRACTS",
        "ACCESSIBLE UX",
        "ZERO-DOWNTIME SHIP",
      ],
    },
    dividers: {
      about: "02 · ABOUT ME",
      works: "03 · SELECTED WORKS",
      experience: "04 · EXPERIENCE",
      cta: "06 · LET'S TALK",
      contact: "07 · DIRECT CONTACT",
    },
  },
  id: {
    preloader: {
      words: ["halo", "hello", "bonjour"],
      skipHint: "Klik atau tekan Esc untuk lewati · tampil 1× per sesi",
    },
    nav: {
      home: "Beranda",
      projects: "Proyek",
      coreStack: "Core Stack",
      about: "Tentang Saya",
      experience: "Pengalaman",
      activity: "Aktivitas",
      contact: "Kontak",
      cv: "CV",
      menu: "Menu",
      close: "Tutup",
      navLabel: "[ NAVIGASI ]",
      socialsTitle: "Terhubung",
      downloadCv: "Unduh CV",
    },
    hero: {
      headlineLine1Sans: "Merancang",
      headlineLine1Serif: "software",
      headlineLine2Prefix: "yang terasa",
      rotatingKeywords: ["mulus.", "andal.", "skalabel.", "berkesan."],
      keywordHint: "Arahkan kursor atau geser huruf",
      intro:
        "Saya Dhandi Fajar (Fajar Ramadhandi Hidayat) — Fullstack Software Engineer & mahasiswa Sistem Informasi yang membangun aplikasi web dan mobile cepat dengan Next.js, Laravel, Flutter, dan AI.",
      downloadCv: "Unduh CV",
      selectedWorks: "Karya Pilihan",
      copyEmail: "Salin Email",
      emailCopied: "Email disalin!",
      ledgerRoleLabel: "PERAN",
      ledgerRoleValue: "Fullstack SWE",
      ledgerFocusLabel: "FOKUS UTAMA",
      ledgerFocusValue: "Next.js · Laravel · Flutter · AI",
      ledgerProfilesLabel: "PROFIL",
      catAria: "Karakter kucing ASCII Dhandi — klik untuk menyapa",
      catMessages: [
        "halo! selamat datang di porto Dhandi 👋",
        "coba hover/klik kotak 'mulus.' di atas ↑",
        "cari Fullstack SWE? yuk scroll ↓",
        "psst... aku juga ngintip di footer lho!",
        "klik aku kapan aja kalau mau nyapa ✦",
      ],
    },
    coreStack: {
      tag: "[ ARSENAL TEKNIS ]",
      titleSans: "Core",
      titleSerif: "Stack",
      indexStrip: "01 FRONTEND · 02 BACKEND · 03 DATABASE · 04 TOOLS · 05 AI & AGENTS",
      categoryMeta: [
        { number: "01", titleSans: "Frontend", titleSerif: "Engineering" },
        { number: "02", titleSans: "Backend", titleSerif: "& API" },
        { number: "03", titleSans: "Database", titleSerif: "& Data" },
        { number: "04", titleSans: "Tools", titleSerif: "& Workflow" },
        { number: "05", titleSans: "AI &", titleSerif: "Agents" },
      ],
      keycapDeck: {
        hint: "Hover, klik, atau tekan tombol",
        keyBadgePrefix: "TOMBOL",
        keys: [
          {
            id: "git",
            keyLabel: "G",
            name: "Git & GitHub",
            category: "VERSIONING",
            note: "Riwayat commit rapi, review PR, dan alur branch yang nyaman untuk tim.",
          },
          {
            id: "docker",
            keyLabel: "D",
            name: "Docker",
            category: "KONTAINER",
            note: "Lingkungan lokal dan produksi yang konsisten tanpa masalah beda setup.",
          },
          {
            id: "actions",
            keyLabel: "A",
            name: "GitHub Actions",
            category: "CI / CD",
            note: "Otomasi lint, typecheck, dan pengujian di setiap pull request.",
          },
          {
            id: "vercel",
            keyLabel: "V",
            name: "Vercel",
            category: "EDGE DEPLOY",
            note: "URL preview tiap branch dan rilis cepat ke edge tanpa downtime.",
          },
          {
            id: "linux",
            keyLabel: "L",
            name: "Linux / Bash",
            category: "SHELL",
            note: "Terbiasa scripting build, membaca log, operasi SSH, dan diagnosa server.",
          },
          {
            id: "postman",
            keyLabel: "P",
            name: "Postman",
            category: "API QA",
            note: "Koleksi endpoint terstruktur untuk menguji alur auth dan edge case.",
          },
          {
            id: "vitest",
            keyLabel: "T",
            name: "Vitest / Jest",
            category: "UNIT TEST",
            note: "Pengujian unit dan integrasi cepat untuk menjaga logika bisnis inti.",
          },
          {
            id: "playwright",
            keyLabel: "W",
            name: "Playwright",
            category: "E2E QA",
            note: "Verifikasi alur browser end-to-end pada skenario penting pengguna.",
          },
          {
            id: "figma",
            keyLabel: "F",
            name: "Figma",
            category: "SINKRON DESAIN",
            note: "Menerjemahkan spacing, tipografi, dan token desain ke kode secara presisi.",
          },
          {
            id: "sentry",
            keyLabel: "S",
            name: "Sentry",
            category: "MONITORING",
            note: "Pelacakan stack trace dan peringatan runtime sebelum bug dilaporkan user.",
          },
        ],
      },
      patchbay: {
        tag: "[ INTERAKTIF · PATCHBAY ARSITEKTUR ]",
        titleSans: "Rangkai stack",
        titleSerif: "end-to-end",
        hint: "Tarik konektor mana saja untuk mencabut atau memindahkan jalur ke output lain — atau usap kabelnya.",
        routesLabel: "[ JALUR SINYAL AKTIF ]",
        liveCountSuffix: "AKTIF",
        disconnected: "Terlepas",
        resetLabel: "Reset kabel",
        idleTargetDetail: "Menunggu sinyal",
        sources: [
          { id: "frontend", name: "Frontend UI", detail: "RSC & Typed UI" },
          { id: "backend", name: "Backend API", detail: "Node · Auth · Zod" },
          { id: "database", name: "PostgreSQL", detail: "Indexed SQL & RLS" },
        ],
        targets: [
          { id: "ux", name: "UX Cepat", detail: "Menunggu sinyal" },
          { id: "security", name: "Data Aman", detail: "Menunggu sinyal" },
          { id: "scale", name: "Siap Rilis", detail: "Menunggu sinyal" },
        ],
        insights: {
          "frontend:ux": "Server Components & bundle ramping menjaga interaksi terasa instan.",
          "frontend:security": "TypeScript ketat & skema Zod memvalidasi setiap input pengguna.",
          "frontend:scale": "Batas komponen modular membuat iterasi UI tetap cepat.",
          "backend:ux": "API latensi rendah & caching cerdas memangkas waktu tunggu.",
          "backend:security": "Endpoint tervalidasi, middleware auth, dan kontrak error jelas.",
          "backend:scale": "Layanan terprediksi & cek CI menjaga rilis tetap andal.",
          "database:ux": "Index SQL tepat sasaran menghilangkan query halaman yang lambat.",
          "database:security": "Skema ternormalisasi & Row Level Security mengisolasi data aman.",
          "database:scale": "Migrasi berversi & pooling menangani pertumbuhan dengan rapi.",
        },
      },
      frontendShowcase: {
        filename: "ui/design-system.tsx",
        badge: "RSC · WCAG AA",
        pillars: [
          { label: "RENDERING", value: "Server + Client" },
          { label: "STYLING", value: "Design Tokens" },
          { label: "GERAK", value: "GPU · 60 FPS" },
        ],
      },
      dbPreview: {
        tag: "[ SKEMA & RLS ]",
        engine: "POSTGRES 16",
        rows: [
          { key: "INDEX", value: "btree (status, sort_order)" },
          { key: "POLICY", value: "RLS: baca publik · tulis auth" },
          { key: "MIGRASI", value: "SQL berversi · rapi" },
        ],
      },
      backendCalls: {
        tag: "[ ALUR API LANGSUNG ]",
        replay: "Ulangi",
        hintRunning: "Menjalankan siklus request...",
        hintRetry: "Cache miss — klik chip REDIS untuk coba lagi",
        hintAllGood: "Semua pengecekan berhasil.",
      },
      aiLattice: {
        phases: [
          "Routing via AI Gateway",
          "Embedding konteks RAG",
          "Memanggil tools MCP",
        ],
        doneLabel: "Agen siap dalam",
        replay: "Ulangi",
      },
    },
    about: {
      tag: "[ 02 / TENTANG SAYA ]",
      titleSans: "Insinyur di balik",
      titleSerif: "karyanya",
      markerBio: {
        prefix: "Saya menjembatani ",
        underline: "tujuan produk",
        mid1: ", pengalaman pengguna yang bersih, dan ",
        circle: "arsitektur solid",
        mid2: ". Fokus saya menulis ",
        box: "kode cepat & rapi",
        mid3: " — nyaman dirawat tim, tanpa ",
        strike: "kode rumit",
        suffix: " yang tak perlu.",
      },
      replayMarks: "Ulangi coretan",
      lanyardHint: "Geser, ayunkan, atau klik kartu untuk membalik",
      facts: [
        { label: "BASIS", value: "Surabaya, ID (WIB)" },
        { label: "DISIPLIN", value: "Fullstack & UI/UX" },
        { label: "AKADEMIK", value: "SI · IPK 3.79 / 4.00" },
      ],
      principlesHeading: "[ PRINSIP ENGINEERING ]",
      findMeHeading: "Temukan saya di",
    },
    works: {
      tag: "[ PILIHAN ]",
      titleSans: "Karya",
      titleSerif: "Pilihan",
      viewAll: "Lihat semua proyek →",
      featuredTag: "[ 01 / UNGGULAN ]",
      readCaseStudy: "Baca Studi Kasus →",
      emptyState: "Proyek sedang dikurasi. Silakan cek kembali atau tambahkan lewat /admin.",
      coverSlot: "SLOT SAMPUL 16:10",
      folderDossier: {
        tag: "[ ARSIP INTERAKTIF ]",
        title: "Buka folder proyek & CV",
        hint: "Klik folder untuk membuka, hover atau tarik halamannya, atau coba mode Flap / Book.",
        modeFlap: "Flap",
        modeBook: "Book",
        activeBadge: "HALAMAN DIPILIH",
        pages: [
          {
            tab: "Studi Kasus",
            title: "Arsip Studi Kasus",
            subtitle: "Sistem fullstack, API, dan hasil engineering yang terukur.",
            ctaLabel: "Lihat semua proyek →",
          },
          {
            tab: "Resume / CV",
            title: "Dhandi Fajar — CV",
            subtitle: "Ringkasan ramah HR berisi pengalaman, stack inti, dan kontak langsung.",
            ctaLabel: "Buka / Minta CV →",
          },
          {
            tab: "Arsitektur",
            title: "Cetak Biru Sistem",
            subtitle: "Bagaimana Next.js App Router, API, dan PostgreSQL RLS terhubung end-to-end.",
            ctaLabel: "Lihat Core Stack →",
          },
        ],
      },
    },
    archive: {
      tag: "[ ARSIP ]",
      titleSans: "Semua",
      titleSerif: "Proyek",
      subtitle:
        "Kumpulan studi kasus fullstack, backend, dan frontend pilihan — filter sesuai fokus. Seluruh item terpublikasi dikelola langsung dari /admin.",
      filters: {
        all: "Semua",
        fullstack: "Fullstack",
        backend: "Backend",
        frontend: "Frontend",
        mobile: "Mobile",
        opensource: "Open Source",
      },
      live: "Demo",
      repo: "GitHub",
      emptyCategory: "Belum ada proyek yang dipublikasikan di kategori ini.",
    },
    caseStudy: {
      backToProjects: "← Kembali ke Proyek",
      liveDemo: "Lihat Demo ↗",
      sourceCode: "Kode Sumber",
      tldrLabel: "[ RINGKASAN HR — EXECUTIVE SUMMARY ]",
      problem: "Masalah",
      solution: "Solusi",
      outcomes: "Dampak",
      role: "PERAN",
      timeline: "TAHUN",
      previous: "Sebelumnya",
      next: "Berikutnya",
      galleryLabel: "[ GALERI PROYEK ]",
    },
    experience: {
      tag: "[ REKAM JEJAK ]",
      titleSans: "Pengalaman",
      titleSerif: "& Organisasi",
      canopyTag: "[ CABANG KARIER ]",
      rootTag: "[ AKAR & FONDASI ]",
      educationTag: "[ PENDIDIKAN ]",
    },
    activity: {
      tag: "[ 05 / AKTIVITAS ]",
      titleSans: "Jejak kode",
      titleSerif: "di GitHub",
      subtitle:
        "Setiap balok mewakili satu hari kontribusi publik di GitHub. Makin tinggi baloknya, makin aktif hari tersebut.",
      last12Months: "12 bulan",
      contributionsLabel: "kontribusi",
      contributionSingular: "kontribusi",
      contributionPlural: "kontribusi",
      inLast12: "dalam 12 bulan terakhir",
      inYear: "pada tahun",
      emptyNotice: "Mode offline — sambungkan internet untuk memuat data live",
    },
    receipt: {
      headerSub: "RINGKASAN KANDIDAT · #2026-01",
      role: "PERAN",
      status: "STATUS",
      open: "OPEN TO WORK",
      busy: "SEGERA TERSEDIA",
      total: "RINGKASAN",
      ready: "SIAP KONTRIBUSI",
      tearHint: "ROBEK UNTUK SALIN EMAIL",
      tornCopied: "Disobek & email disalin!",
      tornDone: "Struk berhasil disobek!",
      print: "CETAK",
      printing: "MENCETAK...",
      reprint: "CETAK ULANG",
      idlePrompt: "TEKAN CETAK UNTUK KELUARKAN STRUK",
      msgDispatched: "PESAN TERKIRIM",
      msgFrom: "DARI",
      msgCompany: "PERUSAHAAN",
      msgReplyTo: "BALAS KE",
      msgTopic: "TOPIK",
      msgNote: "PESAN",
      msgDelivered: "TERKIRIM ✓",
      msgTearHint: "ROBEK & SALIN EMAIL SAYA",
      viewCandidateCard: "CETAK RINGKASAN CV",
    },
    cta: {
      tag: "[ 07 / KONTAK LANGSUNG ]",
      titleSans: "Kirim pesan",
      titleSerif: "langsung.",
      subtitle:
        "Membuka posisi Fullstack SWE atau ingin diskusi proyek? Tulis pesan singkat di bawah — struk konfirmasi langsung tercetak di kanan.",
      formTag: "[ KIRIM CEPAT · TANPA LOGIN ]",
      topicLabel: "TOPIK",
      topics: [
        { id: "fulltime", label: "Posisi Full-Time" },
        { id: "project", label: "Proyek / MVP" },
        { id: "consulting", label: "Diskusi Teknis" },
        { id: "general", label: "Lainnya" },
      ],
      nameLabel: "Nama",
      namePlaceholder: "Rina Pratama",
      emailLabel: "Email Kantor",
      emailPlaceholder: "rina@perusahaan.com",
      companyLabel: "Perusahaan / Peran (opsional)",
      companyPlaceholder: "Tech Recruiter · Nama Perusahaan",
      messageLabel: "Pesan",
      messagePlaceholder: "Ceritakan singkat tentang posisi, proyek, atau jadwal ngobrol...",
      submitLabel: "Kirim & Cetak Struk",
      submittingLabel: "Mengirim...",
      successTitle: "Pesan terkirim",
      successSub: "Tersimpan langsung ke inbox Dhandi · struk tercetak →",
      sendAnother: "Kirim pesan lain",
      genericError: "Belum bisa mengirim saat ini. Coba lagi atau salin email langsung.",
      emailNote: "atau hubungi lewat",
    },
    bannerCta: {
      eyebrow: "[ 06 / MARI BERDISKUSI ]",
      titleSans: "Cara kita bisa",
      titleSerif: "berkolaborasi",
      subtitle:
        "Pilih jalur dan target waktu di konsol — cakupan kerja dan draf pesan langsung menyesuaikan.",
      consoleTag: "[ 01 · PILIH JALUR ]",
      timelineLabel: "[ 02 · TARGET WAKTU ]",
      timelines: [
        { id: "asap", label: "Segera", note: "Mulai cepat / ngobrol minggu ini" },
        { id: "quarter", label: "Kuartal Ini", note: "Rencana dalam 1–3 bulan" },
        { id: "exploring", label: "Eksplorasi", note: "Diskusi teknis awal" },
      ],
      statusOpen: "OPEN TO WORK",
      statusBusy: "SLOT TERBATAS",
      locationPill: "SURABAYA, ID · WIB",
      previewLabel: "PRATINJAU PESAN LANGSUNG",
      toLabel: "KE",
      subjectLabel: "SUBJEK",
      timingPrefix: "Target waktu:",
      deliverablesLabel: "CAKUPAN KONTRIBUSI",
      stackLabel: "CORE STACK",
      bestForLabel: "COCOK UNTUK",
      sendEmailPrefix: "Diskusikan",
      copyEmail: "Salin Email",
      copiedLabel: "Disalin!",
      downloadCv: "Unduh CV",
      jumpPrinter: "Kartu kontak di bawah",
      modes: [
        {
          id: "fulltime",
          number: "01",
          tab: "Full-Time SWE",
          pagerLine1: "MODE: 01/SWE",
          pagerLine2: "STATUS: SIAP",
          headline: "Kepemilikan fitur end-to-end dari skema sampai UI.",
          summary:
            "Langsung siap berkontribusi di tim engineering produk — menerjemahkan kebutuhan menjadi model database rapi, API andal, dan antarmuka aksesibel.",
          deliverables: [
            "Pengembangan fitur fullstack dengan kontrak TypeScript ketat",
            "PR review rapi, arsitektur mudah dirawat, dan pengecekan otomatis",
            "Kolaborasi dekat dengan tim Produk, Desain, dan QA",
          ],
          stack: ["TypeScript", "Next.js", "Node.js", "PostgreSQL"],
          bestFor: "Tim rekrutmen & engineering lead",
          mailSubject: "Peluang Fullstack SWE — Dhandi Fajar",
          mailBody:
            "Halo Dhandi,\n\nKami sedang membuka posisi Fullstack Software Engineer dan ingin menjadwalkan obrolan singkat.\n\nPeran / Tim:\nLokasi / Sistem kerja:\n",
        },
        {
          id: "mvp",
          number: "02",
          tab: "Web App & MVP",
          pagerLine1: "MODE: 02/MVP",
          pagerLine2: "SIAP RILIS",
          headline: "Aplikasi web produksi yang rapi dan siap berkembang.",
          summary:
            "Mengubah ide produk menjadi platform web cepat (termasuk dwibahasa) lengkap dengan autentikasi, dashboard admin CMS, dan manajemen media.",
          deliverables: [
            "Storefront App Router terpisah dari dashboard admin yang aman",
            "Alur login, otorisasi RLS, dan upload file terstruktur",
            "UI responsif editorial yang dioptimasi untuk Core Web Vitals",
          ],
          stack: ["Next.js App Router", "Tailwind CSS", "Supabase", "Zod"],
          bestFor: "Founder & product builder",
          mailSubject: "Kolaborasi Web App / MVP — Dhandi Fajar",
          mailBody:
            "Halo Dhandi,\n\nSaya ingin mendiskusikan pembuatan web app / MVP bersama.\n\nRingkasan proyek:\nTarget waktu:\n",
        },
        {
          id: "backend",
          number: "03",
          tab: "Backend & API",
          pagerLine1: "MODE: 03/API",
          pagerLine2: "DATA & AUTH",
          headline: "API tangguh, skema bersih, dan keamanan ketat.",
          summary:
            "Merancang logika server terukur, migrasi relasional PostgreSQL, indexing, serta caching latensi rendah yang tahan di produksi.",
          deliverables: [
            "Endpoint REST / GraphQL tervalidasi dengan kontrak error jelas",
            "Skema PostgreSQL ternormalisasi, migrasi, dan policy RLS",
            "Layer caching, background jobs, dan lingkungan Docker rapi",
          ],
          stack: ["Node.js", "PostgreSQL", "Redis", "Docker"],
          bestFor: "Keandalan sistem & backend",
          mailSubject: "Arsitektur Backend & API — Dhandi Fajar",
          mailBody:
            "Halo Dhandi,\n\nKami membutuhkan bantuan untuk merancang atau memperkuat layer backend / API.\n\nStack saat ini:\nTantangan utama:\n",
        },
        {
          id: "perf",
          number: "04",
          tab: "Perf & SEO Audit",
          pagerLine1: "MODE: 04/PERF",
          pagerLine2: "CWV & A11Y",
          headline: "Loading lebih cepat, rendering ringan, SEO lebih kuat.",
          summary:
            "Menelusuri bundle berat, bottleneck caching, dan celah metadata agar halaman terasa instan bagi pengunjung serta ramah mesin pencari.",
          deliverables: [
            "Audit Core Web Vitals (LCP, CLS, INP) dengan prioritas perbaikan",
            "Strategi caching RSC / ISR untuk memangkas JS di sisi browser",
            "SEO teknis (canonical, hreflang, JSON-LD, sitemap) & WCAG AA",
          ],
          stack: ["Core Web Vitals", "ISR / Caching", "Technical SEO", "WCAG AA"],
          bestFor: "Aplikasi Next.js / React eksisting",
          mailSubject: "Audit Performa & SEO — Dhandi Fajar",
          mailBody:
            "Halo Dhandi,\n\nKami ingin melakukan review performa, caching, atau SEO pada aplikasi web kami.\n\nURL situs:\nKendala utama:\n",
        },
      ],
    },
    footer: {
      closingNote:
        "Terima kasih telah menjelajahi karya saya. Jika ada pertanyaan, ide, atau proyek yang ingin didiskusikan, jangan ragu menghubungi saya. Mari wujudkan bersama.",
      navHeading: "Navigasi",
      connectHeading: "Terhubung",
      sayHiTitle: "Sapa Saya!",
      sayHiSubtitle: "Tertarik berkolaborasi atau mencari Fullstack SWE?",
      sayHiCta: "Yuk Ngobrol",
      statusOpen: "Terbuka untuk kerja · Surabaya, ID (WIB)",
      statusBusy: "Segera tersedia · Surabaya, ID (WIB)",
      backToTop: "Kembali ke atas ↑",
      mascotAria: "Maskot ASCII interaktif yang mengintip di atas footer — klik untuk menyapa",
      mascotQuips: [
        "psst... klik DHANDI ↓",
        "halo recruiter! 👋",
        "open to work · 2026",
        "0 bug (semoga)",
        "dirakit rapi ✦",
      ],
    },
    scrollMask: {
      tag: "[ 03 · KARYA PILIHAN ]",
      titleSans: "Dirancang untuk",
      titleSerif: "dunia nyata.",
      subtitle: "Arsitektur, performa, dan desain yang berjalan selaras.",
      scrollCue: "Scroll untuk membuka",
      imageAlt:
        "Horizon arsitektur minimalis bermandikan cahaya senja terakota dan emas hangat",
    },
    ribbons: {
      front: [
        "FULLSTACK ENGINEERING",
        "NEXT.JS & TYPESCRIPT",
        "ARSITEKTUR API",
        "POSTGRESQL & RLS",
        "CORE WEB VITALS",
        "SISTEM BERSIH",
      ],
      back: [
        "ANTARMUKA CEPAT",
        "BACKEND TANGGUH",
        "DESAIN KE PRODUKSI",
        "KONTRAK TYPE-SAFE",
        "UX AKSESIBEL",
        "RILIS ZERO-DOWNTIME",
      ],
    },
    dividers: {
      about: "02 · TENTANG SAYA",
      works: "03 · KARYA PILIHAN",
      experience: "04 · PENGALAMAN",
      cta: "06 · MARI BERDISKUSI",
      contact: "07 · KONTAK LANGSUNG",
    },
  },
};
