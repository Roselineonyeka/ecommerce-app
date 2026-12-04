import { TextInput, View, StyleSheet, type TextInputProps } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/hooks/use-theme";
import { Spacing } from "@/constants/theme";

type IconTextInputProps = TextInputProps & {
  icon: keyof typeof Ionicons.glyphMap;
  error?: boolean;
};

export function IconTextInput({
  icon,
  error,
  style,
  ...rest
}: IconTextInputProps) {
  const theme = useTheme();
  return (
    <View
      style={[
        styles.wrapper,
        {
          backgroundColor: theme.backgroundElement,
          borderColor: error ? "#DC2626" : theme.backgroundSelected,
        },
      ]}
    >
      <Ionicons
        name={icon}
        size={18}
        color={error ? "#DC2626" : theme.textSecondary}
        style={styles.icon}
      />
      <TextInput
        style={[styles.input, { color: theme.text }, style]}
        placeholderTextColor={theme.textSecondary}
        {...rest}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: Spacing.two,
    paddingHorizontal: Spacing.three,
  },
  icon: { marginRight: Spacing.two },
  input: { flex: 1, paddingVertical: Spacing.three, fontSize: 15 },
});
