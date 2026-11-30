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
        navy: {
          50: '#f0f5fa',
          100: '#dde9f3',
          200: '#bed4e7',
          300: '#91b8d6',
          400: '#5f96c0',
          500: '#102B46', // Primary Brand Deep Navy
          600: '#0d233a',
          700: '#0a1b2d',
          800: '#071320',
          900: '#040b13',
          950: '#02060b',
        },
        water: {
          50: '#f0f9fb',
          100: '#daf0f6',
          200: '#b9e2ee',
          300: '#87cde0',
          400: '#4eb3ce',
          500: '#168AAD', // Water Blue Primary Accent
          600: '#12718e',
          700: '#125b73',
          800: '#144b5d',
          900: '#153f4e',
        },
        cyan: {
          400: '#55C8D8', // Highlight Cyan
          500: '#33aebd',
          600: '#2b8c9d',
        },
        ice: {
          50: '#F3F8FA', // Soft Ice background
          100: '#e6f0f4',
          200: '#d1e3ec',
        },
        charcoal: {
          500: '#253746', // Deep Charcoal text
          600: '#1e2c38',
          700: '#17222c',
          800: '#10171e',
          900: '#090d11',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Manrope', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'subtle': '0 1px 3px 0 rgba(16, 43, 70, 0.05), 0 1px 2px -1px rgba(16, 43, 70, 0.05)',
        'card': '0 4px 12px 0 rgba(16, 43, 70, 0.06)',
        'elevated': '0 10px 25px -5px rgba(16, 43, 70, 0.08), 0 8px 10px -6px rgba(16, 43, 70, 0.04)',
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
      }
    },
  },
  plugins: [],
}
