"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent, type PointerEvent, type RefObject } from "react";
import { MQ } from "./motion";

const pad2 = (v: number) => String(v).padStart(2, "0");

/**
 * Horizontal shelf shared by the Events and Blogs scenes: tracks which items
 * are fully in view, pages by whole items, drives the progress thumb and lets
 * a mouse drag the row (it glides on after release, then settles on an item).
 * Items are the shelf element's direct children.
 */
export function useShelf(count: number) {
  const shelfRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLSpanElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const vel = useRef({ v: 0, t: 0, x: 0 });
  const glideRaf = useRef(0);
  const [range, setRange] = useState<[number, number]>([0, 0]);

  const stopGlide = () => cancelAnimationFrame(glideRaf.current);

  /** Smoothly line the nearest item up with the shelf's content edge. */
  const settle = useCallback(() => {
    const shelf = shelfRef.current;
    if (!shelf) return;
    const edge = parseFloat(getComputedStyle(shelf).paddingLeft) || 0;
    const max = shelf.scrollWidth - shelf.clientWidth;
    if (shelf.scrollLeft <= 1 || shelf.scrollLeft >= max - 1) return;
    let best = shelf.scrollLeft;
    let gap = Infinity;
    for (const el of Array.from(shelf.children) as HTMLElement[]) {
      const left = el.offsetLeft - edge;
      if (Math.abs(left - shelf.scrollLeft) < gap) {
        gap = Math.abs(left - shelf.scrollLeft);
        best = left;
      }
    }
    shelf.scrollTo({ left: Math.min(max, Math.max(0, best)), behavior: "smooth" });
  }, []);

  /** Keep the row moving after a fling, slowing like a puck on ice. v is in px per ms. */
  const glide = useCallback(
    (v: number) => {
      const shelf = shelfRef.current;
      if (!shelf) return;
      if (!window.matchMedia(MQ.motion).matches) return;
      let last = performance.now();
      const step = (now: number) => {
        const dt = Math.min(32, now - last);
        last = now;
        const max = shelf.scrollWidth - shelf.clientWidth;
        shelf.scrollLeft = Math.min(max, Math.max(0, shelf.scrollLeft + v * dt));
        v *= Math.pow(0.93, dt / 16);
        const atEdge = shelf.scrollLeft <= 0 || shelf.scrollLeft >= max;
        if (Math.abs(v) > 0.04 && !atEdge) glideRaf.current = requestAnimationFrame(step);
        else settle();
      };
      glideRaf.current = requestAnimationFrame(step);
    },
    [settle],
  );

  const measure = useCallback(() => {
    const shelf = shelfRef.current;
    if (!shelf) return;
    const items = Array.from(shelf.children) as HTMLElement[];
    const edge = parseFloat(getComputedStyle(shelf).paddingLeft) || 0;
    const start = shelf.scrollLeft + edge - 4;
    const end = shelf.scrollLeft + shelf.clientWidth - edge + 4;
    let first = -1;
    let last = -1;
    items.forEach((el, i) => {
      if (el.offsetLeft >= start && el.offsetLeft + el.offsetWidth <= end) {
        if (first < 0) first = i;
        last = i;
      }
    });
    if (first < 0) {
      // Nothing fully visible (very narrow screens): use the item nearest the start.
      const near = items.findIndex((el) => el.offsetLeft + el.offsetWidth / 2 >= start);
      first = last = Math.max(0, near);
    }
    setRange((r) => (r[0] === first && r[1] === last ? r : [first, last]));

    const thumb = thumbRef.current;
    if (thumb) {
      const frac = Math.min(1, shelf.clientWidth / Math.max(1, shelf.scrollWidth));
      const max = shelf.scrollWidth - shelf.clientWidth;
      const p = max > 0 ? shelf.scrollLeft / max : 0;
      thumb.style.width = `${frac * 100}%`;
      thumb.style.left = `${p * (1 - frac) * 100}%`;
    }
  }, []);

  useEffect(() => {
    const shelf = shelfRef.current;
    if (!shelf) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };
    measure();
    const onWheel = () => cancelAnimationFrame(glideRaf.current);
    shelf.addEventListener("scroll", onScroll, { passive: true });
    shelf.addEventListener("wheel", onWheel, { passive: true });
    const ro = new ResizeObserver(onScroll);
    ro.observe(shelf);
    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(glideRaf.current);
      shelf.removeEventListener("scroll", onScroll);
      shelf.removeEventListener("wheel", onWheel);
      ro.disconnect();
    };
  }, [measure, count]);

  const page = (dir: 1 | -1) => {
    const shelf = shelfRef.current;
    if (!shelf) return;
    const items = shelf.children;
    const per = Math.max(1, range[1] - range[0] + 1);
    const target = Math.min(count - 1, Math.max(0, dir > 0 ? range[1] + 1 : range[0] - per));
    const item = items[target] as HTMLElement | undefined;
    if (!item) return;
    const edge = parseFloat(getComputedStyle(shelf).paddingLeft) || 0;
    stopGlide();
    shelf.scrollTo({ left: item.offsetLeft - edge, behavior: window.matchMedia(MQ.motion).matches ? "smooth" : "auto" });
  };

  const endDrag = () => {
    const d = drag.current;
    if (d?.moved) {
      // A stale velocity (pointer held still before release) should not fling.
      const idle = performance.now() - vel.current.t > 90;
      glide(idle ? 0 : -vel.current.v);
    }
    window.setTimeout(() => (drag.current = null), 0);
  };

  const dragProps = {
    "data-cursor": "drag",
    onPointerDown: (e: PointerEvent<HTMLDivElement>) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      stopGlide();
      drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft, moved: false };
      vel.current = { v: 0, t: performance.now(), x: e.clientX };
    },
    onPointerMove: (e: PointerEvent<HTMLDivElement>) => {
      const d = drag.current;
      if (!d) return;
      const dx = e.clientX - d.x;
      if (Math.abs(dx) > 6) d.moved = true;
      if (!d.moved) return;
      e.currentTarget.scrollLeft = d.left - dx;
      const now = performance.now();
      const dt = now - vel.current.t;
      if (dt > 0) {
        const v = (e.clientX - vel.current.x) / dt;
        vel.current = { v: 0.8 * v + 0.2 * vel.current.v, t: now, x: e.clientX };
      }
    },
    onPointerUp: endDrag,
    onPointerLeave: () => {
      if (drag.current) endDrag();
    },
    onClickCapture: (e: MouseEvent<HTMLDivElement>) => {
      if (drag.current?.moved) {
        e.preventDefault();
        e.stopPropagation();
      }
    },
  };

  return { shelfRef, thumbRef, range, page, dragProps, atStart: range[0] <= 0, atEnd: range[1] >= count - 1 };
}

export function ShelfButtons({ page, atStart, atEnd, label }: { page: (dir: 1 | -1) => void; atStart: boolean; atEnd: boolean; label: string }) {
  return (
    <>
      <button type="button" aria-label={`Previous ${label}`} aria-disabled={atStart} onClick={() => page(-1)} className="ody-round-btn ody-shelf-btn">
        ‹
      </button>
      <button type="button" aria-label={`Next ${label}`} aria-disabled={atEnd} onClick={() => page(1)} className="ody-round-btn ody-shelf-btn">
        ›
      </button>
    </>
  );
}

/** "01 — 03 / 15" plus a thumb that follows the shelf's scroll. */
export function ShelfProgress({ range, count, thumbRef, className = "" }: { range: [number, number]; count: number; thumbRef: RefObject<HTMLSpanElement | null>; className?: string }) {
  return (
    <div data-progress aria-hidden className={`flex items-center gap-5 ${className}`}>
      <span className="shrink-0 font-mono text-[0.8rem] font-extrabold tracking-[0.14em] text-[#0a0f16]">
        {pad2(range[0] + 1)}
        {range[1] > range[0] ? ` — ${pad2(range[1] + 1)}` : ""}
        <span className="text-[#0a0f16]/40"> / {pad2(count)}</span>
      </span>
      <span className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-[#0a0f16]/[0.08]">
        <span ref={thumbRef} className="ody-shelf-thumb absolute inset-y-0 left-0 w-1/4 rounded-full" />
      </span>
    </div>
  );
}
