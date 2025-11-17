import { MoonStar, SunMedium } from '@tamagui/lucide-icons';
import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { Switch, XStack } from 'tamagui';
import { useTheme } from '../contexts/ThemeContext';

export function ThemeSwitch({ style }: { style?: StyleProp<ViewStyle> }) {
  const { colorScheme, toggleTheme } = useTheme();
  const isDark = colorScheme === 'dark';

  return (
    <XStack
      alignItems="center"
      justifyContent="space-between"
      backgroundColor="$background"
      gap="$3"
      style={style}
    >
      <SunMedium/>
      <Switch
        checked={isDark}
        onCheckedChange={toggleTheme}
        size="$4"
      >
        <Switch.Thumb animation="bouncy" />
      </Switch>
      <MoonStar/>
    </XStack>
  );
}

