import type { Config } from 'tailwindcss'

/**
 * OVAMARCOM Tailwind config — reads exclusively from src/styles/tokens.css.
 * Do not add colour/size literals here; extend tokens.css instead.
 */

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'rgb(var(--color-bg) / <alpha-value>)',
        'bg-elevated': 'rgb(var(--color-bg-elevated) / <alpha-value>)',
        'bg-hover': 'rgb(var(--color-bg-hover) / <alpha-value>)',
        border: 'rgb(var(--color-border) / <alpha-value>)',
        'border-strong': 'rgb(var(--color-border-strong) / <alpha-value>)',
        foreground: 'rgb(var(--color-fg) / <alpha-value>)',
        'fg-muted': 'rgb(var(--color-fg-muted) / <alpha-value>)',
        'fg-subtle': 'rgb(var(--color-fg-subtle) / <alpha-value>)',
        'fg-faint': 'rgb(var(--color-fg-faint) / <alpha-value>)',
        accent: 'rgb(var(--color-accent) / <alpha-value>)',
        'accent-hover': 'rgb(var(--color-accent-hover) / <alpha-value>)',
        'accent-active': 'rgb(var(--color-accent-active) / <alpha-value>)',
        'accent-fg': 'rgb(var(--color-accent-fg) / <alpha-value>)',
        flame: 'rgb(var(--color-accent) / <alpha-value>)',
        watermark: 'rgb(var(--watermark-color) / <alpha-value>)',
        success: 'rgb(var(--color-success) / <alpha-value>)',
        error: 'rgb(var(--color-error) / <alpha-value>)',
        warning: 'rgb(var(--color-warning) / <alpha-value>)',
        info: 'rgb(var(--color-info) / <alpha-value>)',
      },
      fontFamily: {
        display: ['var(--font-syne)', 'system-ui', 'sans-serif'],
        editorial: ['var(--font-instrument-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        arabic: ['var(--font-arabic)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        eyebrow: ['11px', { lineHeight: '1.4', letterSpacing: '0.12em' }],
        meta: ['12px', { lineHeight: '1.5', letterSpacing: '0.08em' }],
      },
      letterSpacing: {
        tightest: '-0.04em',
        eyebrow: '0.12em',
        meta: '0.08em',
      },
      borderRadius: {
        none: '0',
        sharp: '2px',
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)',
        '2xl': 'var(--radius-2xl)',
      },
      spacing: {
        section: 'var(--space-section)',
        'section-mobile': 'var(--space-section-mobile)',
        s1: 'var(--space-s1)',
        s2: 'var(--space-s2)',
        s3: 'var(--space-s3)',
        s4: 'var(--space-s4)',
        s5: 'var(--space-s5)',
        s6: 'var(--space-s6)',
        s7: 'var(--space-s7)',
        s8: 'var(--space-s8)',
        s9: 'var(--space-s9)',
        s10: 'var(--space-s10)',
        s11: 'var(--space-s11)',
      },
      transitionTimingFunction: {
        'out-expo': 'var(--ease-out-expo)',
        'in-out-expo': 'var(--ease-in-out-expo)',
        'out-quart': 'var(--ease-out-quart)',
        'out-ova': 'var(--ease-out-ova)',
      },
      transitionDuration: {
        instant: 'var(--duration-instant)',
        fast: 'var(--duration-fast)',
        base: 'var(--duration-base)',
        slow: 'var(--duration-slow)',
        hero: 'var(--duration-hero)',
        cinema: 'var(--duration-cinema)',
      },
      keyframes: {
        'draw-in': {
          from: { strokeDashoffset: '1' },
          to: { strokeDashoffset: '0' },
        },
        'flame-pulse': {
          '0%, 100%': { opacity: '0.8' },
          '50%': { opacity: '1' },
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'draw-in': 'draw-in var(--duration-slow) var(--ease-out-expo) forwards',
        'flame-pulse': 'flame-pulse 2400ms ease-in-out infinite',
        'fade-up': 'fade-up 600ms var(--ease-out-ova) both',
      },
    },
  },
  plugins: [],
  future: {
    hoverOnlyWhenSupported: true,
  },
}

export default config
