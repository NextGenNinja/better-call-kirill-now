import type { Config } from 'tailwindcss';

export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        glass: '0 10px 40px rgba(0,0,0,0.35)'
      },
      colors: {
        bg0: '#0b1020'
      }
    }
  },
  plugins: []
} satisfies Config;
