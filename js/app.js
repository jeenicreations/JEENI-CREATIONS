/**
 * DigitalMediaHub — Interactive UI, Showcase Modals, Workflow & Gemini Studio Controller
 */
(function (global) {
  "use strict";

  const { CONFIG, DATA, GEMINI } = global.DMH;

  const state = {
    showcaseCategory: "All",
    workCategory: "All",
    heroReelIndex: 0,
    activeBlueprint: null,
    activeVisual: null,
  };

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function buildWhatsAppUrl(customMessage) {
    const cleanPhone = String(CONFIG.whatsappNumber || "").replace(/\D/g, "");
    const text = encodeURIComponent(customMessage || CONFIG.defaultWhatsappGreeting);
    return `https://wa.me/${cleanPhone}?text=${text}`;
  }

  /* ---------- Brand Links & Footer Setup ---------- */
  function hydrateBrandLinks() {
    const waUrl = buildWhatsAppUrl();
    const waIds = ["whatsapp-fab", "contact-whatsapp-card", "footer-whatsapp"];
    waIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.href = waUrl;
    });

    const waDisplay = document.getElementById("contact-whatsapp-display");
    if (waDisplay) waDisplay.textContent = `${CONFIG.whatsappDisplay} · Instant reply`;

    const emailDisplay = document.getElementById("contact-email-display");
    const emailCard = document.getElementById("contact-email-card");
    if (emailDisplay) emailDisplay.textContent = CONFIG.contactEmail;
    if (emailCard) emailCard.href = `mailto:${CONFIG.contactEmail}`;

    const ig = document.getElementById("footer-instagram");
    const fb = document.getElementById("footer-facebook");
    if (ig) ig.href = CONFIG.social.instagram;
    if (fb) fb.href = CONFIG.social.facebook;

    const yearEl = document.getElementById("footer-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  /* ---------- Sticky Nav & Mobile Drawer ---------- */
  function initNavigation() {
    const header = document.getElementById("site-header");
    const toggle = document.getElementById("nav-toggle");
    const drawer = document.getElementById("mobile-drawer");
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));

    window.addEventListener(
      "scroll",
      () => {
        if (header) {
          header.classList.toggle("is-scrolled", window.scrollY > 18);
        }
      },
      { passive: true }
    );

    if (toggle && drawer) {
      const closeDrawer = () => {
        drawer.classList.remove("is-open");
        drawer.setAttribute("aria-hidden", "true");
        toggle.setAttribute("aria-expanded", "false");
      };

      toggle.addEventListener("click", () => {
        const nextOpen = !drawer.classList.contains("is-open");
        drawer.classList.toggle("is-open", nextOpen);
        drawer.setAttribute("aria-hidden", String(!nextOpen));
        toggle.setAttribute("aria-expanded", String(nextOpen));
      });

      drawer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeDrawer);
      });
    }

    // Active section highlight
    const sections = navLinks
      .map((a) => {
        const id = a.getAttribute("href");
        return id && id.startsWith("#") ? document.querySelector(id) : null;
      })
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const targetHref = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === targetHref);
            });
          });
        },
        { rootMargin: "-40% 0px -50% 0px" }
      );
      sections.forEach((sec) => spy.observe(sec));
    }

    // Service quick-select links in footer
    document.querySelectorAll("[data-select-service]").forEach((el) => {
      el.addEventListener("click", () => {
        selectServiceInContact(el.getAttribute("data-select-service"));
      });
    });
  }

  function selectServiceInContact(serviceName) {
    const select = document.getElementById("contact-service");
    if (select && serviceName) {
      const match = Array.from(select.options).find(
        (opt) => opt.value.toLowerCase() === serviceName.toLowerCase()
      );
      if (match) select.value = match.value;
    }
    const contactEl = document.getElementById("contact");
    if (contactEl) contactEl.scrollIntoView({ behavior: "smooth" });
  }

  /* ---------- Hero Viewport Switcher ---------- */
  function renderHeroViewport() {
    const viewport = document.getElementById("hero-viewport");
    if (!viewport) return;

    const reels = DATA.AI_SHOWCASE;
    const item = reels[state.heroReelIndex % reels.length];

    viewport.innerHTML = `
      ${DATA.createSceneArtwork({
        id: "hero-" + item.id,
        c1: item.palette[0],
        c2: item.palette[1],
        label: item.title,
        sub: `${item.category} · ${item.format}`,
      })}
      <div class="hero-viewport-overlay">
        <div class="hero-viewport-meta">
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.category)} · ${escapeHtml(item.duration)}</p>
        </div>
        <button type="button" class="hero-play-pill" id="hero-open-reel">
          Preview Storyboard
        </button>
      </div>
    `;

    const openBtn = document.getElementById("hero-open-reel");
    if (openBtn) {
      openBtn.addEventListener("click", () => openShowcaseModal(item));
    }
  }

  function initHeroReelRotation() {
    renderHeroViewport();
    window.setInterval(() => {
      state.heroReelIndex = (state.heroReelIndex + 1) % DATA.AI_SHOWCASE.length;
      renderHeroViewport();
    }, 5500);
  }

  /* ---------- Services ---------- */
  function renderServices() {
    const grid = document.getElementById("services-grid");
    if (!grid) return;

    grid.innerHTML = DATA.SERVICES.map(
      (svc) => `
      <article class="service-card reveal">
        <div>
          <div class="service-icon" aria-hidden="true">${svc.icon}</div>
          <h3 class="service-title">${escapeHtml(svc.title)}</h3>
          <p class="service-desc">${escapeHtml(svc.description)}</p>
        </div>
        <div class="service-footer">
          <span class="service-tag">${escapeHtml(svc.tag)}</span>
          <button type="button" class="service-action" data-request-service="${escapeHtml(svc.title)}">
            Request <span>&rarr;</span>
          </button>
        </div>
      </article>
    `
    ).join("");

    grid.querySelectorAll("[data-request-service]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const raw = btn.getAttribute("data-request-service") || "";
        const formatted = raw
          .toLowerCase()
          .replace(/\b\w/g, (ch) => ch.toUpperCase())
          .replace(/\bAi\b/g, "AI");
        selectServiceInContact(formatted);
      });
    });
  }

  /* ---------- AI Creative Showcase ---------- */
  function renderShowcase() {
    const filterBar = document.getElementById("showcase-filters");
    const grid = document.getElementById("showcase-grid");
    if (!filterBar || !grid) return;

    const categories = ["All", "Real Estate", "Jewellery", "Fashion", "Restaurants", "Products", "Events"];

    filterBar.innerHTML = categories
      .map(
        (cat) => `
      <button
        type="button"
        class="filter-pill ${state.showcaseCategory === cat ? "is-active" : ""}"
        role="tab"
        aria-selected="${state.showcaseCategory === cat}"
        data-showcase-cat="${escapeHtml(cat)}"
      >${escapeHtml(cat)}</button>
    `
      )
      .join("");

    filterBar.querySelectorAll("[data-showcase-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.showcaseCategory = btn.getAttribute("data-showcase-cat");
        renderShowcase();
      });
    });

    const filtered =
      state.showcaseCategory === "All"
        ? DATA.AI_SHOWCASE
        : DATA.AI_SHOWCASE.filter((item) => item.category === state.showcaseCategory);

    grid.innerHTML = filtered
      .map(
        (item) => `
      <article class="reel-card" tabindex="0" data-reel-id="${escapeHtml(item.id)}">
        <div class="reel-visual">
          ${DATA.createSceneArtwork({
            id: item.id,
            c1: item.palette[0],
            c2: item.palette[1],
            label: item.title,
            sub: `${item.category} · AI AD`,
          })}
          <div class="reel-badges">
            <span class="reel-badge">${escapeHtml(item.category)}</span>
            <span class="reel-badge">${escapeHtml(item.duration)}</span>
          </div>
          <div class="reel-play-btn" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="7 4 20 12 7 20 7 4" />
            </svg>
          </div>
        </div>
        <div class="reel-body">
          <h3 class="reel-title">${escapeHtml(item.title)}</h3>
          <p class="reel-desc">${escapeHtml(item.summary)}</p>
          <div class="reel-meta">
            <span>${escapeHtml(item.format)}</span>
            <span>Preview Reel &rarr;</span>
          </div>
        </div>
      </article>
    `
      )
      .join("");

    grid.querySelectorAll("[data-reel-id]").forEach((card) => {
      const open = () => {
        const found = DATA.AI_SHOWCASE.find((x) => x.id === card.getAttribute("data-reel-id"));
        if (found) openShowcaseModal(found);
      };
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  /* ---------- Portfolio / Our Work ---------- */
  function renderPortfolio() {
    const filterBar = document.getElementById("work-filters");
    const grid = document.getElementById("portfolio-grid");
    if (!filterBar || !grid) return;

    const categories = [
      "All",
      "AI Advertisements",
      "Social Media Campaigns",
      "Websites",
      "Branding",
      "Promotional Videos",
    ];

    filterBar.innerHTML = categories
      .map(
        (cat) => `
      <button
        type="button"
        class="filter-pill ${state.workCategory === cat ? "is-active" : ""}"
        role="tab"
        aria-selected="${state.workCategory === cat}"
        data-work-cat="${escapeHtml(cat)}"
      >${escapeHtml(cat)}</button>
    `
      )
      .join("");

    filterBar.querySelectorAll("[data-work-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.workCategory = btn.getAttribute("data-work-cat");
        renderPortfolio();
      });
    });

    const filtered =
      state.workCategory === "All"
        ? DATA.PORTFOLIO_ITEMS
        : DATA.PORTFOLIO_ITEMS.filter((item) => item.category === state.workCategory);

    grid.innerHTML = filtered
      .map(
        (item) => `
      <article class="work-card" tabindex="0" data-work-id="${escapeHtml(item.id)}">
        <div class="work-thumb">
          ${DATA.createSceneArtwork({
            id: item.id,
            c1: item.palette[0],
            c2: item.palette[1],
            label: item.client,
            sub: item.category,
          })}
        </div>
        <div class="work-body">
          <span class="work-category">${escapeHtml(item.category)}</span>
          <h3 class="work-title">${escapeHtml(item.title)}</h3>
          <p class="work-summary">${escapeHtml(item.summary)}</p>
          <div class="work-metric">
            <span>${escapeHtml(item.metric)}</span>
            <span>Case Study &rarr;</span>
          </div>
        </div>
      </article>
    `
      )
      .join("");

    grid.querySelectorAll("[data-work-id]").forEach((card) => {
      const open = () => {
        const found = DATA.PORTFOLIO_ITEMS.find((x) => x.id === card.getAttribute("data-work-id"));
        if (found) openPortfolioModal(found);
      };
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  /* ---------- Why DigitalMediaHub & Workflow ---------- */
  function renderWhyUs() {
    const grid = document.getElementById("why-grid");
    if (!grid) return;

    grid.innerHTML = DATA.WHY_ITEMS.map(
      (item) => `
      <article class="why-card ${item.wide ? "why-card--wide" : ""} reveal">
        <div class="why-num">${escapeHtml(item.num)}</div>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.desc)}</p>
      </article>
    `
    ).join("");
  }

  function renderWorkflow() {
    const track = document.getElementById("workflow-track");
    if (!track) return;

    track.innerHTML = DATA.WORKFLOW_STEPS.map(
      (step, idx) => `
      <article class="workflow-step ${idx === 0 ? "is-active" : ""}" data-workflow-idx="${idx}">
        <div class="workflow-node">${escapeHtml(step.step)}</div>
        <h3>${escapeHtml(step.title)}</h3>
        <p>${escapeHtml(step.desc)}</p>
      </article>
    `
    ).join("");

    const cards = Array.from(track.querySelectorAll(".workflow-step"));
    cards.forEach((card) => {
      card.addEventListener("click", () => {
        cards.forEach((c) => c.classList.remove("is-active"));
        card.classList.add("is-active");
      });
    });
  }

  /* ---------- Preview Modals ---------- */
  let modalPlayTimer = null;

  function openModal(category, title, htmlBody) {
    const modal = document.getElementById("preview-modal");
    const catEl = document.getElementById("modal-category");
    const titleEl = document.getElementById("modal-title");
    const bodyEl = document.getElementById("modal-body");
    if (!modal || !catEl || !titleEl || !bodyEl) return;

    if (modalPlayTimer) {
      clearInterval(modalPlayTimer);
      modalPlayTimer = null;
    }

    catEl.textContent = category;
    titleEl.textContent = title;
    bodyEl.innerHTML = htmlBody;
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    const modal = document.getElementById("preview-modal");
    if (modal) modal.classList.remove("is-open");
    document.body.style.overflow = "";
    if (modalPlayTimer) {
      clearInterval(modalPlayTimer);
      modalPlayTimer = null;
    }
  }

  function openShowcaseModal(item) {
    let sceneIdx = 0;

    const renderSceneStage = () => {
      const scene = item.scenes[sceneIdx];
      const stageVisual = document.getElementById("modal-stage-visual");
      const stageCaption = document.getElementById("modal-stage-caption");
      const stepBtns = document.querySelectorAll("[data-scene-idx]");

      if (stageVisual) {
        stageVisual.innerHTML = DATA.createSceneArtwork({
          id: `${item.id}-scene-${sceneIdx}`,
          c1: item.palette[sceneIdx % item.palette.length],
          c2: item.palette[(sceneIdx + 1) % item.palette.length],
          label: `${scene.time} · ${scene.title}`,
          sub: `${item.category} · SCENE ${sceneIdx + 1}/3`,
        });
      }
      if (stageCaption) {
        stageCaption.textContent = scene.desc;
      }
      stepBtns.forEach((btn, i) => {
        btn.classList.toggle("is-active", i === sceneIdx);
      });
    };

    const html = `
      <div class="storyboard-stage">
        <div class="storyboard-visual" id="modal-stage-visual"></div>
        <div class="storyboard-caption-bar">
          <span id="modal-stage-caption" style="font-size:0.9rem; color:#E5E7EB;"></span>
          <span class="studio-model-pill">${escapeHtml(item.format)} · ${escapeHtml(item.duration)}</span>
        </div>
      </div>

      <div class="storyboard-steps">
        ${item.scenes
          .map(
            (s, i) => `
          <button type="button" class="storyboard-step-btn ${i === 0 ? "is-active" : ""}" data-scene-idx="${i}">
            <div style="font-family:var(--font-mono); font-size:0.72rem; color:#93C5FD;">${escapeHtml(s.time)}</div>
            <div style="font-family:var(--font-display); font-weight:700; margin-top:4px;">${escapeHtml(s.title)}</div>
          </button>
        `
          )
          .join("")}
      </div>

      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:12px;">
        <p style="margin:0; font-size:0.9rem; color:var(--text-secondary);">${escapeHtml(item.summary)}</p>
        <button type="button" class="btn btn--primary btn--sm" id="modal-create-similar">
          Create Similar Campaign
        </button>
      </div>
    `;

    openModal(`${item.category} · AI Creative Showcase`, item.title, html);
    renderSceneStage();

    document.querySelectorAll("[data-scene-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        sceneIdx = Number(btn.getAttribute("data-scene-idx")) || 0;
        renderSceneStage();
      });
    });

    modalPlayTimer = window.setInterval(() => {
      sceneIdx = (sceneIdx + 1) % item.scenes.length;
      renderSceneStage();
    }, 3200);

    const createBtn = document.getElementById("modal-create-similar");
    if (createBtn) {
      createBtn.addEventListener("click", () => {
        closeModal();
        const industryEl = document.getElementById("studio-industry");
        if (industryEl) industryEl.value = item.category;
        const studioEl = document.getElementById("ai-studio");
        if (studioEl) studioEl.scrollIntoView({ behavior: "smooth" });
      });
    }
  }

  function openPortfolioModal(item) {
    const html = `
      <div class="storyboard-stage" style="margin-bottom:20px;">
        <div class="storyboard-visual">
          ${DATA.createSceneArtwork({
            id: "modal-" + item.id,
            c1: item.palette[0],
            c2: item.palette[1],
            label: `${item.client} — ${item.metric}`,
            sub: item.category,
          })}
        </div>
      </div>

      <div style="display:grid; gap:14px; margin-bottom:20px;">
        <div class="studio-card-block" style="margin:0;">
          <h4>The Challenge</h4>
          <p style="margin:0; color:var(--text-secondary);">${escapeHtml(item.challenge)}</p>
        </div>
        <div class="studio-card-block" style="margin:0;">
          <h4>Our Execution</h4>
          <p style="margin:0; color:var(--text-secondary);">${escapeHtml(item.solution)}</p>
        </div>
        <div class="studio-card-block" style="margin:0;">
          <h4>Deliverables &amp; Outcome</h4>
          <p style="margin:0 0 10px; font-weight:700; color:#A7F3D0;">Result: ${escapeHtml(item.metric)}</p>
          <div style="display:flex; flex-wrap:wrap; gap:8px;">
            ${item.deliverables
              .map((d) => `<span class="reel-badge">${escapeHtml(d)}</span>`)
              .join("")}
          </div>
        </div>
      </div>

      <div style="display:flex; flex-wrap:wrap; gap:12px; justify-content:flex-end;">
        <button type="button" class="btn btn--primary btn--sm" id="modal-start-similar">
          Start a Project Like This
        </button>
      </div>
    `;

    openModal(`${item.category} · ${item.client}`, item.title, html);

    const startBtn = document.getElementById("modal-start-similar");
    if (startBtn) {
      startBtn.addEventListener("click", () => {
        closeModal();
        const msgEl = document.getElementById("contact-message");
        if (msgEl) {
          msgEl.value = `Hi DigitalMediaHub, we'd love a project similar to "${item.title}" (${item.category}).`;
        }
        const contactEl = document.getElementById("contact");
        if (contactEl) contactEl.scrollIntoView({ behavior: "smooth" });
      });
    }
  }

  function initModals() {
    const previewModal = document.getElementById("preview-modal");
    const previewClose = document.getElementById("modal-close");
    if (previewClose) previewClose.addEventListener("click", closeModal);
    if (previewModal) {
      previewModal.addEventListener("click", (e) => {
        if (e.target === previewModal) closeModal();
      });
    }

    const keyModal = document.getElementById("gemini-key-modal");
    const keyClose = document.getElementById("gemini-key-close");
    const keyCancel = document.getElementById("gemini-key-cancel");
    const closeKeyModal = () => {
      if (keyModal) keyModal.classList.remove("is-open");
      document.body.style.overflow = "";
    };
    if (keyClose) keyClose.addEventListener("click", closeKeyModal);
    if (keyCancel) keyCancel.addEventListener("click", closeKeyModal);
    if (keyModal) {
      keyModal.addEventListener("click", (e) => {
        if (e.target === keyModal) closeKeyModal();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeModal();
        closeKeyModal();
      }
    });
  }

  /* ---------- Gemini API Creative Studio ---------- */
  function getStudioParams() {
    return {
      brand: (document.getElementById("studio-brand")?.value || "Your Brand").trim(),
      industry: document.getElementById("studio-industry")?.value || "Products",
      goal: document.getElementById("studio-goal")?.value || "Product Launch",
      platform: document.getElementById("studio-platform")?.value || "Instagram Reels & Meta Ads",
      notes: (document.getElementById("studio-notes")?.value || "").trim(),
    };
  }

  function renderStudioBlueprint(bp, visual) {
    state.activeBlueprint = bp;
    if (visual !== undefined) state.activeVisual = visual;

    const badge = document.getElementById("studio-model-badge");
    const container = document.getElementById("studio-result-body");
    if (!container) return;

    if (badge) {
      const modeTag = bp.mode === "preview" ? "preview" : "live gemini api";
      badge.textContent = `${bp.model} · ${modeTag}`;
    }

    const scenesHtml = (bp.videoScenes || [])
      .map(
        (scene) => `
      <div class="studio-scene">
        <strong>${escapeHtml(scene.timestamp)}</strong>
        <div style="margin:4px 0; color:#FFFFFF;">${escapeHtml(scene.visual)}</div>
        <div style="color:var(--text-secondary);">${escapeHtml(scene.voiceoverOrText)}</div>
      </div>
    `
      )
      .join("");

    const servicesHtml = (bp.recommendedServices || [])
      .map((svc) => `<span class="reel-badge">${escapeHtml(svc)}</span>`)
      .join("");

    let visualBlock = "";
    if (state.activeVisual) {
      if (state.activeVisual.dataUrl) {
        visualBlock = `
          <div class="studio-card-block">
            <h4>AI Keyframe Visual (${escapeHtml(state.activeVisual.model)})</h4>
            <div class="studio-visual-preview">
              <img src="${state.activeVisual.dataUrl}" alt="Gemini generated ad keyframe concept" />
            </div>
          </div>
        `;
      } else if (state.activeVisual.svgMarkup) {
        visualBlock = `
          <div class="studio-card-block">
            <h4>Keyframe Concept Preview (${escapeHtml(state.activeVisual.model)})</h4>
            <div class="studio-visual-preview">${state.activeVisual.svgMarkup}</div>
          </div>
        `;
      }
    }

    container.innerHTML = `
      <div class="studio-card-block">
        <h4>Campaign Hook &amp; Direction</h4>
        <div class="studio-hook">${escapeHtml(bp.campaignTitle)}</div>
        <p style="margin:0 0 8px; color:#C4B5FD; font-weight:600;">${escapeHtml(bp.hook)}</p>
        <p style="margin:0; font-size:0.88rem; color:var(--text-secondary);">${escapeHtml(bp.visualDirection)}</p>
      </div>

      <div class="studio-card-block">
        <h4>15s AI Video Ad Script</h4>
        <div class="studio-scenes">${scenesHtml}</div>
      </div>

      <div class="studio-card-block">
        <h4>Ad Copy &amp; Recommended Stack</h4>
        <p style="margin:0 0 4px; font-weight:700;">${escapeHtml(bp.adCopy?.headline || "")}</p>
        <p style="margin:0 0 10px; font-size:0.88rem; color:var(--text-secondary);">${escapeHtml(bp.adCopy?.primaryText || "")}</p>
        <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
          <span class="hero-frame-badge">CTA: ${escapeHtml(bp.adCopy?.cta || "Get Started")}</span>
          ${servicesHtml}
        </div>
      </div>

      ${visualBlock}
    `;
  }

  function formatBlueprintText(bp) {
    const lines = [
      `Campaign: ${bp.campaignTitle}`,
      `Hook: ${bp.hook}`,
      `Visual Direction: ${bp.visualDirection}`,
      "",
      "15s AI Video Script:",
      ...(bp.videoScenes || []).map(
        (s) => `- [${s.timestamp}] ${s.visual} (${s.voiceoverOrText})`
      ),
      "",
      `Ad Headline: ${bp.adCopy?.headline || ""}`,
      `Ad Primary Text: ${bp.adCopy?.primaryText || ""}`,
      `Recommended Services: ${(bp.recommendedServices || []).join(", ")}`,
    ];
    return lines.join("\n");
  }

  async function refreshStudioConnectionBadge() {
    const statusWrap = document.getElementById("studio-status");
    const statusText = document.getElementById("studio-status-text");
    const connectBtn = document.getElementById("connect-gemini-btn");
    const disconnectBtn = document.getElementById("disconnect-gemini-btn");
    if (!statusWrap || !statusText) return;

    const status = await GEMINI.detectBackendStatus();
    const isLive = status.mode !== "preview";
    statusWrap.classList.toggle("is-live", isLive);
    statusText.textContent = status.label;

    if (connectBtn && disconnectBtn) {
      const hasSessionKey = Boolean(GEMINI.getSessionKey());
      disconnectBtn.hidden = !hasSessionKey;
      connectBtn.textContent = hasSessionKey ? "Update API Key" : "Connect Gemini API Key";
    }
  }

  function initGeminiStudio() {
    const form = document.getElementById("studio-form");
    const generateBtn = document.getElementById("studio-generate-btn");
    const imageBtn = document.getElementById("studio-image-btn");
    const copyBtn = document.getElementById("studio-copy-btn");
    const handoffBtn = document.getElementById("studio-handoff-btn");
    const connectBtn = document.getElementById("connect-gemini-btn");
    const disconnectBtn = document.getElementById("disconnect-gemini-btn");
    const keyModal = document.getElementById("gemini-key-modal");
    const keyForm = document.getElementById("gemini-key-form");
    const keyInput = document.getElementById("gemini-api-key-input");

    refreshStudioConnectionBadge();

    // Render initial preview blueprint immediately
    GEMINI.generateBlueprint(getStudioParams()).then((bp) => {
      renderStudioBlueprint(bp, null);
    });

    if (form) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const params = getStudioParams();
        if (generateBtn) {
          generateBtn.disabled = true;
          generateBtn.textContent = "Generating Blueprint...";
        }
        try {
          const bp = await GEMINI.generateBlueprint(params);
          renderStudioBlueprint(bp, state.activeVisual);
        } catch (err) {
          const container = document.getElementById("studio-result-body");
          if (container) {
            container.insertAdjacentHTML(
              "afterbegin",
              `<div class="form-feedback is-visible is-error" style="margin-bottom:12px;">${escapeHtml(
                err.message || "Failed to generate campaign blueprint."
              )}</div>`
            );
          }
        } finally {
          if (generateBtn) {
            generateBtn.disabled = false;
            generateBtn.textContent = "Generate Campaign Blueprint";
          }
        }
      });
    }

    if (imageBtn) {
      imageBtn.addEventListener("click", async () => {
        const params = getStudioParams();
        imageBtn.disabled = true;
        imageBtn.textContent = "Rendering Keyframe...";
        try {
          const prompt = state.activeBlueprint ? state.activeBlueprint.imagePrompt : "";
          const visual = await GEMINI.generateKeyframeVisual(params, prompt);
          renderStudioBlueprint(state.activeBlueprint || (await GEMINI.generateBlueprint(params)), visual);
        } catch (err) {
          const container = document.getElementById("studio-result-body");
          if (container) {
            container.insertAdjacentHTML(
              "afterbegin",
              `<div class="form-feedback is-visible is-error" style="margin-bottom:12px;">${escapeHtml(
                err.message || "Failed to generate keyframe image."
              )}</div>`
            );
          }
        } finally {
          imageBtn.disabled = false;
          imageBtn.textContent = "Generate Keyframe Visual";
        }
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        if (!state.activeBlueprint) return;
        const text = formatBlueprintText(state.activeBlueprint);
        try {
          await navigator.clipboard.writeText(text);
          copyBtn.textContent = "Copied!";
          setTimeout(() => {
            copyBtn.textContent = "Copy Brief";
          }, 1800);
        } catch (_err) {
          copyBtn.textContent = "Copied Brief";
        }
      });
    }

    if (handoffBtn) {
      handoffBtn.addEventListener("click", () => {
        if (!state.activeBlueprint) return;
        const params = getStudioParams();
        const bizInput = document.getElementById("contact-business");
        const svcSelect = document.getElementById("contact-service");
        const msgInput = document.getElementById("contact-message");

        if (bizInput) bizInput.value = params.brand;
        if (svcSelect && state.activeBlueprint.recommendedServices?.length) {
          const firstSvc = state.activeBlueprint.recommendedServices[0];
          const opt = Array.from(svcSelect.options).find(
            (o) => o.value.toLowerCase() === firstSvc.toLowerCase()
          );
          if (opt) svcSelect.value = opt.value;
        }
        if (msgInput) msgInput.value = formatBlueprintText(state.activeBlueprint);

        const contactSection = document.getElementById("contact");
        if (contactSection) contactSection.scrollIntoView({ behavior: "smooth" });
      });
    }

    if (connectBtn && keyModal) {
      connectBtn.addEventListener("click", () => {
        if (keyInput) keyInput.value = GEMINI.getSessionKey();
        keyModal.classList.add("is-open");
        document.body.style.overflow = "hidden";
      });
    }

    if (disconnectBtn) {
      disconnectBtn.addEventListener("click", () => {
        GEMINI.setSessionKey("");
        refreshStudioConnectionBadge();
      });
    }

    if (keyForm && keyModal) {
      keyForm.addEventListener("submit", (e) => {
        e.preventDefault();
        GEMINI.setSessionKey(keyInput ? keyInput.value : "");
        keyModal.classList.remove("is-open");
        document.body.style.overflow = "";
        refreshStudioConnectionBadge();
      });
    }
  }

  /* ---------- Contact Form & WhatsApp ---------- */
  function initContactForm() {
    const form = document.getElementById("contact-form");
    const feedback = document.getElementById("contact-feedback");
    const waBtn = document.getElementById("send-whatsapp-btn");
    if (!form || !feedback) return;

    const getFormPayload = () => ({
      name: (document.getElementById("contact-name")?.value || "").trim(),
      phone: (document.getElementById("contact-phone")?.value || "").trim(),
      business: (document.getElementById("contact-business")?.value || "").trim(),
      service: document.getElementById("contact-service")?.value || "",
      message: (document.getElementById("contact-message")?.value || "").trim(),
    });

    const showFeedback = (text, isError) => {
      feedback.textContent = text;
      feedback.classList.add("is-visible");
      feedback.classList.toggle("is-error", Boolean(isError));
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = getFormPayload();
      if (!data.name || !data.phone || !data.service || !data.message) {
        showFeedback("Please complete Name, Phone Number, Service Required, and Message.", true);
        return;
      }

      const waSummary = [
        `New Enquiry for DigitalMediaHub`,
        `Name: ${data.name}`,
        `Phone: ${data.phone}`,
        data.business ? `Business: ${data.business}` : "",
        `Service: ${data.service}`,
        `Message: ${data.message}`,
      ]
        .filter(Boolean)
        .join("\n");

      const waUrl = buildWhatsAppUrl(waSummary);
      feedback.classList.add("is-visible");
      feedback.classList.remove("is-error");
      feedback.innerHTML = `
        <strong>Thank you, ${escapeHtml(data.name)}!</strong> Your enquiry for
        <strong>${escapeHtml(data.service)}</strong> has been prepared.
        <a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline; color:#93C5FD; margin-left:6px;">
          Continue directly on WhatsApp &rarr;
        </a>
      `;
      form.reset();
    });

    if (waBtn) {
      waBtn.addEventListener("click", () => {
        const data = getFormPayload();
        const text = data.name
          ? `Hi DigitalMediaHub! My name is ${data.name}${data.business ? ` from ${data.business}` : ""}. I'm interested in ${data.service || "your digital services"}. ${data.message}`
          : CONFIG.defaultWhatsappGreeting;
        window.open(buildWhatsAppUrl(text), "_blank", "noopener,noreferrer");
      });
    }
  }

  /* ---------- Scroll Reveal Observer ---------- */
  function initScrollReveals() {
    const targets = Array.from(document.querySelectorAll(".reveal, #workflow-wrap"));
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((el) => observer.observe(el));
  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    hydrateBrandLinks();
    initNavigation();
    renderServices();
    initHeroReelRotation();
    renderShowcase();
    renderPortfolio();
    renderWhyUs();
    renderWorkflow();
    initModals();
    initGeminiStudio();
    initContactForm();
    initScrollReveals();
  });
})(window);
