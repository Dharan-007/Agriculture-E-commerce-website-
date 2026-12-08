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
        forest: {
          DEFAULT: '#14532D',
          50: '#F0FDF4',
          100: '#DCFCE7',
          200: '#BBF7D0',
          300: '#86EFAC',
          400: '#4ADE80',
          500: '#22C55E',
          600: '#16A34A',
          700: '#15803D',
          800: '#166534',
          900: '#14532D',
          950: '#052E16',
        },
        leaf: {
          DEFAULT: '#22A45D',
          light: '#34D399',
          dark: '#15803D',
          hover: '#1E9252',
        },
        harvest: {
          DEFAULT: '#F5A524',
          light: '#FDE68A',
          dark: '#D97706',
          hover: '#E0921B',
        },
        soil: {
          DEFAULT: '#6B4423',
          light: '#8B5A2B',
          dark: '#4A2E16',
          hover: '#5A381C',
        },
        cream: {
          DEFAULT: '#FDFBF4',
          light: '#FFFFFF',
          dark: '#F5F0E1',
        },
        ink: {
          DEFAULT: '#1A1D1A',
          muted: '#4B5563',
          light: '#9CA3AF',
        },
        mist: {
          DEFAULT: '#E8EDE6',
          light: '#F3F6F2',
          dark: '#D0D9CD',
        },
        // Dark theme specific palettes
        dark: {
          bg: '#0F1710',
          card: '#162218',
          cardElevated: '#1D2D20',
          border: '#2A3C2E',
          text: '#F1F5F2',
          textMuted: '#9BAAA0',
        }
      },
      fontFamily: {
        heading: ['Sora', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      borderRadius: {
        'card': '12px',
        'input': '8px',
        'pill': '9999px',
      },
      boxShadow: {
        'soft-sm': '0 2px 8px -2px rgba(20, 83, 45, 0.06), 0 1px 4px -1px rgba(0, 0, 0, 0.04)',
        'soft-md': '0 6px 16px -4px rgba(20, 83, 45, 0.08), 0 2px 6px -2px rgba(0, 0, 0, 0.04)',
        'soft-lg': '0 12px 24px -6px rgba(20, 83, 45, 0.12), 0 4px 10px -3px rgba(0, 0, 0, 0.06)',
        'soft-xl': '0 20px 32px -8px rgba(20, 83, 45, 0.16), 0 8px 16px -4px rgba(0, 0, 0, 0.08)',
        'dark-sm': '0 2px 8px -2px rgba(0, 0, 0, 0.4)',
        'dark-md': '0 6px 16px -4px rgba(0, 0, 0, 0.5)',
        'dark-lg': '0 12px 24px -6px rgba(0, 0, 0, 0.6)',
      },
      animation: {
        'bounce-short': 'bounceShort 0.5s ease-in-out 1',
        'fade-in': 'fadeIn 0.25s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'pulse-subtle': 'pulseSubtle 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2s infinite linear',
      },
      keyframes: {
        bounceShort: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.2)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      }
    },
  },
  plugins: [],
}
