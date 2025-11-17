import {
  useFonts as useExpoFonts,
  Cairo_400Regular,
  Cairo_500Medium,
  Cairo_600SemiBold,
  Cairo_700Bold,
} from '@expo-google-fonts/cairo';
import {
  Lateef_400Regular,
} from '@expo-google-fonts/lateef';

export function useFonts() {
  const [fontsLoaded] = useExpoFonts({
    Cairo_400Regular,
    Cairo_500Medium,
    Cairo_600SemiBold,
    Cairo_700Bold,
    Lateef_400Regular,
  });

  return fontsLoaded;
}

