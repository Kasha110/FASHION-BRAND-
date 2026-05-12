import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        void: 'var(--color-void)',
        obsidian: 'var(--color-obsidian)',
        nebula: 'var(--color-nebula)',
        galaxy: 'var(--color-galaxy)',
        electric: 'var(--color-electric)',
        plasma: 'var(--color-plasma)',
        neon: 'var(--color-neon)',
        aurora: 'var(--color-aurora)',
        chrome: 'var(--color-chrome)',
        silver: 'var(--color-silver)',
        titanium: 'var(--color-titanium)',
        border: 'var(--color-border)',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        editorial: ['var(--font-editorial)', 'Georgia', 'serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'display-2xl': 'clamp(80px, 10vw, 180px)',
        'display-xl': 'clamp(56px, 7vw, 120px)',
        'display-lg': 'clamp(40px, 5vw, 80px)',
        'display-md': 'clamp(28px, 3.5vw, 52px)',
        label: ['11px', { letterSpacing: '0.18em', lineHeight: '1' }],
      },
      backgroundImage: {
        'grad-hero': 'var(--grad-hero)',
        'grad-card': 'var(--grad-card)',
        'grad-chrome': 'var(--grad-chrome)',
        'grad-electric': 'var(--grad-electric)',
        'grad-aurora': 'var(--grad-aurora)',
      },
      animation: {
        'marquee-left': 'marquee-left 40s linear infinite',
        'marquee-right': 'marquee-right 40s linear infinite',
        shimmer: 'shimmer 2.2s linear infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4,0,0.6,1) infinite',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        'marquee-left': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-right': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
