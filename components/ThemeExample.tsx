/**
 * Example component demonstrating how to use the custom Tamagui theme
 * 
 * This component shows how to access and use the custom theme colors:
 * - background
 * - accent
 * - darkAccent
 * - primaryText
 * - secondaryText
 */

import { Card, Text, useTheme as useTamaguiTheme, XStack, YStack } from 'tamagui';

export function ThemeExample() {
  // Access the current theme using Tamagui's useTheme hook
  const theme = useTamaguiTheme();

  return (
    <YStack
      flex={1}
      padding="$4"
      gap="$4"
      // Use the background color from theme
      backgroundColor="$background"
    >
      <Text fontSize="$6" fontWeight="bold" color="$primaryText">
        Theme Example
      </Text>

      {/* Example 1: Using theme colors directly with $ prefix */}
      <Card
        padding="$4"
        backgroundColor="$accent"
        borderColor="$darkAccent"
        borderWidth={2}
      >
        <Text color="$primaryText" fontSize="$5">
          Primary Text on Accent Background
        </Text>
        <Text color="$secondaryText" fontSize="$4" marginTop="$2">
          Secondary Text Example
        </Text>
      </Card>

      {/* Example 2: Using theme values programmatically */}
      <XStack gap="$3" flexWrap="wrap">
        <YStack
          padding="$3"
          backgroundColor={theme.accent}
          borderRadius="$4"
          minWidth={120}
        >
          <Text color={theme.primaryText} fontSize="$3" fontWeight="600">
            Accent
          </Text>
          <Text color={theme.secondaryText} fontSize="$2">
            {theme.accent}
          </Text>
        </YStack>

        <YStack
          padding="$3"
          backgroundColor={theme.darkAccent}
          borderRadius="$4"
          minWidth={120}
        >
          <Text color={theme.background} fontSize="$3" fontWeight="600">
            Dark Accent
          </Text>
          <Text color={theme.background} fontSize="$2">
            {theme.darkAccent}
          </Text>
        </YStack>
      </XStack>

      {/* Example 3: Using standard Tamagui tokens that are themed */}
      <Card padding="$4" backgroundColor="$background">
        <Text color="$color" fontSize="$5">
          Standard 'color' token (themed to primaryText)
        </Text>
        <Text color="$placeholderColor" fontSize="$4" marginTop="$2">
          Placeholder color (themed to secondaryText)
        </Text>
      </Card>
    </YStack>
  );
}

