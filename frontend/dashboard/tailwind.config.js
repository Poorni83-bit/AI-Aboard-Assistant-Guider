/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        dark: "#0A0A0A",
        navy: "#0D1B2A",
        neon: "#00FFFF",
        softWhite: "#E0E0E0",
        cardBg: "#1A1A2E",
      },
      fontFamily: {
        futuristic: ['"Orbitron"', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 15px #00FFFF',
      },
    },
  },
  plugins: [],
}