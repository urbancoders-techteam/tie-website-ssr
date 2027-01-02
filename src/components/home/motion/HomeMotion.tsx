"use client";

import { useEffect } from "react";
import { clamp01, setVar, subscribe } from "./loop";

/**
 * The homepage motion engine. It only writes attributes and CSS custom
 * properties; every visual lives in `src/styles/home-motion.css`, scoped to
 * `.home-xp`, so the page is complete and readable without JavaScript.
 *
 *  [data-reveal]         gets `data-inview` once it scrolls into view
 *  [data-scroll]         gets `--p` (0→1 while it crosses the viewport),
 *                        `--enter` (0→1 as its top rises into view) and
 *                        `--exit` (0→1 as it scrolls off the top)
 *  [data-stick]          gets `--stick` (0→1 while its sticky child is held
 *                        under the site header)
 *  [data-tilt]           gets `--rx`/`--ry` (deg) and `--sx`/`--sy` (%) on hover
 *  [data-magnetic]       gets `--tx`/`--ty` (px), pulled toward the pointer
 *  [data-pointer-scope]  gets `--mx`/`--my` (-1→1) while the pointer moves over it
 *
 * The root also gets `--home-header-h` (height of the sticky site header).
 * All listeners are passive, scroll work runs in the shared frame loop only
 * for elements near the viewport, and everything is removed on unmount.
 */
export default function HomeMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".home-xp");
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean };
      deviceMemory?: number;
    };
    const lite =
      (nav.hardwareConcurrency ?? 8) <= 4 ||
      (nav.deviceMemory ?? 8) <= 4 ||
      Boolean(nav.connection?.saveData);

    const applyMode = () => {
      root.dataset.motion = reduced.matches ? "reduced" : "full";
    };
    applyMode();
    if (lite) root.dataset.lite = "true";

    /* ---------- Header height, for sticky offsets ---------- */
    const header = document.querySelector<HTMLElement>(
      "[data-site-sticky-chrome]",
    );
    let headerH = 0;
    const headerRO = new ResizeObserver(() => {
      headerH = Math.round(header?.getBoundingClientRect().height ?? 0);
      root.style.setProperty("--home-header-h", `${headerH}px`);
    });
    if (header) headerRO.observe(header);

    /* ---------- Reveal on view ---------- */
    const revealIO = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-inview", "");
          revealIO.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.01 },
    );

    /* ---------- Scroll progress (only for elements near the viewport) ---------- */
    const near = new Set<HTMLElement>();
    const rects = new Map<HTMLElement, DOMRect>();
    let vh = window.innerHeight;
    const unsubscribe = subscribe({
      read() {
        vh = window.innerHeight;
        near.forEach((el) => rects.set(el, el.getBoundingClientRect()));
      },
      write() {
        rects.forEach((rect, el) => {
          if (el.hasAttribute("data-scroll")) {
            setVar(el, "--p", clamp01((vh - rect.top) / (vh + rect.height)).toFixed(4));
            setVar(el, "--enter", clamp01((vh - rect.top) / (vh * 0.7)).toFixed(4));
            setVar(el, "--exit", clamp01(-rect.top / Math.max(rect.height, 1)).toFixed(4));
          }
          if (el.hasAttribute("data-stick")) {
            // Sticky children are held below the site header.
            setVar(
              el,
              "--stick",
              clamp01(
                (headerH - rect.top) / Math.max(1, rect.height - (vh - headerH)),
              ).toFixed(4),
            );
          }
        });
        rects.clear();
      },
    });
    const scrollIO = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) near.add(el);
          else {
            // Settle on the end state it left toward, so nothing is stranded mid-way.
            near.delete(el);
            const above = entry.boundingClientRect.top < 0;
            if (el.hasAttribute("data-scroll")) {
              setVar(el, "--p", above ? "1" : "0");
              setVar(el, "--enter", above ? "1" : "0");
              setVar(el, "--exit", above ? "1" : "0");
            }
            if (el.hasAttribute("data-stick")) setVar(el, "--stick", above ? "1" : "0");
          }
        }
      },
      { rootMargin: "30% 0px" },
    );

    /* ---------- Watch the page, including content that loads later ---------- */
    const seenReveal = new WeakSet<Element>();
    const seenScroll = new WeakSet<Element>();
    const scopes = new Set<HTMLElement>();
    let first = true;
    const scan = () => {
      const fresh: HTMLElement[] = [];
      root
        .querySelectorAll<HTMLElement>("[data-reveal]:not([data-inview])")
        .forEach((el) => {
          if (seenReveal.has(el)) return;
          seenReveal.add(el);
          fresh.push(el);
        });
      // On first paint, whatever is already on screen simply shows (no flash).
      if (first) {
        fresh.forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.top < vh * 0.88 && rect.bottom > 0) el.setAttribute("data-inview", "");
          else revealIO.observe(el);
        });
        first = false;
      } else fresh.forEach((el) => revealIO.observe(el));

      root.querySelectorAll<HTMLElement>("[data-scroll], [data-stick]").forEach((el) => {
        if (seenScroll.has(el)) return;
        seenScroll.add(el);
        scrollIO.observe(el);
      });
      scopes.clear();
      root
        .querySelectorAll<HTMLElement>("[data-pointer-scope]")
        .forEach((el) => scopes.add(el));
    };
    scan();
    root.classList.add("is-ready");

    let scanFrame = 0;
    const mutations = new MutationObserver(() => {
      if (!scanFrame)
        scanFrame = requestAnimationFrame(() => {
          scanFrame = 0;
          scan();
        });
    });
    mutations.observe(root, { childList: true, subtree: true });

    /* ---------- Pointer: tilt, light, magnetism, parallax scopes ---------- */
    let tiltEl: HTMLElement | null = null;
    let magnetEl: HTMLElement | null = null;
    let pointerFrame = 0;
    let lastEvent: PointerEvent | null = null;

    const release = (el: HTMLElement | null, kind: "tilt" | "magnet") => {
      if (!el) return;
      if (kind === "tilt") {
        el.removeAttribute("data-hover");
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      } else {
        el.removeAttribute("data-pull");
        el.style.setProperty("--tx", "0px");
        el.style.setProperty("--ty", "0px");
      }
    };

    const onPointerFrame = () => {
      pointerFrame = 0;
      const event = lastEvent;
      if (!event) return;
      const target = event.target as Element | null;

      const tilt = target?.closest<HTMLElement>("[data-tilt]") ?? null;
      if (tilt !== tiltEl) {
        release(tiltEl, "tilt");
        tiltEl = tilt;
      }
      const magnet = target?.closest<HTMLElement>("[data-magnetic]") ?? null;
      if (magnet !== magnetEl) {
        release(magnetEl, "magnet");
        magnetEl = magnet;
      }

      // Read everything first, then write.
      const tiltRect = tilt?.getBoundingClientRect();
      const magnetRect = magnet?.getBoundingClientRect();
      const scopeRects: [HTMLElement, DOMRect][] = [];
      scopes.forEach((scope) => scopeRects.push([scope, scope.getBoundingClientRect()]));

      if (tilt && tiltRect) {
        const x = (event.clientX - tiltRect.left) / tiltRect.width;
        const y = (event.clientY - tiltRect.top) / tiltRect.height;
        const strength = Number(tilt.dataset.tilt) || 7;
        tilt.setAttribute("data-hover", "");
        tilt.style.setProperty("--ry", `${((x - 0.5) * strength).toFixed(2)}deg`);
        tilt.style.setProperty("--rx", `${((0.5 - y) * strength).toFixed(2)}deg`);
        tilt.style.setProperty("--sx", `${(x * 100).toFixed(1)}%`);
        tilt.style.setProperty("--sy", `${(y * 100).toFixed(1)}%`);
      }
      if (magnet && magnetRect) {
        const dx = event.clientX - (magnetRect.left + magnetRect.width / 2);
        const dy = event.clientY - (magnetRect.top + magnetRect.height / 2);
        const pull = Number(magnet.dataset.magnetic) || 0.25;
        magnet.setAttribute("data-pull", "");
        magnet.style.setProperty("--tx", `${(dx * pull).toFixed(1)}px`);
        magnet.style.setProperty("--ty", `${(dy * pull * 1.25).toFixed(1)}px`);
      }
      for (const [scope, rect] of scopeRects) {
        if (rect.bottom < 0 || rect.top > window.innerHeight) continue;
        const mx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        const my = ((event.clientY - rect.top) / rect.height) * 2 - 1;
        setVar(scope, "--mx", Math.max(-1, Math.min(1, mx)).toFixed(3));
        setVar(scope, "--my", Math.max(-1, Math.min(1, my)).toFixed(3));
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      lastEvent = event;
      if (!pointerFrame) pointerFrame = requestAnimationFrame(onPointerFrame);
    };
    const onPointerLeave = () => {
      release(tiltEl, "tilt");
      release(magnetEl, "magnet");
      tiltEl = magnetEl = null;
    };

    const bindPointer = () => {
      root.removeEventListener("pointermove", onPointerMove);
      if (finePointer.matches && !reduced.matches)
        root.addEventListener("pointermove", onPointerMove, { passive: true });
    };
    bindPointer();
    root.addEventListener("pointerleave", onPointerLeave);

    const onMotionChange = () => {
      applyMode();
      bindPointer();
    };
    reduced.addEventListener("change", onMotionChange);
    finePointer.addEventListener("change", bindPointer);

    return () => {
      unsubscribe();
      revealIO.disconnect();
      scrollIO.disconnect();
      mutations.disconnect();
      headerRO.disconnect();
      cancelAnimationFrame(scanFrame);
      cancelAnimationFrame(pointerFrame);
      root.removeEventListener("pointermove", onPointerMove);
      root.removeEventListener("pointerleave", onPointerLeave);
      reduced.removeEventListener("change", onMotionChange);
      finePointer.removeEventListener("change", bindPointer);
      root.classList.remove("is-ready");
    };
  }, []);

  return null;
}
