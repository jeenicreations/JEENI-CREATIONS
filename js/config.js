/**
 * DigitalMediaHub — Central Configuration
 * Edit WhatsApp number, social links, and Gemini API settings in one place.
 */
(function (global) {
  "use strict";

  global.DMH = global.DMH || {};

  global.DMH.CONFIG = {
    brandName: "DigitalMediaHub",
    tagline: "CREATIVITY MEETS DIGITAL GROWTH",
    altTagline: "YOUR BRAND. OUR DIGITAL MAGIC.",

    // Replace with your business WhatsApp number in international format (digits only, no '+' or spaces)
    whatsappNumber: "15550192834",
    whatsappDisplay: "+1 (555) 019-2834",
    defaultWhatsappGreeting:
      "Hi DigitalMediaHub! I'd like to discuss a project for my brand.",

    contactEmail: "hello@digitalmediahub.studio",
    location: "Global Remote Creative Studio",

    social: {
      instagram: "https://instagram.com/digitalmediahub",
      facebook: "https://facebook.com/digitalmediahub",
    },

    gemini: {
      // Relative endpoint used when served via server.js or serverless deployment
      proxyEndpoint: "/api/gemini",
      // Official Gemini Interactions API endpoints & current models
      restTextEndpoint:
        "https://generativelanguage.googleapis.com/v1/interactions",
      restImageEndpoint:
        "https://generativelanguage.googleapis.com/v1beta/interactions",
      apiRevision: "2026-05-20",
      textModel: "gemini-4-hydrogen",
      imageModel: "gemini-nano-banana-2.1",
    },
  };
})(window);
