"use client";

import { useEffect, useState, useSyncExternalStore, type RefObject } from "react";

function mediaStore(query: string) {
  return {
    subscribe(onChange: () => void) {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    get: () => window.matchMedia(query).matches,
  };
}

const reducedStore = mediaStore("(prefers-reduced-motion: reduce)");
const fineStore = mediaStore("(hover: hover) and (pointer: fine)");

/** True when the visitor asked for less motion. False during SSR. */
export function useReducedMotion() {
  return useSyncExternalStore(reducedStore.subscribe, reducedStore.get, () => false);
}

/** True for a mouse or trackpad (hover-capable, precise pointer). */
export function useFinePointer() {
  return useSyncExternalStore(fineStore.subscribe, fineStore.get, () => false);
}

/**
 * Whether the element is on screen. Changes only when it enters or leaves,
 * so it is safe to keep in React state (use it to pause timers off screen).
 */
export function useInView<T extends Element>(
  ref: RefObject<T | null>,
  rootMargin = "0px",
) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);
  return inView;
}

/** True while the document is visible (pauses autoplay in background tabs). */
export function usePageVisible() {
  return useSyncExternalStore(
    (onChange) => {
      document.addEventListener("visibilitychange", onChange);
      return () => document.removeEventListener("visibilitychange", onChange);
    },
    () => !document.hidden,
    () => true,
  );
}
