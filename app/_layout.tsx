import { defaultConfig } from "@tamagui/config/v4";
import { Stack } from "expo-router";
import { createTamagui, TamaguiProvider, Theme } from "tamagui";
import { ThemeProvider, useTheme } from "../contexts/ThemeContext";

const config = createTamagui(defaultConfig);

function ThemedStack() {
  const { colorScheme } = useTheme();

  return (
    <Theme name={colorScheme === 'dark' ? 'dark' : 'light'}>
      <Stack />
    </Theme>
  );
}

export default function RootLayout() {
  return (
    <TamaguiProvider config={config}>
      <ThemeProvider>
        <ThemedStack />
      </ThemeProvider>
    </TamaguiProvider>
  );
}
