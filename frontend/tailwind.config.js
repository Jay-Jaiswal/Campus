/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: {
          900: '#0E0E10',
          800: '#141416',
          700: '#1A1A1D',
          600: '#222225',
          500: '#2A2A2E',
          400: '#35353A',
        },
        danger: {
          DEFAULT: '#DC2626',
          light: '#EF4444',
          dim: '#991B1B',
          glow: 'rgba(220, 38, 38, 0.15)',
        },
        warning: {
          DEFAULT: '#D97706',
          light: '#F59E0B',
          dim: '#92400E',
          glow: 'rgba(217, 119, 6, 0.15)',
        },
        safe: {
          DEFAULT: '#059669',
          light: '#10B981',
          dim: '#065F46',
          glow: 'rgba(5, 150, 105, 0.15)',
        },
        info: {
          DEFAULT: '#2563EB',
          light: '#3B82F6',
          dim: '#1E40AF',
          glow: 'rgba(37, 99, 235, 0.15)',
        },
        neutral: {
          50: '#FAFAFA',
          100: '#F5F5F5',
          200: '#E5E5E5',
          300: '#D4D4D4',
          400: '#A3A3A3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'SF Mono', 'monospace'],
      },
      fontSize: {
        '2xs': ['0.625rem', { lineHeight: '0.875rem' }],
      },
      boxShadow: {
        'glass': '0 4px 30px rgba(0, 0, 0, 0.3)',
        'glass-lg': '0 8px 40px rgba(0, 0, 0, 0.4)',
        'inner-light': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.05)',
        'danger-glow': '0 0 20px rgba(220, 38, 38, 0.3), 0 0 60px rgba(220, 38, 38, 0.1)',
        'warning-glow': '0 0 20px rgba(217, 119, 6, 0.3), 0 0 60px rgba(217, 119, 6, 0.1)',
        'safe-glow': '0 0 20px rgba(5, 150, 105, 0.2), 0 0 60px rgba(5, 150, 105, 0.08)',
      },
      backdropBlur: {
        'glass': '16px',
      },
      animation: {
        'pulse-danger': 'pulse-danger 2s ease-in-out infinite',
        'pulse-warning': 'pulse-warning 2s ease-in-out infinite',
        'slide-down': 'slide-down 0.3s ease-out',
        'fade-in': 'fade-in 0.3s ease-out',
      },
      keyframes: {
        'pulse-danger': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(220, 38, 38, 0.2)' },
          '50%': { boxShadow: '0 0 40px rgba(220, 38, 38, 0.4), 0 0 80px rgba(220, 38, 38, 0.15)' },
        },
        'pulse-warning': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(217, 119, 6, 0.2)' },
          '50%': { boxShadow: '0 0 40px rgba(217, 119, 6, 0.4), 0 0 80px rgba(217, 119, 6, 0.15)' },
        },
        'slide-down': {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
