/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FAF9F6',     // czysta, ciepła biel (tło strony)
        sand: '#EAE4D7',      // beż ze ścian (sekcje alternatywne / karty)
        espresso: '#161616',  // matowa czerń / antracyt (sufit, fotele, tekst)
        olive: '#3B523B',     // elegancka zieleń roślinna (akcenty, hover, ikony)
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
