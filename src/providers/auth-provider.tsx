"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  signIn: () => Promise<void>;
  guestSignIn: () => void;
  logOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();
  const router = useRouter();

  useEffect(() => {
    // Check for mock guest session first
    const isGuest = typeof window !== "undefined" && localStorage.getItem("chemwise_guest_mode") === "true";
    
    if (isGuest) {
      setUser({
        id: "mock-guest-123",
        email: "guest@learnfast.com",
        user_metadata: {
          full_name: "Guest Explorer",
          avatar_url: null,
        },
      } as unknown as User);
      setLoading(false);
      return;
    }

    // Check active session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [supabase.auth]);

  const signIn = useCallback(async () => {
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${origin}/dashboard`,
      },
    });
  }, [supabase.auth]);

  const guestSignIn = useCallback(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("chemwise_guest_mode", "true");
    }
    setUser({
      id: "mock-guest-123",
      email: "guest@learnfast.com",
      user_metadata: {
        full_name: "Guest Explorer",
        avatar_url: null,
      },
    } as unknown as User);
    setLoading(false);
    router.push("/dashboard");
  }, [router]);

  const logOut = useCallback(async () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("chemwise_guest_mode");
    }
    setUser(null);
    await supabase.auth.signOut();
    router.push("/login");
  }, [supabase.auth, router]);

  return (
    <AuthContext.Provider value={{ user, loading, signIn, guestSignIn, logOut }}>
      {children}
    </AuthContext.Provider>
  );
}

/**
 * Hook to access auth state and actions.
 * Must be used within an AuthProvider.
 */
export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

