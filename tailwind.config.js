/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        wall: '#ECEAE2',
        wallDim: '#E2DFD5',
        ink: '#1B2420',
        inkSoft: '#4B564F',
        brass: '#A8823C',
        brassDark: '#8A6A2E',
        verdigris: '#3C6E5D',
        verdigrisDark: '#2C5245',
        seal: '#8C3B2E',
        card: '#FBFAF6',
        line: '#D8D4C6',
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(27,36,32,0.06), 0 1px 1px rgba(27,36,32,0.04)',
        lift: '0 8px 24px rgba(27,36,32,0.12)',
      },
      borderRadius: {
        card: '4px',
      },
    },
  },
  plugins: [],
}
