/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#07111F',
          900: '#0B1B2D',
          850: '#10243A',
          800: '#142A43',
          700: '#20364F',
        },
        electric: {
          300: '#9AEEDD',
          400: '#5FE0C4',
          500: '#2BC7A7',
          600: '#19A385',
        },
        cyan: {
          200: '#B8D4F2',
          300: '#8CB9E8',
          400: '#5B91CC',
          500: '#356DA8',
        },
        slate: {
          100: '#F2F7FC',
          200: '#DDE7F1',
          300: '#B6C4D3',
          400: '#8EA0B5',
          500: '#66798F',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        serif: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        dm: ['DM Sans', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(120deg, #2BC7A7 0%, #5B91CC 100%)',
      },
    },
  },
  plugins: [],
};
