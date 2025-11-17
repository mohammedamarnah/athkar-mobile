import { Text, YStack } from "tamagui";
import { ThemeSwitch } from "../components/ThemeSwitch";

export default function Index() {
  return (
    <YStack
      flex={1}
      justifyContent="center"
      alignItems="center"
      padding="$5"
      backgroundColor="$background"
    >
      <Text fontSize="$8" fontWeight="bold" marginBottom="$2" color="red" fontFamily="Cairo">
        أذكار <Text color="$color" fontFamily="Cairo"> الصباح </Text>
      </Text>
      <ThemeSwitch />
    </YStack>
  );
}
