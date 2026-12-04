import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

/**
 * The server can't know the visitor's "reduce motion" setting. Report false until the first
 * render has happened, so the page the server sent and the first client render always match.
 */
export function useReducedMotionSafe() {
  const prefersReduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && !!prefersReduced;
}
