/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#080808',
        ink:      '#0f0f0f',
        void:     '#141414',
        ember:    '#1a1a1a',
        smoke:    '#252525',
        ash:      '#3a3a3a',
        mist:     '#6b6b6b',
        pearl:    '#c8c8c0',
        ivory:    '#f0ede6',
        gold:     '#b8965a',
        'gold-lt':'#d4b07a',
        'gold-dk':'#8a6e3e',
        crimson:  '#c41e3a',
        ice:      '#e8f0f5',
      },
      fontFamily: {
        display: ['var(--font-display)'],
        sans:    ['var(--font-sans)'],
        mono:    ['var(--font-mono)'],
      },
    },
  },
  plugins: [],
};
