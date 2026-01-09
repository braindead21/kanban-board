"use client";

// Lifecycle note:
// We attach listeners to the browser's `online` and `offline` events and
// propagate status to global state. Cleanup removes listeners to avoid leaks.
// This hook centralizes the logic so it's initialized once at app/page mount.

import { useEffect } from "react";
import { useBoardStore } from "@/store/board";

export function useNetworkStatus() {
  const setOnline = useBoardStore((s) => s.setOnline);

  useEffect(() => {
    const update = () => setOnline(navigator.onLine);

    // Initialize immediately to current status
    update();

    window.addEventListener("online", update);
    window.addEventListener("offline", update);

    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, [setOnline]);
}
