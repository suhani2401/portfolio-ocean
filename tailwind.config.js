/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        blush: {
          50:  "#f0fdfb",
          100: "#ccfbf1",
          200: "#99f6e4",
          300: "#5eead4",
          400: "#2dd4bf",
          500: "#0d9488",
        },
        lavender: {
          50:  "#f0f9ff",
          100: "#e0f2fe",
          200: "#bae6fd",
          300: "#7dd3fc",
          400: "#38bdf8",
          500: "#0284c7",
        },
        cream: {
          50:  "#f7fffe",
          100: "#edfcfa",
          200: "#d4f7f2",
          300: "#b2f0e8",
          400: "#81e4d8",
        },
        sage: {
          100: "#ecfdf8",
          200: "#c8f5ea",
          300: "#86e8d0",
        },
        powder: {
          100: "#e8f8fd",
          200: "#c4edf8",
          300: "#90d9f0",
        },
      },
      fontFamily: {
        display: ["'Playfair Display'", "Georgia", "serif"],
        body: ["'DM Sans'", "system-ui", "sans-serif"],
        mono: ["'DM Mono'", "monospace"],
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        shimmer: "shimmer 2.5s linear infinite",
        "fade-up": "fadeUp 0.7s ease forwards",
        "fade-in": "fadeIn 0.6s ease forwards",
        blob: "blob 8s infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        blob: {
          "0%": { transform: "translate(0px, 0px) scale(1)" },
          "33%": { transform: "translate(20px, -30px) scale(1.08)" },
          "66%": { transform: "translate(-15px, 15px) scale(0.95)" },
          "100%": { transform: "translate(0px, 0px) scale(1)" },
        },
      },
      boxShadow: {
        soft:   "0 4px 24px rgba(45, 212, 191, 0.14)",
        pastel: "0 8px 40px rgba(56, 189, 248, 0.16)",
        glow:   "0 0 40px rgba(45, 212, 191, 0.22)",
        card:   "0 2px 20px rgba(45, 212, 191, 0.11), 0 1px 4px rgba(56,189,248,0.08)",
      },
      backgroundImage: {
        "gradient-pastel":
          "linear-gradient(135deg, #f0fdfb 0%, #e0f2fe 50%, #ecfdf8 100%)",
        "gradient-soft":
          "linear-gradient(160deg, #f0fdfb 0%, #e8f8fd 40%, #f0f9ff 100%)",
        "gradient-warm":
          "linear-gradient(135deg, #edfcfa 0%, #e0f2fe 60%, #f0fdfb 100%)",
      },
    },
  },
  plugins: [],
};

