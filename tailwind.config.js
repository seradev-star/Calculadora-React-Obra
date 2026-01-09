/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}", // El ** significa "busca en todas las carpetas dentro de src"
    ],
    theme: {
      extend: {},
    },
    plugins: [],
  }