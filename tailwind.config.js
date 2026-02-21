/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg': '#01080f',
        'bg2': '#030f1a',
        'surf': '#061525',
        'surf2': '#0a1e30',
        'cyan': '#00c8ff',
        'neon-green': '#00ff9d',
        'neon-red': '#ff3366',
        'neon-gold': '#ffc940',
        'text': '#ddeeff',
        'muted': '#4a7090',
        'muted2': '#2a4560',
      },
      fontFamily: {
        'bebas': ['Bebas Neue', 'cursive'],
        'jet': ['JetBrains Mono', 'monospace'],
        'outfit': ['Outfit', 'sans-serif'],
      },
      animation: {
        'blink': 'blink 1s step-end infinite',
        'line-sweep': 'line-sweep 2.5s 0.5s ease infinite',
        'ticker-scroll': 'ticker-scroll 28s linear infinite',
        'ping': 'ping 1.5s ease infinite',
      },
      keyframes: {
        blink: {
          '50%': { opacity: '0' },
        },
        'line-sweep': {
          'to': { left: '200%' },
        },
        'ticker-scroll': {
          'from': { transform: 'translateX(0)' },
          'to': { transform: 'translateX(-50%)' },
        },
        ping: {
          '0%': { transform: 'scale(1)', opacity: '0.3' },
          '100%': { transform: 'scale(2)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}
