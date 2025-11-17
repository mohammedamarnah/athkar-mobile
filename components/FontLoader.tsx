import { useFonts } from '@/utils/loadFonts';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { Spinner, YStack } from 'tamagui';

// Prevent the splash screen from auto-hiding
SplashScreen.preventAutoHideAsync();

interface FontLoaderProps {
  children: React.ReactNode;
}

export function FontLoader({ children }: FontLoaderProps) {
  const fontsLoaded = useFonts();

  useEffect(() => {
    if (fontsLoaded) {
      // Hide the splash screen once fonts are loaded
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  // Show a loading spinner while fonts are loading
  if (!fontsLoaded) {
    return (
      <YStack flex={1} justifyContent="center" alignItems="center" backgroundColor="$background">
        <Spinner size="large" />
      </YStack>
    );
  }

  return <>{children}</>;
}

