/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F8F5EF',
        champagne: '#C5A46D',
        emerald: '#123B32',
        beige: '#EAE0D2',
        charcoal: '#252525',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
        sans: ['Lato', 'system-ui', 'sans-serif'],
        arabic: ['"Amiri"', 'serif'],
      },
      backgroundImage: {
        'gold-shimmer': 'linear-gradient(110deg, #C5A46D 25%, #F0DFBE 45%, #C5A46D 65%)',
      },
    },
  },
  plugins: [],
};