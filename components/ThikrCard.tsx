import React from 'react';
import Animated, { useAnimatedStyle, type SharedValue } from 'react-native-reanimated';
import { Card, Text } from 'tamagui';
import type { AthkarItem } from '../contexts/ResourcesContext';

interface ThikrCardProps {
  thikr: AthkarItem;
  enterAnimatedStyle?: {
    translateX: SharedValue<number>;
    opacity: SharedValue<number>;
  };
  exitAnimatedStyle?: {
    translateX: SharedValue<number>;
    opacity: SharedValue<number>;
  };
}

export function ThikrCard({ thikr, enterAnimatedStyle, exitAnimatedStyle }: ThikrCardProps) {
  const cardContent = (
    <Card backgroundColor="$accent" padding="$4">
      <Text textAlign="right" fontFamily="Lateef" color="$darkAccent" fontSize="$8" marginBottom="$3">{thikr.header}</Text>
      <Text textAlign="right" fontFamily="Lateef" fontSize="$8" marginBottom="$3">{thikr.body}
        <Text textAlign="right" fontFamily="Lateef" color="$secondaryText" fontSize="$5">{thikr.subtitle}</Text>
      </Text>
      <Text textAlign="right" fontFamily="Lateef" color="$darkAccent" fontSize="$6">{thikr.footer}</Text>
    </Card>
  );

  const enterStyle = enterAnimatedStyle
    ? useAnimatedStyle(() => ({
      transform: [{ translateX: enterAnimatedStyle.translateX.value }],
      opacity: enterAnimatedStyle.opacity.value,
    }))
    : null;

  const exitStyle = exitAnimatedStyle
    ? useAnimatedStyle(() => ({
      transform: [{ translateX: exitAnimatedStyle.translateX.value }],
      opacity: exitAnimatedStyle.opacity.value,
    }))
    : null;

  if (enterStyle) {
    return (
      <Animated.View style={[{ width: '100%' }, enterStyle]}>
        {cardContent}
      </Animated.View>
    );
  }

  if (exitStyle) {
    return (
      <Animated.View style={[{ position: 'absolute', width: '100%' }, exitStyle]}>
        {cardContent}
      </Animated.View>
    );
  }

  return cardContent;
}

