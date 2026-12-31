"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { burstFrom } from "./burst";
import { stageBus, type StageState } from "./stageBus";

/**
 * The thread that ties the homepage together: a flight path down the side of
 * the page. A plane travels along it as you scroll, every section is a
 * checkpoint that gets stamped when you reach it, and the plane lands at the
 * end. Each checkpoint is a link, so the rail doubles as page navigation.
 * On smaller screens it becomes a slim progress line under the header.
 */

export type JourneyStop = { id: string; label: string };

const REACHED_AT = 0.45;

/**
 * Where an element sits in the page when it is not held by `position:
 * sticky` (homepage scenes stick while the next one slides over them).
 */
function naturalTop(el: HTMLElement) {
  const sticky = getComputedStyle(el).position === "sticky";
  if (sticky) el.style.position = "static";
  const top = el.getBoundingClientRect().top + window.scrollY;
  if (sticky) el.style.position = "";
  return top;
}

export default function JourneyRail({
  stops,
}: {
  stops: readonly JourneyStop[];
}) {
  const [progress, setProgress] = useState(0);
  const [reached, setReached] = useState(0);
  const [current, setCurrent] = useState(-1);
  const [shown, setShown] = useState(false);
  const [headerOffset, setHeaderOffset] = useState(0);
  const dotRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const best = useRef(0);

  useEffect(() => {
    let frame = 0;
    // The first stop is a sticky scene, so its resting place is cached
    // (re-measured on resize) instead of read while it is held.
    let firstTop: number | null = null;
    const measure = () => {
      frame = 0;
      if (stageBus.get()) return;
      const vh = window.innerHeight;
      const els = stops.map(({ id }) => document.getElementById(id));
      const first = els.find(Boolean);
      const last = [...els].reverse().find(Boolean);
      if (!first || !last) return;

      if (firstTop === null) firstTop = naturalTop(first);
      const start = firstTop - vh * REACHED_AT;
      const end = last.getBoundingClientRect().bottom + window.scrollY - vh;
      const p = Math.min(
        1,
        Math.max(0, (window.scrollY - start) / Math.max(1, end - start)),
      );
      setProgress(p);
      setShown(window.scrollY > vh * 0.55);

      let count = 0;
      let active = -1;
      els.forEach((el, i) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * REACHED_AT) {
          count = i + 1;
          if (rect.bottom > vh * REACHED_AT) active = i;
        }
      });
      if (p >= 0.995) count = stops.length;
      setCurrent(active);
      setReached(count);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    const header = document.querySelector<HTMLElement>(
      "[data-site-sticky-chrome]",
    );
    const ro = new ResizeObserver(() => {
      firstTop = null;
      setHeaderOffset(header?.getBoundingClientRect().height ?? 0);
      schedule();
    });
    if (header) ro.observe(header);
    ro.observe(document.body);

    // While the cinema stage runs, progress comes from its playhead.
    const fromStage = (state: StageState | null) => {
      if (!state) return schedule();
      const scenes = stops.map(({ id }) => state.sceneOf(id));
      const arrivals = scenes.map((index) =>
        index >= 0 ? state.arrival(index) : Infinity,
      );
      let count = 0;
      arrivals.forEach((at, i) => {
        if (state.t >= at) count = i + 1;
      });
      // The plane sits between the two checkpoints it is travelling between.
      let p = 0;
      if (count >= stops.length) p = 1;
      else if (count > 0) {
        const from = arrivals[count - 1];
        const to = arrivals[count];
        p =
          (count - 1 + Math.min(1, (state.t - from) / Math.max(1, to - from))) /
          Math.max(1, stops.length - 1);
      }
      if (state.t >= state.total - 1) count = stops.length;
      setProgress(p);
      setShown(state.t > window.innerHeight * 0.3);
      setReached(count);
      setCurrent(
        count > 0 && scenes[count - 1] === state.active ? count - 1 : -1,
      );
    };
    const unsubscribe = stageBus.subscribe(fromStage);

    if (stageBus.get()) fromStage(stageBus.get());
    else measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      unsubscribe();
      ro.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [stops]);

  // Stamp each newly reached checkpoint once.
  useEffect(() => {
    if (reached <= best.current) return;
    const newest = reached - 1;
    best.current = reached;
    const dot = dotRefs.current[newest];
    if (dot && dot.offsetParent) {
      dot.setAttribute("data-stamp", "");
      window.setTimeout(() => dot.removeAttribute("data-stamp"), 900);
      burstFrom(dot, {
        count: newest === stops.length - 1 ? 22 : 10,
        spread: newest === stops.length - 1 ? 70 : 34,
      });
    }
  }, [reached, stops.length]);

  // Name the new section briefly when the plane enters it, then get out of the way.
  const [announce, setAnnounce] = useState(false);
  const arrived = reached >= stops.length;
  useEffect(() => {
    if (current < 0 && !arrived) return;
    setAnnounce(true);
    const id = window.setTimeout(
      () => setAnnounce(false),
      arrived ? 3200 : 1800,
    );
    return () => window.clearTimeout(id);
  }, [current, arrived]);

  const landed = reached >= stops.length;
  const label = landed
    ? "Arrived"
    : current >= 0
      ? stops[current].label
      : "Your journey";

  const go = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    event.preventDefault();
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches;
    history.replaceState(null, "", `#${id}`);
    if (stageBus.goTo(id, smooth)) return;
    const header =
      document
        .querySelector("[data-site-sticky-chrome]")
        ?.getBoundingClientRect().height ?? 0;
    window.scrollTo({
      top: Math.max(0, naturalTop(el) - header),
      behavior: smooth ? "smooth" : "auto",
    });
  };

  return (
    <>
      <nav
        aria-label="Homepage journey"
        className="hx-rail"
        data-shown={shown || undefined}
        data-landed={landed || undefined}
        data-announce={announce || undefined}
        style={{ "--progress": progress } as CSSProperties}
      >
        <span aria-hidden className="hx-rail-track">
          <span className="hx-rail-fill" />
        </span>
        <span aria-hidden className="hx-rail-plane">
          <svg viewBox="0 0 24 24" width="18" height="18">
            <path
              fill="currentColor"
              d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"
            />
          </svg>
          <span className="hx-rail-label">{label}</span>
        </span>
        <ol className="hx-rail-stops">
          {stops.map((stop, i) => (
            <li
              key={stop.id}
              style={
                {
                  "--at": stops.length > 1 ? i / (stops.length - 1) : 0,
                } as CSSProperties
              }
            >
              <a
                ref={(el) => {
                  dotRefs.current[i] = el;
                }}
                href={`#${stop.id}`}
                onClick={(event) => go(event, stop.id)}
                data-reached={i < reached || undefined}
                data-current={i === current || undefined}
                aria-current={i === current ? "location" : undefined}
              >
                <span className="sr-only">
                  {stop.label}
                  {i < reached ? " (visited)" : ""}
                </span>
                <span aria-hidden className="hx-rail-tip">
                  {stop.label}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div
        aria-hidden
        className="hx-progress"
        data-shown={shown || undefined}
        style={{ "--progress": progress, top: headerOffset } as CSSProperties}
      >
        <span />
      </div>
    </>
  );
}
