/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    // Only the Design spec colors exist (section 2), so nothing off-brand can sneak in.
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      white: '#FFFFFF',
      navy: { DEFAULT: '#16233A', light: '#1E3356' },
      gold: { DEFAULT: '#C9A15A', text: '#946B22', tag: '#8A631F', tint: '#F7F1E6' },
      secondary: '#6B7280',
      'on-surface': '#4B5563',
      muted: '#9CA3AF',
      social: '#374151',
      border: { DEFAULT: '#E5E7EB', strong: '#D1D5DB' },
      divider: '#F1F2F4',
      surface: '#F3F4F6',
      'input-bg': '#FAF9F9',
      avatar: '#E7EAF0',
      success: '#187F3E',
      error: '#DC2626',
    },
    corePlugins: { fontWeight: false },
    fontFamily: {
      normal: ['Inter-Regular'],
      medium: ['Inter-Medium'],
      semibold: ['Inter-SemiBold'],
      bold: ['Inter-Bold'],
    },
    extend: {
      // The radii from the design that Tailwind doesn't include (section 5).
      borderRadius: {
        10: '10px',
        14: '14px',
        18: '18px',
        22: '22px',
      },
    },
  },
  plugins: [],
};
