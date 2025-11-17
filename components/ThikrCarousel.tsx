import { useEffect, useRef } from 'react';
import { useSharedValue, withTiming } from 'react-native-reanimated';
import { YStack } from 'tamagui';
import type { AthkarItem } from '../contexts/ResourcesContext';
import { ThikrCard } from './ThikrCard';

interface ThikrCarouselProps {
  athkar: AthkarItem[];
  currentIndex: number;
}

export function ThikrCarousel({ athkar, currentIndex }: ThikrCarouselProps) {
  const prevIndexRef = useRef(0);
  const exitTranslateX = useSharedValue(0);
  const enterTranslateX = useSharedValue(0);
  const exitOpacity = useSharedValue(1);
  const enterOpacity = useSharedValue(1);
  const isFirstRender = useRef(true);

  useEffect(() => {
    // Skip animation on initial render
    if (isFirstRender.current) {
      isFirstRender.current = false;
      prevIndexRef.current = currentIndex;
      return;
    }

    // Reset animation values
    exitTranslateX.value = 0;
    enterTranslateX.value = 300; // Start from right
    exitOpacity.value = 1;
    enterOpacity.value = 0;

    // Animate: current card exits to left, new card enters from right
    exitTranslateX.value = withTiming(-300, { duration: 400 });
    exitOpacity.value = withTiming(0, { duration: 400 });
    enterTranslateX.value = withTiming(0, { duration: 400 });
    enterOpacity.value = withTiming(1, { duration: 400 });

    // Update previous index after animation completes
    const timer = setTimeout(() => {
      prevIndexRef.current = currentIndex;
    }, 400);

    return () => clearTimeout(timer);
  }, [currentIndex]);

  return (
    <YStack position="relative" width="100%" alignItems="center">
      {/* Exiting card (previous index) */}
      {!isFirstRender.current && prevIndexRef.current !== currentIndex && (
        <ThikrCard
          thikr={athkar[prevIndexRef.current]}
          exitAnimatedStyle={{
            translateX: exitTranslateX,
            opacity: exitOpacity,
          }}
        />
      )}
      {/* Entering card (current index) */}
      <ThikrCard
        thikr={athkar[currentIndex]}
        enterAnimatedStyle={{
          translateX: enterTranslateX,
          opacity: enterOpacity,
        }}
      />
    </YStack>
  );
}

