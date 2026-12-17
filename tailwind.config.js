/** Tailwind build config. Run `npm run build` after changing index.html or app.js. */
module.exports = {
  content: ['./index.html', './app.js'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        obsidian: {
          950: '#09090b',
          900: '#121215',
          850: '#18181c',
          800: '#222228',
          700: '#2e2e36',
        },
        volt: {
          400: '#facc15',
          500: '#eab308',
          600: '#ca8a04',
        },
      },
      scale: {
        98: '0.98',
      },
    },
  },
  plugins: [],
};
