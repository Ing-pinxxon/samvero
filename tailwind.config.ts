import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Paleta ALPHA "hogar cálido": paredes de listones de madera con luz
        // cálida, paredes crema, plantas y el azul del logo.
        // ink: nogal/espresso. Color de texto principal y de las superficies oscuras.
        ink: {
          DEFAULT: "#2B1D14",
          50: "#F7F1EA",
          100: "#EADFD2",
          600: "#6B4A33",
          700: "#4E3524",
          800: "#3A2618", // nogal
          900: "#2B1D14", // espresso
          950: "#1E140D", // madera en sombra
        },
        // Miel: color de acción (botones, descuentos). DEFAULT es legible
        // sobre crema; 100-300 son los tonos claros para usar sobre madera.
        brand: {
          DEFAULT: "#9A5A1A",
          50: "#FDF6EC",
          100: "#FBEBD3",
          200: "#F5D7AA",
          300: "#EFBE7A",
          400: "#E6A04E",
          500: "#D4862F",
          600: "#B06D22",
          700: "#8C541A",
          800: "#6A3F14",
        },
        // Luz cálida de las tiras LED (solo detalles y foco)
        glow: {
          DEFAULT: "#FFB866",
          300: "#FFD9A3",
          500: "#E8913A",
        },
        // Azul ALPHA: el del logo. Se usa con mesura (placa del logo, "Nuevo").
        alpha: {
          DEFAULT: "#0A2C59",
          900: "#03193D",
        },
        olive: { DEFAULT: "#5B6B2F", 600: "#4A5826" }, // las plantas
        cream: "#F4ECE1", // pared
        paper: "#FBF8F3", // fondo general
        light: "#F4ECE1",
        slatebrand: "#7A685A",
        // Acentos de temporada (solo luces y detalles)
        ember: "#F08A3C", // Halloween
        champagne: "#FFE7BE", // Navidad: luz de alumbrado
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "system-ui", "sans-serif"],
        display: ["var(--font-serif)", "Georgia", "serif"],
      },
      boxShadow: {
        card: "0 6px 24px -10px rgba(43, 29, 20, 0.16)",
        cardHover: "0 18px 36px -14px rgba(43, 29, 20, 0.30)",
        soft: "inset 0 1px 0 rgba(255,255,255,0.7), 0 1px 2px rgba(43,29,20,0.12), 0 6px 16px -8px rgba(43,29,20,0.30)",
        glow: "0 0 0 1px rgba(255,184,102,0.35), 0 0 26px -4px rgba(255,170,80,0.55)",
      },
      // Esquinas suaves y redondeadas: amigable, como los muebles y la cerámica.
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in": {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(0)" },
        },
        glint: {
          "0%": { transform: "translateX(-120%) skewX(-20deg)" },
          "100%": { transform: "translateX(220%) skewX(-20deg)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.5s ease-out both",
        "slide-in": "slide-in 0.25s ease-out both",
        glint: "glint 0.9s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
