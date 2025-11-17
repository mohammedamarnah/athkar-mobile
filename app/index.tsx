import { useResources } from "@/contexts/ResourcesContext";
import { ArrowLeft, ArrowRight, Repeat2 } from "@tamagui/lucide-icons";
import { useEffect, useState } from "react";
import { Button, Circle, Progress, Spinner, Text, XStack, YStack } from "tamagui";
import { TashkeelSwitch } from "../components/TashkeelSwitch";
import { ThemeSwitch } from "../components/ThemeSwitch";
import { ThikrCarousel } from "../components/ThikrCarousel";
import type { AthkarItem } from "../contexts/ResourcesContext";
import { useTashkeel } from "../contexts/TashkeelContext";
import { useTheme } from "../contexts/ThemeContext";

export default function Index() {
  const { colorScheme } = useTheme();
  const { tashkeelOn } = useTashkeel();
  const { isLoading, athkar, athkarNight, athkarTashkeel, athkarNightTashkeel } = useResources();
  const [thikrIndex, setThikrIndex] = useState(0);
  const [thikrCount, setThikrCount] = useState(0);
  const [currentAthkar, setCurrentAthkar] = useState<AthkarItem[]>([]);

  const handleThikrCountClick = () => {
    setThikrCount(thikrCount + 1);
    if (thikrCount + 1 === parseInt(currentAthkar[thikrIndex].count)) {
      setThikrIndex((thikrIndex + 1) % currentAthkar.length);
      setThikrCount(0);
    }
  };

  const resetThikrCount = () => {
    setThikrCount(0);
  };

  const handleThikrArrow = (direction: number) => {
    if (direction === -1 && thikrIndex === 0) {
      setThikrIndex(currentAthkar.length - 1);
    } else {
      setThikrIndex((thikrIndex + direction) % currentAthkar.length);
    }
    setThikrCount(0);
  };

  useEffect(() => {
    if (!isLoading) {
      setCurrentAthkar(
        colorScheme === "light" ?
          (tashkeelOn ? athkarTashkeel : athkar) :
          (tashkeelOn ? athkarNightTashkeel : athkarNight)
      );
      setThikrIndex(0);
      setThikrCount(0);
    }
  }, [isLoading, colorScheme, tashkeelOn]);

  return (
    <YStack
      flex={1}
      justifyContent="center"
      alignItems="center"
      padding="$5"
      backgroundColor="$background"
      gap="$6"
    >
      <ThemeSwitch style={{ marginBottom: -20 }} />
      <TashkeelSwitch />
      <Text fontSize="$9" color="$secondaryText" fontFamily="Cairo">
        أذكار
        <Text color="$color" fontFamily="Cairo" fontWeight="bold"> {colorScheme === "light" ? "الصباح" : "المساء"} </Text>
      </Text>
      {isLoading && <Spinner size="large" />}
      {!isLoading && currentAthkar.length > 0 && <>
        <ThikrCarousel athkar={currentAthkar} currentIndex={thikrIndex} />
        <XStack gap="$5" marginTop="-40">
          <Button 
            circular 
            size="$4" 
            backgroundColor="white" 
            onPress={resetThikrCount}
            shadowColor="rgba(0, 0, 0, 0.2)"
            shadowOffset={{ width: 0, height: 2 }}
            shadowOpacity={0.3}
            shadowRadius={4}
            elevation={5}
          >
            <Circle size={50} backgroundColor="$secondaryAccent">
              <Repeat2 color="$darkAccent" />
            </Circle>
          </Button>
          <Button 
            circular 
            size="$4" 
            backgroundColor="transparent" 
            onPress={handleThikrCountClick}
            shadowColor="rgba(0, 0, 0, 0.2)"
            shadowOffset={{ width: 0, height: 2 }}
            shadowOpacity={0.3}
            shadowRadius={4}
            elevation={5}
          >
            <Circle size={75} backgroundColor="$darkAccent">
              <Text textAlign="right" color="white" fontSize="$8" fontFamily="Cairo_400Regular">
                {thikrCount}/{parseInt(currentAthkar[thikrIndex].count)}
              </Text>
            </Circle>
          </Button>
        </XStack>
        <XStack paddingHorizontal="$10" alignItems="center">
          <Button icon={<ArrowLeft />} circular size="$8" backgroundColor="transparent" marginRight="-10" color="$darkAccent" onPress={() => handleThikrArrow(-1)} />
          <Progress value={Math.floor(((thikrIndex + 1) / currentAthkar.length) * 100)} width="100%" >
            <Progress.Indicator animation="bouncy" backgroundColor="$darkAccent" />
          </Progress>
          <Button icon={<ArrowRight />} circular size="$8" backgroundColor="transparent" marginLeft="-10" color="$darkAccent" onPress={() => handleThikrArrow(1)} />
        </XStack>
      </>
      }
    </YStack>
  );
}
