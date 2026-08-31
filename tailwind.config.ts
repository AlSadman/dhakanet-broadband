import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#ffffff",
        surface: {
          blue: "#f3faff",
          cyan: "#edfcfe",
          sky: "#f0f8ff",
          ice: "#eaf7ff",
          lightcyan: "#e9fcff",
          lavender: "#eee9ff",
        },
        brand: {
          blue: "#168bff",
          sky: "#4fc5ff",
          cyan: "#18d9e8",
          aqua: "#6feaf1",
          ice: "#eaf7ff",
          lightcyan: "#e9fcff",
          lavender: "#eee9ff",
          lavenderAccent: "#8778ff",
          yellow: "#ffd84d",
          green: "#56d89a",
          coral: "#ff8b84",
          orange: "#ffaa4c",
          purple: "#8c73ff",
          navy: "#102a43",
          muted: "#52677b",
          border: "#dcecf8",
        },
      },
      fontFamily: {
        sans: ["var(--font-outfit)", "system-ui", "sans-serif"],
        heading: ["var(--font-outfit)", "system-ui", "sans-serif"],
        body: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        "pulse-subtle": "pulseSubtle 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        glow: "glow 8s ease-in-out infinite alternate",
        "fiber-dash": "fiberDash 20s linear infinite",
        "fiber-dash-slow": "fiberDash 28s linear infinite",
        "particle-move": "particleMove 12s ease-in-out infinite",
        "drift-slow": "driftSlow 24s ease-in-out infinite alternate",
        "drift-reverse": "driftReverse 30s ease-in-out infinite alternate",
        "rotate-slow": "rotateSlow 40s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        pulseSubtle: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.85", transform: "scale(1.02)" },
        },
        glow: {
          "0%": { opacity: "0.35", transform: "scale(0.96)" },
          "100%": { opacity: "0.75", transform: "scale(1.04)" },
        },
        fiberDash: {
          "0%": { strokeDashoffset: "1000" },
          "100%": { strokeDashoffset: "0" },
        },
        driftSlow: {
          "0%": { transform: "translate(0px, 0px) scale(1)" },
          "50%": { transform: "translate(30px, -20px) scale(1.04)" },
          "100%": { transform: "translate(-20px, 15px) scale(0.98)" },
        },
        driftReverse: {
          "0%": { transform: "translate(0px, 0px) scale(1)" },
          "50%": { transform: "translate(-25px, 20px) scale(1.03)" },
          "100%": { transform: "translate(20px, -15px) scale(0.97)" },
        },
        rotateSlow: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      boxShadow: {
        soft: "0 10px 30px -10px rgba(22, 139, 255, 0.08)",
        card: "0 14px 35px -12px rgba(16, 42, 67, 0.06), 0 2px 8px -2px rgba(16, 42, 67, 0.04)",
        "card-hover": "0 22px 45px -14px rgba(22, 139, 255, 0.16), 0 4px 12px -2px rgba(25, 215, 232, 0.12)",
        glow: "0 0 35px 5px rgba(25, 215, 232, 0.25)",
        "glow-cyan": "0 0 45px 8px rgba(24, 217, 232, 0.35)",
        "glow-blue": "0 0 45px 8px rgba(22, 139, 255, 0.30)",
        "icon-glow": "0 0 20px 2px rgba(22, 139, 255, 0.35)",
      },
    },
  },
  plugins: [],
};


export default config;
