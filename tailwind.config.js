/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-syne)", "sans-serif"],
        body: ["var(--font-geist)", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      colors: {
        bg: {
          base: "#080810",
          elevated: "#0d0d1a",
          surface: "#111120",
          overlay: "#161628",
        },
        border: {
          subtle: "rgba(255,255,255,0.06)",
          default: "rgba(255,255,255,0.10)",
          strong: "rgba(255,255,255,0.18)",
        },
        accent: {
          violet: "#7c5cfc",
          blue: "#4f8eff",
          cyan: "#22d3ee",
          purple: "#a855f7",
          indigo: "#6366f1",
        },
        text: {
          primary: "#f0f0ff",
          secondary: "#9090b0",
          muted: "#50506a",
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "mesh-violet": "radial-gradient(at 40% 20%, hsla(265,100%,70%,0.15) 0px, transparent 50%), radial-gradient(at 80% 0%, hsla(220,100%,70%,0.1) 0px, transparent 50%)",
        "mesh-blue": "radial-gradient(at 0% 50%, hsla(220,100%,70%,0.12) 0px, transparent 50%), radial-gradient(at 80% 50%, hsla(265,100%,70%,0.08) 0px, transparent 50%)",
        "mesh-cyan": "radial-gradient(at 0% 0%, hsla(190,100%,65%,0.12) 0px, transparent 50%), radial-gradient(at 100% 100%, hsla(220,100%,70%,0.08) 0px, transparent 50%)",
      },
      boxShadow: {
        "glow-violet": "0 0 40px rgba(124,92,252,0.25), 0 0 80px rgba(124,92,252,0.1)",
        "glow-blue": "0 0 40px rgba(79,142,255,0.2), 0 0 80px rgba(79,142,255,0.08)",
        "card": "0 1px 0 0 rgba(255,255,255,0.06) inset, 0 -1px 0 0 rgba(0,0,0,0.3) inset",
        "card-hover": "0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.12) inset",
        "elevated": "0 0 0 1px rgba(255,255,255,0.08), 0 8px 32px rgba(0,0,0,0.4)",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "shimmer": "shimmer 2s linear infinite",
        "float": "float 6s ease-in-out infinite",
        "glow-pulse": "glow-pulse 3s ease-in-out infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "glow-pulse": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" },
        },
      },
    },
  },
  plugins: [],
};
