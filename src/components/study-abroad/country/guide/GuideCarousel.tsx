"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { MdArrowBack, MdArrowForward } from "react-icons/md";
import styles from "./CountryGuide.module.css";

export default function GuideCarousel({
  children,
  label,
  two = false,
  controlsTop = false,
  textControls = false,
}: {
  children: ReactNode[];
  label: string;
  two?: boolean;
  controlsTop?: boolean;
  textControls?: boolean;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: true });
  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const update = () =>
      setEdges({
        start: element.scrollLeft < 2,
        end:
          element.scrollLeft + element.clientWidth >= element.scrollWidth - 2,
      });
    const observer = new ResizeObserver(update);
    observer.observe(element);
    update();
    element.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      element.removeEventListener("scroll", update);
    };
  }, [children.length]);
  function move(direction: number) {
    const element = track.current;
    if (!element) return;
    const card = element.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(element).columnGap) || 0;
    element.scrollBy({
      left: direction * ((card?.offsetWidth ?? element.clientWidth) + gap),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }
  return (
    <div
      className={[
        styles.carousel,
        two ? styles.twoCarousel : "",
        controlsTop ? styles.controlsTop : "",
      ].join(" ")}
    >
      <div
        ref={track}
        className={styles.track}
        role="region"
        aria-label={label}
        tabIndex={0}
      >
        {children}
      </div>
      <div className={styles.controls}>
        <button
          type="button"
          aria-label={`Previous ${label}`}
          disabled={edges.start}
          onClick={() => move(-1)}
        >
          <MdArrowBack />
          {textControls && <span>Previous</span>}
        </button>
        <button
          type="button"
          aria-label={`Next ${label}`}
          disabled={edges.end}
          onClick={() => move(1)}
        >
          {textControls && <span>Next</span>}
          <MdArrowForward />
        </button>
      </div>
    </div>
  );
}
