"use client";

import { useEffect } from "react";

/**
 * One small motion engine for the homepage. It only writes attributes and CSS
 * custom properties; every visual lives in `src/styles/home-motion.css`, scoped
 * to `.home-xp`, so the page stays fully readable without JavaScript.
 *
 *  [data-reveal]         gets `data-inview` once it scrolls into view
 *  [data-scroll]         gets `--p` (0→1 while crossing the viewport),
 *                        `--enter` (0→1 as its top rises into view) and
 *                        `--exit` (0→1 as it scrolls off the top)
 *  [data-tilt]           gets `--rx`/`--ry` (deg) and `--sx`/`--sy` (%) on hover
 *  [data-magnetic]       gets `--tx`/`--ty` (px), pulled toward the pointer
 *  [data-pointer-scope]  gets `--mx`/`--my` (-1→1) while the pointer moves over it
 */
const MAGNETIC =
  '[data-magnetic], [data-reveal="cta"] a, [data-reveal="cta"] button';

const clamp = (value: number) => (value < 0 ? 0 : value > 1 ? 1 : value);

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
    root.classList.add("is-ready");

    /* ---------- Reveal on view ---------- */
    // An element whose hidden state clips itself away (clip-path) never
    // counts as visible, so its parent is watched on its behalf.
    const proxies = new WeakMap<Element, Element>();
    const revealIO = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (proxies.get(entry.target) ?? entry.target).setAttribute(
            "data-inview",
            "",
          );
          revealIO.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.08 },
    );

    /* ---------- Scroll progress ---------- */
    const active = new Set<HTMLElement>();
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      // On the cinema stage, scenes get these values from the film instead.
      const cinema = root.hasAttribute("data-cinema");
      active.forEach((el) => {
        if (cinema && el.closest("[data-scene]")) return;
        const rect = el.getBoundingClientRect();
        el.style.setProperty(
          "--p",
          clamp((vh - rect.top) / (vh + rect.height)).toFixed(4),
        );
        el.style.setProperty(
          "--enter",
          clamp((vh - rect.top) / (vh * 0.65)).toFixed(4),
        );
        el.style.setProperty(
          "--exit",
          clamp(-rect.top / Math.max(rect.height, 1)).toFixed(4),
        );
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const scrollIO = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) active.add(el);
          else active.delete(el);
        }
        schedule();
      },
      { rootMargin: "25% 0px" },
    );

    /* ---------- Watch the page, including content that loads later ---------- */
    const seenReveal = new WeakSet<Element>();
    const seenScroll = new WeakSet<Element>();
    const scan = () => {
      root
        .querySelectorAll<HTMLElement>("[data-reveal]:not([data-inview])")
        .forEach((el) => {
          if (seenReveal.has(el)) return;
          seenReveal.add(el);
          const parent = el.parentElement;
          if (el.dataset.reveal === "frame" && parent) {
            proxies.set(parent, el);
            revealIO.observe(parent);
          } else revealIO.observe(el);
        });
      if (reduced.matches) return;
      root.querySelectorAll("[data-scroll]").forEach((el) => {
        if (seenScroll.has(el)) return;
        seenScroll.add(el);
        scrollIO.observe(el);
      });
    };
    scan();
    let scanFrame = 0;
    const mutations = new MutationObserver(() => {
      if (!scanFrame)
        scanFrame = requestAnimationFrame(() => {
          scanFrame = 0;
          scan();
        });
    });
    mutations.observe(root, { childList: true, subtree: true });

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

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
      if (tilt) {
        const rect = tilt.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        const strength = Number(tilt.dataset.tilt) || 7;
        tilt.setAttribute("data-hover", "");
        tilt.style.setProperty(
          "--ry",
          `${((x - 0.5) * strength).toFixed(2)}deg`,
        );
        tilt.style.setProperty(
          "--rx",
          `${((0.5 - y) * strength).toFixed(2)}deg`,
        );
        tilt.style.setProperty("--sx", `${(x * 100).toFixed(1)}%`);
        tilt.style.setProperty("--sy", `${(y * 100).toFixed(1)}%`);
      }

      const magnet = target?.closest<HTMLElement>(MAGNETIC) ?? null;
      if (magnet !== magnetEl) {
        release(magnetEl, "magnet");
        magnetEl = magnet;
      }
      if (magnet) {
        const rect = magnet.getBoundingClientRect();
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        magnet.style.setProperty("--tx", `${(dx * 0.22).toFixed(1)}px`);
        magnet.style.setProperty("--ty", `${(dy * 0.3).toFixed(1)}px`);
      }

      root
        .querySelectorAll<HTMLElement>("[data-pointer-scope]")
        .forEach((scope) => {
          const rect = scope.getBoundingClientRect();
          if (rect.bottom < 0 || rect.top > window.innerHeight) return;
          const mx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
          const my = ((event.clientY - rect.top) / rect.height) * 2 - 1;
          scope.style.setProperty(
            "--mx",
            Math.max(-1, Math.min(1, mx)).toFixed(3),
          );
          scope.style.setProperty(
            "--my",
            Math.max(-1, Math.min(1, my)).toFixed(3),
          );
        });
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || reduced.matches) return;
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
      scan();
    };
    reduced.addEventListener("change", onMotionChange);
    finePointer.addEventListener("change", bindPointer);

    return () => {
      revealIO.disconnect();
      scrollIO.disconnect();
      mutations.disconnect();
      cancelAnimationFrame(frame);
      cancelAnimationFrame(scanFrame);
      cancelAnimationFrame(pointerFrame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      root.removeEventListener("pointermove", onPointerMove);
      root.removeEventListener("pointerleave", onPointerLeave);
      reduced.removeEventListener("change", onMotionChange);
      finePointer.removeEventListener("change", bindPointer);
      root.classList.remove("is-ready");
    };
  }, []);

  return null;
}
