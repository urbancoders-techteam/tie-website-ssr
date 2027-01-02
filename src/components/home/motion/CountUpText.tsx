"use client";

import { useEffect, useRef } from "react";

/**
 * Counts the number inside a short label ("10+", "+1.5 Bands", "3,000+") up
 * from zero. Runs when it first scrolls into view, and again whenever `value`
 * changes. The final text is rendered on the server, so nothing is lost
 * without JavaScript or with reduced motion. Frames write the text directly
 * (no React state per frame).
 */
const PATTERN = /^(\D*?)(\d[\d,]*(?:\.\d+)?)(.*)$/;

function format(n: number, decimals: number, grouped: boolean) {
  return n.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping: grouped,
  });
}

export default function CountUpText({
  value,
  durationMs = 900,
  className,
  onDone,
}: {
  value: string;
  durationMs?: number;
  className?: string;
  onDone?: () => void;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const seen = useRef(false);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  useEffect(() => {
    const el = ref.current;
    const setText = (text: string) => {
      if (textRef.current) textRef.current.textContent = text;
    };
    const match = PATTERN.exec(value);
    if (!el || !match) {
      setText(value);
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(value);
      return;
    }

    const [, before, digits, after] = match;
    const target = Number(digits.replace(/,/g, ""));
    const decimals = digits.includes(".") ? digits.split(".")[1].length : 0;
    const grouped = digits.includes(",");
    let raf = 0;

    const run = () => {
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min((now - start) / durationMs, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        setText(
          `${before}${format(target * eased, decimals, grouped)}${after}`,
        );
        if (t < 1) raf = requestAnimationFrame(step);
        else doneRef.current?.();
      };
      raf = requestAnimationFrame(step);
    };

    if (seen.current) {
      run();
      return () => cancelAnimationFrame(raf);
    }

    // Start from zero while still off screen, so the count is seen from the start.
    const rect = el.getBoundingClientRect();
    if (rect.top > window.innerHeight || rect.bottom < 0)
      setText(`${before}${format(0, decimals, grouped)}${after}`);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        seen.current = true;
        run();
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, durationMs]);

  return (
    <span ref={ref} className={className}>
      <span aria-hidden ref={textRef}>
        {value}
      </span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
