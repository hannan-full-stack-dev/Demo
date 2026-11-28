/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        editorial: {
          surface1: '#F7F6F2',
          surface2: '#FAF9F6',
          ink: '#111111',
          inkLight: '#4A4A4A',
          inkMuted: '#8A8A8A',
          border: 'rgba(17, 17, 17, 0.1)',
          borderHover: 'rgba(17, 17, 17, 0.18)',
          accent: '#111111',
          ring: 'rgba(17, 17, 17, 0.3)',
        },
        academy: {
          red: '#990000',
          redHover: '#7A0000',
          navy: '#0A192F',
          navyLight: '#1E293B',
          gold: '#D4AF37',
          goldLight: '#F3E5AB',
          cream: '#FDFBF7',
          card: '#FFFFFF',
          // Dark mode colors
          darkNavy: '#0f0f23',
          darkCream: '#2a2a3a',
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        serif: ['Source Serif 4', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
      },
      borderRadius: {
        'sm': '4px',
        'md': '6px',
        'lg': '8px',
        'xl': '12px',
      },
      transitionTimingFunction: {
        'ease-out-smooth': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'ease-in-out-smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      transitionDuration: {
        '150': '150ms',
        '200': '200ms',
        '300': '300ms',
      },
    },
  },
  plugins: [],
}