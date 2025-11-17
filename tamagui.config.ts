import { defaultConfig } from '@tamagui/config/v4';
import { createTamagui } from 'tamagui';

// Custom theme colors
const lightThemeColors = {
  background: '#FFFAF0',
  accent: '#FEEBC8',
  darkAccent: '#dd6b20',
  secondaryAccent: '#000000',
  primaryText: '#dd6b20',
  secondaryText: '#000000',
};

const darkThemeColors = {
  background: '#0d1214',
  accent: '#171F23',
  darkAccent: '#008080',
  secondaryAccent: '#cbd5e0',
  primaryText: '#4fd1c5',
  secondaryText: '#cbd5e0',
};

// Create custom theme configuration by extending default config
const config = createTamagui({
  ...defaultConfig,
  themes: {
    ...defaultConfig.themes,
    light: {
      ...defaultConfig.themes.light,
      background: lightThemeColors.background,
      backgroundHover: lightThemeColors.background,
      backgroundPress: lightThemeColors.background,
      backgroundFocus: lightThemeColors.background,
      color: lightThemeColors.primaryText,
      colorHover: lightThemeColors.primaryText,
      colorPress: lightThemeColors.primaryText,
      colorFocus: lightThemeColors.primaryText,
      borderColor: lightThemeColors.accent,
      borderColorHover: lightThemeColors.darkAccent,
      borderColorPress: lightThemeColors.darkAccent,
      borderColorFocus: lightThemeColors.darkAccent,
      placeholderColor: lightThemeColors.secondaryText,
      // Custom theme tokens
      accent: lightThemeColors.accent,
      darkAccent: lightThemeColors.darkAccent,
      primaryText: lightThemeColors.primaryText,
      secondaryText: lightThemeColors.secondaryText,
    },
    dark: {
      ...defaultConfig.themes.dark,
      background: darkThemeColors.background,
      backgroundHover: darkThemeColors.background,
      backgroundPress: darkThemeColors.background,
      backgroundFocus: darkThemeColors.background,
      color: darkThemeColors.primaryText,
      colorHover: darkThemeColors.primaryText,
      colorPress: darkThemeColors.primaryText,
      colorFocus: darkThemeColors.primaryText,
      borderColor: darkThemeColors.accent,
      borderColorHover: darkThemeColors.darkAccent,
      borderColorPress: darkThemeColors.darkAccent,
      borderColorFocus: darkThemeColors.darkAccent,
      placeholderColor: darkThemeColors.secondaryText,
      // Custom theme tokens
      accent: darkThemeColors.accent,
      darkAccent: darkThemeColors.darkAccent,
      primaryText: darkThemeColors.primaryText,
      secondaryText: darkThemeColors.secondaryText,
    },
  },
});

export default config;

