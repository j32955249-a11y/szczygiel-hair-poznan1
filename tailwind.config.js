/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FAF9F6',     // czysta, ciepła biel (podłoga i lampy)
        espresso: '#161616',  // matowa czerń / antracyt (sufit, fotele, ramy luster)
        olive: {
          DEFAULT: '#3B523B', // głęboka zieleń roślinna (akcenty, ikony, aktywne stany)
          dark: '#283A28',    // ciemniejsza zieleń (hover)
          light: '#5A755A',   // jaśniejsza zieleń (subtelne detale)
        },
        linen: '#EAE4D7',     // ciepły beż ze ścian (sekcje alternatywne / karty)
      },
      fontFamily: {
        serif: ['"DM Serif Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
