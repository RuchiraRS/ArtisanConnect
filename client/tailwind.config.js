/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#241621',
        paper: '#FDF2F8',
        parchment: '#FFF7FB',
        madder: '#DB2777',
        ochre: '#EC4899',
        sage: '#F472B6',
        clay: '#9D174D',
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        body: ['"Work Sans"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        stitch:
          'repeating-linear-gradient(90deg, currentColor 0, currentColor 6px, transparent 6px, transparent 14px)',
      },
    },
  },
  plugins: [],
};
