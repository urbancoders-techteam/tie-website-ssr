"use client";

import { useEffect, type RefObject } from "react";

/** Keep the active tab in view without changing the page's vertical scroll. */
export function useKeepActiveTabVisible(
  navRef: RefObject<HTMLElement | null>,
  active: string | number | null,
) {
  useEffect(() => {
    const reveal = () => {
      const tab = navRef.current?.querySelector<HTMLElement>('[aria-current="location"]');
      const scroller = tab?.parentElement;
      if (!tab || !scroller || scroller.scrollWidth <= scroller.clientWidth) return;

      const tabRect = tab.getBoundingClientRect();
      const containerRect = scroller.getBoundingClientRect();
      const padding = 16;
      const leftEdge = containerRect.left + padding;
      const rightEdge = containerRect.right - padding;
      const delta = tabRect.left < leftEdge
        ? tabRect.left - leftEdge
        : tabRect.right > rightEdge
          ? tabRect.right - rightEdge
          : 0;
      if (delta) {
        scroller.scrollBy({
          left: delta,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        });
      }
    };
    reveal();
    window.addEventListener("resize", reveal);
    return () => window.removeEventListener("resize", reveal);
  }, [active, navRef]);
}
