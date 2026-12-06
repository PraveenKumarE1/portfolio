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
        charcoal: "#141416",
        container: "rgba(20, 20, 22, 0.72)",
        cream: {
          DEFAULT: "#EAE6DF",
          pure: "#FFFFFF",
          muted: "#B8B3AA",
        },
        first: {
          DEFAULT: "#1B2A59",
          alt: "#3A548C",
          light: "#7E9AD6",
          dark: "#111B3B",
        },
        cobalt: {
          DEFAULT: "#1B2A59",
          indigo: "#3A548C",
          light: "#7E9AD6",
          deep: "#111B3B",
        },
        surface: "rgba(234, 230, 223, 0.04)",
        border: "rgba(234, 230, 223, 0.12)",
        blue: {
          400: "#7E9AD6",
          500: "#3A548C",
          600: "#1B2A59",
          glow: "#3A548C",
        },
        slate: {
          100: "#FFFFFF",
          200: "#EAE6DF",
          300: "#D5D0C8",
          400: "#9E9B95",
          500: "#71717A",
          700: "#27272A",
          800: "#141416",
          900: "#0A0A0C",
        },
      },
      backgroundImage: {
        "grid-pattern":
          "radial-gradient(circle, rgba(234,230,223,0.05) 1px, transparent 1px)",
        "glow-cobalt":
          "radial-gradient(ellipse at center, rgba(58,84,140,0.22) 0%, transparent 70%)",
        "glass-gradient":
          "linear-gradient(145deg, rgba(20,20,22,0.88) 0%, rgba(27,42,89,0.25) 55%, rgba(5,5,5,0.92) 100%)",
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
          "0%": { boxShadow: "0 0 20px rgba(27,42,89,0.4)" },
          "100%": { boxShadow: "0 0 42px rgba(58,84,140,0.6)" },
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
