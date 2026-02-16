import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'terminal-bg': '#0d1117',
        'terminal-card': '#161b22',
        'terminal-border': '#30363d',
        'terminal-text': '#c9d1d9',
        'terminal-text-secondary': '#8b949e',
        'terminal-accent': '#3fb950',
        'terminal-button': '#238636',
        'terminal-button-hover': '#2ea043',
        'terminal-error': '#e5484d',
        'terminal-warning': '#f0a000',
        'terminal-success': '#30a46c',
      },
      fontFamily: {
        mono: ['Fira Code', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 150ms ease-out',
        'slide-up': 'slideUp 200ms ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(4px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
export default config