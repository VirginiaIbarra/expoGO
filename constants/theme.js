import { Platform } from 'react-native';

export const colors = {
  burgundy: '#5C1A2E',
  burgundyDark: '#3E1020',
  burgundySoft: '#F3E3E6',
  gold: '#B8923F',
  goldLight: '#E8D5A3',
  cream: '#FBF7EE',
  parchment: '#F3EAD7',
  card: '#FFFDF8',
  ink: '#2B1B1F',
  muted: '#7A6A66',
  border: '#E6D9BF',
  danger: '#B3261E',
  white: '#FFFFFF',
};

// Tipografía clásica (serif) usando fuentes del sistema, sin instalar nada.
export const serif = Platform.select({
  ios: 'Georgia',
  android: 'serif',
  default: 'Georgia, serif',
});

export const shadow = Platform.select({
  android: { elevation: 3 },
  ios: {
    shadowColor: '#3E1020',
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  default: {},
});