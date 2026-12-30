"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useSyncExternalStore, type RefObject } from "react";

function subscribe(onChange: () => void) {
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
}
const getSnapshot = () => document.visibilityState === "visible";
const getServerSnapshot = () => false;

export function useAnimationActive(ref: RefObject<Element | null>, enabled = true) {
  const inView = useInView(ref);
  const visible = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const reducedMotion = useReducedMotion();
  return enabled && inView && visible && !reducedMotion;
}
