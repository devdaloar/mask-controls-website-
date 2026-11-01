"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // When a global error occurs (usually deployment chunk mismatch), auto-reload
    const lastReload = typeof window !== "undefined" ? sessionStorage.getItem("global_error_reload") : null;
    const now = Date.now();
    if (!lastReload || now - parseInt(lastReload, 10) > 10000) {
      if (typeof window !== "undefined") {
        sessionStorage.setItem("global_error_reload", String(now));
        window.location.reload();
      }
    }
  }, [error]);

  return (
    <html lang="en">
      <body className="bg-[#070D16] text-slate-100 min-h-screen flex items-center justify-center p-4 font-sans">
        <div className="text-center max-w-md bg-[#0B1320] border border-slate-800 p-8 rounded-2xl shadow-2xl">
          <h2 className="text-xl font-bold text-white mb-2">Updating to latest version...</h2>
          <p className="text-slate-400 mb-6 text-sm">A new version was deployed. Refreshing automatically.</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-2.5 bg-[#6DA7BF] hover:bg-[#5b95ac] text-white rounded-xl text-sm font-semibold transition-all shadow-md"
          >
            Reload Now
          </button>
        </div>
      </body>
    </html>
  );
}
