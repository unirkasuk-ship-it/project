module.exports = {
  content: ["./*.html"],
  theme: {
    extend: {
      // Свои цвета
      colors: {
        'card': '#1e293b',
        'primary': '#6366f1',
        'accent': '#22d3ee',
      },
      // Своя тень
      boxShadow: {
        'glow': '0 0 20px rgba(99, 102, 241, 0.5)',
      },
      // Своя анимация
      animation: {
        'bounce-slow': 'bounce 2s infinite',
      },
    },
  },
  plugins: [],
}