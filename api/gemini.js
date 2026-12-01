import { GoogleGenAI } from "@google/genai";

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

function getTextFromInteraction(interaction) {
  if (typeof interaction?.output_text === "string" && interaction.output_text.trim()) {
    return interaction.output_text;
  }
  const steps = Array.isArray(interaction?.steps) ? interaction.steps : [];
  for (let i = steps.length - 1; i >= 0; i--) {
    const step = steps[i];
    if (step?.type === "model_output" && Array.isArray(step.content)) {
      const joined = step.content
        .filter((c) => c?.type === "text" && typeof c.text === "string")
        .map((c) => c.text)
        .join("\n")
        .trim();
      if (joined) return joined;
    }
  }
  return "";
}

export default async function handler(req, res) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (req.method === "GET") {
    return res.status(200).json({ configured: Boolean(apiKey) });
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  if (!apiKey) {
    return res.status(503).json({
      error: "GEMINI_API_KEY is not configured on the server.",
    });
  }

  try {
    const { action, payload } = req.body || {};

    if (action === "blueprint") {
      const ai = new GoogleGenAI({ apiKey });
      const { brand, industry, goal, platform, notes } = payload || {};
      const input = [
        `Brand: ${brand || "Brand"}`,
        `Industry: ${industry || "Products"}`,
        `Primary Goal: ${goal || "Product Launch"}`,
        `Target Platform: ${platform || "Instagram Reels & Meta Ads"}`,
        notes ? `Creative Notes / Offer: ${notes}` : "",
        "Deliver a concise, agency-grade creative campaign blueprint with a 3-scene 15-second AI video script, ad copy, recommended DigitalMediaHub services, and a cinematic 16:9 keyframe image prompt for Scene 1.",
      ]
        .filter(Boolean)
        .join("\n");

      const interaction = await ai.interactions.create({
        model: "gemini-4-hydrogen",
        system_instruction:
          "You are the Lead AI Creative Director at DigitalMediaHub. Return crisp, high-converting agency deliverables strictly matching the requested JSON schema.",
        input,
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: BLUEPRINT_SCHEMA,
        },
        store: false,
      });

      const raw = getTextFromInteraction(interaction);
      const blueprint = JSON.parse(raw);

      return res.status(200).json({
        model: interaction.model || "gemini-4-hydrogen",
        blueprint,
      });
    }

    if (action === "image") {
      const ai = new GoogleGenAI({ apiKey, apiVersion: "v1beta" });
      const prompt = String(payload?.prompt || "").trim();
      if (!prompt) {
        return res.status(400).json({ error: "Missing image prompt." });
      }

      const interaction = await ai.interactions.create({
        model: "gemini-nano-banana-2.1",
        input: prompt,
        response_format: {
          type: "image",
          aspect_ratio: "16:9",
          delivery: "inline",
        },
        store: false,
      });

      const img = interaction.output_image;
      if (!img?.data) {
        return res.status(502).json({ error: "No image returned by Gemini." });
      }

      return res.status(200).json({
        model: interaction.model || "gemini-nano-banana-2.1",
        mimeType: img.mime_type || "image/jpeg",
        imageData: img.data,
      });
    }

    return res.status(400).json({ error: "Unsupported action." });
  } catch (err) {
    return res.status(500).json({
      error: err?.message || "Gemini request failed.",
    });
  }
}
