/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0a0a0a',
        secondary: '#e5e5e5',
        muted: '#a3a3a3',
        accent: '#7b2ff7',
        'accent-light': '#9d5cfa',
        'accent-dark': '#5a1ab8',
        surface: '#141414',
        'surface-light': '#1e1e1e',
        border: '#262626',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        container: '1100px',
      },
    },
  },
  plugins: [],
}
