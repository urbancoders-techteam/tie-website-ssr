"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
import { LuCheck, LuSparkles, LuTrophy } from "react-icons/lu";
import { useKeepActiveTabVisible } from "@/hooks/useKeepActiveTabVisible";
import { useStickyChromeOffset } from "@/hooks/useStickyChromeOffset";
import styles from "./SectionNav.module.css";

export const SECTION_NAV_HEIGHT = 45;

/** A section counts as explored once it has been on screen this long. */
export const DWELL_MS = 5000;
const RING = 2 * Math.PI * 9;
const LEVELS = [
  { at: 0, name: "Rookie" },
  { at: 0.25, name: "Explorer" },
  { at: 0.5, name: "Navigator" },
  { at: 0.75, name: "Pro" },
  { at: 1, name: "Expert" },
];

const levelOf = (ratio: number) =>
  LEVELS.reduce((found, level, i) => (ratio >= level.at ? i : found), 0);

/** Land on the section, not a heading inside it, so the eyebrow stays visible. */
function scrollAnchor(id: string) {
  const node = document.getElementById(id);
  if (!node) return null;
  return node.closest("section") ?? node;
}

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

type SectionNavProps = {
  label: string;
  items: readonly { id: string; label: string }[];
  headerFallbackPx?: number;
  activeId?: string;
  onNavigate?: (id: string) => void;
  historyMode?: "replace" | "push" | "none";
};

type Pill = { x: number; w: number; stretch?: boolean };

export default function SectionNav({
  label,
  items,
  activeId,
  onNavigate,
  headerFallbackPx,
  historyMode = "replace",
}: SectionNavProps) {
  const top = useStickyChromeOffset(headerFallbackPx);
  const nav = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const lastPill = useRef<Pill | null>(null);
  const [visibleId, setVisibleId] = useState(items[0]?.id);
  const [visited, setVisited] = useState<ReadonlySet<string>>(new Set());
  const [pill, setPill] = useState<Pill | null>(null);
  const [fresh, setFresh] = useState<{ id: string; key: number } | null>(null);
  const [toast, setToast] = useState<{ name: string; key: number } | null>(
    null,
  );
  const [edges, setEdges] = useState({ left: false, right: false });
  const active = activeId ?? visibleId;
  useKeepActiveTabVisible(nav, active ?? null);

  // Which section is on screen, plus a reading-progress value for the bar.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const threshold = top + SECTION_NAV_HEIGHT + 24;
      let current = items[0]?.id;
      let index = 0;
      let fraction = 0;
      items.forEach(({ id }, i) => {
        const target = scrollAnchor(id);
        if (!target) return;
        const box = target.getBoundingClientRect();
        if (box.top <= threshold) {
          current = id;
          index = i;
          fraction = Math.min(
            Math.max((threshold - box.top) / Math.max(box.height, 1), 0),
            1,
          );
        }
      });
      if (activeId === undefined) setVisibleId(current);
      nav.current?.style.setProperty(
        "--progress",
        String(Math.min((index + fraction) / Math.max(items.length, 1), 1)),
      );
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [activeId, items, top]);

  // Only count a section once the reader actually stays on it.
  useEffect(() => {
    if (!active || visited.has(active)) return;
    const timer = window.setTimeout(() => {
      const next = new Set(visited).add(active);
      const before = levelOf(visited.size / items.length);
      const after = levelOf(next.size / items.length);
      setVisited(next);
      setFresh({ id: active, key: Date.now() });
      if (after > before && items.length > 2)
        setToast({ name: LEVELS[after].name, key: Date.now() });
      if (items.length > 0 && next.size >= items.length)
        window.dispatchEvent(new CustomEvent("tie:sections-explored"));
    }, DWELL_MS);
    return () => window.clearTimeout(timer);
  }, [active, visited, items.length]);

  // The page-completion achievement marks every section as explored.
  useEffect(() => {
    const complete = () => setVisited(new Set(items.map(({ id }) => id)));
    window.addEventListener("tie:page-complete", complete);
    return () => window.removeEventListener("tie:page-complete", complete);
  }, [items]);

  useEffect(() => {
    if (!fresh) return;
    const timer = window.setTimeout(() => setFresh(null), 1100);
    return () => window.clearTimeout(timer);
  }, [fresh]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  // Elastic pill: stretch across old + new tab, then snap onto the new one.
  useLayoutEffect(() => {
    let timer = 0;
    const measure = (animate: boolean) => {
      const tab = track.current?.querySelector<HTMLElement>(
        '[aria-current="location"]',
      );
      if (!tab) return setPill(null);
      const next = { x: tab.offsetLeft, w: tab.offsetWidth };
      const prev = lastPill.current;
      lastPill.current = next;
      if (animate && prev && prev.x !== next.x && !reducedMotion()) {
        const left = Math.min(prev.x, next.x);
        const right = Math.max(prev.x + prev.w, next.x + next.w);
        setPill({ x: left, w: right - left, stretch: true });
        timer = window.setTimeout(() => setPill(next), 170);
      } else setPill(next);
    };
    measure(true);
    const observer = new ResizeObserver(() => measure(false));
    if (track.current) observer.observe(track.current);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, [active, items]);

  // Fade the edges while there is more to scroll.
  useEffect(() => {
    const node = track.current;
    if (!node) return;
    const check = () =>
      setEdges({
        left: node.scrollLeft > 4,
        right: node.scrollLeft + node.clientWidth < node.scrollWidth - 4,
      });
    check();
    node.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      node.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [items]);

  const magnet = (event: PointerEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const dx = (event.clientX - box.left) / box.width - 0.5;
    const dy = (event.clientY - box.top) / box.height - 0.5;
    event.currentTarget.style.setProperty("--tx", `${dx * 6}px`);
    event.currentTarget.style.setProperty("--ty", `${dy * 4}px`);
    event.currentTarget.style.setProperty(
      "--hx",
      `${event.clientX - box.left}px`,
    );
  };
  const unmagnet = (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--tx", "0px");
    event.currentTarget.style.setProperty("--ty", "0px");
  };

  const count = items.filter(({ id }) => visited.has(id)).length;
  const ratio = items.length ? count / items.length : 0;
  const level = levelOf(ratio);
  const done = items.length > 0 && count === items.length;
  const nextAt = LEVELS[level + 1]?.at;
  const levelSpan = nextAt === undefined ? 1 : nextAt - LEVELS[level].at;
  const levelFill =
    nextAt === undefined ? 1 : (ratio - LEVELS[level].at) / levelSpan;

  return (
    <nav
      ref={nav}
      aria-label={label}
      style={{ top, height: SECTION_NAV_HEIGHT }}
      className={`sticky z-50 ${styles.nav}`}
    >
      <span aria-hidden className={styles.aurora} />
      <div className={styles.inner}>
        <div
          ref={track}
          className={styles.track}
          data-fade-left={edges.left || undefined}
          data-fade-right={edges.right || undefined}
        >
          {pill && (
            <span
              aria-hidden
              className={styles.pill}
              data-stretch={pill.stretch || undefined}
              style={
                { "--x": `${pill.x}px`, "--w": `${pill.w}px` } as CSSProperties
              }
            >
              <span className={styles.pillShine} />
            </span>
          )}
          {items.map(({ id, label: text }, index) => {
            const isVisited = visited.has(id);
            const isFresh = fresh?.id === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? "location" : undefined}
                data-visited={isVisited || undefined}
                data-section-tab
                className={styles.tab}
                onPointerMove={magnet}
                onPointerLeave={unmagnet}
                onClick={(event) => {
                  if (
                    event.ctrlKey ||
                    event.metaKey ||
                    event.shiftKey ||
                    event.altKey
                  )
                    return;
                  const target = scrollAnchor(id);
                  if (!target) return;
                  event.preventDefault();
                  if (onNavigate) {
                    onNavigate(id);
                    return;
                  }
                  if (historyMode === "replace")
                    window.history.replaceState(null, "", `#${id}`);
                  if (
                    historyMode === "push" &&
                    window.location.hash !== `#${id}`
                  )
                    window.history.pushState(null, "", `#${id}`);
                  window.scrollTo({
                    top:
                      target.getBoundingClientRect().top +
                      window.scrollY -
                      top -
                      SECTION_NAV_HEIGHT,
                    behavior: reducedMotion() ? "auto" : "smooth",
                  });
                  setVisibleId(id);
                }}
              >
                <span aria-hidden className={styles.badge}>
                  <span className={styles.badgeNo}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <LuCheck className={styles.badgeCheck} />
                </span>
                <span className={styles.text}>{text}</span>
                {isVisited && <span className="sr-only"> (explored)</span>}
                {isFresh && (
                  <span key={fresh.key} aria-hidden className={styles.fx}>
                    {Array.from({ length: 8 }, (_, i) => (
                      <i
                        key={i}
                        style={{ "--a": `${i * 45 + 20}deg` } as CSSProperties}
                      />
                    ))}
                  </span>
                )}
              </a>
            );
          })}
        </div>

        {items.length > 2 && (
          <div
            className={styles.hud}
            data-done={done || undefined}
            role="status"
            aria-label={
              done
                ? "All sections explored"
                : `${count} of ${items.length} sections explored, level ${LEVELS[level].name}`
            }
          >
            <span className={styles.ringWrap} aria-hidden>
              <svg viewBox="0 0 24 24" className={styles.ring}>
                <circle cx="12" cy="12" r="9" className={styles.ringTrack} />
                <circle
                  cx="12"
                  cy="12"
                  r="9"
                  className={styles.ringArc}
                  style={{
                    strokeDasharray: RING,
                    strokeDashoffset: RING * (1 - ratio),
                  }}
                />
              </svg>
              <span className={styles.ringIcon}>
                {done ? <LuTrophy /> : <b key={level}>{level + 1}</b>}
              </span>
            </span>
            <span aria-hidden className={styles.hudBody}>
              <span className={styles.hudTop}>
                <span key={level} className={styles.levelName}>
                  {LEVELS[level].name}
                </span>
                <span className={styles.hudCount}>
                  <b key={count}>{count}</b>/{items.length}
                </span>
              </span>
              <span className={styles.xpBar}>
                <span
                  className={styles.xpFill}
                  style={{ "--fill": levelFill } as CSSProperties}
                />
              </span>
            </span>
            <span aria-hidden className={styles.mobileCount}>
              <b key={count}>{count}</b>/{items.length}
            </span>
            {fresh && (
              <span key={fresh.key} aria-hidden className={styles.xp}>
                +1 XP
              </span>
            )}
            {done && (
              <span aria-hidden className={styles.burst}>
                {Array.from({ length: 10 }, (_, i) => (
                  <i
                    key={i}
                    style={{ "--a": `${i * 36}deg` } as CSSProperties}
                  />
                ))}
              </span>
            )}
          </div>
        )}
      </div>

      <span aria-hidden className={styles.progress}>
        <span className={styles.progressHead} />
      </span>

      {toast && (
        <div key={toast.key} className={styles.toast} role="status">
          <span aria-hidden className={styles.toastIcon}>
            {toast.name === "Expert" ? <LuTrophy /> : <LuSparkles />}
          </span>
          <span>
            <small>Level up!</small>
            You&apos;re now a{/^[AEIOU]/.test(toast.name) ? "n" : ""}{" "}
            <b>{toast.name}</b>
          </span>
        </div>
      )}
    </nav>
  );
}
