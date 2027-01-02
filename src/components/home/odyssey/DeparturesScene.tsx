"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import ContainerWrapper from "@/components/ContainerWrapper";
import { globalReachDestinations, globalReachIntro } from "@/constants/home";
import SceneHeader from "./SceneHeader";
import { gsap, useScene, headReveal, enterAt } from "./motion";
import { ORDER } from "./chapters";
import { focusGlobe } from "./meridian/bus";

type Destination = (typeof globalReachDestinations)[number];

/**
 * Destinations, as an atlas: the Meridian globe docks in a sticky slot and
 * turns to each country (with its route from Kolkata) as the list passes the
 * reading line. On phones the list becomes a swipe row under the globe.
 */
export default function DeparturesScene() {
  const rootRef = useRef<HTMLElement>(null);
  const list: Destination[] = globalReachDestinations;
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const current = list[active] ?? list[0];

  const pick = (i: number) => {
    const dest = list[i];
    if (!dest) return;
    focusGlobe("destinations", dest.id);
    if (i === activeRef.current) return;
    activeRef.current = i;
    setActive(i);
  };

  // Which destination is current: the row on the reading line (wide) or the card
  // nearest the middle of the swipe row (narrow). Works with reduced motion too.
  useEffect(() => {
    const root = rootRef.current;
    const track = root?.querySelector<HTMLElement>("[data-track]");
    if (!root || !track) return;
    focusGlobe("destinations", list[activeRef.current]?.id ?? null);
    const rows = Array.from(root.querySelectorAll<HTMLElement>("[data-dest]"));
    const wideMq = window.matchMedia("(min-width: 1024px)");

    const io = new IntersectionObserver(
      (entries) => {
        if (!wideMq.matches) return;
        entries.forEach((e) => {
          if (e.isIntersecting) pick(rows.indexOf(e.target as HTMLElement));
        });
      },
      { rootMargin: "-50% 0px -44% 0px" },
    );
    rows.forEach((row) => io.observe(row));

    let frame = 0;
    const onScroll = () => {
      if (wideMq.matches || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const mid = track.scrollLeft + track.clientWidth / 2;
        let best = 0;
        let dist = Infinity;
        rows.forEach((row, i) => {
          const d = Math.abs(row.offsetLeft + row.offsetWidth / 2 - mid);
          if (d < dist) {
            dist = d;
            best = i;
          }
        });
        pick(best);
      });
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      track.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useScene(rootRef, ORDER["home-study-abroad"], ({ wide, root }) => {
    const q = gsap.utils.selector(root);
    headReveal(root, { scrollTrigger: enterAt(root, "top 72%") });
    const rows = q<HTMLElement>("[data-dest]");

    if (!wide) {
      gsap.from(rows.slice(0, 3), {
        y: 48,
        opacity: 0,
        stagger: 0.08,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: enterAt(q("[data-track]")[0], "top 90%"),
      });
      return;
    }

    // Each row arrives as it enters: the photo opens like a window, the words rise after it.
    rows.forEach((row) => {
      const thumb = row.querySelector<HTMLElement>("[data-thumb]");
      const words = row.querySelectorAll<HTMLElement>("[data-word]");
      const tl = gsap.timeline({ scrollTrigger: enterAt(row, "top 90%") });
      if (thumb)
        tl.fromTo(
          thumb,
          { clipPath: "inset(0% 0% 0% 100% round 18px)" },
          { clipPath: "inset(0% 0% 0% 0% round 18px)", duration: 0.9, ease: "expo.out" },
          0,
        );
      tl.from(words, { y: 26, opacity: 0, duration: 0.7, stagger: 0.06, ease: "power3.out" }, 0.08);
      // The photo drifts inside its frame while the row crosses the screen.
      const img = row.querySelector<HTMLElement>("[data-img]");
      if (img)
        gsap.fromTo(
          img,
          { yPercent: -7 },
          { yPercent: 7, ease: "none", scrollTrigger: { trigger: row, start: "top bottom", end: "bottom top", scrub: 0.6 } },
        );
    });

    // The big code beside the globe slides a little slower than the page.
    gsap.fromTo(
      q("[data-dock-code]"),
      { yPercent: 14 },
      { yPercent: -14, ease: "none", scrollTrigger: { trigger: q("[data-atlas]")[0], start: "top bottom", end: "bottom top", scrub: 0.8 } },
    );
  });

  return (
    <div data-tone="dark">
      <section
        ref={rootRef}
        data-globe="destinations"
        aria-labelledby="home-destinations-title"
        className="ody-atlas relative isolate overflow-x-clip pb-16 pt-20 text-white lg:pb-28 lg:pt-28"
      >
        <div aria-hidden className="ody-stars pointer-events-none absolute inset-0 -z-10 opacity-60" />

        <ContainerWrapper>
          <SceneHeader
            eyebrow={globalReachIntro.eyebrow}
            title={globalReachIntro.title}
            subtitle={globalReachIntro.subtitle}
            tone="dark"
            align="split"
            size="md"
            titleId="home-destinations-title"
          />
        </ContainerWrapper>

        <div
          data-atlas
          className="ody-atlas-body mx-auto mt-8 max-w-7xl lg:mt-14 lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-[clamp(2rem,4vw,4.5rem)] lg:px-8"
        >
          <div className="ody-atlas-dock-cell">
            <div className="ody-atlas-dock">
              <div data-dock-code aria-hidden className="ody-atlas-dock-code">
                <span key={current.id}>{current.code}</span>
              </div>
              <div data-globe-slot className="ody-atlas-slot" />
            </div>
          </div>

          <ol data-track aria-label="Study abroad destinations" className="ody-atlas-list ody-edge">
            {list.map((dest, i) => (
              <li
                key={dest.id}
                data-dest
                data-active={i === active ? "1" : undefined}
                className="ody-atlas-row"
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") pick(i);
                }}
              >
                <span data-word aria-hidden className="ody-atlas-code">
                  {dest.code}
                </span>
                <div className="ody-atlas-text">
                  <h3 data-word className="ody-atlas-name">
                    {dest.name}
                  </h3>
                  <p data-word className="ody-atlas-tag">
                    {dest.tagline}
                  </p>
                </div>
                <div data-thumb className="ody-atlas-thumb">
                  <div data-img className="absolute inset-x-0 -inset-y-[9%]">
                    <Image
                      src={dest.image}
                      alt={`${dest.name} — ${dest.tagline}`}
                      fill
                      draggable={false}
                      loading="lazy"
                      className="pointer-events-none select-none object-cover object-center"
                      sizes="(max-width: 1023px) 74vw, 14vw"
                    />
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
