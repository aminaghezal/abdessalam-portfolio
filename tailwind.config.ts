import type { Config } from "tailwindcss";

/**
 * Art Deco design tokens — kept in CSS variables (see app/globals.css)
 * so they can be referenced anywhere, with Tailwind aliases here for ergonomics.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Dark luxury palette
        obsidian: "var(--color-obsidian)",        // #0A0A0A — page background
        charcoal: "var(--color-charcoal)",        // #141414 — card surface
        cream: "var(--color-cream)",              // #F2F0E4 — primary text
        gold: {
          DEFAULT: "var(--color-gold)",           // #D4AF37 — main accent
          light: "var(--color-gold-light)",       // #F2E8C4 — hover/highlight
          dark: "var(--color-gold-dark)",         // #A8862C — shadow side
        },
        midnight: "var(--color-midnight)",        // #1E3D59 — secondary accent
        pewter: "var(--color-pewter)",            // #888888 — muted text

        // Semantic aliases mapping to the same tokens (legibility in markup)
        background: "var(--color-obsidian)",
        foreground: "var(--color-cream)",
        card: "var(--color-charcoal)",
        muted: "var(--color-pewter)",
        border: "var(--color-gold)",
        accent: "var(--color-gold)",
      },
      fontFamily: {
        // Loaded via next/font in app/layout.tsx
        display: ["var(--font-marcellus)", "Georgia", "serif"],
        body: ["var(--font-josefin)", "ui-sans-serif", "system-ui"],
      },
      letterSpacing: {
        // Reinforces the "all-caps + extreme tracking" rule
        deco: "0.2em",
        decoTight: "0.12em",
        decoWide: "0.3em",
      },
      borderRadius: {
        // Strict zero-radius mandate. 2px is the only allowed softening.
        none: "0",
        sm: "2px",
      },
      boxShadow: {
        glow: "0 0 15px rgba(212, 175, 55, 0.20)",
        "glow-md": "0 0 20px rgba(212, 175, 55, 0.35)",
        "glow-lg": "0 0 32px rgba(212, 175, 55, 0.45)",
        "glow-inset": "inset 0 0 12px rgba(212, 175, 55, 0.18)",
      },
      backgroundImage: {
        "gold-sheen":
          "linear-gradient(135deg, #F2E8C4 0%, #D4AF37 45%, #A8862C 100%)",
        sunburst:
          "radial-gradient(ellipse at center top, rgba(212,175,55,0.18) 0%, rgba(212,175,55,0.06) 35%, transparent 70%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "line-grow": {
          "0%": { transform: "scaleX(0)" },
          "100%": { transform: "scaleX(1)" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 12px rgba(212,175,55,0.20)" },
          "50%": { boxShadow: "0 0 24px rgba(212,175,55,0.45)" },
        },
      },
      animation: {
        "fade-up": "fade-up 700ms ease-out both",
        "line-grow": "line-grow 800ms ease-out both",
        "pulse-glow": "pulse-glow 2.6s ease-in-out infinite",
      },
      maxWidth: {
        deco: "72rem",  // 1152px — primary content
        decoWide: "80rem", // 1280px — galleries
      },
    },
  },
  plugins: [],
};

export default config;
