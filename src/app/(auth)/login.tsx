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
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ThemedView } from "@/components/themed-view";
import { ThemedText } from "@/components/themed-text";
import { IconTextInput } from "@/components/icon-text-input";
import { useTheme } from "@/hooks/use-theme";
import { supabase } from "@/lib/supabase";
import { Spacing } from "@/constants/theme";
import { REMEMBER_ME_KEY } from "@/context/authcontext";

export default function LoginScreen() {
  const router = useRouter();
  const theme = useTheme();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleLogin() {
    setErrorMsg("");
    if (!email || !password) {
      setErrorMsg("Please fill in both fields.");
      return;
    }
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) {
        setErrorMsg(error.message);
        return;
      }
      await AsyncStorage.setItem(
        REMEMBER_ME_KEY,
        rememberMe ? "true" : "false",
      );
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
          Welcome back to E-Com!
        </ThemedText>
        <ThemedText themeColor="textSecondary" style={styles.subtitle}>
          Sign in to continue
        </ThemedText>

        {errorMsg ? (
          <ThemedText style={styles.error}>{errorMsg}</ThemedText>
        ) : null}

        <IconTextInput
          icon="person-outline"
          placeholder="Your Email / Phone Number"
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
          // error={!!errorMsg}
        />
        <IconTextInput
          icon="lock-closed-outline"
          placeholder="Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <View style={styles.row}>
          <Pressable
            style={styles.rememberRow}
            onPress={() => setRememberMe(!rememberMe)}
          >
            <Ionicons
              name={rememberMe ? "checkbox" : "square-outline"}
              size={18}
              color={theme.textSecondary}
            />
            <ThemedText themeColor="textSecondary" style={styles.rememberText}>
              Remember Me
            </ThemedText>
          </Pressable>
          <Pressable onPress={() => router.push("/forgot-password")}>
            <ThemedText themeColor="primary" style={styles.forgotText}>
              Forgot Password?
            </ThemedText>
          </Pressable>
        </View>

        <Pressable
          style={[styles.button, { backgroundColor: theme.primary }]}
          onPress={handleLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <ThemedText style={styles.buttonText}>Login</ThemedText>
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
          onPress={() => router.push("/sign-up")}
          style={styles.bottomLink}
        >
          <ThemedText themeColor="textSecondary" style={styles.bottomLinkText}>
            Don't have an account?{" "}
            <ThemedText themeColor="primary">Register</ThemedText>
          </ThemedText>
        </Pressable>
      </ScrollView>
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
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.two,
  },
  rememberRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  rememberText: { fontSize: 13 },
  forgotText: { fontSize: 13 },
  button: {
    borderRadius: Spacing.two,
    padding: Spacing.three,
    alignItems: "center",
    marginVertical: Spacing.two,
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  error: {
    color: "#DC2626",
    textAlign: "center",
    fontSize: 13,
    fontWeight: "600",
    marginBottom: Spacing.two,
  },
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
