/** @type {const} */
const themeColors = {
  // Bharat AI Futuristic Color Palette
  primary: { light: '#FF9933', dark: '#FF9933' }, // Saffron
  secondary: { light: '#27AE60', dark: '#27AE60' }, // Emerald Green
  accent: { light: '#1a1a2e', dark: '#1a1a2e' }, // Deep Navy
  background: { light: '#0f0f1e', dark: '#0f0f1e' }, // Very Dark Navy
  surface: { light: '#1a1a2e', dark: '#1a1a2e' }, // Dark Navy Surface
  foreground: { light: '#ECEDEE', dark: '#ECEDEE' }, // Off-White
  muted: { light: '#9BA1A6', dark: '#9BA1A6' }, // Muted Gray
  border: { light: '#2d2d44', dark: '#2d2d44' }, // Dark Gray Border
  success: { light: '#27AE60', dark: '#27AE60' }, // Emerald
  warning: { light: '#F59E0B', dark: '#F59E0B' }, // Amber
  error: { light: '#EF4444', dark: '#EF4444' }, // Red
  tint: { light: '#FF9933', dark: '#FF9933' }, // Saffron Tint
  eye: { light: '#FF9933', dark: '#FF9933' }, // For icon
};

// Export for tailwind
const tailwindColors = Object.fromEntries(
  Object.entries(themeColors).map(([name, swatch]) => [
    name,
    {
      DEFAULT: `var(--color-${name})`,
      light: swatch.light,
      dark: swatch.dark,
    },
  ]),
);

module.exports = { themeColors, tailwindColors };
