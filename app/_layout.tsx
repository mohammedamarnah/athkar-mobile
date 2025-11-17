import { ResourcesProvider } from "@/contexts/ResourcesContext";
import { Stack } from "expo-router";
import { I18nManager } from 'react-native';
import { TamaguiProvider, Theme } from "tamagui";
import { FontLoader } from "../components/FontLoader";
import { TashkeelProvider } from "../contexts/TashkeelContext";
import { ThemeProvider, useTheme } from "../contexts/ThemeContext";
import config from "../tamagui.config";

function ThemedStack() {
  const { colorScheme } = useTheme();

  return (
    <Theme name={colorScheme === 'dark' ? 'dark' : 'light'}>
      <Stack screenOptions={{ headerShown: false }} />
    </Theme>
  );
}

export default function RootLayout() {
  // Enable RTL layout direction
  I18nManager.forceRTL(true);
  // Allow RTL on Android (optional)
  I18nManager.allowRTL(true);
  if (I18nManager.isRTL !== true) {
    I18nManager.forceRTL(true);
    // RNRestart.Restart();
  }
  return (
    <TamaguiProvider config={config}>
      <FontLoader>
        <ResourcesProvider>
          <ThemeProvider>
            <TashkeelProvider>
              <ThemedStack />
            </TashkeelProvider>
          </ThemeProvider>
        </ResourcesProvider>
      </FontLoader>
    </TamaguiProvider>
  );
}
