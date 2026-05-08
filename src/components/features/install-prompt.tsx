"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { XMarkIcon } from "@heroicons/react/24/outline";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

export function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    // Only show once if dismissed
    const hasDismissed = localStorage.getItem("chemwise_install_dismissed") === "true";
    if (hasDismissed) return;

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setShowPrompt(true);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    // Also detect if successfully installed
    window.addEventListener("appinstalled", () => {
      setShowPrompt(false);
      setDeferredPrompt(null);
    });

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
      setDeferredPrompt(null);
      setShowPrompt(false);
    }
  };

  const handleDismiss = () => {
    localStorage.setItem("chemwise_install_dismissed", "true");
    setShowPrompt(false);
  };

  if (!showPrompt) return null;

  return (
    <div className="fixed bottom-20 left-4 right-4 z-40 animate-in slide-in-from-bottom-8 fade-in">
      <Card className="flex flex-col gap-3 p-4 shadow-card">
        <div className="flex items-start justify-between">
          <div className="flex flex-col">
            <h3 className="text-sm font-bold text-black">Add ChemWise to your home screen</h3>
            <p className="text-sm text-outline">For faster access and full offline support.</p>
          </div>
          <button onClick={handleDismiss} className="p-1 -mr-1 -mt-1 text-outline hover:text-black">
            <XMarkIcon className="w-5 h-5" />
          </button>
        </div>
        <Button onClick={handleInstall} variant="primary" className="w-full">
          Install App
        </Button>
      </Card>
    </div>
  );
}
