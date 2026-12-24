"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { createPortal } from "react-dom";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import {
  LuArrowUpRight,
  LuAward,
  LuClock,
  LuLayers,
  LuStar,
  LuTrophy,
  LuVolume2,
  LuVolumeX,
  LuX,
} from "react-icons/lu";
import type { EngagementVariant } from "./EngagementPopup";
import { playFanfare, runCelebration } from "./achievement/celebration";
import styles from "./PageAchievement.module.css";

const RegistrationModal = dynamic(() => import("./RegistrationModal"), {
  ssr: false,
});

/** Minimum visible time on the page before reaching the end counts as reading it. */
const MIN_SECONDS = 40;
const STORE_KEY = "tie-achievements";
const SOUND_KEY = "tie-achievement-sound";
const EXIT_MS = 420;
/** Fired so the section nav can show the page as fully explored. */
export const PAGE_COMPLETE_EVENT = "tie:page-complete";
/** Fired by the section nav once every section has been visited. */
const SECTIONS_EXPLORED_EVENT = "tie:sections-explored";

function readBadges(): string[] {
  try {
    const list = JSON.parse(localStorage.getItem(STORE_KEY) ?? "[]");
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function saveBadge(path: string) {
  const list = readBadges();
  if (!list.includes(path)) list.push(path);
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(list));
  } catch {
    /* private mode / quota */
  }
  return list.length;
}

function soundPreferred() {
  try {
    return localStorage.getItem(SOUND_KEY) !== "off";
  } catch {
    return true;
  }
}

function badgeFor(variant: EngagementVariant, name?: string) {
  switch (variant) {
    case "mbbs-country":
      return {
        title: `MBBS ${name ?? "Abroad"} Expert`,
        line: `You've conquered the full guide to MBBS in ${name ?? "this country"}.`,
        cta: "Claim My MBBS Plan",
      };
    case "mbbs-university":
      return {
        title: `${name ?? "University"} Insider`,
        line: `You now know ${name ?? "this university"} inside out. Ready to check your seat?`,
        cta: "Check My Seat",
      };
    case "study-country":
      return {
        title: `${name ?? "Study Abroad"} Study Pro`,
        line: `You've covered everything about studying in ${name ?? "this country"}.`,
        cta: "Claim My Study Plan",
      };
    case "study-university":
      return {
        title: `${name ?? "University"} Insider`,
        line: `You've read the full guide to ${name ?? "this university"}. Let's build your application.`,
        cta: "Start My Application",
      };
  }
}

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return m ? `${m}m ${s ? `${s}s` : ""}`.trim() : `${s}s`;
}

function useCountUp(target: number, run: boolean, delay = 900) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!run) return;
    let raf = 0;
    const timer = window.setTimeout(() => {
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min((now - start) / 1200, 1);
        setValue(Math.round(target * (1 - Math.pow(1 - t, 3))));
        if (t < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, delay);
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [target, run, delay]);
  return value;
}

type Result = { seconds: number; sections: number; total: number };

/**
 * Legendary-style celebration when a visitor reaches the end of the page
 * after reading it for at least MIN_SECONDS, or once the section nav shows
 * every section explored. Shows once per page visit.
 */
export default function PageAchievement({
  variant,
  destination,
  hideOnPathIncludes,
}: {
  variant: EngagementVariant;
  destination?: string;
  hideOnPathIncludes?: string;
}) {
  const pathname = usePathname();
  const hidden = !!hideOnPathIncludes && pathname.includes(hideOnPathIncludes);
  const [mounted, setMounted] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [leaving, setLeaving] = useState(false);
  const [form, setForm] = useState(false);
  const [sound, setSound] = useState(true);
  const [calm, setCalm] = useState(false);
  const elapsed = useRef(0);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setMounted(true);
    setSound(soundPreferred());
    setCalm(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  // Detect "read the whole page": every section explored in the nav, or
  // reached the end after MIN_SECONDS. Celebrates once per page visit.
  useEffect(() => {
    if (hidden) return;
    elapsed.current = 0;
    let explored = false;

    const atEnd = () => {
      const footer = document.querySelector("footer");
      if (footer)
        return footer.getBoundingClientRect().top < window.innerHeight;
      return (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 80
      );
    };

    let done = false;
    const check = () => {
      if (done) return;
      if (!explored && (elapsed.current < MIN_SECONDS || !atEnd())) return;
      // Wait for any open dialog (enquiry form, offers popup) to close.
      if (document.querySelector('[aria-modal="true"]')) return;
      done = true;
      const total = saveBadge(pathname);
      const sections = document.querySelectorAll("[data-section-tab]").length;
      window.dispatchEvent(new CustomEvent(PAGE_COMPLETE_EVENT));
      lastFocus.current = document.activeElement as HTMLElement | null;
      setResult({ seconds: elapsed.current, sections, total });
    };

    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") elapsed.current += 1;
      check();
    }, 1000);
    const onExplored = () => {
      explored = true;
      check();
    };
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener(SECTIONS_EXPLORED_EVENT, onExplored);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("scroll", check);
      window.removeEventListener(SECTIONS_EXPLORED_EVENT, onExplored);
    };
  }, [hidden, pathname]);

  const open = !!result;

  // Effects on open: particles, screen shake, sound, scroll lock, keys.
  useEffect(() => {
    if (!open) return;
    const stopFx =
      !calm && canvasRef.current ? runCelebration(canvasRef.current) : null;

    const body = document.body;
    const previousOverflow = body.style.overflow;
    body.style.overflow = "hidden";
    if (!calm) {
      body.classList.add(styles.shake);
      window.setTimeout(() => body.classList.remove(styles.shake), 700);
    }
    if (soundPreferred()) void playFanfare();

    const focusTimer = window.setTimeout(
      () => ctaRef.current?.focus({ preventScroll: true }),
      calm ? 0 : 900,
    );
    return () => {
      stopFx?.();
      window.clearTimeout(focusTimer);
      body.classList.remove(styles.shake);
      body.style.overflow = previousOverflow;
    };
  }, [open, calm]);

  const close = useCallback(
    (next?: () => void) => {
      setLeaving(true);
      window.setTimeout(
        () => {
          setResult(null);
          setLeaving(false);
          if (next) next();
          else lastFocus.current?.focus?.();
        },
        calm ? 0 : EXIT_MS,
      );
    },
    [calm],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  const xp = useCountUp(
    result ? Math.max(result.sections, 4) * 50 + result.seconds : 0,
    open,
    calm ? 0 : 1300,
  );

  const toggleSound = () => {
    const next = !sound;
    setSound(next);
    try {
      localStorage.setItem(SOUND_KEY, next ? "on" : "off");
    } catch {
      /* ignore */
    }
    if (next) void playFanfare();
  };

  if (!mounted || hidden) return null;
  const badge = badgeFor(variant, destination);

  return (
    <>
      {result &&
        createPortal(
          <div
            className={styles.stage}
            data-leaving={leaving || undefined}
            onClick={() => close()}
          >
            <span aria-hidden className={styles.rays} />
            <canvas ref={canvasRef} aria-hidden className={styles.canvas} />

            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="achieve-title"
              aria-describedby="achieve-line"
              className={styles.card}
              onClick={(event) => event.stopPropagation()}
            >
              <span aria-hidden className={styles.border} />
              <span aria-hidden className={styles.corner} data-c="tl" />
              <span aria-hidden className={styles.corner} data-c="tr" />
              <span aria-hidden className={styles.corner} data-c="bl" />
              <span aria-hidden className={styles.corner} data-c="br" />

              <div className={styles.toolbar}>
                <button
                  type="button"
                  className={styles.iconBtn}
                  onClick={toggleSound}
                  aria-pressed={sound}
                  aria-label={sound ? "Mute sound" : "Play sound"}
                >
                  {sound ? (
                    <LuVolume2 aria-hidden />
                  ) : (
                    <LuVolumeX aria-hidden />
                  )}
                </button>
                <button
                  type="button"
                  className={styles.iconBtn}
                  onClick={() => close()}
                  aria-label="Close"
                >
                  <LuX aria-hidden />
                </button>
              </div>

              <p className={styles.rank}>
                <LuStar aria-hidden />
                Legendary achievement
                <LuStar aria-hidden />
              </p>

              <div aria-hidden className={styles.badgeWrap}>
                <span className={styles.halo} />
                <span className={styles.orbit} />
                <span className={styles.shield}>
                  <span className={styles.shieldInner}>
                    <LuTrophy />
                  </span>
                  <span className={styles.shieldShine} />
                </span>
                <span className={styles.ribbon}>Unlocked</span>
                {Array.from({ length: 12 }, (_, i) => (
                  <i
                    key={i}
                    className={styles.burstRay}
                    style={{ "--a": `${i * 30}deg` } as CSSProperties}
                  />
                ))}
              </div>

              <div aria-hidden className={styles.stars}>
                {[0, 1, 2].map((i) => (
                  <span key={i} style={{ "--i": i } as CSSProperties}>
                    <LuStar />
                  </span>
                ))}
              </div>

              <h2 id="achieve-title" className={styles.title}>
                <small>Achievement unlocked</small>
                <span className={styles.titleText}>{badge.title}</span>
              </h2>
              <p id="achieve-line" className={styles.line}>
                {badge.line}
              </p>

              <p className={styles.xp} aria-label={`${xp} experience points`}>
                <span aria-hidden>+{xp.toLocaleString("en-US")}</span>
                <small aria-hidden>XP</small>
              </p>

              <dl className={styles.stats}>
                <div style={{ "--i": 0 } as CSSProperties}>
                  <dt>
                    <LuClock aria-hidden /> Read time
                  </dt>
                  <dd>{formatTime(result.seconds)}</dd>
                </div>
                {result.sections > 0 && (
                  <div style={{ "--i": 1 } as CSSProperties}>
                    <dt>
                      <LuLayers aria-hidden /> Sections
                    </dt>
                    <dd>{result.sections}</dd>
                  </div>
                )}
                <div style={{ "--i": 2 } as CSSProperties}>
                  <dt>
                    <LuAward aria-hidden /> Badges
                  </dt>
                  <dd>{result.total}</dd>
                </div>
              </dl>

              <div className={styles.actions}>
                <button
                  ref={ctaRef}
                  type="button"
                  className={styles.cta}
                  onClick={() => close(() => setForm(true))}
                >
                  <span className={styles.ctaLabel}>{badge.cta}</span>
                  <span aria-hidden className={styles.ctaIcon}>
                    <LuArrowUpRight />
                  </span>
                </button>
                <button
                  type="button"
                  className={styles.later}
                  onClick={() => close()}
                >
                  Keep exploring
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}

      {form && <RegistrationModal open={form} onClose={() => setForm(false)} />}
    </>
  );
}
