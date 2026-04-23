/** @type {import('tailwindcss').Config} */
const neonColors = ["cyan", "fuchsia", "emerald", "amber", "rose"];
const opacities = ["5", "10", "15", "20", "30", "40", "50", "60"];

const safelist = [];
for (const c of neonColors) {
  safelist.push(`text-neon-${c}`);
  safelist.push(`bg-neon-${c}`);
  safelist.push(`border-neon-${c}`);
  for (const o of opacities) {
    safelist.push(`bg-neon-${c}/${o}`);
    safelist.push(`text-neon-${c}/${o}`);
    safelist.push(`border-neon-${c}/${o}`);
  }
}

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  safelist,
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#07070b",
          card: "rgba(255,255,255,0.03)",
          elev: "rgba(255,255,255,0.05)",
        },
        line: "rgba(255,255,255,0.08)",
        ink: {
          DEFAULT: "#f5f5f7",
          muted: "rgba(245,245,247,0.62)",
          dim: "rgba(245,245,247,0.42)",
        },
        neon: {
          cyan: "#4bc4d6",
          fuchsia: "#c98ad6",
          emerald: "#5dbf94",
          amber: "#e6b564",
          rose: "#e27e8c",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
        display: ["Instrument Serif", "Georgia", "serif"],
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, transparent 0%, #07070b 80%), linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
      },
      animation: {
        "pulse-slow": "pulse 4s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite",
        "shimmer": "shimmer 3s linear infinite",
        "blink": "blink 1.1s step-end infinite",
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
        blink: {
          "0%, 50%": { opacity: "1" },
          "51%, 100%": { opacity: "0" },
        },
      },
    },
  },
  plugins: [],
};
