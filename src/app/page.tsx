"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/providers/auth-provider";
import { ROUTES } from "@/constants";

/**
 * Root page — redirects authenticated users to dashboard, others to login.
 */
export default function HomePage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      router.replace(user ? ROUTES.DASHBOARD : ROUTES.LOGIN);
    }
  }, [user, loading, router]);

  return (
    <main className="flex items-center justify-center min-h-dvh bg-surface">
      <div className="flex flex-col items-center gap-4 animate-pulse">
        <div className="w-16 h-16 rounded-full bg-brand" />
        <p className="text-sm text-outline">Loading ChemWise...</p>
      </div>
    </main>
  );
}
