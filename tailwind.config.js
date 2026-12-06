/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Montserrat", "Inter", "system-ui", "sans-serif"],
        display: ["Unbounded", "sans-serif"],
        unbounded: ["Unbounded", "sans-serif"],
        montserrat: ["Montserrat", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      colors: {
        void: "#050505",
        midnight: "#050505",
        container: "rgba(14, 18, 32, 0.55)",
        first: {
          DEFAULT: "#173FAD",
          alt: "#2454E0",
          light: "#5A84FF",
          dark: "#0E276E",
        },
        cobalt: {
          DEFAULT: "#173FAD",
          electric: "#2454E0",
          light: "#5A84FF",
          deep: "#0B1F59",
        },
        surface: "rgba(255, 255, 255, 0.04)",
        border: "rgba(255, 255, 255, 0.10)",
        blue: {
          400: "#5A84FF",
          500: "#2454E0",
          600: "#173FAD",
          glow: "#173FAD",
        },
        slate: {
          100: "#F1F5F9",
          300: "#CBD5E1",
          400: "#94A3B8",
          500: "#64748B",
          700: "#334155",
          800: "#1E293B",
          900: "#0F172A",
        },
      },
      backgroundImage: {
        "grid-pattern":
          "radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)",
        "glow-cobalt":
          "radial-gradient(ellipse at center, rgba(23,63,173,0.22) 0%, transparent 70%)",
        "glass-gradient":
          "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(23,63,173,0.08) 50%, rgba(5,5,5,0.72) 100%)",
      },
      backgroundSize: {
        "grid-sm": "40px 40px",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 6s ease-in-out infinite",
        "spin-slow": "spin 20s linear infinite",
        "shimmer": "shimmer 2s linear infinite",
        "blink": "blink 1s step-end infinite",
        "glow": "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        glow: {
          "0%": { boxShadow: "0 0 20px rgba(23,63,173,0.35)" },
          "100%": { boxShadow: "0 0 42px rgba(36,84,224,0.55)" },
        },
      },
      backdropBlur: {
        xs: "2px",
        glass: "20px",
      },
    },
  },
  plugins: [],
};
