/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#030617',
        cyan: {
          DEFAULT: '#00e5ff',
          glow: 'rgba(0, 229, 255, 0.6)',
          dim: 'rgba(0, 229, 255, 0.15)'
        },
        violet: {
          DEFAULT: '#7c4dff',
          glow: 'rgba(124, 77, 255, 0.6)',
          dim: 'rgba(124, 77, 255, 0.2)'
        },
        magenta: '#ff3fb7',
        mint: '#25f5ae',
        text: '#e5f6ff',
        muted: '#9bb8d1',
        panel: 'rgba(255, 255, 255, 0.035)',
        'panel-strong': 'rgba(255, 255, 255, 0.055)'
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        rajdhani: ['Rajdhani', 'sans-serif']
      },
      boxShadow: {
        'cyan-glow': '0 0 25px rgba(0, 229, 255, 0.45), 0 0 45px rgba(124, 77, 255, 0.25)',
        'violet-glow': '0 0 30px rgba(124, 77, 255, 0.4)',
        'card-glow': '0 0 50px rgba(0, 229, 255, 0.12), 0 0 80px rgba(124, 77, 255, 0.16)'
      }
    },
  },
  plugins: [],
}
