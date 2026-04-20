/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"DM Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        canvas: '#F0EEE9',
        surface: '#FFFFFF',
        border: '#E2DDD6',
        'border-strong': '#C8C3BA',
        primary: '#1A1714',
        secondary: '#6B6560',
        muted: '#9C9790',
        accent: '#DC4F3A',
        'accent-hover': '#C4432F',
        'accent-soft': '#FDF0EE',
        start: '#22C55E',
        'start-soft': '#DCFCE7',
        task: '#3B82F6',
        'task-soft': '#DBEAFE',
        approval: '#F59E0B',
        'approval-soft': '#FEF3C7',
        automated: '#8B5CF6',
        'automated-soft': '#EDE9FE',
        end: '#EF4444',
        'end-soft': '#FEE2E2',
      },
      boxShadow: {
        node: '0 1px 3px 0 rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.04)',
        'node-selected': '0 0 0 2px #DC4F3A, 0 4px 12px rgba(220,79,58,0.2)',
        panel: '0 8px 32px rgba(0,0,0,0.12)',
        toolbar: '0 2px 8px rgba(0,0,0,0.08)',
      },
      animation: {
        'slide-in': 'slideIn 0.2s ease-out',
        'fade-in': 'fadeIn 0.15s ease-out',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
      },
      keyframes: {
        slideIn: {
          from: { transform: 'translateX(20px)', opacity: '0' },
          to: { transform: 'translateX(0)', opacity: '1' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
      },
    },
  },
  plugins: [],
}
