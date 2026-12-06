"use client";

import { useEffect } from "react";

/* Boots the landing scripts on the static markup: configuration (URLs), shared
   state and links, then the page itself. React never re-renders that markup, so
   the scripts own it after hydration. Global listeners are released on unmount. */
export default function SiteScripts() {
  useEffect(() => {
    const ac = new AbortController();
    (async () => {
      await import("@/site/config");
      await import("@/site/shared");
      const { boot } = await import("@/site/main");
      if (!ac.signal.aborted) boot(ac.signal);
    })();
    return () => ac.abort();
  }, []);
  return null;
}
