import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: {
          DEFAULT: '#0B1E36',
          deep: '#081626',
          soft: '#0D2440',
          line: '#1B3555',
        },
        gold: {
          DEFAULT: '#C48F2D',
          light: '#D4A148',
          pale: '#E8C170',
          dark: '#9C6F1F',
        },
        ivory: {
          DEFAULT: '#FAF7F0',
          warm: '#F3ECE0',
          paper: '#FFFDF8',
        },
        sky: {
          DEFAULT: '#3E6E9E',
          pale: '#7FA3C4',
          deep: '#274B70',
        },
        ink: '#12202F',
      },
      fontFamily: {
        display: ['var(--font-display)', 'var(--font-kr-serif)', 'serif'],
        body: ['var(--font-body)', 'var(--font-kr-sans)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.32em',
      },
      transitionTimingFunction: {
        silk: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      boxShadow: {
        glass: 'inset 0 1px 1px rgb(255 255 255 / 35%), 0 20px 60px -25px rgb(8 22 38 / 55%)',
        card: '0 30px 70px -40px rgb(8 22 38 / 45%)',
      },
      backgroundImage: {
        'gold-line': 'linear-gradient(90deg, transparent, #C48F2D, transparent)',
      },
    },
  },
  plugins: [],
}
export default config
