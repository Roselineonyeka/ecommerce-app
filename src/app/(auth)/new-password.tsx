import { useState } from "react";
import {
  Pressable,
  StyleSheet,
  ActivityIndicator,
  View,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { ThemedView } from "@/components/themed-view";
import { ThemedText } from "@/components/themed-text";
import { IconTextInput } from "@/components/icon-text-input";
import { useTheme } from "@/hooks/use-theme";
import { supabase } from "@/lib/supabase";
import { Spacing } from "@/constants/theme";
import { NoticeModal } from "@/components/notice-modal";
import { useAuth } from "@/context/authcontext";

export default function NewPasswordScreen() {
  const router = useRouter();
  const theme = useTheme();
  const { setAuthActionInProgress } = useAuth();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [noticeVisible, setNoticeVisible] = useState(false);

  async function handleResetPassword() {
    setErrorMsg("");
    if (!password || !confirmPassword) {
      setErrorMsg("Please fill in both fields.");
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg("Passwords do not match.");
      return;
    }
    setLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) {
        setErrorMsg(error.message);
        return;
      }
      await supabase.auth.signOut();
      setNoticeVisible(true);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <ThemedView style={{ flex: 1 }}>
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <View style={[styles.logoBadge, { backgroundColor: theme.primary }]}>
          <Ionicons name="diamond" size={32} color="#fff" />
        </View>

        <ThemedText type="title" themeColor="headline" style={styles.title}>
          Set New Password
        </ThemedText>
        <ThemedText themeColor="textSecondary" style={styles.subtitle}>
          Enter a new password for your account
        </ThemedText>

        <IconTextInput
          icon="lock-closed-outline"
          placeholder="New Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
        <IconTextInput
          icon="lock-closed-outline"
          placeholder="Confirm New Password"
          secureTextEntry
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />

        {errorMsg ? (
          <ThemedText style={styles.error}>{errorMsg}</ThemedText>
        ) : null}

        <Pressable
          style={[styles.button, { backgroundColor: theme.primary }]}
          onPress={handleResetPassword}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <ThemedText style={styles.buttonText}>Reset Password</ThemedText>
          )}
        </Pressable>
      </ScrollView>

      <NoticeModal
        visible={noticeVisible}
        message="Password reset successfully! Please log in with your new password."
        onClose={() => {
          setNoticeVisible(false);
          setAuthActionInProgress(false);
          router.replace("/login");
        }}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "stretch",
    justifyContent: "center",
    padding: Spacing.four,
    gap: Spacing.two,
  },
  logoBadge: {
    width: 72,
    height: 72,
    borderRadius: 16,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Spacing.three,
  },
  title: { textAlign: "center", fontSize: 20, lineHeight: 26 },
  subtitle: { textAlign: "center", fontSize: 13, marginBottom: Spacing.three },
  button: {
    borderRadius: Spacing.two,
    padding: Spacing.three,
    alignItems: "center",
    marginVertical: Spacing.two,
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  error: { color: "#DC2626", textAlign: "center", fontSize: 13 },
});
