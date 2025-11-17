import { useTheme } from '@/contexts/ThemeContext';
import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { Image, Switch, XStack } from 'tamagui';
import { useTashkeel } from '../contexts/TashkeelContext';
import { noTashkeelIcon, noTashkeelWhiteIcon, tashkeelIcon, tashkeelWhiteIcon } from './TashkeelIcons';

export function TashkeelSwitch({ style }: { style?: StyleProp<ViewStyle> }) {
  const { colorScheme } = useTheme();
  const { tashkeelOn, toggleTashkeel } = useTashkeel();

  return (
    <XStack
      alignItems="center"
      justifyContent="space-between"
      backgroundColor="$background"
      gap="$3"
      style={style}
    >
      <Image 
        style={{ width: 25, height: 25 }} 
        source={{ uri: colorScheme == "light" ? tashkeelIcon : tashkeelWhiteIcon }}
        resizeMethod='scale'
        />
      <Switch
        checked={tashkeelOn}
        onCheckedChange={toggleTashkeel}
        size="$4"
      >
        <Switch.Thumb animation="bouncy" />
      </Switch>
      <Image 
        style={{ width: 25, height: 25 }} 
        source={{ uri: colorScheme === "light" ? noTashkeelIcon : noTashkeelWhiteIcon }}
        resizeMethod='scale'
        />
    </XStack>
  );
}

