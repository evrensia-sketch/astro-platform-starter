import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#6b38d4",
        "primary-container": "#8455ef",
        "primary-fixed": "#e9ddff",
        "primary-fixed-dim": "#d0bcff",
        "on-primary": "#ffffff",
        "on-primary-container": "#fffbff",
        "on-primary-fixed": "#23005c",
        "on-primary-fixed-variant": "#5516be",
        
        secondary: "#006b5f",
        "secondary-container": "#6df5e1",
        "secondary-fixed": "#71f8e4",
        "secondary-fixed-dim": "#4fdbc8",
        "on-secondary": "#ffffff",
        "on-secondary-container": "#006f64",
        "on-secondary-fixed": "#00201c",
        "on-secondary-fixed-variant": "#005048",
        
        tertiary: "#825100",
        "tertiary-container": "#a36700",
        "tertiary-fixed": "#ffddb8",
        "tertiary-fixed-dim": "#ffb95f",
        "on-tertiary": "#ffffff",
        "on-tertiary-container": "#fffbff",
        "on-tertiary-fixed": "#2a1700",
        "on-tertiary-fixed-variant": "#653e00",
        
        background: "#faf9f8",
        surface: "#faf9f8",
        "surface-bright": "#faf9f8",
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#f4f3f2",
        "surface-container": "#eeeeed",
        "surface-container-high": "#e9e8e7",
        "surface-container-highest": "#e3e2e1",
        "surface-dim": "#dadad9",
        "surface-tint": "#6d3bd7",
        "surface-variant": "#e3e2e1",
        
        "on-background": "#1a1c1c",
        "on-surface": "#1a1c1c",
        "on-surface-variant": "#494454",
        "inverse-surface": "#2f3130",
        "inverse-on-surface": "#f1f0f0",
        
        outline: "#7b7486",
        "outline-variant": "#cbc3d7",
        
        error: "#ba1a1a",
        "error-container": "#ffdad6",
        "on-error": "#ffffff",
        "on-error-container": "#93000a",
        
        success: "#10b981",
        warning: "#f59e0b",
        info: "#3b82f6",
      },
      fontFamily: {
        headline: ["Playfair Display", "Georgia", "serif"],
        body: ["Inter", "-apple-system", "sans-serif"],
        label: ["Inter", "-apple-system", "sans-serif"],
        serif: ["Noto Serif", "serif"],
        accent: ["Cormorant Garamond", "serif"],
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "1.5rem",
        full: "9999px",
      },
      spacing: {
        128: "32rem",
        144: "36rem",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in",
        "slide-up": "slideUp 0.6s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
}

export default config
