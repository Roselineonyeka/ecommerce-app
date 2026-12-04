import { StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ThemedView } from "@/components/themed-view";
import { ThemedText } from "@/components/themed-text";
import { useTheme } from "@/hooks/use-theme";
import { Spacing } from "@/constants/theme";

export default function WishlistScreen() {
  const theme = useTheme();
  return (
    <ThemedView style={styles.container}>
      <Ionicons name="heart-outline" size={48} color={theme.textSecondary} />
      <ThemedText type="subtitle">Wishlist</ThemedText>
      <ThemedText themeColor="textSecondary">
        Items you save will show up here.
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
