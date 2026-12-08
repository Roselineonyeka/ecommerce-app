import { useEffect, useState } from "react";
import { Redirect, Stack, useSegments } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AuthProvider, useAuth } from "@/context/authcontext";

const HAS_LAUNCHED_KEY = "@has_launched_before";

SplashScreen.preventAutoHideAsync();

function RootLayoutNav() {
  const { session, loading, authActionInProgress } = useAuth();
  const segments = useSegments();

  const [checkedLaunch, setCheckedLaunch] = useState(false);
  const [defaultAuthRoute, setDefaultAuthRoute] = useState<
    "/login" | "/sign-up"
  >("/login");

  useEffect(() => {
    AsyncStorage.getItem(HAS_LAUNCHED_KEY).then((value) => {
      if (!value) {
        setDefaultAuthRoute("/sign-up");
        AsyncStorage.setItem(HAS_LAUNCHED_KEY, "true");
      }
      setCheckedLaunch(true);
    });
  }, []);

  useEffect(() => {
    if (!loading && checkedLaunch) {
      SplashScreen.hideAsync();
    }
  }, [loading, checkedLaunch]);

  if (loading || !checkedLaunch) return null;

  // Mid sign-up/sign-out sequence: don't act on the transient session change.
  if (authActionInProgress) return <Stack />;

  const inAuthGroup = segments[0] === "(auth)";

  if (!session && !inAuthGroup) {
    return <Redirect href={defaultAuthRoute} />;
  }

  if (session && inAuthGroup) {
    return <Redirect href="/" />;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      {/* <Stack.Screen
        name="all-categories"
        options={{ headerShown: true, title: "All Categories" }}
      />
      <Stack.Screen
        name="category/[id]"
        options={{ headerShown: true, title: "Category" }}
      /> */}

      <Stack.Screen name="all-categories" options={{ headerShown: false }} />
      <Stack.Screen name="category/[id]" options={{ headerShown: false }} />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootLayoutNav />
    </AuthProvider>
  );
}
