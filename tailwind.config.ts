import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        maroon: {
          DEFAULT: '#8B1E24',
          dark: '#541217',
          light: '#A82A31',
        },
        leaf: {
          DEFAULT: '#245C36',
          dark: '#194226',
          light: '#2F7546',
        },
        gold: {
          DEFAULT: '#D4A64A',
          dark: '#B58932',
          light: '#E3BE72',
        },
        cream: {
          DEFAULT: '#FFF8E7',
          dark: '#F5EAD0',
        },
        ink: {
          DEFAULT: '#211A15',
          muted: '#574B42',
        },
      },
      fontFamily: {
        heading: ['var(--font-playfair)', 'Georgia', 'serif'],
        body: ['var(--font-poppins)', 'system-ui', 'sans-serif'],
        tamil: ['var(--font-noto-tamil)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 8px 30px rgba(33, 26, 21, 0.06)',
        'card-hover': '0 14px 36px rgba(84, 18, 23, 0.12)',
      },
    },
  },
  plugins: [],
};

export default config;
