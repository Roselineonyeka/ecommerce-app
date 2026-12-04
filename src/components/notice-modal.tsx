import { View, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useTheme } from "@/hooks/use-theme";
import { Spacing } from "@/constants/theme";

type NoticeModalProps = {
  visible: boolean;
  message: string;
  onClose: () => void;
};

export function NoticeModal({ visible, message, onClose }: NoticeModalProps) {
  const theme = useTheme();

  if (!visible) return null;

  return (
    <View style={styles.backdrop}>
      <ThemedView style={styles.card}>
        <Ionicons
          name="checkmark-circle"
          size={40}
          color={theme.primary}
          style={styles.icon}
        />
        <ThemedText style={styles.message}>{message}</ThemedText>
        <Pressable
          style={[styles.button, { backgroundColor: theme.primary }]}
          onPress={onClose}
        >
          <ThemedText style={styles.buttonText}>OK</ThemedText>
        </Pressable>
      </ThemedView>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing.four,
    zIndex: 999,
  },
  card: {
    width: "100%",
    maxWidth: 340,
    borderRadius: Spacing.three,
    padding: Spacing.four,
    alignItems: "center",
  },
  icon: { marginBottom: Spacing.two },
  message: { textAlign: "center", fontSize: 15, marginBottom: Spacing.three },
  button: {
    paddingHorizontal: Spacing.five,
    paddingVertical: Spacing.two,
    borderRadius: Spacing.two,
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
});
