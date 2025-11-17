/**
 * Color scheme and theme definitions
 */

export const baseColors = {
  50: '#eceff1',
  100: '#cfd8dc',
  200: '#b0bec5',
  300: '#90a4ae',
  400: '#78909c',
  500: '#607d8b',
  600: '#546e7a',
  700: '#455a64',
  800: '#37474f',
  900: '#263238',
  d100: '#171F23',
  d200: '#12181B',
  d400: '#0D1214',
  d700: '#080C0D',
};

export const Colors = {
  light: {
    background: baseColors[50],
    surface: '#ffffff',
    text: baseColors[900],
    textSecondary: baseColors[700],
    border: baseColors[200],
    primary: baseColors[500],
  },
  dark: {
    background: baseColors.d700,
    surface: baseColors.d400,
    text: baseColors[100],
    textSecondary: baseColors[300],
    border: baseColors[800],
    primary: baseColors[400],
  },
};

export type ColorScheme = 'light' | 'dark';

