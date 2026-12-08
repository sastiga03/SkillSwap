/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#0E1117',
          deep: '#090B10',
          surface: '#161A24',
          elevated: '#1C212E',
          nested: '#11151D'
        },
        brand: {
          DEFAULT: '#7652A5',
          hover: '#8964BB',
          lavender: '#B9A3D8',
          mist: '#E9DFF5'
        },
        semantic: {
          success: '#24866A',
          warning: '#D69A43',
          error: '#D85B66'
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif']
      },
      boxShadow: {
        card: '0 4px 20px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.04)',
        'card-hover': '0 12px 32px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(185, 163, 216, 0.35)',
        elevated: '0 24px 56px rgba(0, 0, 0, 0.6)',
        glow: '0 8px 28px rgba(118, 82, 165, 0.35)'
      },
      borderRadius: {
        xl: '14px',
        '2xl': '18px',
        '3xl': '24px'
      }
    }
  },
  plugins: []
};
