import { StyleSheet } from "react-native";
import { useLocalSearchParams, Stack } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { ThemedView } from "@/components/themed-view";
import { ThemedText } from "@/components/themed-text";
import { useTheme } from "@/hooks/use-theme";
import { Spacing } from "@/constants/theme";

export default function CategoryScreen() {
  const { id, name } = useLocalSearchParams<{ id: string; name: string }>();
  const theme = useTheme();

  return (
    <ThemedView style={styles.container}>
      <Stack.Screen options={{ title: name ?? "Category" }} />
      <Ionicons name="shirt-outline" size={48} color={theme.textSecondary} />
      <ThemedText type="subtitle" style={styles.title}>
        {name ?? id}
      </ThemedText>
      <ThemedText themeColor="textSecondary" style={styles.subtitle}>
        No products in this category yet. Check back soon!
      </ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing.four,
    gap: Spacing.two,
  },
  title: { textAlign: "center" },
  subtitle: { textAlign: "center" },
});
