"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/providers/auth-provider";
import { BottomNav } from "@/components/layout/bottom-nav";
import { OfflineIndicator } from "@/components/features/offline-indicator";
import { InstallPrompt } from "@/components/features/install-prompt";
import { ROUTES } from "@/constants";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.replace(ROUTES.LOGIN);
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-dvh bg-surface">
        <div className="w-10 h-10 rounded-full bg-brand animate-pulse" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-dvh bg-surface pb-24">
      <OfflineIndicator />
      <main className="max-w-lg mx-auto">{children}</main>
      <InstallPrompt />
      <BottomNav />
    </div>
  );
}
