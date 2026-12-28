/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './js/main.js'],
  theme: {
    extend: {
      colors: {
        canvas: '#FAF9F7',
        alt: '#F2EFEA',
        dark: '#181816',
        card: '#FFFFFF',
        primary: {
          DEFAULT: '#181816',
          hover: '#2E2E2A'
        },
        accent: '#57544E',
        ink: {
          DEFAULT: '#181816',
          secondary: '#57544E'
        },
        subtle: '#E6E2DA',
        hairline: '#D4CFC5'
      },
      fontFamily: {
        serif: ['Newsreader', 'Georgia', 'serif'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif']
      }
    }
  },
  plugins: []
};
