/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#101D32",
        deep: "#163A63",
        azul: "#1677D2",
        laranja: "#F47721",
        amarelo: "#FFC928",
        nevoa: "#F3F5F8",
      },
      fontFamily: {
        display: ['Sora', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        elev: "0 1px 2px rgba(16,29,50,.06), 0 12px 32px -12px rgba(16,29,50,.22)",
      },
    },
  },
  plugins: [],
};
