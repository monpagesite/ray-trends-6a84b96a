/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0A0A0A',
        secondary: '#1A1A1A',
        accent: '#FF3B5C',
        background: '#0D0D0D',
        surface: '#141414',
        text: '#F5F5F5',
        'text-muted': '#8A8A8A',
        border: 'rgba(255, 255, 255, 0.08)',
      },
      fontFamily: {
        sans: ['Satoshi', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        display: ['Clash Display', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      letterSpacing: {
        tight: '-0.03em',
        widest: '0.1em',
      },
      transitionDuration: {
        '250': '250ms',
      },
    },
  },
  plugins: [],
}
