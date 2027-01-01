"use client";

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import ContainerWrapper from "@/components/ContainerWrapper";
import ModalTrigger from "@/components/ModalTrigger";
import type { ProgramCardData } from "@/components/custom-component";
import EventActions from "@/components/home/EventActions";
import { studyInIndiaHome } from "@/constants/home";
import SceneHeader from "./SceneHeader";
import { REGION, REGION_BITS } from "./regionMask";
import { gsap, MQ, enterAt, headReveal, useScene } from "./motion";
import { ORDER } from "./chapters";

/** Capitals, used only to place each country's pin (lon, lat). */
const PINS: Record<string, [number, number]> = {
  AF: [69.17, 34.53],
  PK: [73.05, 33.68],
  IN: [77.21, 28.61],
  NP: [85.32, 27.72],
  BT: [89.64, 27.47],
  BD: [90.41, 23.81],
  LK: [79.86, 6.93],
  MV: [73.51, 4.18],
};
const HUB = "IN";
const AUTOPLAY_MS = 6500;

const toXY = ([lon, lat]: [number, number]) => [(lon - REGION.lon0) / REGION.step, (REGION.lat0 - lat) / REGION.step] as const;

/** One SVG path of round dots for every land cell. */
function useDotPath() {
  return useMemo(() => {
    const bin = atob(REGION_BITS);
    let d = "";
    for (let r = 0; r < REGION.rows; r++) {
      for (let c = 0; c < REGION.cols; c++) {
        const i = r * REGION.cols + c;
        if (bin.charCodeAt(i >> 3) & (1 << (i & 7))) d += `M${c + 0.5} ${r + 0.5}h0`;
      }
    }
    return d;
  }, []);
}

function arcPath(from: readonly [number, number], to: readonly [number, number]) {
  const [x1, y1] = from;
  const [x2, y2] = to;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const len = Math.hypot(x2 - x1, y2 - y1);
  // Bow every arc to the same side so the routes read as one family.
  const nx = -(y2 - y1) / (len || 1);
  const ny = (x2 - x1) / (len || 1);
  const bow = len * 0.28 * (x1 < x2 ? -1 : 1);
  return `M${x1} ${y1} Q${mx + nx * bow} ${my + ny * bow} ${x2} ${y2}`;
}

function Cta({ p }: { p: ProgramCardData }) {
  const label = p.ctaLabel ?? "Enquiry Now →";
  const cls =
    "ody-cta inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-primary-button px-7 py-3 text-[0.95rem] font-bold text-white no-underline shadow-[0_14px_30px_-14px_rgba(0,153,158,0.95)] transition-colors hover:bg-[#0b1f33] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-button";
  return p.ctaHref ? (
    <Link href={p.ctaHref} className={cls}>
      {label}
    </Link>
  ) : (
    <ModalTrigger variant="custom" className={cls}>
      {label}
    </ModalTrigger>
  );
}

/**
 * Study in India: a dotted map of South Asia with a pin per SAARC country and
 * routes into India, beside a showcase of the selected programme.
 */
export default function SaarcScene() {
  const { eyebrow, titleBefore, titleHighlight, titleAfter, description, programs } = studyInIndiaHome;
  const cards = programs as ProgramCardData[];
  const n = cards.length;
  const uid = useId().replace(/:/g, "");
  const rootRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [motionOK, setMotionOK] = useState(false);
  const dots = useDotPath();

  const current = cards[active] ?? cards[0];
  const hub = toXY(PINS[HUB]);
  const spot = toXY(PINS[current.countryCode] ?? PINS[HUB]);

  const choose = (i: number, focus = false) => {
    const next = ((i % n) + n) % n;
    setActive(next);
    setTouched(true);
    if (focus) tabRefs.current[next]?.focus();
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const map: Record<string, number> = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: n - 1 };
    if (!(e.key in map)) return;
    e.preventDefault();
    choose(map[e.key], true);
  };

  useEffect(() => {
    setMotionOK(window.matchMedia(MQ.motion).matches);
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Gentle tour until the visitor picks a country themselves.
  const autoplay = motionOK && inView && !touched && !paused;
  useEffect(() => {
    if (!autoplay) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % n), AUTOPLAY_MS);
    return () => window.clearTimeout(t);
  }, [autoplay, active, n]);

  useScene(rootRef, ORDER["home-study-india"], ({ wide, root }) => {
    const q = gsap.utils.selector(root);
    headReveal(root, { scrollTrigger: enterAt(root, "top 78%") });
    const stage = q("[data-explorer]")[0];
    gsap
      .timeline({ scrollTrigger: enterAt(stage, "top 82%") })
      .fromTo(q("[data-map]"), { clipPath: "circle(0% at 48% 38%)" }, { clipPath: "circle(150% at 48% 38%)", duration: 1.6, ease: "expo.inOut" }, 0)
      .from(q("[data-pin]"), { scale: 0, transformOrigin: "50% 50%", opacity: 0, stagger: 0.06, duration: 0.6, ease: "back.out(2.2)" }, 0.6)
      .from(q("[data-showcase]"), { y: wide ? 60 : 40, opacity: 0, duration: 1.1, ease: "power3.out" }, 0.15)
      .from(q("[data-rail] > *"), { y: 24, opacity: 0, stagger: 0.05, duration: 0.7, ease: "power3.out" }, 0.35);
    // The map drifts a touch slower than the page.
    gsap.fromTo(q("[data-map-art]"), { yPercent: -4 }, { yPercent: 4, ease: "none", scrollTrigger: { trigger: stage, start: "top bottom", end: "bottom top", scrub: true } });
  });

  return (
    <div id="home-study-india" data-tone="light" className="ody-scene">
      <section
        ref={rootRef}
        data-sheet
        className="relative isolate overflow-hidden bg-white pb-8 pt-20 lg:pt-28"
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
        }}
      >
        <div aria-hidden className="ody-mosaic-bg absolute inset-0 -z-10" />
        <ContainerWrapper>
          <SceneHeader
            align="split"
            eyebrow={eyebrow}
            title={
              <>
                {titleBefore}
                <span className="text-primary-button">{titleHighlight}</span>
                {titleAfter}
              </>
            }
            subtitle={description}
          />

          <div data-explorer className="mt-10 grid grid-cols-1 gap-5 lg:mt-14 lg:grid-cols-12 lg:gap-6">
            {/* Map */}
            <div
              data-map
              className="ody-saarc-map relative isolate aspect-square overflow-hidden rounded-[28px] bg-[#0b1f33] sm:aspect-[16/10] lg:col-span-5 lg:row-start-1 lg:aspect-auto lg:min-h-[540px]"
            >
              <div aria-hidden className="ody-stars absolute inset-0 -z-10 opacity-40" />
              <div aria-hidden className="ody-saarc-glow absolute inset-0 -z-10" />
              <svg data-map-art aria-hidden viewBox={`0 0 ${REGION.cols} ${REGION.rows}`} className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid meet">
                <defs>
                  <radialGradient id={`${uid}-fade`}>
                    <stop offset="0.62" stopColor="#fff" />
                    <stop offset="1" stopColor="#000" />
                  </radialGradient>
                  <radialGradient id={`${uid}-spot`}>
                    <stop offset="0" stopColor="#fff" />
                    <stop offset="1" stopColor="#000" />
                  </radialGradient>
                  <mask id={`${uid}-vignette`}>
                    <rect width={REGION.cols} height={REGION.rows} fill={`url(#${uid}-fade)`} />
                  </mask>
                  <mask id={`${uid}-light`}>
                    <g className="ody-saarc-spot" style={{ transform: `translate(${spot[0]}px, ${spot[1]}px)` }}>
                      <circle r={current.countryCode === HUB ? 19 : 11} fill={`url(#${uid}-spot)`} />
                    </g>
                  </mask>
                </defs>

                <g className="ody-saarc-grid">
                  {[30, 20, 10].map((lat) => {
                    const y = (REGION.lat0 - lat) / REGION.step;
                    return (
                      <g key={`lat-${lat}`}>
                        <line x1={-REGION.cols} x2={REGION.cols * 2} y1={y} y2={y} />
                        <text x="1.2" y={y - 0.8}>
                          {lat}°N
                        </text>
                      </g>
                    );
                  })}
                  {[70, 80, 90].map((lon) => {
                    const x = (lon - REGION.lon0) / REGION.step;
                    return (
                      <g key={`lon-${lon}`}>
                        <line y1={-REGION.rows} y2={REGION.rows * 2} x1={x} x2={x} />
                        <text x={x + 0.8} y={REGION.rows - 1.4}>
                          {lon}°E
                        </text>
                      </g>
                    );
                  })}
                </g>

                <g mask={`url(#${uid}-vignette)`}>
                  <path d={dots} className="ody-saarc-dots" />
                  <path d={dots} className="ody-saarc-dots-lit" mask={`url(#${uid}-light)`} />
                </g>

                {cards.map((p) => {
                  if (p.countryCode === HUB || !PINS[p.countryCode]) return null;
                  const on = p.countryCode === current.countryCode || current.countryCode === HUB;
                  const d = arcPath(toXY(PINS[p.countryCode]), hub);
                  return (
                    <g key={`arc-${p.id}`}>
                      <path d={d} className="ody-saarc-arc" data-on={on ? "1" : undefined} pathLength={1} />
                      {on ? <path key={`comet-${current.id}`} d={d} className="ody-saarc-comet" pathLength={1} /> : null}
                    </g>
                  );
                })}

                {cards.map((p, i) => {
                  const pos = PINS[p.countryCode];
                  if (!pos) return null;
                  const [x, y] = toXY(pos);
                  const on = i === active;
                  const below = p.countryCode === "BD" || p.countryCode === "LK" || p.countryCode === "MV";
                  return (
                    <g
                      key={`pin-${p.id}`}
                      className="ody-saarc-pin"
                      data-on={on ? "1" : undefined}
                      data-hub={p.countryCode === HUB ? "1" : undefined}
                      transform={`translate(${x} ${y})`}
                      onClick={() => choose(i)}
                    >
                      <g data-pin>
                        <circle r="4" className="ody-saarc-hit" />
                        {on ? <circle r="1.2" className="ody-saarc-pulse" /> : null}
                        <circle r={p.countryCode === HUB ? 1.25 : 0.95} className="ody-saarc-dot" />
                        <text y={below ? 4.4 : -2.7} textAnchor="middle" className="ody-saarc-code">
                          {p.countryCode}
                        </text>
                      </g>
                    </g>
                  );
                })}
              </svg>
              <p aria-hidden className="ody-saarc-tag absolute right-5 top-5 sm:right-6 sm:top-6">
                SAARC <span>{String(n).padStart(2, "0")}</span>
              </p>
              <p aria-hidden className="ody-saarc-now absolute bottom-5 right-5 text-right sm:bottom-6 sm:right-6">
                <span key={current.id} className="ody-saarc-now-name">
                  {current.countryCode} · {current.countryName}
                </span>
              </p>
            </div>

            {/* Country rail (tabs) */}
            <div
              data-rail
              role="tablist"
              aria-label="Study in India programs"
              className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-4 sm:overflow-visible sm:px-0 lg:col-span-12 lg:row-start-2 lg:grid-cols-8 [&::-webkit-scrollbar]:hidden"
            >
              {cards.map((p, i) => {
                const on = i === active;
                return (
                  <button
                    key={p.id}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`saarc-tab-${p.id}`}
                    aria-selected={on}
                    aria-controls={`saarc-panel-${p.id}`}
                    tabIndex={on ? 0 : -1}
                    onClick={() => choose(i)}
                    onKeyDown={(e) => onKey(e, i)}
                    data-on={on ? "1" : undefined}
                    className="ody-saarc-tab shrink-0 snap-start"
                  >
                    <span className="ody-saarc-tab-code">{p.countryCode}</span>
                    <span className="ody-saarc-tab-name">{p.countryName}</span>
                    {on && autoplay ? <i aria-hidden className="ody-saarc-tab-bar" style={{ animationDuration: `${AUTOPLAY_MS}ms` }} /> : null}
                  </button>
                );
              })}
            </div>

            {/* Showcase */}
            <div data-showcase className="ody-saarc-card relative flex min-w-0 flex-col overflow-hidden rounded-[28px] bg-white lg:col-span-7 lg:col-start-6 lg:row-start-1">
              <div className="relative h-[230px] shrink-0 overflow-hidden sm:h-[280px] lg:h-[260px]">
                {cards.map((p, i) => (
                  <div key={p.id} className="ody-saarc-photo absolute inset-0" data-on={i === active ? "1" : undefined}>
                    <Image
                      src={p.image}
                      alt={`${p.countryName} (${p.countryCode})${p.duration ? ` — ${p.duration}` : ""}`}
                      fill
                      loading="lazy"
                      sizes="(max-width: 1023px) 100vw, 56vw"
                      className="object-cover object-center"
                    />
                  </div>
                ))}
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0b1f33]/80 via-[#0b1f33]/10 to-transparent" />
                <span aria-hidden className="ody-saarc-count absolute right-5 top-5">
                  {String(active + 1).padStart(2, "0")} <span>/ {String(n).padStart(2, "0")}</span>
                </span>
                <span key={`big-${current.id}`} aria-hidden className="ody-saarc-bigcode absolute bottom-3 left-6 sm:left-8">
                  {current.duration}
                </span>
              </div>

              {/* All panels share one cell, so the card keeps the tallest height and never jumps. */}
              <div className="ody-saarc-panels grid flex-1">
              {cards.map((p, i) => (
                <div
                  key={p.id}
                  id={`saarc-panel-${p.id}`}
                  role="tabpanel"
                  aria-labelledby={`saarc-tab-${p.id}`}
                  data-on={i === active ? "1" : undefined}
                  className="ody-saarc-panel flex flex-col gap-4 p-6 sm:p-8 lg:p-9"
                >
                  <h3 className="text-[clamp(1.6rem,2.6vw,2.25rem)] font-black leading-tight tracking-tight text-[#0a0f16]">
                    <span className="text-[#00999e]">{p.countryCode}</span> {p.countryName}
                  </h3>
                  <p className="max-w-[62ch] text-pretty text-[1.02rem] leading-relaxed text-[#26333f] lg:text-[1.08rem]">{p.description}</p>
                  <ul className="flex flex-wrap gap-2">
                    {p.tags.map((tag) => (
                      <li key={`${p.id}-${tag}`} className="rounded-full border border-[#00999e]/25 bg-[#00999e]/[0.07] px-3.5 py-1.5 text-[0.8rem] font-bold text-[#007c80]">
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-[#0a0f16]/[0.07] pt-5">
                    <Cta p={p} />
                    <div className="flex items-center gap-2">
                      <button type="button" aria-label="Previous country" onClick={() => choose(active - 1)} className="ody-round-btn">
                        ‹
                      </button>
                      <button type="button" aria-label="Next country" onClick={() => choose(active + 1)} className="ody-round-btn">
                        ›
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              </div>
            </div>
          </div>
        </ContainerWrapper>
      </section>
      <div className="bg-white pb-20 lg:pb-28">
        <ContainerWrapper>
          <EventActions showBrochure />
        </ContainerWrapper>
      </div>
    </div>
  );
}
