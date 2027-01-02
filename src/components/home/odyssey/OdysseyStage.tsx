"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Lenis from "lenis";
import {
  gsap,
  ScrollTrigger,
  MQ,
  headerH,
  isLite,
  requestRefresh,
  revealFocus,
  scrollToY,
  setLenis,
} from "./motion";
import { CHAPTERS } from "./chapters";
import MeridianStage from "./meridian/MeridianStage";
import "@/styles/odyssey.css";

/**
 * The homepage stage: smooth wheel scrolling (fine pointers only), chapter HUD,
 * cursor halo, ticket motion and refresh coordination. Content renders on the
 * server; everything here only enhances it.
 */
export default function OdysseyStage({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    root.dataset.ready = "1";
    const html = document.documentElement;

    const setHeader = () => html.style.setProperty("--ody-header", `${headerH()}px`);
    setHeader();
    const header = document.querySelector("[data-site-sticky-chrome]");
    const headerObserver = new ResizeObserver(() => {
      setHeader();
      requestRefresh();
    });
    if (header) headerObserver.observe(header);

    const motionOK = window.matchMedia(MQ.motion).matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    let lenis: Lenis | null = null;
    const tick = (time: number) => lenis?.raf(time * 1000);

    if (motionOK && finePointer && !isLite()) {
      lenis = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
        allowNestedScroll: true,
        prevent: (node) =>
          node instanceof Element &&
          Boolean(node.closest(".MuiDialog-root, .MuiModal-root, .MuiPopover-root, [data-lenis-prevent]")),
      });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      setLenis(lenis);
      html.classList.add("ody-lenis");
    }

    // The registration modal locks the page with body styles: hold the stage still meanwhile.
    const lockObserver = new MutationObserver(() => {
      const s = document.body.style;
      const locked = s.position === "fixed" || s.overflow === "hidden";
      if (!lenis) return;
      if (locked) lenis.stop();
      else lenis.start();
    });
    lockObserver.observe(document.body, { attributes: true, attributeFilter: ["style"] });

    const onFocus = (event: FocusEvent) => {
      const target = event.target;
      if (!(target instanceof Element) || !target.matches(":focus-visible")) return;
      revealFocus(target);
    };
    document.addEventListener("focusin", onFocus);

    const onLoad = () => requestRefresh();
    window.addEventListener("load", onLoad);
    document.fonts?.ready.then(requestRefresh).catch(() => undefined);

    // Airmail-letter CTAs anywhere on the stage: the envelope opens as it scrolls
    // into view, the letter slides out, grows and settles on top of it.
    const mm = gsap.matchMedia();
    mm.add(MQ.motion, () => {
      const cleanups: (() => void)[] = [];
      root.querySelectorAll<HTMLElement>("[data-letter-scene]").forEach((scene) => {
        const letter = scene.querySelector<HTMLElement>("[data-letter]");
        const flap = scene.querySelector<HTMLElement>("[data-env-flap]");
        const env = scene.querySelectorAll<HTMLElement>("[data-env]");
        if (!letter || !flap) return;
        // Geometry, re-read on refresh: the letter's height and where the envelope sits.
        const H = () => letter.offsetHeight;
        const envH = () => env[0]?.offsetHeight ?? 240;
        const envTop = () => scene.offsetHeight - envH() - letter.offsetTop;
        const sIn = () => Math.min(0.5, (envH() * 0.78) / H());
        const yIn = () => envTop() + envH() / 2 - H() / 2;
        const S_OUT = 0.7;
        const yOut = () => envTop() - 12 - (S_OUT * H()) / 2 - H() / 2;

        gsap.set(flap, { transformPerspective: 1400 });
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          // Starts as the envelope peeks in; done once the letter sits fully below the header.
          scrollTrigger: {
            trigger: env[0] ?? scene,
            start: "top 95%",
            endTrigger: scene,
            end: () => `top ${headerH() + 40}px`,
            scrub: 0.7,
            invalidateOnRefresh: true,
          },
        });
        tl.set(flap, { zIndex: 3 }, 0)
          .set(letter, { zIndex: 1 }, 0)
          .fromTo(letter, { y: yIn, scale: sIn }, { y: yIn, scale: sIn, duration: 0.01 }, 0)
          .fromTo(flap, { rotationX: 0 }, { rotationX: 180, duration: 0.26, ease: "power2.inOut" }, 0.02)
          .set(flap, { zIndex: 0 }, 0.15)
          .to(letter, { y: yOut, scale: S_OUT, duration: 0.32, ease: "power2.out" }, 0.22)
          .set(letter, { zIndex: 4 }, 0.55)
          .to(letter, { y: 0, scale: 1, duration: 0.3, ease: "power2.inOut" }, 0.56)
          .fromTo(env, { y: 0 }, { y: 18, duration: 0.3, ease: "power2.inOut" }, 0.56)
          .fromTo(scene.querySelectorAll("[data-letter-scribble]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.12 }, 0.86);

        const postmark = scene.querySelector("[data-letter-postmark]");
        if (postmark) {
          gsap.fromTo(
            postmark,
            { scale: 2.4, opacity: 0, rotate: -40 },
            {
              scale: 1,
              opacity: 1,
              rotate: -14,
              ease: "back.out(2.6)",
              duration: 0.5,
              scrollTrigger: { trigger: scene, start: () => `top ${headerH() + 60}px`, toggleActions: "play none none reverse" },
            },
          );
        }
        // The letter leans toward the pointer; the main button is magnetic.
        if (!finePointer) return;
        const holder = letter;
        const rx = gsap.quickTo(holder, "rotationX", { duration: 0.6, ease: "power3" });
        const ry = gsap.quickTo(holder, "rotationY", { duration: 0.6, ease: "power3" });
        gsap.set(holder, { transformPerspective: 1600 });
        const move = (e: PointerEvent) => {
          if (tl.progress() < 0.98) return;
          const r = holder.getBoundingClientRect();
          ry(((e.clientX - r.left) / r.width - 0.5) * 6);
          rx(-((e.clientY - r.top) / r.height - 0.5) * 5);
        };
        const leave = () => {
          rx(0);
          ry(0);
        };
        holder.addEventListener("pointermove", move);
        holder.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          holder.removeEventListener("pointermove", move);
          holder.removeEventListener("pointerleave", leave);
        });
        scene.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((m) => {
          const mx = gsap.quickTo(m, "x", { duration: 0.5, ease: "power3" });
          const my = gsap.quickTo(m, "y", { duration: 0.5, ease: "power3" });
          const pull = (e: PointerEvent) => {
            const r = m.getBoundingClientRect();
            mx((e.clientX - (r.left + r.width / 2)) * 0.28);
            my((e.clientY - (r.top + r.height / 2)) * 0.36);
          };
          const drop = () => {
            mx(0);
            my(0);
          };
          m.addEventListener("pointermove", pull);
          m.addEventListener("pointerleave", drop);
          cleanups.push(() => {
            m.removeEventListener("pointermove", pull);
            m.removeEventListener("pointerleave", drop);
          });
        });
      });
      return () => cleanups.forEach((fn) => fn());
    });

    // Stacked sheets: each scene rises over the previous one with rounded shoulders
    // that flatten as it reaches the header. Refreshed after every pin is laid out.
    mm.add(MQ.motion, () => {
      root.querySelectorAll<HTMLElement>("[data-sheet]").forEach((sheet) => {
        gsap.fromTo(
          sheet,
          { "--sheet-p": 1 },
          {
            "--sheet-p": 0,
            ease: "none",
            scrollTrigger: {
              trigger: sheet,
              start: "top bottom",
              end: () => `top ${headerH() + 1}px`,
              scrub: true,
              refreshPriority: -10,
              invalidateOnRefresh: true,
            },
          },
        );
      });
    });

    requestRefresh();

    return () => {
      mm.revert();
      headerObserver.disconnect();
      lockObserver.disconnect();
      document.removeEventListener("focusin", onFocus);
      window.removeEventListener("load", onLoad);
      if (lenis) {
        gsap.ticker.remove(tick);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
        setLenis(null);
        html.classList.remove("ody-lenis");
      }
      html.style.removeProperty("--ody-header");
      delete root.dataset.ready;
    };
  }, []);

  return (
    <div ref={rootRef} className="ody" suppressHydrationWarning>
      {/* Marks the stage before first paint so intro states never flash. */}
      <script
        dangerouslySetInnerHTML={{
          __html: "document.currentScript.parentElement.setAttribute('data-js','1')",
        }}
      />
      <MeridianStage />
      {children}
      <ChapterHud />
      <CursorHalo />
    </div>
  );
}

function ChapterHud() {
  const [active, setActive] = useState(0);
  const [dark, setDark] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const mid = window.innerHeight * 0.5;
      let next = 0;
      CHAPTERS.forEach((c, i) => {
        const el = document.getElementById(c.id);
        if (el && el.getBoundingClientRect().top <= mid) next = i;
      });
      setActive(next);
      let tone = false;
      document.querySelectorAll<HTMLElement>(".ody [data-tone]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= mid && r.bottom > mid) tone = el.dataset.tone === "dark";
      });
      setDark(tone);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      barRef.current?.style.setProperty("--p", p.toFixed(4));
      railRef.current?.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const jump = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    history.replaceState(null, "", `#${id}`);
    const smooth = window.matchMedia(MQ.motion).matches;
    scrollToY(el.getBoundingClientRect().top + window.scrollY - headerH(), smooth);
  };

  return (
    <>
      <div ref={barRef} aria-hidden className="ody-progress lg:hidden" />
      <nav aria-label="Homepage sections" className="ody-hud hidden lg:flex" data-dark={dark ? "1" : undefined}>
        <span ref={railRef} className="ody-hud-rail" aria-hidden />
        <ol className="relative flex flex-col gap-3">
          {CHAPTERS.map((c, i) => (
            <li key={c.id} className="flex justify-end">
              <a
                href={`#${c.id}`}
                aria-label={c.label}
                aria-current={i === active ? "location" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  jump(c.id);
                }}
                className="ody-hud-link group"
              >
                <span className="ody-hud-label" aria-hidden>
                  {c.label}
                </span>
                <span className="ody-hud-dot" aria-hidden />
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

function CursorHalo() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine)").matches || !window.matchMedia(MQ.motion).matches) return;
    const x = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3" });
    const y = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3" });
    const move = (e: PointerEvent) => {
      x(e.clientX);
      y(e.clientY);
      el.dataset.show = "1";
      const t = e.target instanceof Element ? e.target : null;
      const hover = Boolean(t?.closest("a, button, [role='tab'], summary, label"));
      el.dataset.hover = hover ? "1" : "0";
      // Over a draggable shelf (but not its links or buttons) the halo becomes a drag handle.
      el.dataset.drag = !hover && t?.closest("[data-cursor='drag']") ? "1" : "0";
      el.dataset.dark = t?.closest("[data-tone='dark']") ? "1" : "0";
    };
    const hide = () => {
      el.dataset.show = "0";
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden className="ody-cursor">
      <span />
      <i>‹ ›</i>
    </div>
  );
}
