/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary neutrals (landing page)
        bg: '#F5F4EF',
        bg2: '#ECEAE3',
        bg3: '#DFDDD3',
        bg4: '#C9C7BC',
        surface: '#FFFFFF',
        t1: '#14130F',
        t2: '#3D3B34',
        t3: '#6E6C61',
        t4: '#8F8D82',
        
        // Accent colors
        accent: '#3A329E',
        'accent-l': '#E5E2FB',
        'accent-m': '#7E78D4',
        'accent-text': '#2A2379',
        
        // Agent colors
        'purple-bg': '#E5E2FB',
        'purple-t': '#2A2379',
        'teal-bg': '#D4F0E5',
        'teal-t': '#0A5741',
        'coral-bg': '#F5DED6',
        'coral-t': '#7A2E14',
        'amber-bg': '#F8E5BC',
        'amber-t': '#6B4206',
        'blue-bg': '#D6E7F8',
        'blue-t': '#114680',
        'pink-bg': '#F8DCE7',
        'pink-t': '#792842',
        'green-bg': '#D8EBC9',
        'green-t': '#2E570C',
        'red-bg': '#F5DCDC',
        'red-t': '#7D2121',
        
        // Status dots
        'dot-g': '#16A874',
        'dot-a': '#E8A020',
        'dot-gr': '#BEBDB5',
        
        // Border colors
        border: 'rgba(20,19,15,.12)',
        border2: 'rgba(20,19,15,.22)',
      },
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        mono: ['DM Mono', 'monospace'],
        serif: ['Instrument Serif', 'Georgia', 'serif'],
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '14px',
        'xl': '20px',
        'full': '999px',
      },
      fontSize: {
        'xs': ['10.5px', { lineHeight: '1.4' }],
        '2xs': ['9.5px', { lineHeight: '1.4' }],
      },
      spacing: {
        'sidebar': '284px',
        'nav': '64px',
        'context': '320px',
        'topbar': '56px',
      },
      transitionTimingFunction: {
        'ease': 'cubic-bezier(.4,0,.2,1)',
      },
      boxShadow: {
        'card': '0 1px 2px rgba(20,19,15,.04)',
        'card-hover': '0 4px 12px rgba(20,19,15,.08)',
        'hub': '0 1px 0 #fff inset, 0 30px 80px -20px rgba(20,19,15,0.25), 0 10px 30px -10px rgba(58,50,158,0.18)',
        'agent': '0 8px 24px -8px rgba(20,19,15,0.1)',
        'btn-primary': '0 1px 0 #ffffff22 inset, 0 8px 24px -8px rgba(58,50,158,0.4)',
      },
      keyframes: {
        pulseDot: {
          '0%, 100%': { boxShadow: '0 0 0 3px rgba(22,168,116,.15)' },
          '50%': { boxShadow: '0 0 0 6px rgba(22,168,116,.05)' },
        },
        spin: {
          to: { transform: 'rotate(360deg)' },
        },
        slide: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(250%)' },
        },
        bounce: {
          '0%, 80%, 100%': { transform: 'translateY(0)', opacity: '.3' },
          '40%': { transform: 'translateY(-3px)', opacity: '1' },
        },
        bup: {
          '0%, 80%, 100%': { transform: 'translateY(0)' },
          '40%': { transform: 'translateY(-4px)' },
        },
        blink: {
          '50%': { opacity: '0' },
        },
        pfade: {
          from: { opacity: '0', transform: 'translateY(6px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        uploadProg: {
          from: { width: '0' },
          to: { width: '100%' },
        },
      },
      animation: {
        'pulse-dot': 'pulseDot 2s infinite',
        'spin-slow': 'spin 40s linear infinite',
        'slide': 'slide 1.3s infinite',
        'bounce': 'bounce 1.1s infinite ease-in-out',
        'bup': 'bup .9s infinite',
        'blink': 'blink 1s infinite',
        'pfade': 'pfade .2s cubic-bezier(.4,0,.2,1)',
        'upload-prog': 'uploadProg 1.4s cubic-bezier(.4,0,.2,1) forwards',
      },
    },
  },
  plugins: [],
}
