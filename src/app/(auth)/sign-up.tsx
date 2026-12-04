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

export default function SignUpScreen() {
  const router = useRouter();
  const theme = useTheme();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  // ...inside the component, alongside your other useState calls:
  const [noticeVisible, setNoticeVisible] = useState(false);
  const [noticeMessage, setNoticeMessage] = useState("");
  const { setAuthActionInProgress } = useAuth();

  async function handleSignUp() {
    setErrorMsg("");
    if (!name || !email || !password || !confirmPassword) {
      setErrorMsg("Please fill in all fields.");
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg("Passwords do not match.");
      return;
    }
    setLoading(true);
    setAuthActionInProgress(true);
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: name } },
      });
      if (error) {
        setErrorMsg(error.message);
        return;
      }

      if (data.session) {
        await supabase.auth.signOut();
      }

      setNoticeMessage("Account created! Please log in to continue.");
      setNoticeVisible(true);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
      setAuthActionInProgress(false);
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
          Welcome to E-Com!
        </ThemedText>
        <ThemedText themeColor="textSecondary" style={styles.subtitle}>
          Let's make your account
        </ThemedText>

        <IconTextInput
          icon="person-outline"
          placeholder="Name"
          value={name}
          onChangeText={setName}
        />
        <IconTextInput
          icon="mail-outline"
          placeholder="Your Email / Phone Number"
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />
        <IconTextInput
          icon="lock-closed-outline"
          placeholder="Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
        <IconTextInput
          icon="lock-closed-outline"
          placeholder="Confirm Password"
          secureTextEntry
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />

        {errorMsg ? (
          <ThemedText style={styles.error}>{errorMsg}</ThemedText>
        ) : null}

        <Pressable
          style={[styles.button, { backgroundColor: theme.primary }]}
          onPress={handleSignUp}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <ThemedText style={styles.buttonText}>Register</ThemedText>
          )}
        </Pressable>

        <View style={styles.dividerRow}>
          <View
            style={[
              styles.dividerLine,
              { backgroundColor: theme.backgroundSelected },
            ]}
          />
          <ThemedText themeColor="textSecondary" style={styles.dividerText}>
            OR
          </ThemedText>
          <View
            style={[
              styles.dividerLine,
              { backgroundColor: theme.backgroundSelected },
            ]}
          />
        </View>

        <ThemedText themeColor="textSecondary" style={styles.socialCaption}>
          Login using
        </ThemedText>
        <View style={styles.socialRow}>
          <View
            style={[
              styles.socialButton,
              { borderColor: theme.backgroundSelected },
            ]}
          >
            <Ionicons name="logo-apple" size={22} color={theme.text} />
          </View>
          <View
            style={[
              styles.socialButton,
              { borderColor: theme.backgroundSelected },
            ]}
          >
            <Ionicons name="logo-facebook" size={22} color="#1877F2" />
          </View>
          <View
            style={[
              styles.socialButton,
              { borderColor: theme.backgroundSelected },
            ]}
          >
            <Ionicons name="logo-google" size={20} color="#EA4335" />
          </View>
        </View>

        <Pressable
          onPress={() => router.push("/login")}
          style={styles.bottomLink}
        >
          <ThemedText themeColor="textSecondary" style={styles.bottomLinkText}>
            Already have an account?{" "}
            <ThemedText themeColor="primary">Log In</ThemedText>
          </ThemedText>
        </Pressable>
      </ScrollView>

      <NoticeModal
        visible={noticeVisible}
        message={noticeMessage}
        onClose={() => {
          setNoticeVisible(false);
          router.push("/login");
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
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: Spacing.two,
    gap: Spacing.two,
  },
  dividerLine: { flex: 1, height: 1 },
  dividerText: { fontSize: 12 },
  socialCaption: {
    textAlign: "center",
    fontSize: 12,
    marginBottom: Spacing.two,
  },
  socialRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: Spacing.three,
  },
  socialButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  bottomLink: { marginTop: Spacing.four, alignItems: "center" },
  bottomLinkText: { textAlign: "center", fontSize: 13 },
});
