"use client";

import { useEffect, useState } from "react";
import { WifiIcon } from "@heroicons/react/24/outline";

export function OfflineIndicator() {
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    function handleOnline() {
      setIsOffline(false);
    }
    function handleOffline() {
      setIsOffline(true);
    }

    // Set initial state
    setIsOffline(!navigator.onLine);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  if (!isOffline) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-black text-white px-md py-2 flex items-center justify-center gap-2 animate-in slide-in-from-top-full">
      <WifiIcon className="w-4 h-4 text-outline-variant" />
      <span className="text-caps">You are offline. Features may be limited.</span>
    </div>
  );
}
