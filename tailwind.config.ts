import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1320px",
      },
    },
    extend: {
      colors: {
        border: "var(--outline)",
        input: "var(--outline)",
        ring: "var(--highlight-red)",
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "var(--crimson)",
          foreground: "var(--ivory)",
        },
        secondary: {
          DEFAULT: "var(--ivory)",
          foreground: "var(--background)",
        },
        destructive: {
          DEFAULT: "#b42318",
          foreground: "var(--ivory)",
        },
        muted: {
          DEFAULT: "var(--surface-low)",
          foreground: "var(--text-secondary)",
        },
        accent: {
          DEFAULT: "var(--surface-low)",
          foreground: "var(--ivory)",
        },
        popover: {
          DEFAULT: "var(--surface-card)",
          foreground: "var(--ivory)",
        },
        card: {
          DEFAULT: "var(--surface-card)",
          foreground: "var(--ivory)",
        },
        surface: {
          DEFAULT: "var(--surface)",
          "container-low": "var(--surface-low)",
          container: "var(--surface-card)",
          "container-high": "var(--surface-high)",
        },
        ivory: "var(--ivory)",
        "on-primary": "var(--ivory)",
        "on-secondary": "var(--background)",
        "on-surface": "var(--ivory)",
        "on-surface-variant": "var(--text-secondary)",
        "text-secondary": "var(--text-secondary)",
        "highlight-red": "var(--highlight-red)",
        "deep-crimson": "var(--crimson)",
        outline: "var(--outline)",
        "outline-variant": "var(--outline-variant)",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        headline: ["var(--font-playfair)", "Georgia", "serif"],
        title: ["var(--font-cormorant)", "Georgia", "serif"],
        body: ["var(--font-inter)", "Arial", "sans-serif"],
        label: ["var(--font-ibm-plex-mono)", "monospace"],
      },
      fontSize: {
        "display-xl": ["64px", { lineHeight: "68px", letterSpacing: "-0.02em", fontWeight: "500" }],
        "display-xl-mobile": ["32px", { lineHeight: "38px", letterSpacing: "-0.015em", fontWeight: "500" }],
        "display-lg": ["44px", { lineHeight: "50px", letterSpacing: "-0.015em", fontWeight: "500" }],
        "display-lg-mobile": ["28px", { lineHeight: "34px", letterSpacing: "-0.01em", fontWeight: "500" }],
        "headline-lg": ["36px", { lineHeight: "42px", letterSpacing: "-0.01em", fontWeight: "500" }],
        "headline-lg-mobile": ["26px", { lineHeight: "32px", letterSpacing: "-0.01em", fontWeight: "500" }],
        "headline-md": ["28px", { lineHeight: "34px", letterSpacing: "-0.005em", fontWeight: "600" }],
        "headline-sm": ["22px", { lineHeight: "28px", fontWeight: "500" }],
        "title-lg": ["24px", { lineHeight: "30px", fontWeight: "500" }],
        "title-md": ["16px", { lineHeight: "24px", fontWeight: "500" }],
        "body-lg": ["17px", { lineHeight: "26px", fontWeight: "400" }],
        "body-md": ["14px", { lineHeight: "22px", fontWeight: "400" }],
        "body-sm": ["14px", { lineHeight: "20px", fontWeight: "400" }],
        "label-lg": ["14px", { lineHeight: "20px", letterSpacing: "0.01em", fontWeight: "500" }],
        "label-md": ["13px", { lineHeight: "18px", letterSpacing: "0.12em", fontWeight: "500" }],
        "label-sm": ["13px", { lineHeight: "18px", letterSpacing: "0.12em", fontWeight: "400" }],
      },
      maxWidth: {
        editorial: "1320px",
      },
      spacing: {
        "gutter-xs": "4px",
        "gutter-sm": "8px",
        "gutter-md": "16px",
        "gutter-lg": "24px",
        "gutter-xl": "32px",
        "section-sm": "48px",
        section: "72px",
        "section-lg": "96px",
        "page-margin": "60px",
      },
      borderRadius: {
        lg: "4px",
        md: "4px",
        sm: "2px",
      },
      transitionDuration: {
        "state-change": "180ms",
        "image-zoom": "500ms",
        "surface-enter": "300ms",
      },
      transitionTimingFunction: {
        "state-change": "cubic-bezier(0.22, 1, 0.36, 1)",
        "image-zoom": "cubic-bezier(0.22, 1, 0.36, 1)",
        "surface-enter": "cubic-bezier(0.2, 0, 0, 1)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [],
};
export default config;
