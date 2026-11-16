"use client";

import { useEffect } from "react";
import { trackClick } from "@/lib/analytics";

/** One click listener for the whole site: see src/lib/analytics.ts for what it sends. */
export function Analytics() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => trackClick(e.target);
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
