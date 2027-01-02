"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import BannerPill from "@/components/BannerPill";
import ModalTrigger from "@/components/ModalTrigger";
import ContainerWrapper from "@/components/ContainerWrapper";
import { baseUrl } from "@/utils/config";
import {
  DEFAULT_CATEGORY,
  FALLBACK_BANNER,
  FALLBACK_BODY,
  mapApiRowToBanner,
  type ApiBannerRow,
  type BannerItem,
} from "@/components/home/Banner";
import { GOOGLE_REVIEWS_URL, STATS } from "@/components/home/HomeCounter";
import Odometer from "./Odometer";
import { gsap, MQ, SplitText, headerH, requestRefresh, useScene } from "./motion";
import { ORDER } from "./chapters";

const AUTOPLAY_MS = 5200;

const CTA_BASE =
  "ody-cta inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-center text-sm font-bold text-white transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:text-base";
const CTA_TEAL = `${CTA_BASE} bg-primary-button shadow-[0_10px_26px_-10px_rgba(0,153,158,0.7)] hover:bg-primary-button-hover focus-visible:outline-primary-button-hover`;
// Its own class list: a second bg-* utility on top of bg-primary-button loses to it in the stylesheet.
const CTA_NAVY = `${CTA_BASE} bg-[#0f2744] shadow-[0_10px_26px_-12px_rgba(11,31,51,0.7)] hover:bg-[#0b1f33] focus-visible:outline-[#0f2744]`;

function useBanners() {
  const [banners, setBanners] = useState<BannerItem[]>([FALLBACK_BANNER]);
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        if (!baseUrl) return;
        const res = await fetch(`${baseUrl}web-banner`);
        if (!res.ok) throw new Error(`Banner request failed: ${res.status}`);
        const data: { data?: { formattedData?: ApiBannerRow[] } } = await res.json();
        const rows = data?.data?.formattedData;
        if (!Array.isArray(rows) || cancelled) return;
        const next = rows.map(mapApiRowToBanner).filter((b): b is BannerItem => Boolean(b));
        if (!cancelled && next.length) setBanners(next);
      } catch (err) {
        if (!cancelled) console.warn("Using the home banner fallback.", err);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);
  return banners;
}

function BannerTitle({ title }: { title: string }) {
  const trimmed = title.trim();
  const cls =
    "ody-hero-title text-balance text-[clamp(2.2rem,8.4vw,3.25rem)] font-black leading-[1] tracking-[-0.04em] text-[#0a0f16] lg:text-[clamp(2.6rem,min(4.15vw,7.4svh),4.5rem)] [&_span]:text-primary-button";
  if (trimmed.includes("<") && trimmed.includes(">")) {
    return <h2 className={cls} dangerouslySetInnerHTML={{ __html: trimmed }} />;
  }
  return <h2 className={cls}>{trimmed}</h2>;
}

export default function Prologue() {
  const banners = useBanners();
  // The previous slide stays under the incoming one while it wipes in.
  const [slide, setSlide] = useState({ index: 0, prev: -1 });
  const index = slide.index;
  const [paused, setPaused] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const firstSlide = useRef(true);
  const n = banners.length;
  const item = banners[Math.min(index, n - 1)];

  useEffect(() => {
    setSlide({ index: 0, prev: -1 });
    requestRefresh();
  }, [n]);

  const go = useCallback(
    (next: number) =>
      setSlide((s) => {
        const to = ((next % n) + n) % n;
        return to === s.index ? s : { index: to, prev: s.index };
      }),
    [n],
  );

  // Autoplay, paused on hover/focus, off-screen and for reduced motion.
  useEffect(() => {
    if (n < 2 || paused || !window.matchMedia(MQ.motion).matches) return;
    const id = window.setTimeout(() => {
      if (document.visibilityState === "visible" && window.scrollY < window.innerHeight) go(index + 1);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [index, n, paused, go]);

  // New slide: title rises line by line from a mask.
  useEffect(() => {
    if (firstSlide.current) {
      firstSlide.current = false;
      return;
    }
    const copy = copyRef.current;
    if (!copy || !window.matchMedia(MQ.motion).matches) return;
    const title = copy.querySelector(".ody-hero-title");
    const split = title ? SplitText.create(title, { type: "lines", mask: "lines" }) : null;
    const tl = gsap.timeline();
    if (split) tl.from(split.lines, { yPercent: 105, duration: 0.8, stagger: 0.08, ease: "expo.out" });
    tl.from(copy.querySelectorAll("[data-swap]"), { y: 18, opacity: 0, duration: 0.6, stagger: 0.06, ease: "power3.out" }, 0.1);
    return () => {
      tl.kill();
      split?.revert();
    };
  }, [index]);

  useScene(rootRef, ORDER["home-hero"], ({ wide, root }) => {
    const q = gsap.utils.selector(root);
    const title = q(".ody-hero-title")[0] as HTMLElement | undefined;
    // Entrance: the headline rises line by line out of its masks while the rest settles in.
    const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
    intro.to(q("[data-intro]"), { opacity: 1, y: 0, duration: 1.1, stagger: 0.08 }, 0);
    let split: SplitText | null = null;
    if (title) {
      split = SplitText.create(title, {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        onSplit: (self) => gsap.from(self.lines, { yPercent: 112, duration: 1.15, stagger: 0.09, ease: "expo.out", delay: 0.05 }),
      });
    }
    intro.from(q("[data-arch]"), { clipPath: "inset(100% 0% 0% 0% round 999px 999px 32px 32px)", duration: 1.4, ease: "expo.inOut" }, 0.1);

    const offs: Array<() => void> = [];
    const on = <K extends keyof HTMLElementEventMap>(el: HTMLElement, type: K, fn: (e: HTMLElementEventMap[K]) => void) => {
      el.addEventListener(type, fn);
      offs.push(() => el.removeEventListener(type, fn));
    };
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (fine) {
      // Buttons lean toward the cursor.
      (q("[data-pull]") as HTMLElement[]).forEach((el) => {
        const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
        const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
        on(el, "pointermove", (e) => {
          const r = el.getBoundingClientRect();
          xTo((e.clientX - (r.left + r.width / 2)) * 0.24);
          yTo((e.clientY - (r.top + r.height / 2)) * 0.32);
        });
        on(el, "pointerleave", () => {
          xTo(0);
          yTo(0);
        });
      });
      // Depth: the photo, its glow and the orbit drift by different amounts under the cursor.
      if (wide) {
        const layers = (q("[data-depth]") as HTMLElement[]).map((el) => ({
          d: Number(el.dataset.depth) || 0,
          x: gsap.quickTo(el, "x", { duration: 1.1, ease: "power3" }),
          y: gsap.quickTo(el, "y", { duration: 1.1, ease: "power3" }),
        }));
        on(root, "pointermove", (e) => {
          const r = root.getBoundingClientRect();
          const nx = (e.clientX - r.left) / r.width - 0.5;
          const ny = (e.clientY - r.top) / r.height - 0.5;
          layers.forEach((l) => {
            l.x(nx * l.d);
            l.y(ny * l.d);
          });
        });
        on(root, "pointerleave", () => layers.forEach((l) => (l.x(0), l.y(0))));
      }
    }

    // Leaving: no pin. Layers peel away at different speeds while the globe
    // (on the stage behind) swells and the next scene rises over it.
    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: root, start: () => `top ${headerH()}px`, end: "bottom top", scrub: 0.4, invalidateOnRefresh: true },
      })
      .to(q("[data-copy]"), { yPercent: wide ? -16 : -8, opacity: 0.15 }, 0)
      .to(q("[data-window]"), { yPercent: wide ? -26 : -12, scale: 0.94 }, 0)
      .to(q("[data-stats]"), { yPercent: 30, opacity: 0 }, 0)
      .to(q("[data-grid]"), { opacity: 0 }, 0);

    return () => {
      offs.forEach((off) => off());
      split?.revert();
    };
  });

  const category = (item.category || DEFAULT_CATEGORY).toUpperCase();

  return (
    <div id="home-hero" data-tone="light" className="ody-scene">
      <section
        ref={rootRef}
        data-globe="hero"
        className="ody-hero relative isolate flex flex-col overflow-hidden lg:h-[calc(100svh-var(--ody-header,96px))] lg:min-h-[640px]"
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
        }}
      >
        <div data-grid aria-hidden className="ody-grid absolute inset-0 -z-10" />
        {/* Where the stage docks the globe; dragging it spins the world. */}
        <div data-globe-slot aria-hidden className="ody-hero-globe" />
        <div data-globe-drag aria-hidden className="ody-hero-globe ody-hero-drag" />

        <ContainerWrapper className="relative w-full lg:flex lg:min-h-0 lg:flex-1 lg:flex-col">
          <div className="grid grid-cols-1 items-center gap-8 pb-8 pt-8 lg:min-h-0 lg:flex-1 lg:grid-cols-12 lg:gap-6 lg:py-6">
            <div data-window className="pointer-events-none relative order-1 mx-auto lg:order-2 lg:col-span-5 lg:mx-0 lg:justify-self-start">
              <div data-depth="26" aria-hidden className="ody-arch-glow pointer-events-none absolute -inset-[22%]" />
              <div data-depth="12" className="relative">
                <div data-intro>
                  <div
                    data-arch
                    className="ody-arch relative aspect-[3/4] w-[min(58vw,250px)] overflow-hidden lg:h-[clamp(300px,calc(100svh-var(--ody-header,96px)-17rem),470px)] lg:w-auto"
                  >
                  {banners.map((b, i) => (
                    <div
                      key={b.id}
                      className="ody-arch-slide absolute inset-0"
                      data-active={i === index ? "1" : undefined}
                      data-prev={i === slide.prev && i !== index ? "1" : undefined}
                    >
                      <Image
                        src={b.image}
                        alt=""
                        fill
                        priority={i === 0}
                        loading={i === 0 ? "eager" : "lazy"}
                        className="object-cover object-center"
                        sizes="(max-width: 1023px) 62vw, 400px"
                      />
                    </div>
                  ))}
                  <div aria-hidden className="absolute inset-0 z-[3] bg-gradient-to-t from-[#0b1f33]/35 via-transparent to-transparent" />
                  </div>
                </div>
              </div>
            </div>

            <div ref={copyRef} data-copy className="relative order-2 min-w-0 lg:order-1 lg:col-span-7">
              <div data-intro data-swap>
                <BannerPill href={item.href} ariaLabel={item.href ? `Explore ${category}` : undefined}>
                  {category}
                </BannerPill>
              </div>
              <div data-intro className="mt-5">
                <BannerTitle key={item.id} title={item.title} />
              </div>
              <p data-intro data-swap className="mt-5 max-w-[38rem] text-pretty text-[1rem] leading-relaxed text-[#1f2d3a] sm:text-[1.08rem] lg:text-[clamp(1.05rem,1.15vw,1.2rem)]">
                {item.content || FALLBACK_BODY}
              </p>
              <div data-intro className="mt-7 flex flex-wrap items-center gap-3">
                <span data-pull className="flex w-full sm:inline-flex sm:w-auto">
                  <a href="tel:+919831241212" className={`${CTA_TEAL} w-full sm:w-auto`}>
                    📞 Need Help Registering for an Event?
                  </a>
                </span>
                <span data-pull className="flex w-full sm:inline-flex sm:w-auto">
                  <ModalTrigger variant="custom" text="Free Consultation" aria-label="Book a free consultation" className={`${CTA_NAVY} w-full sm:w-auto`} />
                </span>
              </div>

              {n > 1 && (
                // Not data-intro: the slides arrive from the API after the intro has played.
                <div className="ody-slides mt-6 flex items-center gap-3" role="group" aria-label="Banner slides">
                  <button type="button" aria-label="Previous slide" onClick={() => go(index - 1)} className="ody-round-btn">
                    ‹
                  </button>
                  <div className="flex items-center gap-2">
                    {banners.map((b, i) => (
                      <button
                        key={b.id}
                        type="button"
                        aria-label={`Show slide ${i + 1} of ${n}`}
                        aria-current={i === index ? "true" : undefined}
                        onClick={() => go(i)}
                        className="ody-slide-tab"
                        data-active={i === index ? "1" : undefined}
                        data-paused={paused ? "1" : undefined}
                        style={{ ["--dur" as string]: `${AUTOPLAY_MS}ms` }}
                      >
                        <span aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                        <i aria-hidden />
                      </button>
                    ))}
                  </div>
                  <button type="button" aria-label="Next slide" onClick={() => go(index + 1)} className="ody-round-btn">
                    ›
                  </button>
                </div>
              )}
            </div>
          </div>

          <div data-stats className="relative z-10 pb-5 lg:pb-6">
            <dl data-intro aria-label="Taksheela Institute at a glance" className="ody-hud-bar grid grid-cols-2 lg:grid-cols-4">
              <div className="ody-stat">
                <dt className="sr-only">Google rating</dt>
                <dd>
                  <a
                    href={GOOGLE_REVIEWS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="4.7 out of 5 on Google. View Taksheela Institute of Education reviews on Google (opens in a new tab)"
                    className="group flex flex-col items-center rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-button lg:items-start"
                  >
                    <span className="flex items-center gap-2">
                      <span className="ody-stat-value">4.7</span>
                      <span aria-hidden className="relative inline-block whitespace-nowrap text-lg leading-none tracking-[0.08em] transition-transform group-hover:scale-110 sm:text-xl">
                        <span className="text-[#0a0f16]/20">★★★★★</span>
                        <span className="absolute inset-y-0 left-0 w-[94%] overflow-hidden whitespace-nowrap text-[#e0a800]">★★★★★</span>
                      </span>
                    </span>
                    <span className="ody-stat-label underline decoration-primary-button/50 underline-offset-4">Google reviews</span>
                  </a>
                </dd>
              </div>
              {STATS.map((stat, i) => (
                <div key={stat.label} className="ody-stat">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="ody-stat-value">
                    <Odometer value={stat.end} suffix="+" delay={0.5 + i * 0.12} />
                  </dd>
                  <p aria-hidden className="ody-stat-label">
                    {stat.label}
                  </p>
                </div>
              ))}
            </dl>
          </div>
        </ContainerWrapper>
      </section>
    </div>
  );
}
