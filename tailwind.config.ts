import type { Config } from 'tailwindcss'

/**
 * v5 palette — three values only.
 * ink   #0A0B0C  (base, dark chapters)
 * paper #F2EEE6  (light chapters)
 * amber #C9A24B  (one accent: hairlines, an italic word, one filled button)
 *
 * `midnight` / `gold` / `ivory` stay as aliases of the same three so no stray
 * class can paint a fourth colour.
 */
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0A0B0C',
          soft: '#111214',
          line: '#1E2023',
          deep: '#060708',
        },
        paper: {
          DEFAULT: '#F2EEE6',
          deep: '#E7E1D3',
          warm: '#EAE4D8',
          paper: '#F6F3EC',
        },
        amber: {
          DEFAULT: '#C9A24B',
          soft: '#DCC084',
          deep: '#A5812F',
        },
        // aliases — same three values
        midnight: {
          DEFAULT: '#0A0B0C',
          deep: '#060708',
          soft: '#111214',
          line: '#1E2023',
        },
        gold: {
          DEFAULT: '#C9A24B',
          pale: '#DCC084',
          dark: '#A5812F',
          light: '#DCC084',
        },
        ivory: {
          DEFAULT: '#F2EEE6',
          warm: '#EAE4D8',
          paper: '#F6F3EC',
        },
        inktext: '#0A0B0C',
      },
      fontFamily: {
        sans: ['var(--font-body)', 'var(--font-kr-sans)', 'system-ui', 'sans-serif'],
        body: ['var(--font-body)', 'var(--font-kr-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-body)', 'var(--font-kr-sans)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-display)', 'var(--font-kr-serif)', 'Times New Roman', 'serif'],
      },
      transitionTimingFunction: {
        silk: 'cubic-bezier(0.22, 1, 0.36, 1)',
        out5: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      screens: {
        xs: '420px',
      },
    },
  },
  plugins: [],
}
export default config
