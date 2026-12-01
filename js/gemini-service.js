/**
 * DigitalMediaHub — Gemini Interactions API Client
 * Supports:
 *   1) Backend proxy (/api/gemini) for production deployments
 *   2) Browser session API key (sessionStorage) via Gemini Interactions REST API
 *   3) Instant Interactive Preview fallback when no backend or API key is connected
 */
(function (global) {
  "use strict";

  global.DMH = global.DMH || {};
  const STORAGE_KEY = "dmh_gemini_session_key";
  let proxyAvailable = null;

  const BLUEPRINT_SCHEMA = {
    type: "object",
    properties: {
      campaignTitle: { type: "string", description: "Punchy campaign title" },
      hook: { type: "string", description: "Scroll-stopping opening hook" },
      visualDirection: { type: "string", description: "Cinematic lighting, camera, and art direction" },
      videoScenes: {
        type: "array",
        description: "3-scene 15-second AI video ad script",
        items: {
          type: "object",
          properties: {
            timestamp: { type: "string" },
            visual: { type: "string" },
            voiceoverOrText: { type: "string" },
          },
          required: ["timestamp", "visual", "voiceoverOrText"],
        },
      },
      adCopy: {
        type: "object",
        properties: {
          headline: { type: "string" },
          primaryText: { type: "string" },
          cta: { type: "string" },
        },
        required: ["headline", "primaryText", "cta"],
      },
      recommendedServices: {
        type: "array",
        items: { type: "string" },
      },
      imagePrompt: {
        type: "string",
        description: "Detailed 16:9 keyframe prompt for Nano Banana image generation",
      },
    },
    required: [
      "campaignTitle",
      "hook",
      "visualDirection",
      "videoScenes",
      "adCopy",
      "recommendedServices",
      "imagePrompt",
    ],
  };

  function getSessionKey() {
    try {
      return sessionStorage.getItem(STORAGE_KEY) || "";
    } catch (_err) {
      return "";
    }
  }

  function setSessionKey(key) {
    try {
      if (key && key.trim()) {
        sessionStorage.setItem(STORAGE_KEY, key.trim());
      } else {
        sessionStorage.removeItem(STORAGE_KEY);
      }
    } catch (_err) {
      // Ignore storage errors in restricted contexts
    }
  }

  function extractTextFromInteraction(interaction) {
    if (!interaction) return "";
    if (typeof interaction.output_text === "string" && interaction.output_text.trim()) {
      return interaction.output_text;
    }
    const steps = Array.isArray(interaction.steps) ? interaction.steps : [];
    const texts = [];
    for (let i = steps.length - 1; i >= 0; i--) {
      const step = steps[i];
      if (step && step.type === "model_output" && Array.isArray(step.content)) {
        for (const item of step.content) {
          if (item && item.type === "text" && typeof item.text === "string") {
            texts.push(item.text);
          }
        }
        if (texts.length) break;
      }
    }
    return texts.join("\n").trim();
  }

  function extractImageFromInteraction(interaction) {
    if (!interaction) return null;
    if (interaction.output_image && interaction.output_image.data) {
      return {
        data: interaction.output_image.data,
        mimeType: interaction.output_image.mime_type || "image/jpeg",
      };
    }
    const steps = Array.isArray(interaction.steps) ? interaction.steps : [];
    for (let i = steps.length - 1; i >= 0; i--) {
      const step = steps[i];
      if (step && step.type === "model_output" && Array.isArray(step.content)) {
        for (const item of step.content) {
          if (item && item.type === "image" && item.data) {
            return {
              data: item.data,
              mimeType: item.mime_type || "image/jpeg",
            };
          }
        }
      }
    }
    return null;
  }

  function buildBlueprintPrompt(params) {
    return [
      `Brand: ${params.brand}`,
      `Industry: ${params.industry}`,
      `Primary Goal: ${params.goal}`,
      `Target Platform: ${params.platform}`,
      params.notes ? `Creative Notes / Offer: ${params.notes}` : "",
      "Deliver a concise, agency-grade creative campaign blueprint with a 3-scene 15-second AI video script, ad copy, recommended DigitalMediaHub services, and a cinematic 16:9 keyframe image prompt for Scene 1.",
    ]
      .filter(Boolean)
      .join("\n");
  }

  function buildPreviewBlueprint(params) {
    const brand = params.brand || "Your Brand";
    const industry = params.industry || "Products";
    const goal = params.goal || "Product Launch";
    const platform = params.platform || "Instagram Reels & Meta Ads";
    const angle = params.notes
      ? params.notes.trim()
      : `Signature ${industry.toLowerCase()} showcase built for rapid scroll-stop and high conversion.`;

    const serviceMap = {
      "Instagram Reels & Meta Ads": ["AI Video Production", "Meta Ads", "Social Media Marketing"],
      "YouTube & Google Ads": ["AI Video Production", "Google Ads", "Video Editing"],
      "Full-Funnel Launch + Website": ["AI Video Production", "Website Development", "Digital Marketing"],
    };

    return {
      mode: "preview",
      model: "preview-blueprint",
      campaignTitle: `${brand} — ${goal} Spotlight`,
      hook: `"Stop scrolling—see how ${brand} turns everyday ${industry.toLowerCase()} into pure desire."`,
      visualDirection: `Dark obsidian studio backdrop (#080B14) with volumetric cobalt-blue & violet rim light, crisp macro camera push-in, and high-contrast editorial typography. Angle: ${angle}`,
      videoScenes: [
        {
          timestamp: "00–05s",
          visual: `Ultra-close cinematic reveal of ${brand}'s hero ${industry.toLowerCase()} centerpiece emerging from deep blue-violet light haze.`,
          voiceoverOrText: `On-screen: "${brand.toUpperCase()} — REDEFINED"`,
        },
        {
          timestamp: "05–10s",
          visual: `Dynamic 3-beat rhythm cut showcasing texture, motion, and lifestyle context tailored for ${platform}.`,
          voiceoverOrText: `VO: "Crafted for bold results. Built for ${goal.toLowerCase()}."`,
        },
        {
          timestamp: "10–15s",
          visual: `Clean hero lockup with glowing CTA pill and instant enquiry / booking prompt.`,
          voiceoverOrText: `CTA: "Tap below to experience ${brand} today."`,
        },
      ],
      adCopy: {
        headline: `${brand}: ${goal} Without Compromise`,
        primaryText: `Ready for a smarter ${industry.toLowerCase()} experience? Discover ${brand}—engineered to stand out and convert on ${platform}.`,
        cta: goal === "Lead Generation" ? "Book Consultation" : "Explore Collection",
      },
      recommendedServices: serviceMap[platform] || ["AI Video Production", "Digital Marketing", "Creative Design"],
      imagePrompt: `Cinematic 16:9 commercial advertising keyframe for ${brand} (${industry}), luxury dark studio aesthetic with subtle electric blue and violet rim lighting, ultra-sharp focal subject, editorial depth of field, no text watermark.`,
    };
  }

  async function tryBackendProxy(action, payload) {
    if (global.location && global.location.protocol === "file:") {
      return null;
    }
    if (proxyAvailable === false) {
      return null;
    }
    const cfg = global.DMH.CONFIG.gemini;
    try {
      const res = await fetch(cfg.proxyEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, payload }),
      });
      if (!res.ok) {
        return null;
      }
      proxyAvailable = true;
      return await res.json();
    } catch (_err) {
      return null;
    }
  }

  async function generateBlueprint(params) {
    // 1. Try server-side proxy first if hosted via server.js / Vercel
    const proxied = await tryBackendProxy("blueprint", params);
    if (proxied && proxied.blueprint) {
      return {
        ...proxied.blueprint,
        mode: "live-proxy",
        model: proxied.model || global.DMH.CONFIG.gemini.textModel,
      };
    }

    // 2. Try user-supplied browser session key via Gemini Interactions API
    const apiKey = getSessionKey();
    if (apiKey) {
      const cfg = global.DMH.CONFIG.gemini;
      const response = await fetch(cfg.restTextEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          model: cfg.textModel,
          system_instruction:
            "You are the Lead AI Creative Director at DigitalMediaHub. Return crisp, high-converting, realistic agency deliverables strictly matching the requested JSON schema.",
          input: buildBlueprintPrompt(params),
          response_format: {
            type: "text",
            mime_type: "application/json",
            schema: BLUEPRINT_SCHEMA,
          },
          store: false,
        }),
      });

      if (!response.ok) {
        const errBody = await response.text();
        throw new Error(`Gemini API error (${response.status}): ${errBody.slice(0, 220)}`);
      }

      const interaction = await response.json();
      const rawJson = extractTextFromInteraction(interaction);
      const parsed = JSON.parse(rawJson);

      return {
        ...parsed,
        mode: "live-browser",
        model: interaction.model || cfg.textModel,
      };
    }

    // 3. Preview fallback (no network or API key required)
    return buildPreviewBlueprint(params);
  }

  async function generateKeyframeVisual(params, imagePrompt) {
    const prompt =
      imagePrompt ||
      `Cinematic 16:9 commercial advertising keyframe for ${params.brand} in ${params.industry}, dark premium studio lighting with subtle blue and violet highlights, photorealistic commercial direction, no embedded text.`;

    // 1. Try server-side proxy first
    const proxied = await tryBackendProxy("image", { prompt });
    if (proxied && proxied.imageData) {
      return {
        mode: "live-proxy",
        model: proxied.model || global.DMH.CONFIG.gemini.imageModel,
        dataUrl: `data:${proxied.mimeType || "image/jpeg"};base64,${proxied.imageData}`,
      };
    }

    // 2. Try user-supplied session key via Gemini Interactions API (Nano Banana 2.1)
    const apiKey = getSessionKey();
    if (apiKey) {
      const cfg = global.DMH.CONFIG.gemini;
      const response = await fetch(cfg.restImageEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
          "Api-Revision": cfg.apiRevision,
        },
        body: JSON.stringify({
          model: cfg.imageModel,
          input: [{ type: "text", text: prompt }],
          response_format: {
            type: "image",
            aspect_ratio: "16:9",
            delivery: "inline",
          },
          store: false,
        }),
      });

      if (!response.ok) {
        const errBody = await response.text();
        throw new Error(`Gemini Image API error (${response.status}): ${errBody.slice(0, 220)}`);
      }

      const interaction = await response.json();
      const img = extractImageFromInteraction(interaction);
      if (!img) {
        throw new Error("No image payload was returned by Gemini.");
      }

      return {
        mode: "live-browser",
        model: interaction.model || cfg.imageModel,
        dataUrl: `data:${img.mimeType};base64,${img.data}`,
      };
    }

    // 3. Preview fallback SVG concept frame
    return {
      mode: "preview",
      model: "preview-concept",
      svgMarkup: global.DMH.DATA.createSceneArtwork({
        id: "studio-preview-" + Date.now(),
        c1: "#3B82F6",
        c2: "#8B5CF6",
        label: `${params.brand} · Scene 01 Keyframe`,
        sub: `${params.industry} · 16:9 Concept`,
      }),
    };
  }

  async function detectBackendStatus() {
    if (getSessionKey()) {
      return { mode: "live-browser", label: "Live Gemini API (Session Key)" };
    }
    if (global.location && global.location.protocol !== "file:") {
      try {
        const res = await fetch("/api/gemini?health=1");
        if (res.ok) {
          const info = await res.json();
          if (info && info.configured) {
            proxyAvailable = true;
            return { mode: "live-proxy", label: "Live Gemini API (Server Proxy)" };
          }
        }
        proxyAvailable = false;
      } catch (_err) {
        proxyAvailable = false;
      }
    }
    return { mode: "preview", label: "Interactive Preview Mode" };
  }

  global.DMH.GEMINI = {
    getSessionKey,
    setSessionKey,
    generateBlueprint,
    generateKeyframeVisual,
    detectBackendStatus,
    BLUEPRINT_SCHEMA,
  };
})(window);
