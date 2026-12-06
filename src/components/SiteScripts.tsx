"use client";

import { useEffect } from "react";

/* Boots the landing scripts on the static markup (main.js imports shared.js,
   which imports the URL config, so they always run in that order). React never
   re-renders that markup, so the scripts own it after hydration.
   On unmount the abort releases every listener, observer and timer boot()
   started; a mount that is torn down before the import resolves never boots. */
export default function SiteScripts() {
  useEffect(() => {
    const ac = new AbortController();
    import("@/site/main").then(({ boot }) => {
      if (!ac.signal.aborted) boot(ac.signal);
    });
    return () => ac.abort();
  }, []);
  return null;
}
