"use client";

import { useEffect } from "react";

/**
 * Handles Next.js deployment chunk mismatches (ChunkLoadError).
 * When a new deployment is pushed to Cloudflare Pages while a visitor
 * has an existing session, old chunk hashes 404. This component intercepts
 * that error and automatically reloads the page to grab the latest assets
 * so the user never sees the "This page couldn't load" crash screen.
 */
export default function ChunkRecovery() {
  useEffect(() => {
    const handleChunkError = (event: ErrorEvent | PromiseRejectionEvent) => {
      const error = "reason" in event ? event.reason : event.error;
      const message = String(error?.message || error || "");

      const isChunkError =
        message.includes("Loading chunk") ||
        message.includes("Failed to fetch dynamically imported module") ||
        message.includes("Load failed") ||
        message.includes("ChunkLoadError") ||
        message.includes("error loading dynamically imported module");

      if (isChunkError) {
        if ("preventDefault" in event) {
          event.preventDefault();
        }
        // Guard against infinite loop: allow 1 reload every 10 seconds
        const lastReload = sessionStorage.getItem("chunk_reload_ts");
        const now = Date.now();
        if (!lastReload || now - parseInt(lastReload, 10) > 10000) {
          sessionStorage.setItem("chunk_reload_ts", String(now));
          window.location.reload();
        }
      }
    };

    window.addEventListener("error", handleChunkError);
    window.addEventListener("unhandledrejection", handleChunkError);

    return () => {
      window.removeEventListener("error", handleChunkError);
      window.removeEventListener("unhandledrejection", handleChunkError);
    };
  }, []);

  return null;
}
