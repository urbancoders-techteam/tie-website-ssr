"use client";

import { useEffect, useRef } from "react";
import Banner from "./Banner";
import HomeCounter from "./HomeCounter";

export default function HomeHero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const counter = counterRef.current;
    if (!hero || !counter) return;

    const updateHeight = () => {
      const top = hero.getBoundingClientRect().top + window.scrollY;
      const available = window.innerHeight - top - counter.offsetHeight - 10;
      hero.style.setProperty("--home-banner-height", `${Math.max(0, available)}px`);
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

  return (
    <div ref={heroRef} className="pb-[10px]">
      <Banner />
      <div ref={counterRef}><HomeCounter /></div>
    </div>
  );
}
