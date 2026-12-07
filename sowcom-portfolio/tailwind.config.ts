import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'dark': '#000000',
        'panel': '#0E0E0E',
        'light': '#F5F2F0',
        'muted': '#B9B3B0',
        'accent': '#9B1717',
        'accent-bright': '#C42424',
        'line': '#3A1010',
      },
      fontFamily: {
        'display': ['Syne', 'system-ui'],
        'script': ['Pinyon Script', 'cursive'],
        'body': ['Quicksand', 'system-ui'],
      },
    },
  },
  plugins: [],
}

export default config
