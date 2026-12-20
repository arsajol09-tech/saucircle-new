/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1e2320',
        leaf: { DEFAULT: '#3d7a4f', dark: '#2f6140', soft: '#e8f1ea' },
        mist: '#f4f5f3',
        line: '#e3e6e1',
      },
      fontFamily: {
        sans: ['"Hind Siliguri"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
