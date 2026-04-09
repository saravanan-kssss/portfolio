/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Syne"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      colors: {
        bg: '#050505',
        'bg-card': '#0c0c0c',
        'bg-elevated': '#111111',
        border: '#1a1a1a',
        'border-hover': '#2a2a2a',
        text: '#e8e8e8',
        'text-muted': '#777777',
        'text-dim': '#444444',
        accent: '#00d4aa',
        'accent-dim': '#00d4aa33',
      },
    },
  },
  plugins: [],
};
