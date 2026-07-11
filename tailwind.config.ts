import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        border: "var(--border)",
        primary: "var(--primary)",
        secondary: "var(--secondary)",
        destructive: "var(--destructive)",
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)"
        },
        navy: {
          50: "#e6eeff",
          100: "#c8dbff",
          200: "#9bbfff",
          300: "#6a9fff",
          400: "#4080ff",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
          800: "#0f2f6e",
          900: "#0a1e42",
          950: "#060e1f"
        },
        surface: {
          DEFAULT: "var(--surface)",
          raised: "var(--surface-raised)",
          overlay: "var(--surface-overlay)"
        },
        glass: {
          DEFAULT: "var(--glass-bg)",
          border: "var(--glass-border)",
          light: "var(--glass-hover)",
          strong: "var(--glass-strong)"
        },
        accent: {
          blue: "#3b82f6",
          cyan: "#06b6d4",
          emerald: "#10b981",
          violet: "#8b5cf6",
          rose: "#f43f5e"
        },
        whatsapp: "#22c55e"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 8px 32px rgba(0,0,0,0.25)",
        premium: "0 20px 60px rgba(0,0,0,0.35)",
        glow: "0 0 40px rgba(59,130,246,0.25)",
        "glow-lg": "0 0 80px rgba(59,130,246,0.3)",
        "glow-green": "0 0 40px rgba(34,197,94,0.3)",
        "inner-glow": "inset 0 1px 1px rgba(255,255,255,0.1)",
        "3d": "0 20px 50px -12px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.05)"
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "2rem"
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px) scale(0.98)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-12px) rotate(0.5deg)" }
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" }
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" }
        }
      },
      animation: {
        "fade-up": "fade-up 700ms cubic-bezier(0.16,1,0.3,1) both",
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 4s ease-in-out infinite",
        shimmer: "shimmer 8s ease-in-out infinite"
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "mesh-gradient": "radial-gradient(at 20% 30%, rgba(59,130,246,0.15) 0%, transparent 50%), radial-gradient(at 80% 70%, rgba(16,185,129,0.1) 0%, transparent 50%), radial-gradient(at 50% 50%, rgba(139,92,246,0.08) 0%, transparent 60%)"
      }
    }
  },
  plugins: []
};

export default config;
