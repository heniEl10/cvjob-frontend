import type { Config } from "tailwindcss";

const config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
      colors: {
        primary: {
          "50": "#97BF3F",
          "100": "#8DBA3A",
          "200": "#7FAE2D",
          "300": "#71A121",
          "400": "#63A11E",
          "500": "#5D9A1A",
          "600": "#579414",
          "700": "#4F8D0C",
          "800": "#478506",
          "900": "#3C7A00",
        },
        diesel: {
          "50": "#1D1D6E",
          "100": "#141759",
          "200": "#0F1250",
          "300": "#0A0E46",
          "400": "#070A3D",
          "500": "#040733",
          "600": "#02042A",
          "700": "#010221",
          "800": "#000118",
          "900": "#00000F",
          "950": "#00000A",
        },
        background: {
          "100": "#FBFBFB",
          "200": "#F7F7F7",
          "400": "#FEF8F2",
        },
        orange: {
          100: "#FFE0B2",
          200: "#FFC278",
          300: "#FFA62B",
          400: "#FF9500",
          500: "#F08200",
          600: "#E07000",
          700: "#CC5500",
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/forms")],
} satisfies Config;

export default config;
