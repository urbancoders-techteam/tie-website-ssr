"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Banner from "./Banner";
import HomeCounter from "./HomeCounter";
import { globalReachDestinations } from "@/constants/home";
import { burstFrom } from "./motion/burst";

/** The canvas is decorative, so it loads after the hero content. */
const HeroSky = dynamic(() => import("./motion/HeroSky"), { ssr: false });

const DESTINATIONS = globalReachDestinations.map((d) => d.name);
/** Flights it takes to unlock the frequent-flyer stamp. */
const FREQUENT_FLYER = 5;

function PlaneIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden>
      <path
        fill="currentColor"
        d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"
        transform="rotate(45 12 12)"
      />
    </svg>
  );
}

export default function HomeHero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLParagraphElement>(null);
  const [sky, setSky] = useState<{ touch: boolean } | null>(null);
  const [flights, setFlights] = useState(0);

  useEffect(() => {
    const hero = heroRef.current;
    const counter = counterRef.current;
    if (!hero || !counter) return;

    const updateHeight = () => {
      const top = hero.getBoundingClientRect().top + window.scrollY;
      const available = window.innerHeight - top - counter.offsetHeight - 10;
      hero.style.setProperty(
        "--home-banner-height",
        `${Math.max(0, available)}px`,
      );
      hero.style.setProperty(
        "--hx-counter-h",
        `${counter.offsetHeight + 10}px`,
      );
    };

    const observer = new ResizeObserver(updateHeight);
    observer.observe(counter);
    // Header height can change independently of the viewport, for example when fonts load.
    const header = document.querySelector("header");
    if (header) observer.observe(header);
    window.addEventListener("resize", updateHeight);
    updateHeight();

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateHeight);
    };
  }, []);

  // The sky (and its hint) only appear when motion is welcome.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setSky({
      touch: !window.matchMedia("(hover: hover) and (pointer: fine)").matches,
    });
  }, []);

  useEffect(() => {
    if (flights === FREQUENT_FLYER)
      burstFrom(hintRef.current, { count: 18, spread: 60 });
  }, [flights]);

  const unlocked = flights >= FREQUENT_FLYER;
  const hint = unlocked
    ? "Frequent flyer unlocked"
    : flights > 0
      ? `${flights} ${flights === 1 ? "flight" : "flights"} launched · keep going`
      : `${sky?.touch ? "Tap" : "Click"} the sky to launch a flight`;

  return (
    <div
      ref={heroRef}
      className="hx-hero pb-[10px]"
      data-pointer-scope
      data-scroll
    >
      <div
        aria-hidden
        className="hx-sky-host"
        style={{ bottom: "var(--hx-counter-h, 0px)" }}
      >
        {sky && <HeroSky destinations={DESTINATIONS} onLaunch={setFlights} />}
      </div>
      <Banner />
      {sky && (
        <p
          ref={hintRef}
          aria-hidden
          className="hx-sky-hint"
          data-unlocked={unlocked || undefined}
          key={unlocked ? "unlocked" : "hint"}
        >
          <PlaneIcon />
          {hint}
        </p>
      )}
      <p aria-hidden className="hx-scroll-cue">
        <i />
        Scroll to take off
      </p>
      <div ref={counterRef}>
        <HomeCounter />
      </div>
    </div>
  );
}
