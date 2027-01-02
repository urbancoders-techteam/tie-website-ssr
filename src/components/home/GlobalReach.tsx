"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import ContainerWrapper from "../ContainerWrapper";
import { globalReachDestinations, globalReachIntro } from "@/constants/home";

/**
 * Destinations as a panorama from the departure lounge. On large screens the
 * section holds its place while vertical scrolling slides the row of
 * destinations sideways (cards turn toward you as they pass the centre);
 * scrolling back reverses it. Elsewhere — small screens, short windows,
 * reduced motion or no JavaScript — it is a plain swipeable row.
 */
export default function GlobalReach() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track) return;
    const wide = window.matchMedia("(min-width: 1024px) and (min-height: 600px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const measure = () => {
      const pin = wide.matches && !reduced.matches;
      section.toggleAttribute("data-pin", pin);
      if (!pin) {
        section.style.removeProperty("height");
        return;
      }
      const styles = getComputedStyle(track);
      const card = track.firstElementChild as HTMLElement | null;
      const vw = viewport.clientWidth;
      const travel = Math.max(0, track.scrollWidth - vw);
      const cw = card?.offsetWidth ?? 0;
      const gap = parseFloat(styles.columnGap) || 0;
      section.style.setProperty("--travel", String(travel));
      section.style.setProperty("--vw", String(vw));
      section.style.setProperty("--cw", String(cw));
      section.style.setProperty("--step", String(cw + gap));
      section.style.setProperty("--pad", String(parseFloat(styles.paddingLeft) || 0));
      section.style.height = `calc(100svh - var(--home-header-h, 0px) + ${Math.round(travel)}px)`;
    };

    const ro = new ResizeObserver(measure);
    ro.observe(viewport);
    ro.observe(track);
    wide.addEventListener("change", measure);
    reduced.addEventListener("change", measure);
    measure();
    return () => {
      ro.disconnect();
      wide.removeEventListener("change", measure);
      reduced.removeEventListener("change", measure);
      section.removeAttribute("data-pin");
      section.style.removeProperty("height");
    };
  }, []);

  const total = globalReachDestinations.length;

  return (
    <section
      ref={sectionRef}
      className="fx-dest"
      aria-labelledby="home-dest-title"
      data-stick
    >
      <div className="fx-dest-pin">
        <ContainerWrapper className="fx-dest-head">
          <div>
            <p className="fx-eyebrow" data-reveal="rise">
              {globalReachIntro.eyebrow}
            </p>
            <h2 id="home-dest-title" className="fx-title mt-4" data-reveal="head">
              <span className="block">{globalReachIntro.title}</span>
            </h2>
          </div>
          <div className="fx-dest-side" data-reveal="rise" style={{ ["--d" as string]: 140 }}>
            <p className="fx-lede">{globalReachIntro.subtitle}</p>
            <div className="fx-dest-meter" aria-hidden>
              <span className="fx-dest-meter-count">
                <b>{String(total).padStart(2, "0")}</b>
              </span>
              <span className="fx-dest-meter-line">
                <i />
                <svg viewBox="0 0 24 24" focusable="false">
                  <path
                    d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"
                    fill="currentColor"
                    transform="rotate(90 12 12)"
                  />
                </svg>
              </span>
            </div>
          </div>
        </ContainerWrapper>

        <div ref={viewportRef} className="fx-dest-viewport" tabIndex={0} aria-label="Study abroad destinations">
          <ol ref={trackRef} className="fx-dest-track">
            {globalReachDestinations.map((dest, i) => (
              <li key={dest.id} className="fx-dest-card" style={{ ["--i" as string]: i }}>
                <div className="fx-dest-photo">
                  <Image
                    src={dest.image}
                    alt={`${dest.name} — ${dest.tagline}`}
                    fill
                    loading="lazy"
                    sizes="(max-width: 767px) 72vw, 300px"
                    className="object-cover"
                  />
                </div>
                <span className="fx-dest-code" aria-hidden>
                  {dest.code}
                </span>
                <span className="fx-dest-index" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="fx-dest-info">
                  <h3 className="fx-dest-name">{dest.name}</h3>
                  <p className="fx-dest-tag">{dest.tagline}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
