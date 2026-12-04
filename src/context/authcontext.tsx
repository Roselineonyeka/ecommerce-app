import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { Session, User } from "@supabase/supabase-js";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { supabase } from "@/lib/supabase";

export const REMEMBER_ME_KEY = "@remember_me";

type AuthContextValue = {
  session: Session | null;
  user: User | null;
  loading: boolean;
  authActionInProgress: boolean;
  setAuthActionInProgress: (value: boolean) => void;
};

const AuthContext = createContext<AuthContextValue>({
  session: null,
  user: null,
  loading: true,
  authActionInProgress: false,
  setAuthActionInProgress: () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [authActionInProgress, setAuthActionInProgress] = useState(false);

  useEffect(() => {
    async function init() {
      const {
        data: { session: currentSession },
      } = await supabase.auth.getSession();

      const remember = await AsyncStorage.getItem(REMEMBER_ME_KEY);

      if (currentSession && remember !== "true") {
        await supabase.auth.signOut();
        setSession(null);
      } else {
        setSession(currentSession);
      }

      setLoading(false);
    }

    init();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, newSession) => {
        setSession(newSession);
      },
    );

    return () => authListener.subscription.unsubscribe();
  }, []);

  const value: AuthContextValue = {
    session,
    user: session?.user ?? null,
    loading,
    authActionInProgress,
    setAuthActionInProgress,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
