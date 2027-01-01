"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import type Lenis from "lenis";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
}

export { gsap, ScrollTrigger, SplitText, useGSAP };

/** Media conditions. Reduced motion matches neither, so no scene animation is built for it. */
export const MQ = {
  motion: "(prefers-reduced-motion: no-preference)",
  wide: "(prefers-reduced-motion: no-preference) and (min-width: 1024px)",
  narrow: "(prefers-reduced-motion: no-preference) and (max-width: 1023.98px)",
} as const;

/** Height of the site's sticky header; pinned scenes start just below it. */
export function headerH(): number {
  const el = document.querySelector<HTMLElement>("[data-site-sticky-chrome]");
  return el ? Math.round(el.getBoundingClientRect().height) : 0;
}

let liteCache: boolean | null = null;
/** Low-power devices get fewer globe dots, no smooth wheel and no 3D ring. */
export function isLite(): boolean {
  if (liteCache !== null) return liteCache;
  const n = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  liteCache =
    (n.hardwareConcurrency ?? 8) < 4 ||
    (n.deviceMemory ?? 8) < 4 ||
    Boolean(n.connection?.saveData);
  return liteCache;
}

let refreshTimer = 0;
/** Debounced, ordered refresh after content or layout changes. */
export function requestRefresh() {
  if (typeof window === "undefined") return;
  window.clearTimeout(refreshTimer);
  refreshTimer = window.setTimeout(() => {
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
  }, 140);
}

let lenis: Lenis | null = null;
export const setLenis = (value: Lenis | null) => {
  lenis = value;
};
export const getLenis = () => lenis;

export function scrollToY(y: number, smooth = true) {
  const top = Math.max(0, Math.round(y));
  if (lenis) {
    lenis.scrollTo(top, smooth ? { duration: 1.1 } : { immediate: true, force: true });
  } else {
    window.scrollTo({ top, behavior: smooth ? "smooth" : "instant" });
  }
}

export function scrollToProgress(st: ScrollTrigger, progress: number, smooth = true) {
  const p = Math.min(1, Math.max(0, progress));
  scrollToY(st.start + (st.end - st.start) * p, smooth);
}

/**
 * Pinned scenes register here. When keyboard focus lands inside one, the stage
 * scrolls to the moment where the focused element is on screen.
 */
type FocusResolver = (target: Element) => number | null;
const pinned = new Map<HTMLElement, { st: ScrollTrigger; resolve?: FocusResolver }>();

export function registerPinned(el: HTMLElement, st: ScrollTrigger, resolve?: FocusResolver) {
  pinned.set(el, { st, resolve });
  return () => {
    if (pinned.get(el)?.st === st) pinned.delete(el);
  };
}

export function revealFocus(target: Element) {
  for (const [el, entry] of pinned) {
    if (!el.contains(target)) continue;
    const p = entry.resolve?.(target) ?? 1;
    if (p === null) return;
    const current = entry.st.progress;
    if (Math.abs(current - p) > 0.02) scrollToProgress(entry.st, p, false);
    return;
  }
}

export type SceneContext = {
  wide: boolean;
  narrow: boolean;
  lite: boolean;
  root: HTMLElement;
  /** Pass to every pinned ScrollTrigger so out-of-order creation still lays out in page order. */
  priority: number;
};

/**
 * Builds a scene's animation inside gsap.matchMedia so it is rebuilt when the
 * layout changes and never built at all for reduced motion.
 */
export function useScene(
  ref: RefObject<HTMLElement | null>,
  order: number,
  build: (ctx: SceneContext) => void | (() => void),
  dependencies: unknown[] = [],
  /** Rebuild when a desktop window's height changes a lot, so pinIfFits is asked again. */
  refit = false,
) {
  const buildRef = useRef(build);
  buildRef.current = build;
  const [fitKey, setFitKey] = useState(0);

  useEffect(() => {
    if (!refit) return;
    let lastH = window.innerHeight;
    let timer = 0;
    const onResize = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (window.innerWidth < 1024 || Math.abs(window.innerHeight - lastH) < 40) return;
        lastH = window.innerHeight;
        setFitKey((k) => k + 1);
      }, 250);
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      window.clearTimeout(timer);
    };
  }, [refit]);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      mm.add({ wide: MQ.wide, narrow: MQ.narrow }, (context) => {
        const { wide, narrow } = context.conditions as { wide: boolean; narrow: boolean };
        return buildRef.current({ wide, narrow, lite: isLite(), root, priority: 100 - order });
      });
      requestRefresh();
      return () => mm.revert();
    },
    { scope: ref, dependencies: [...dependencies, fitKey], revertOnUpdate: true },
  );
}

/**
 * Pin only when the scene's content fits the stage under the header.
 * Sets data-pin (CSS then fixes the height to the stage), checks for overflow,
 * and returns a cleanup, or null (attribute removed) when it does not fit.
 */
export function pinIfFits(root: HTMLElement): (() => void) | null {
  root.dataset.pin = "1";
  // With the stage height applied, anything that still overflows means the scene does not fit.
  if (root.scrollHeight > root.clientHeight + 2) {
    delete root.dataset.pin;
    return null;
  }
  return () => {
    delete root.dataset.pin;
  };
}

/** Pin start just below the sticky header. */
export const pinStart = () => `top ${headerH()}px`;

export const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/**
 * Section heading entrance shared by every scene: title lines rise out of
 * masks, eyebrow and intro fade up. Pass ScrollTrigger vars to play on scroll,
 * or nest the returned timeline in a pinned timeline.
 */
export function headReveal(scope: Element | null | undefined, vars: gsap.TimelineVars = {}) {
  const tl = gsap.timeline(vars);
  if (!scope) return tl;
  scope.querySelectorAll<HTMLElement>("[data-title]").forEach((title) => {
    // Titles with inline markup (a highlighted phrase) rise as one block: line
    // splitting would move their line breaks.
    if (title.children.length > 0) {
      tl.from(title, { y: 48, opacity: 0, duration: 1, ease: "expo.out" }, 0);
      return;
    }
    // autoSplit re-measures after web fonts load and on width changes, keeping the browser's line breaks.
    SplitText.create(title, {
      type: "lines",
      mask: "lines",
      linesClass: "ody-line",
      autoSplit: true,
      onSplit: (self) => {
        // Return the tween itself (not the timeline) so a re-split replaces only this piece.
        const tween = gsap.from(self.lines, { yPercent: 110, duration: 1, stagger: 0.09, ease: "expo.out" });
        tl.add(tween, 0);
        return tween;
      },
    });
  });
  const items = scope.querySelectorAll<HTMLElement>("[data-reveal]");
  if (items.length) tl.from(items, { y: 22, opacity: 0, duration: 0.9, stagger: 0.08, ease: "power3.out" }, 0.12);
  return tl;
}

/** ScrollTrigger vars for a one-shot entrance that rewinds when scrolled back above. */
export const enterAt = (trigger: Element | null | undefined, start = "top 80%") =>
  ({ trigger: trigger ?? undefined, start, toggleActions: "play none none reverse" }) as ScrollTrigger.Vars;
