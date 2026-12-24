"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import Image from "next/image";
import type { IconType } from "react-icons";
import {
  LuArrowLeft,
  LuArrowRight,
  LuArrowUpRight,
  LuBadgeCheck,
  LuCheck,
  LuClipboardCheck,
  LuCloudSnow,
  LuGlobe,
  LuGraduationCap,
  LuLanguages,
  LuScale,
  LuShieldCheck,
  LuSparkles,
  LuThumbsUp,
  LuTriangleAlert,
  LuUsers,
  LuWallet,
} from "react-icons/lu";
import ContainerWrapper from "@/components/ContainerWrapper";
import ModalTrigger from "@/components/ModalTrigger";
import type { AbroadConsiderBeforeContent } from "@/constants/abroad/russiaAbroadConstent";
import styles from "./ConsiderBeforeAbroad.module.css";

const iconRules: [RegExp, IconType][] = [
  [/safe|secur/i, LuShieldCheck],
  [/nmc|guideline|regulat|recogni|who\b/i, LuBadgeCheck],
  [/geograph|climate|winter|weather|°c/i, LuCloudSnow],
  [/valid|degree|portable|ects|bologna/i, LuShieldCheck],
  [/accredit|list|approved|fraud|verify/i, LuClipboardCheck],
  [/entrance|exam|eligib|neet|next|fmge|merit/i, LuGraduationCap],
  [/financ|fee|cost|currency|exchange|₹|usd|donation/i, LuWallet],
  [/language|english|russian|kazakh|georgian/i, LuLanguages],
  [/student|community|indian|food|peer|cultur/i, LuUsers],
  [/country|city|cities|embassy/i, LuGlobe],
];
const iconFor = (text: string) =>
  iconRules.find(([rule]) => rule.test(text))?.[1] ?? LuSparkles;

function trackSpot(e: PointerEvent<HTMLElement>) {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - box.top}px`);
}

function useScrollPhase() {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"idle" | "wait" | "play">("idle");
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (node.getBoundingClientRect().top < window.innerHeight) return;
    setPhase("wait");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setPhase("play");
        observer.disconnect();
      },
      { threshold: 0.12 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return [ref, phase] as const;
}

/* ---------- Titled points: interactive briefing ---------- */
function Briefing({
  points,
}: {
  points: { title: string; description: string }[];
}) {
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState<Set<number>>(() => new Set([0]));
  const [ref, phase] = useScrollPhase();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const go = (index: number, focus = false) => {
    const next = (index + points.length) % points.length;
    setActive(next);
    setSeen((prev) => new Set(prev).add(next));
    if (focus) tabRefs.current[next]?.focus();
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const keys: Record<string, number> = {
      ArrowDown: active + 1,
      ArrowRight: active + 1,
      ArrowUp: active - 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: points.length - 1,
    };
    if (!(e.key in keys)) return;
    e.preventDefault();
    go(keys[e.key], true);
  };

  const point = points[active];
  const Icon = iconFor(point.title + " " + point.description);
  const done = seen.size === points.length;

  return (
    <div ref={ref} data-phase={phase} className={styles.briefing}>
      <div className={styles.rail}>
        <div className={styles.progress} data-done={done || undefined}>
          <span className={styles.progressText} aria-live="polite">
            {done ? (
              <>
                <LuCheck aria-hidden /> All {points.length} points reviewed
              </>
            ) : (
              <>
                <strong>{seen.size}</strong> of {points.length} points reviewed
              </>
            )}
          </span>
          <span aria-hidden className={styles.progressBar}>
            <span
              style={{ transform: `scaleX(${seen.size / points.length})` }}
            />
          </span>
        </div>

        <div
          role="tablist"
          aria-orientation="vertical"
          aria-label="Points to consider"
          className={styles.tabs}
        >
          {points.map((item, i) => {
            const TabIcon = iconFor(item.title + " " + item.description);
            const on = i === active;
            return (
              <button
                key={item.title}
                ref={(node) => {
                  tabRefs.current[i] = node;
                }}
                type="button"
                role="tab"
                id={`consider-tab-${i}`}
                aria-selected={on}
                aria-controls="consider-panel"
                tabIndex={on ? 0 : -1}
                className={styles.tab}
                data-seen={seen.has(i) || undefined}
                style={{ "--i": i } as CSSProperties}
                onClick={() => go(i)}
                onKeyDown={onKey}
              >
                <span aria-hidden className={styles.tabIcon}>
                  <TabIcon />
                </span>
                <span className={styles.tabTitle}>{item.title}</span>
                <span aria-hidden className={styles.tabMark}>
                  {seen.has(i) && !on ? (
                    <LuCheck />
                  ) : (
                    String(i + 1).padStart(2, "0")
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <article
        id="consider-panel"
        role="tabpanel"
        aria-labelledby={`consider-tab-${active}`}
        className={styles.panel}
      >
        <div className={styles.photo}>
          <Image
            src="/images/whatismbbs.png"
            alt=""
            fill
            sizes="(min-width: 1024px) 420px, 100vw"
            className={styles.photoImg}
          />
          <span aria-hidden className={styles.photoShade} />
          <span aria-hidden key={`n-${active}`} className={styles.bigNum}>
            {String(active + 1).padStart(2, "0")}
          </span>
        </div>
        <div key={active} className={styles.panelBody}>
          <span className={styles.panelKicker}>
            <span aria-hidden className={styles.panelIcon}>
              <Icon />
            </span>
            Point {active + 1} of {points.length}
          </span>
          <h3 className={styles.panelTitle}>{point.title}</h3>
          <p className={styles.panelText}>{point.description}</p>
        </div>
        <div className={styles.panelNav}>
          <button
            type="button"
            className={styles.navBtn}
            onClick={() => go(active - 1)}
            aria-label="Previous point"
          >
            <LuArrowLeft aria-hidden />
          </button>
          <span aria-hidden className={styles.dots}>
            {points.map((item, i) => (
              <i key={item.title} data-on={i === active || undefined} />
            ))}
          </span>
          <button
            type="button"
            className={styles.navBtn}
            data-primary
            onClick={() => go(active + 1)}
            aria-label="Next point"
          >
            <LuArrowRight aria-hidden />
          </button>
        </div>
      </article>
    </div>
  );
}

/* ---------- Advantages vs challenges: balance board ---------- */
function Balance({ content }: { content: AbroadConsiderBeforeContent }) {
  const [ref, phase] = useScrollPhase();
  const columns = [
    {
      key: "pro",
      title: content.advantagesTitle,
      items: content.advantages,
      Icon: LuThumbsUp,
    },
    {
      key: "con",
      title: content.challengesTitle,
      items: content.challenges,
      Icon: LuTriangleAlert,
    },
  ] as const;

  return (
    <div ref={ref} data-phase={phase} className={styles.balance}>
      <div aria-hidden className={styles.scale}>
        <span className={styles.scaleCount} data-side="pro">
          {content.advantages.length}
        </span>
        <span className={styles.scaleIcon}>
          <LuScale />
        </span>
        <span className={styles.scaleCount} data-side="con">
          {content.challenges.length}
        </span>
      </div>
      <div className={styles.columns}>
        {columns.map(({ key, title, items, Icon }, c) => (
          <section
            key={key}
            className={styles.column}
            data-side={key}
            aria-label={title}
          >
            <header className={styles.columnHead}>
              <span aria-hidden className={styles.columnIcon}>
                <Icon />
              </span>
              <h3>{title}</h3>
              <span className={styles.columnCount}>{items.length}</span>
            </header>
            <ul className={styles.items}>
              {items.map((text, i) => {
                const ItemIcon = iconFor(text);
                return (
                  <li
                    key={text}
                    className={styles.item}
                    style={{ "--i": i + c * 0.5 } as CSSProperties}
                    onPointerMove={trackSpot}
                  >
                    <span aria-hidden className={styles.itemIcon}>
                      <ItemIcon />
                    </span>
                    <p>{text}</p>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

export default function ConsiderBeforeAbroad({
  content,
}: {
  content: AbroadConsiderBeforeContent;
}) {
  const points = content.points ?? [];

  return (
    <section
      aria-labelledby="consider-before-heading"
      className={styles.section}
    >
      <ContainerWrapper>
        <header className={styles.header}>
          <div className={styles.intro}>
            <p className="flex items-center gap-3 type-eyebrow text-primary-button">
              <span aria-hidden className="h-px w-8 bg-current" />
              {content.eyebrow}
            </p>
            <h2
              id="consider-before-heading"
              className="mt-3 type-section-title text-[#102941]"
            >
              {content.title}
            </h2>
            <p className="type-section-copy mt-3 text-[#455e70]">
              {content.subtitle}
            </p>
          </div>
        </header>

        {points.length ? (
          <Briefing points={points} />
        ) : (
          <Balance content={content} />
        )}

        <div className={styles.footer}>
          <p className={styles.footerNote}>
            <LuShieldCheck aria-hidden />
            Every point here has a plan. Our counsellors walk you through each
            one before you apply.
          </p>
          <ModalTrigger variant="custom" className={styles.cta}>
            <span className={styles.ctaLabel}>Start Your MBBS Journey</span>
            <span aria-hidden className={styles.ctaIcon}>
              <LuArrowUpRight />
            </span>
          </ModalTrigger>
        </div>
      </ContainerWrapper>
    </section>
  );
}
