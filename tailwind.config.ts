import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f6f9ff",
          100: "#e0ecff",
          200: "#c2d8ff",
          300: "#99bbff",
          400: "#6e97ff",
          500: "#4b72ff",
          600: "#3755db",
          700: "#2c41ac",
          800: "#253784",
          900: "#223170"
        }
      }
    }
  },
  plugins: []
};

export default config;
