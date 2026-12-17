"use client";

import { useEffect, useRef, useState } from "react";
import { useKeepActiveTabVisible } from "@/hooks/useKeepActiveTabVisible";
import { useStickyChromeOffset } from "@/hooks/useStickyChromeOffset";

export const SECTION_NAV_HEIGHT = 45;

/** Land on the section, not a heading inside it, so the eyebrow stays visible. */
function scrollAnchor(id: string) {
  const node = document.getElementById(id);
  if (!node) return null;
  return node.closest("section") ?? node;
}

type SectionNavProps = {
  label: string;
  items: readonly { id: string; label: string }[];
  headerFallbackPx?: number;
  activeId?: string;
  onNavigate?: (id: string) => void;
  historyMode?: "replace" | "push" | "none";
};

export default function SectionNav({
  label,
  items,
  activeId,
  onNavigate,
  headerFallbackPx,
  historyMode = "replace",
}: SectionNavProps) {
  const top = useStickyChromeOffset(headerFallbackPx);
  const nav = useRef<HTMLElement>(null);
  const [visibleId, setVisibleId] = useState(items[0]?.id);
  const active = activeId ?? visibleId;
  useKeepActiveTabVisible(nav, active ?? null);

  useEffect(() => {
    if (activeId !== undefined) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const threshold = top + SECTION_NAV_HEIGHT + 24;
      let current = items[0]?.id;
      for (const { id } of items) {
        const target = scrollAnchor(id);
        if (target && target.getBoundingClientRect().top <= threshold)
          current = id;
      }
      setVisibleId(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [activeId, items, top]);

  return (
    <nav
      ref={nav}
      aria-label={label}
      style={{ top, height: SECTION_NAV_HEIGHT }}
      className="sticky z-50 border-b border-[#1c555d] bg-[#102c3b] shadow-[0_5px_16px_rgba(15,39,68,0.14)]"
    >
      <div className="mx-auto flex h-full max-w-7xl items-stretch overflow-x-auto px-4 [scrollbar-width:none] sm:px-6 [&::-webkit-scrollbar]:hidden">
        {items.map(({ id, label: text }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={active === id ? "location" : undefined}
            onClick={(event) => {
              if (
                event.ctrlKey ||
                event.metaKey ||
                event.shiftKey ||
                event.altKey
              )
                return;
              const target = scrollAnchor(id);
              if (!target) return;
              event.preventDefault();
              if (onNavigate) {
                onNavigate(id);
                return;
              }
              if (historyMode === "replace")
                window.history.replaceState(null, "", `#${id}`);
              if (historyMode === "push" && window.location.hash !== `#${id}`)
                window.history.pushState(null, "", `#${id}`);
              window.scrollTo({
                top:
                  target.getBoundingClientRect().top +
                  window.scrollY -
                  top -
                  SECTION_NAV_HEIGHT,
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                  .matches
                  ? "auto"
                  : "smooth",
              });
              setVisibleId(id);
            }}
            className="group relative flex shrink-0 items-center whitespace-nowrap px-4 py-2 text-sm font-semibold text-slate-200 before:absolute before:inset-y-2 before:left-0 before:w-px before:bg-white/20 first:before:hidden hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#73e4df] aria-[current=location]:text-white sm:px-5 sm:text-base"
          >
            {text}
            <span
              aria-hidden
              className="absolute inset-x-4 bottom-0 h-[3px] rounded-t-full bg-[#57d8ce] opacity-0 group-hover:opacity-50 group-aria-[current=location]:opacity-100"
            />
          </a>
        ))}
      </div>
    </nav>
  );
}
