"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import type { IconType } from "react-icons";
import {
  LuArrowLeft,
  LuArrowRight,
  LuArrowUpRight,
  LuBriefcase,
  LuCalendarDays,
  LuClock,
  LuLanguages,
  LuPause,
  LuPlay,
  LuWallet,
} from "react-icons/lu";
import type { StaticImageData } from "next/image";
import type { ReactNode } from "react";
import ModalTrigger from "@/components/ModalTrigger";
import UniversityImage from "@/components/university/UniversityImage";
import styles from "./DestinationExplorer.module.css";

export type Destination = {
  slug: string;
  name: string;
  code: string;
  image: string | StaticImageData;
  /** Defaults to the MBBS country page. */
  href?: string;
  facts: readonly { kind: string; label: string; value: string }[];
};

const factIcons: Record<string, IconType> = {
  tuition: LuWallet,
  duration: LuClock,
  medium: LuLanguages,
  intake: LuCalendarDays,
  living: LuWallet,
  work: LuBriefcase,
};

const AUTOPLAY_MS = 6000;
const pad = (n: number) => String(n).padStart(2, "0");

export default function DestinationExplorer({
  items,
  id = "other-destinations",
  title,
  intro = "Compare MBBS destinations and discover the universities and opportunities available in each country.",
  program = "MBBS",
}: {
  items: readonly Destination[];
  id?: string;
  title?: ReactNode;
  intro?: ReactNode;
  /** Used in "{program} in {country}" labels. */
  program?: string;
}) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [phase, setPhase] = useState<"idle" | "wait" | "play">("idle");
  const rootRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const total = items.length;

  // Scroll-in choreography + start the tour once the section is in view.
  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const below = node.getBoundingClientRect().top >= window.innerHeight;
    if (!reduced && below) setPhase("wait");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        if (!reduced && below) setPhase("play");
        if (!reduced) setPlaying(true);
        observer.disconnect();
      },
      { threshold: 0.3 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const go = useCallback(
    (next: number) => setActive(((next % total) + total) % total),
    [total],
  );

  // Auto-advance; paused while hovered or after the visitor takes control.
  const running = playing && !hovered && total > 1;
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => go(active + 1), AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [running, active, go]);

  const choose = (index: number) => {
    setPlaying(false);
    go(index);
  };

  const onTabKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const delta =
      e.key === "ArrowDown" || e.key === "ArrowRight"
        ? 1
        : e.key === "ArrowUp" || e.key === "ArrowLeft"
          ? -1
          : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (active + delta + total) % total;
    choose(next);
    tabRefs.current[next]?.focus();
  };

  const selected = items[active] ?? items[0];
  if (!selected) return null;
  const tuition = (d: Destination) =>
    d.facts.find((f) => f.kind === "tuition")?.value;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={styles.section}
    >
      <div ref={rootRef} data-phase={phase} className={styles.wrap}>
        <header className={styles.head}>
          <div>
            <p className={`${styles.eyebrow} type-eyebrow`}>
              <span aria-hidden className={styles.eyebrowLine} />
              Compare destinations
            </p>
            <h2
              id={`${id}-heading`}
              className="type-section-title mt-3"
            >
              {title ?? (
                <>
                  Explore other{" "}
                  <span className="text-primary-button">MBBS destinations</span>
                </>
              )}
            </h2>
            <p className={`${styles.lede} type-section-copy`}>{intro}</p>
          </div>
        </header>

        <div
          className={styles.layout}
          onPointerEnter={() => setHovered(true)}
          onPointerLeave={() => setHovered(false)}
        >
          {/* Destination tabs */}
          <div
            className={styles.tabs}
            role="tablist"
            aria-label={`${program} destinations`}
            aria-orientation="vertical"
            onKeyDown={onTabKey}
          >
            {items.map((item, index) => {
              const on = index === active;
              const fee = tuition(item);
              return (
                <button
                  key={item.slug}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`destination-tab-${item.slug}`}
                  aria-selected={on}
                  aria-controls="destination-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => choose(index)}
                  className={styles.tab}
                  style={{ "--i": index } as CSSProperties}
                >
                  <span aria-hidden className={styles.thumb}>
                    <UniversityImage src={item.image} sizes="56px" />
                  </span>
                  <span className={styles.tabText}>
                    <span className={styles.tabCode}>{item.code}</span>
                    <b>{item.name}</b>
                    {fee && <small>{fee}</small>}
                  </span>
                  <LuArrowRight aria-hidden className={styles.tabArrow} />
                  {on && (
                    <span
                      aria-hidden
                      key={`${active}-${running}`}
                      className={styles.timer}
                      data-running={running || undefined}
                      style={{ "--ms": `${AUTOPLAY_MS}ms` } as CSSProperties}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Feature panel */}
          <article
            id="destination-panel"
            role="tabpanel"
            aria-labelledby={`destination-tab-${selected.slug}`}
            className={styles.panel}
          >
            <div key={selected.slug} className={styles.media}>
              <UniversityImage
                src={selected.image}
                sizes="(min-width: 1024px) 60vw, 100vw"
                fallbackSrc={null}
              />
            </div>
            <span aria-hidden className={styles.shade} />
            <span
              aria-hidden
              key={`code-${selected.slug}`}
              className={styles.bigCode}
            >
              {selected.code}
            </span>

            <div className={styles.topBar}>
              <span className={styles.stop}>
                Stop {pad(active + 1)} of {pad(total)}
              </span>
              <div className={styles.controls}>
                <button
                  type="button"
                  aria-label={playing ? "Pause tour" : "Play tour"}
                  aria-pressed={playing}
                  onClick={() => setPlaying((p) => !p)}
                  className={styles.round}
                >
                  {playing ? <LuPause /> : <LuPlay />}
                </button>
                <button
                  type="button"
                  aria-label="Previous destination"
                  onClick={() => choose(active - 1)}
                  className={styles.round}
                >
                  <LuArrowLeft />
                </button>
                <button
                  type="button"
                  aria-label="Next destination"
                  onClick={() => choose(active + 1)}
                  className={styles.round}
                >
                  <LuArrowRight />
                </button>
              </div>
            </div>

            <div key={`body-${selected.slug}`} className={styles.body}>
              <h3>
                {program} in <span>{selected.name}</span>
              </h3>
              {selected.facts.length > 0 && (
                <dl className={styles.facts}>
                  {selected.facts.map((fact, i) => {
                    const Icon = factIcons[fact.kind] ?? LuWallet;
                    return (
                      <div
                        key={fact.kind}
                        style={{ "--i": i } as CSSProperties}
                      >
                        <dt>
                          <Icon aria-hidden />
                          {fact.label}
                        </dt>
                        <dd>{fact.value}</dd>
                      </div>
                    );
                  })}
                </dl>
              )}
              <div className={styles.actions}>
                <Link
                  href={selected.href ?? `/mbbs/abroad/${selected.slug}`}
                  className={styles.cta}
                >
                  <span>Explore {selected.name}</span>
                  <span aria-hidden className={styles.ctaIcon}>
                    <LuArrowUpRight />
                  </span>
                </Link>
                <ModalTrigger
                  variant="custom"
                  aria-label={`Apply for ${program} in ${selected.name}`}
                  className={styles.ghost}
                  text="Apply Now"
                />
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
