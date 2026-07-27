import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Paleta ILLANTU — tierra, cuero y andes. Nada saturado.
        arena: {
          DEFAULT: "#EDE6D8", // fondo cálido principal
          50: "#F7F3EC",
          100: "#EDE6D8",
          200: "#E1D6C1",
        },
        tinta: {
          DEFAULT: "#241C15", // negro suave, casi carbón
          soft: "#3A2F26",
        },
        cuero: {
          DEFAULT: "#8A5A38", // marrón cuero, acento primario
          600: "#8A5A38",
          700: "#6E4529",
          400: "#B07E52",
        },
        oliva: {
          DEFAULT: "#6C7350", // verde oliva, acento secundario
          600: "#6C7350",
          400: "#8D9468",
        },
        hueso: "#F7F3EC",
        linea: "#D9CBB4",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      letterSpacing: {
        widish: "0.08em",
        wideish: "0.14em",
      },
      maxWidth: {
        content: "1400px",
      },
      transitionTimingFunction: {
        andino: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
