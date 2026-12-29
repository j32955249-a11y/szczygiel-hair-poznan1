/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F7F5F2',
        espresso: '#1E1D1B',
        olive: {
          DEFAULT: '#6E6A5E',
          dark: '#4A4740',
          light: '#8A8578',
        },
        linen: '#E5E0D8',
      },
      fontFamily: {
        serif: ['"DM Serif Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
