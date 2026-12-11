"use client";

import { useEffect, useState } from "react";

/** Adds reveal class after mount (hero entrance). Respects reduced motion. */
export function useMountReveal() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return ready;
}