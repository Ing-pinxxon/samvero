import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Paleta de marca ALPHA (tomada del logo: azul profundo + acero cepillado)
        navy: {
          DEFAULT: "#03193D", // azul ALPHA: fondo del logo y color de texto principal
          50: "#EEF2F8",
          100: "#D5DEEC",
          600: "#1A4A86",
          700: "#123A70",
          800: "#0A2C59", // azul iluminado (centro del logo)
          900: "#03193D",
          950: "#010E26", // azul noche (bordes del logo)
        },
        // Acero: color de acción. DEFAULT es acero oscuro legible sobre fondos
        // claros; 100-300 son la plata para usar sobre el azul.
        brand: {
          DEFAULT: "#4E5D73",
          50: "#F3F5F8",
          100: "#E3E8EF",
          200: "#C9D1DC",
          300: "#AAB5C4",
          400: "#8592A5",
          500: "#66748A",
          600: "#4E5D73",
          700: "#3B475A",
          800: "#2A3343",
        },
        // Luz eléctrica de las líneas diagonales del logo (solo detalles y foco)
        glow: {
          DEFAULT: "#7AB0F0",
          300: "#B9D5FA",
          500: "#4E8AD2",
        },
        light: "#F1F4F8",
        slatebrand: "#5A6880",
        // Acentos de temporada (sobrios, solo para luces y detalles)
        ember: "#F2A541", // Halloween: luz de luna ámbar
        champagne: "#EBD9A8", // Navidad: luz cálida del alumbrado
        // Navidad llamativa: LED amarillo, rojo navideño y dorado (app/navidad.css)
        led: {
          DEFAULT: "#FFD43B",
          100: "#FFF6C2",
          300: "#FFE27A",
          600: "#F2B705",
        },
        xmas: {
          DEFAULT: "#E5383B",
          700: "#B11E2F",
          900: "#7A0F1C",
        },
        gold: "#FFD166",
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 20px -6px rgba(3, 25, 61, 0.14)",
        cardHover: "0 14px 32px -10px rgba(3, 25, 61, 0.30)",
        steel: "inset 0 1px 0 rgba(255,255,255,0.9), inset 0 -1px 0 rgba(3,25,61,0.18), 0 1px 2px rgba(3,25,61,0.25), 0 8px 20px -10px rgba(3,25,61,0.55)",
        glow: "0 0 0 1px rgba(122,176,240,0.35), 0 0 24px -4px rgba(122,176,240,0.55)",
      },
      // Esquinas más firmes que antes: ALPHA es geométrico y angular.
      borderRadius: {
        xl: "0.625rem",
        "2xl": "0.875rem",
        "3xl": "1.25rem",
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
