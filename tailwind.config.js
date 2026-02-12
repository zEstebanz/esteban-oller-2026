// tailwind.config.js
module.exports = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  darkMode: "class", // necesario para que funcione el switch
  theme: {
    extend: {
      fontFamily: {
        hacker: ['"Fira Code"', 'monospace'],
        terminal: ['"VT323"', 'monospace'],
      }
    },
  },
  plugins: [],
};
