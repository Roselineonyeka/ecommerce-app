import { StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ThemedView } from "@/components/themed-view";
import { ThemedText } from "@/components/themed-text";
import { useTheme } from "@/hooks/use-theme";
import { Spacing } from "@/constants/theme";

export default function ProfileScreen() {
  const theme = useTheme();
  return (
    <ThemedView style={styles.container}>
      <Ionicons name="person-outline" size={48} color={theme.textSecondary} />
      <ThemedText type="subtitle">Profile</ThemedText>
      <ThemedText themeColor="textSecondary">
        Your account details will show up here.
      </ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: Spacing.two,
    padding: Spacing.four,
  },
});
