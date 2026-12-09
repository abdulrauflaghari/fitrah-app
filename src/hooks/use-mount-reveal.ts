"use client";

import { useEffect, useState } from "react";

/** Adds reveal class after mount (hero entrance). Respects reduced motion. */
export function useMountReveal() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReady(true);
      return;
    }
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return ready;
}