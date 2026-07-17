/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0B1220',
        secondary: '#14213D',
        blue: {
          DEFAULT: '#2563EB',
          light: '#3B82F6',
          hover: '#60A5FA',
        },
        success: '#22C55E',
        warning: '#F59E0B',
        error: '#EF4444',
        background: '#09090B',
        card: '#111827',
        navbar: '#0F172A',
        border: 'rgba(255,255,255,.08)',
        text: {
          primary: '#F8FAFC',
          secondary: '#CBD5E1',
          disabled: '#64748B',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'sans-serif'],
      },
      borderRadius: {
        'button': '14px',
        'card': '20px',
        'input': '14px',
      },
      boxShadow: {
        'soft': '0 8px 30px rgba(0,0,0,.25)',
        'glow': '0 0 20px rgba(37, 99, 235, 0.3)',
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      backdropBlur: {
        'glass': '12px',
      },
    },
  },
  plugins: [],
}
