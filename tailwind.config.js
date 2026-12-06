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
        void: "#06070B",
        midnight: "#06070B",
        charcoal: "#0F121B",
        container: "rgba(15, 18, 27, 0.72)",
        cream: {
          DEFAULT: "#E2E8F0",
          pure: "#FFFFFF",
          muted: "#94A3B8",
        },
        first: {
          DEFAULT: "#22D3EE",
          alt: "#7C3AED",
          light: "#38BDF8",
          dark: "#0891B2",
        },
        cyanGlow: "#38BDF8",
        violetGlow: "#7C3AED",
        goldGlow: "#FACC15",
        surface: "rgba(255, 255, 255, 0.04)",
        border: "rgba(255, 255, 255, 0.10)",
        slate: {
          100: "#FFFFFF",
          200: "#E2E8F0",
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
        "glow-cyan":
          "radial-gradient(ellipse at center, rgba(56,189,248,0.22) 0%, transparent 70%)",
        "glow-violet":
          "radial-gradient(ellipse at center, rgba(124,58,237,0.22) 0%, transparent 70%)",
      },
      backgroundSize: {
        "grid-sm": "40px 40px",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 6s ease-in-out infinite",
        "spin-slow": "spin 24s linear infinite",
        "shimmer": "shimmer 2s linear infinite",
        "blink": "blink 1s step-end infinite",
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
      },
      backdropBlur: {
        xs: "2px",
        glass: "20px",
      },
    },
  },
  plugins: [],
};
