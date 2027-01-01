"use client";

import { useEffect, useRef } from "react";
import { gsap, MQ } from "./motion";

type Props = {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  delay?: number;
  className?: string;
};

const DIGITS = "0123456789".split("");

/**
 * Rolling digit counter. The server renders the final value (each column parked
 * on its digit); with motion allowed the columns start at 0 and roll in once seen.
 */
export default function Odometer({ value, suffix = "", prefix = "", decimals = 0, delay = 0, className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const text = `${prefix}${value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}${suffix}`;

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia(MQ.motion).matches) return;
    const cols = Array.from(el.querySelectorAll<HTMLElement>(".ody-odo-col"));
    gsap.set(cols, { yPercent: 0 });
    let tween: gsap.core.Tween | gsap.core.Timeline | null = null;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const tl = gsap.timeline({ delay });
        cols.forEach((col, i) => {
          const d = Number(col.dataset.d ?? 0);
          tl.to(col, { yPercent: -d * 10, duration: 1.5 + (cols.length - i) * 0.12, ease: "power4.out" }, 0);
        });
        tween = tl;
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      tween?.kill();
    };
  }, [text, delay]);

  return (
    <span ref={ref} className={`ody-odo ${className ?? ""}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="inline-flex">
        {text.split("").map((ch, i) =>
          /\d/.test(ch) ? (
            <span key={i} className="ody-odo-cell">
              <span className="ody-odo-col" data-d={ch} style={{ ["--d" as string]: ch }}>
                {DIGITS.map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </span>
            </span>
          ) : (
            <span key={i} className="ody-odo-cell">
              {ch}
            </span>
          ),
        )}
      </span>
    </span>
  );
}
