/**
 * DigitalMediaHub — Structured Agency Content & Replaceable Showcase Data
 */
(function (global) {
  "use strict";

  global.DMH = global.DMH || {};

  const SERVICES = [
    {
      id: "ai-video",
      title: "AI VIDEO PRODUCTION",
      description:
        "Create cinematic AI videos for businesses, products, brands, events, and advertisements.",
      tag: "4K · STORYBOARD + MOTION",
      icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="5" width="15" height="14" rx="2.5"/><path d="M17 10l5-3v10l-5-3v-4z"/></svg>`,
    },
    {
      id: "digital-marketing",
      title: "DIGITAL MARKETING",
      description:
        "Strategic digital marketing to help businesses reach more customers and grow online.",
      tag: "FULL-FUNNEL STRATEGY",
      icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 17l6-6 4 4 8-8"/><path d="M17 7h4v4"/></svg>`,
    },
    {
      id: "social-media",
      title: "SOCIAL MEDIA MARKETING",
      description:
        "Instagram and Facebook content management, creative posts, reels, and brand growth.",
      tag: "REELS · CONTENT ENGINE",
      icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4"/><path d="M15.4 6.5l-6.8 4"/></svg>`,
    },
    {
      id: "meta-ads",
      title: "META ADS",
      description:
        "Facebook and Instagram advertising campaigns focused on customer acquisition and lead generation.",
      tag: "IG + FB PERFORMANCE",
      icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/></svg>`,
    },
    {
      id: "google-ads",
      title: "GOOGLE ADS",
      description:
        "Reach customers through Google Search, YouTube, and Google advertising platforms.",
      tag: "SEARCH · YOUTUBE · PMAX",
      icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/></svg>`,
    },
    {
      id: "website-dev",
      title: "WEBSITE DEVELOPMENT",
      description:
        "Modern responsive websites designed to build trust and convert visitors into customers.",
      tag: "HIGH-CONVERTING UX",
      icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/><path d="M9 14l2 2-2 2"/><path d="M13 18h3"/></svg>`,
    },
    {
      id: "creative-design",
      title: "CREATIVE DESIGN",
      description:
        "Professional posters, banners, promotional creatives, branding, and advertising designs.",
      tag: "BRANDING · AD CREATIVES",
      icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/></svg>`,
    },
    {
      id: "video-editing",
      title: "VIDEO EDITING",
      description:
        "Professional video editing, reels, promotional videos, advertisements, and creative content.",
      tag: "CUTS · COLOR · SOUND",
      icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 6h16v12H4z"/><path d="M9 6v12"/><path d="M15 6v12"/><path d="M4 10h5"/><path d="M15 14h5"/></svg>`,
    },
  ];

  const AI_SHOWCASE = [
    {
      id: "reel-real-estate",
      category: "Real Estate",
      title: "Skyline Penthouse Twilight Tour",
      duration: "0:18",
      format: "9:16 & 16:9",
      summary: "Architectural drone reveal blended with golden-hour AI interior transitions.",
      palette: ["#1D4ED8", "#7C3AED", "#0F172A"],
      scenes: [
        { time: "00-05s", title: "Aerial Approach", desc: "Smooth twilight glide over glass skyline into terrace infinity pool." },
        { time: "05-12s", title: "Living Sanctuary", desc: "Warm architectural lighting sweep across double-height marble lounge." },
        { time: "12-18s", title: "Private Viewing CTA", desc: "Crisp kinetic typography lockup with direct booking prompt." },
      ],
    },
    {
      id: "reel-jewellery",
      category: "Jewellery",
      title: "Celestia 18K Diamond Macro Film",
      duration: "0:15",
      format: "4:5 & 9:16",
      summary: "Ultra-macro light refraction showcase crafted for luxury Instagram & Meta campaigns.",
      palette: ["#3B82F6", "#A78BFA", "#111827"],
      scenes: [
        { time: "00-04s", title: "Prism Awakening", desc: "Volumetric sapphire light beam sweeps across rotating diamond facets." },
        { time: "04-10s", title: "Craft & Contour", desc: "Slow-motion silhouette reveal on obsidian velvet pedestal." },
        { time: "10-15s", title: "Signature Emblem", desc: "Brand monogram with boutique launch offer & collection title." },
      ],
    },
    {
      id: "reel-fashion",
      category: "Fashion",
      title: "Noir Kinetic Autumn Lookbook",
      duration: "0:20",
      format: "9:16 Reels",
      summary: "High-fashion editorial motion cut with rhythm-synced fabric physics and bold typography.",
      palette: ["#6366F1", "#EC4899", "#090D16"],
      scenes: [
        { time: "00-06s", title: "Runway Silhouette", desc: "Backlit studio strobe reveal with flowing tailored trench coat." },
        { time: "06-14s", title: "Texture Beat-Cut", desc: "Fast macro cuts synced to electronic bass pulse." },
        { time: "14-20s", title: "Drop Countdown", desc: "Shop-the-look card with limited capsule drop callout." },
      ],
    },
    {
      id: "reel-restaurants",
      category: "Restaurants",
      title: "Ember & Saffron Tasting Reel",
      duration: "0:15",
      format: "9:16 & 1:1",
      summary: "Sensory culinary spot featuring open-flame sear slow-motion and steam aromatics.",
      palette: ["#F59E0B", "#3B82F6", "#160F10"],
      scenes: [
        { time: "00-05s", title: "Flame & Sizzle", desc: "120fps close-up of chef torching glaze over cast-iron plating." },
        { time: "05-10s", title: "Table Pour", desc: "Chilled signature mocktail pour surrounded by warm candle bokeh." },
        { time: "10-15s", title: "Reserve Tonight", desc: "Weekend tasting menu invitation with WhatsApp reservation button." },
      ],
    },
    {
      id: "reel-products",
      category: "Products",
      title: "Aura Pulse ANC Audio Launch",
      duration: "0:22",
      format: "16:9 & 9:16",
      summary: "Exploded 3D acoustic component animation built for YouTube & Meta launch ads.",
      palette: ["#2563EB", "#8B5CF6", "#070B14"],
      scenes: [
        { time: "00-07s", title: "Zero-Gravity Reveal", desc: "Matte-black earcups assemble mid-air in luminous blue rim light." },
        { time: "07-15s", title: "Sound Isolation", desc: "Visual waveform ripple dissolves city noise into pure studio clarity." },
        { time: "15-22s", title: "Pre-Order Hero", desc: "Colorway lineup glide with early-bird launch CTA." },
      ],
    },
    {
      id: "reel-events",
      category: "Events",
      title: "Elevate Tech Summit Aftermovie & Teaser",
      duration: "0:25",
      format: "16:9 Stage + Reels",
      summary: "High-energy keynote teaser blending stage lighting, crowd energy, and speaker titles.",
      palette: ["#3B82F6", "#06B6D4", "#0B1120"],
      scenes: [
        { time: "00-08s", title: "Stage Ignition", desc: "Laser grid sweep across arena stage as keynote title animates in." },
        { time: "08-17s", title: "Speaker Montage", desc: "Split-screen kinetic cards highlighting industry leaders." },
        { time: "17-25s", title: "Ticket Urgency", desc: "Date, city, and early-pass registration banner." },
      ],
    },
  ];

  const PORTFOLIO_ITEMS = [
    {
      id: "work-velour",
      category: "AI Advertisements",
      title: "Velour Botanics — AI Launch Film",
      client: "Velour Skincare",
      metric: "3.8x ROAS on Meta Reels",
      palette: ["#3B82F6", "#8B5CF6"],
      summary: "AI-directed botanical macro commercial produced in 72 hours for a regional D2C launch.",
      challenge: "Needed studio-grade commercial visuals without a 3-week live-action shoot budget.",
      solution: "Engineered a 4-scene AI video storyboard paired with dynamic typography and Meta A/B hooks.",
      deliverables: ["3x 15s AI Video Ads", "6 Hook Variations", "Story & Reel Cutdowns"],
    },
    {
      id: "work-meridian",
      category: "Websites",
      title: "Meridian Estates — High-Converting Portal",
      client: "Meridian Realty Group",
      metric: "+142% Qualified Enquiries",
      palette: ["#2563EB", "#0EA5E9"],
      summary: "Dark luxury real-estate showcase featuring interactive unit filters and WhatsApp lead routing.",
      challenge: "High mobile bounce rate and slow legacy listing pages hurt paid ad conversions.",
      solution: "Built a sub-second responsive web experience with instant gallery previews and 1-tap booking.",
      deliverables: ["Custom Responsive Website", "Lead Capture Funnel", "Technical SEO Setup"],
    },
    {
      id: "work-kinetix",
      category: "Social Media Campaigns",
      title: "Kinetix Fitness — 90-Day Reels Engine",
      client: "Kinetix Studios",
      metric: "1.9M Organic + Paid Views",
      palette: ["#8B5CF6", "#EC4899"],
      summary: "Full Instagram & Facebook content calendar combining kinetic edits and member stories.",
      challenge: "Inconsistent posting and low local brand recall prior to new studio openings.",
      solution: "Launched 16 short-form Reels monthly paired with hyper-local Meta lead ads.",
      deliverables: ["Monthly Content Calendar", "16 Edited Reels/mo", "Meta Lead Campaign"],
    },
    {
      id: "work-solaris",
      category: "Branding",
      title: "Solaris Roasters — Visual Identity & Packaging",
      client: "Solaris Coffee Co.",
      metric: "2.4x Retail Shelf Velocity",
      palette: ["#F59E0B", "#7C3AED"],
      summary: "Complete brand system, social launch kit, and retail poster suite for a specialty coffee roaster.",
      challenge: "Stand out in crowded retail shelves and unify online and offline brand touchpoints.",
      solution: "Crafted a sharp geometric emblem, packaging sleeves, and high-contrast campaign banners.",
      deliverables: ["Brand Guidelines", "Packaging & Posters", "Launch Social Kit"],
    },
    {
      id: "work-apex",
      category: "Promotional Videos",
      title: "Apex EV Mobility — Dealer Promo Suite",
      client: "Apex Motors",
      metric: "680+ Test-Drive Bookings",
      palette: ["#3B82F6", "#10B981"],
      summary: "Multi-format promotional ad suite tailored for YouTube Pre-Roll and Google Performance Max.",
      challenge: "Drive measurable showroom bookings across 5 metro territories during festive season.",
      solution: "Delivered crisp 20s and 10s promo edits synchronized with localized search & YouTube ads.",
      deliverables: ["YouTube Hero Spot", "Google Ads Creative Kit", "Sound Design & Grade"],
    },
    {
      id: "work-lumen",
      category: "Websites",
      title: "Lumen Dental — Patient Conversion Redesign",
      client: "Lumen Care Clinic",
      metric: "4.6% Visitor-to-Lead Rate",
      palette: ["#6366F1", "#38BDF8"],
      summary: "Trust-first healthcare website paired with Google Search intent campaigns.",
      challenge: "Paid search clicks were not converting due to outdated booking UX.",
      solution: "Redesigned service landing pages with instant WhatsApp triage and Google Ads alignment.",
      deliverables: ["Conversion Website", "Google Search Ads", "Analytics Tracking"],
    },
  ];

  const WHY_ITEMS = [
    {
      num: "01",
      title: "AI-Powered Creativity",
      desc: "Generative AI workflows unlock cinema-grade concepts, rapid variations, and lower production overhead.",
      wide: true,
    },
    {
      num: "02",
      title: "Affordable Marketing Solutions",
      desc: "Flexible retainers and sprint packages built to deliver agency impact without inflated fees.",
      wide: false,
    },
    {
      num: "03",
      title: "Professional Quality",
      desc: "Every frame, landing page, and ad creative goes through strict senior art-direction review.",
      wide: false,
    },
    {
      num: "04",
      title: "Fast Delivery",
      desc: "Streamlined production sprints get your campaigns live in days instead of waiting months.",
      wide: false,
    },
    {
      num: "05",
      title: "Creative Ideas",
      desc: "Original hooks, visual angles, and scroll-stopping concepts tailored to your audience.",
      wide: false,
    },
    {
      num: "06",
      title: "Business-Focused Strategy",
      desc: "We optimize for leads, sales, and brand equity—not vanity metrics.",
      wide: false,
    },
    {
      num: "07",
      title: "Dedicated Support",
      desc: "Direct collaboration over WhatsApp and weekly check-ins with the team building your work.",
      wide: true,
    },
  ];

  const WORKFLOW_STEPS = [
    {
      step: "01",
      title: "01 — DISCOVER",
      desc: "Understand your business and goals.",
    },
    {
      step: "02",
      title: "02 — STRATEGIZE",
      desc: "Create the right creative and marketing strategy.",
    },
    {
      step: "03",
      title: "03 — CREATE",
      desc: "Design, produce, and develop your digital content.",
    },
    {
      step: "04",
      title: "04 — LAUNCH",
      desc: "Launch your campaign or digital project.",
    },
    {
      step: "05",
      title: "05 — GROW",
      desc: "Optimize, improve, and scale your business.",
    },
  ];

  /**
   * Generates crisp, custom SVG artwork for AI Showcase & Portfolio cards
   * so there are zero external broken links or generic stock photos.
   */
  function createSceneArtwork(opts) {
    const c1 = opts.c1 || "#3B82F6";
    const c2 = opts.c2 || "#8B5CF6";
    const label = opts.label || "DIGITALMEDIAHUB";
    const sub = opts.sub || "AI CREATIVE FRAME";
    const uid = String(opts.id || Math.random()).replace(/[^a-zA-Z0-9]/g, "");

    return `
      <svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">
        <defs>
          <linearGradient id="bg-${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#070A13"/>
            <stop offset="55%" stop-color="${c1}" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="${c2}" stop-opacity="0.34"/>
          </linearGradient>
          <radialGradient id="orb-${uid}" cx="65%" cy="38%" r="52%">
            <stop offset="0%" stop-color="${c2}" stop-opacity="0.65"/>
            <stop offset="55%" stop-color="${c1}" stop-opacity="0.25"/>
            <stop offset="100%" stop-color="#070A13" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="640" height="400" fill="url(#bg-${uid})"/>
        <circle cx="430" cy="150" r="190" fill="url(#orb-${uid})"/>
        <g stroke="rgba(255,255,255,0.08)" stroke-width="1" fill="none">
          <rect x="44" y="42" width="552" height="316" rx="20"/>
          <line x1="44" y1="96" x2="596" y2="96"/>
          <circle cx="430" cy="215" r="96"/>
          <circle cx="430" cy="215" r="56" stroke-dasharray="6 6"/>
        </g>
        <g opacity="0.9">
          <rect x="74" y="132" width="210" height="14" rx="7" fill="rgba(255,255,255,0.88)"/>
          <rect x="74" y="162" width="156" height="10" rx="5" fill="rgba(255,255,255,0.4)"/>
          <rect x="74" y="184" width="184" height="10" rx="5" fill="rgba(255,255,255,0.28)"/>
          <rect x="74" y="226" width="124" height="36" rx="18" fill="${c1}"/>
          <rect x="210" y="226" width="96" height="36" rx="18" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.24)"/>
        </g>
        <text x="74" y="74" fill="#C7D2FE" font-family="monospace" font-size="13" letter-spacing="2">${sub.toUpperCase()}</text>
        <text x="74" y="324" fill="#FFFFFF" font-family="sans-serif" font-weight="700" font-size="22">${label}</text>
      </svg>
    `;
  }

  global.DMH.DATA = {
    SERVICES,
    AI_SHOWCASE,
    PORTFOLIO_ITEMS,
    WHY_ITEMS,
    WORKFLOW_STEPS,
    createSceneArtwork,
  };
})(window);
