import React from 'react';
import { Switch, Text, XStack } from 'tamagui';
import { useTheme } from '../contexts/ThemeContext';

export function ThemeSwitch() {
  const { colorScheme, toggleTheme } = useTheme();
  const isDark = colorScheme === 'dark';

  return (
    <XStack
      alignItems="center"
      justifyContent="space-between"
      padding="$4"
      borderRadius="$4"
      marginVertical="$2"
      backgroundColor="$background"
      gap="$3"
    >
      <Text fontSize="$5" fontWeight="500" color="$color">
        {isDark ? 'Dark Mode' : 'Light Mode'}
      </Text>
      <Switch
        checked={isDark}
        onCheckedChange={toggleTheme}
        size="$4"
      >
        <Switch.Thumb animation="bouncy" />
      </Switch>
    </XStack>
  );
}

