/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        crema: 'hsl(38 38% 94%)',
        'crema-scura': 'hsl(36 28% 88%)',
        terracotta: 'hsl(14 55% 55%)',
        'terracotta-chiara': 'hsl(18 60% 72%)',
        senape: 'hsl(38 65% 52%)',
        oliva: 'hsl(75 25% 38%)',
        'oliva-chiara': 'hsl(72 22% 58%)',
        petrolio: 'hsl(195 45% 18%)',
        'petrolio-medio': 'hsl(195 30% 32%)',
        inchiostro: 'hsl(195 25% 14%)',
        osso: 'hsl(35 22% 84%)',
      },
      fontFamily: {
        display: ['"Fraunces Variable"', 'Fraunces', 'Georgia', 'serif'],
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        cassetto: '2rem',
        'cassetto-sm': '1.25rem',
      },
      boxShadow: {
        cassetto: '0 1px 0 0 hsl(35 22% 84%), 0 18px 30px -22px hsl(195 45% 18% / 0.18)',
        'cassetto-hover': '0 1px 0 0 hsl(35 22% 84%), 0 24px 40px -20px hsl(195 45% 18% / 0.28)',
      },
      transitionTimingFunction: {
        cassetto: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
      },
      maxWidth: {
        lettura: '68ch',
      },
    },
  },
  plugins: [],
}
