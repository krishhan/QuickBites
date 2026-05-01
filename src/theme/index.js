export const colors = {
  primary: '#E53935', // Premium Food App Red
  primaryDark: '#B71C1C',
  secondaryContainer: '#2C2C2E',
  accent: '#FF9800',
  background: '#121212', // Dark background
  surface: '#1C1C1E',   // Dark surface
  text: '#FFFFFF',      // Light text
  textSecondary: '#8E8E93',
  border: '#38383A',
  success: '#34C759',
  error: '#FF3B30',
  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',
  overlay: 'rgba(0,0,0,0.7)',
  glassBackground: 'rgba(30, 30, 30, 0.85)',
};

export const sizes = {
  xs: 4,
  s: 8,
  m: 16,
  l: 24,
  xl: 32,
  xxl: 40,
  xxxl: 56,
};

export const radius = {
  s: 8,
  m: 16, // Softer curves
  l: 24,
  xl: 32,
  round: 999,
};

export const shadows = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 5,
  },
  large: {
    shadowColor: '#E53935', // Tinted shadow for primary buttons
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 8,
  }
};
