import { StyleSheet, Text, View } from "react-native";
import { ThemeSwitch } from "../components/ThemeSwitch";
import { useTheme } from "../contexts/ThemeContext";

export default function Index() {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.background },
      ]}
    >
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>
          Theme Switcher
        </Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Toggle between light and dark mode
        </Text>
        <ThemeSwitch />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  content: {
    width: "100%",
    maxWidth: 400,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 24,
    textAlign: "center",
  },
});
