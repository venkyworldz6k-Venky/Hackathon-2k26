/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#040E21',
          900: '#06152F', // Deep Navy
          800: '#091E42', // Card Navy
          700: '#0D2754', // Elevated Surface
          600: '#14366E',
        },
        powder: {
          DEFAULT: '#B9DDF5', // Powder Blue
          muted: '#8BB8D9',
        },
        electric: {
          DEFAULT: '#00BFFF', // Electric Blue
          glow: 'rgba(0, 191, 255, 0.35)',
        },
        racing: {
          DEFAULT: '#FF4D00', // Racing Orange
          light: '#FF7033',
        },
        lime: {
          neon: '#C6FF3D', // Neon Lime
          hover: '#b5f524',
          glow: 'rgba(198, 255, 61, 0.35)',
        },
        prize: {
          gold: '#FFD700',
          silver: '#D1D5DB',
          bronze: '#CD7F32',
        }
      },
      fontFamily: {
        sans: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        display: ['Outfit', 'Space Grotesk', 'sans-serif'],
      },
      boxShadow: {
        'neon': '0 0 25px -5px rgba(198, 255, 61, 0.4)',
        'neon-lg': '0 0 40px -10px rgba(198, 255, 61, 0.6)',
        'electric-glow': '0 0 35px -8px rgba(0, 191, 255, 0.45)',
        'orange-glow': '0 0 30px -5px rgba(255, 77, 0, 0.4)',
        'gold-glow': '0 0 30px -5px rgba(255, 215, 0, 0.35)',
        'silver-glow': '0 0 30px -5px rgba(209, 213, 219, 0.35)',
        'bronze-glow': '0 0 30px -5px rgba(205, 127, 50, 0.35)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glow 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        }
      }
    },
  },
  plugins: [],
}
