"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import ContainerWrapper from "@/components/ContainerWrapper";
import ModalTrigger from "@/components/ModalTrigger";
import type { ProgramCardData } from "@/components/custom-component";
import EventActions from "@/components/home/EventActions";
import { studyInIndiaHome } from "@/constants/home";
import SceneHeader from "./SceneHeader";
import { gsap, MQ, enterAt, headReveal, useScene } from "./motion";
import { ORDER } from "./chapters";
import { focusGlobe, globeHits } from "./meridian/bus";

const AUTOPLAY_MS = 6500;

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
 * Study in India: the Meridian globe pushes in on South Asia inside the map
 * card (a pin per SAARC country, routes into India), beside a showcase of the
 * selected programme. Tabs, pins and the arrows all pick the country.
 */
export default function SaarcScene() {
  const { eyebrow, titleBefore, titleHighlight, titleAfter, description, programs } = studyInIndiaHome;
  const cards = programs as ProgramCardData[];
  const n = cards.length;
  const rootRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [motionOK, setMotionOK] = useState(false);

  const current = cards[active] ?? cards[0];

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

  // The globe follows the selected country (India lights every route home).
  useEffect(() => {
    focusGlobe("saarc", current.countryCode);
  }, [current.countryCode]);

  // Clicking near a pin on the globe picks that country.
  const onMapClick = (e: MouseEvent<HTMLDivElement>) => {
    const hits = globeHits.get("saarc") ?? [];
    let best: string | null = null;
    let dist = 30;
    hits.forEach((h) => {
      const d = Math.hypot(h.x - e.clientX, h.y - e.clientY);
      if (d < dist) {
        dist = d;
        best = h.id;
      }
    });
    if (!best) return;
    const i = cards.findIndex((p) => p.countryCode === best);
    if (i >= 0) choose(i);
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
      .from(q("[data-now]"), { y: 16, opacity: 0, duration: 0.7, ease: "power3.out" }, 0.5)
      .from(q("[data-showcase]"), { y: wide ? 60 : 40, opacity: 0, duration: 1.1, ease: "power3.out" }, 0.15)
      .from(q("[data-rail] > *"), { y: 24, opacity: 0, stagger: 0.05, duration: 0.7, ease: "power3.out" }, 0.35);
  });

  return (
    <div id="home-study-india" data-tone="light" className="ody-scene">
      <section
        ref={rootRef}
        data-sheet
        data-globe="saarc"
        className="relative isolate overflow-hidden pb-8 pt-20 lg:pt-28"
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
            {/* Map: the globe is drawn into this card by the Meridian stage. */}
            <div
              data-map
              aria-hidden
              onClick={onMapClick}
              className="ody-saarc-map relative isolate aspect-square overflow-hidden rounded-[28px] sm:aspect-[16/10] lg:col-span-5 lg:row-start-1 lg:aspect-auto lg:min-h-[540px]"
            >
              <div data-globe-slot className="absolute inset-0" />
              <p data-now className="ody-saarc-now absolute bottom-5 right-5 text-right sm:bottom-6 sm:right-6">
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
