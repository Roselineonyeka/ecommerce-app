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

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const theme = useTheme();
  const [step, setStep] = useState<"email" | "code">("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const { setAuthActionInProgress } = useAuth();
  const [noticeVisible, setNoticeVisible] = useState(false);
  async function handleSendCode() {
    setErrorMsg("");
    if (!email) {
      setErrorMsg("Please enter your email address.");
      return;
    }
    setLoading(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email);
      if (error) {
        setErrorMsg(error.message);
        return;
      }
      setStep("code");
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

  async function handleVerifyCode() {
    setErrorMsg("");
    if (!code) {
      setErrorMsg("Please enter the code sent to your email.");
      return;
    }
    setLoading(true);
    setAuthActionInProgress(true);
    try {
      const { error } = await supabase.auth.verifyOtp({
        email,
        token: code,
        type: "recovery",
      });
      if (error) {
        setErrorMsg(error.message);
        setAuthActionInProgress(false);
        return;
      }
      setNoticeVisible(true);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
      setAuthActionInProgress(false);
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

        {step === "email" ? (
          <>
            <ThemedText style={styles.title} type="title" themeColor="headline">
              Forgot Password
            </ThemedText>
            <ThemedText themeColor="textSecondary" style={styles.subtitle}>
              We will send you a code to reset your password
            </ThemedText>

            <IconTextInput
              icon="mail-outline"
              placeholder="Your Email Address"
              autoCapitalize="none"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />

            {errorMsg ? (
              <ThemedText style={styles.error}>{errorMsg}</ThemedText>
            ) : null}

            <Pressable
              style={[styles.button, { backgroundColor: theme.primary }]}
              onPress={handleSendCode}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <ThemedText style={styles.buttonText}>
                  Send Verification
                </ThemedText>
              )}
            </Pressable>
          </>
        ) : (
          <>
            <ThemedText style={styles.title} type="title" themeColor="headline">
              Enter Verification Code
            </ThemedText>
            <ThemedText themeColor="textSecondary" style={styles.subtitle}>
              Enter the code sent to {email}
            </ThemedText>

            <IconTextInput
              icon="keypad-outline"
              placeholder="Enter Verification here"
              keyboardType="number-pad"
              value={code}
              onChangeText={setCode}
            />

            {errorMsg ? (
              <ThemedText style={styles.error}>{errorMsg}</ThemedText>
            ) : null}

            <Pressable
              style={[styles.button, { backgroundColor: theme.primary }]}
              onPress={handleVerifyCode}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <ThemedText style={styles.buttonText}>Verify Code</ThemedText>
              )}
            </Pressable>

            <Pressable
              onPress={() => setStep("email")}
              style={styles.bottomLink}
            >
              <ThemedText themeColor="primary" style={styles.bottomLinkText}>
                Entered the wrong email? Go back
              </ThemedText>
            </Pressable>
          </>
        )}
      </ScrollView>

      <NoticeModal
        visible={noticeVisible}
        message="Code verified successfully!"
        onClose={() => {
          setNoticeVisible(false);
          router.push("/new-password");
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
  bottomLink: { marginTop: Spacing.three, alignItems: "center" },
  bottomLinkText: { textAlign: "center", fontSize: 13 },
});
