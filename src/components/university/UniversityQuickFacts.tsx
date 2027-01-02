"use client";

import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
import type { IconType } from "react-icons";
import {
  LuArrowUpRight,
  LuBadgeCheck,
  LuBookOpen,
  LuBuilding2,
  LuCalendarDays,
  LuClock,
  LuGlobe,
  LuGraduationCap,
  LuHeadset,
  LuLanguages,
  LuMapPin,
  LuSparkles,
  LuWallet,
} from "react-icons/lu";
import ContainerWrapper from "@/components/ContainerWrapper";
import ModalTrigger from "@/components/ModalTrigger";
import styles from "./UniversityQuickFacts.module.css";

export type UniversityQuickFact = { label: string; value: string };

type Phase = "idle" | "wait" | "play";

const iconRules: [RegExp, IconType][] = [
  [/destination|campus|location|city/i, LuGlobe],
  [/teach|curriculum|course|programme|program/i, LuBookOpen],
  [/support|guidance|help/i, LuHeadset],
  [/intake|session|month/i, LuCalendarDays],
  [/duration|year/i, LuClock],
  [/fee|cost|tuition/i, LuWallet],
  [/language|medium/i, LuLanguages],
  [/recogni|accredit|nmc|who/i, LuBadgeCheck],
  [/degree|qualification/i, LuGraduationCap],
  [/hostel|accommodation/i, LuBuilding2],
];

const iconFor = (label: string) =>
  iconRules.find(([rule]) => rule.test(label))?.[1] ?? LuSparkles;

function monogram(name: string) {
  return name
    .split(/\s+/)
    .filter((word) => /^[A-Z]/.test(word))
    .map((word) => word[0])
    .join("")
    .slice(0, 4);
}

function trackSpot(event: PointerEvent<HTMLElement>) {
  const box = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty(
    "--mx",
    `${event.clientX - box.left}px`,
  );
  event.currentTarget.style.setProperty("--my", `${event.clientY - box.top}px`);
}

export default function UniversityQuickFacts({
  name,
  country,
  countryHref,
  facts,
}: {
  name: string;
  country: string;
  countryHref?: string;
  facts: UniversityQuickFact[];
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("idle");

  useEffect(() => {
    const node = rootRef.current;
    if (
      !node ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      node.getBoundingClientRect().top < window.innerHeight
    )
      return;
    setPhase("wait");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setPhase("play");
      },
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const count = String(facts.length).padStart(2, "0");

  return (
    <section
      id="quick-facts"
      aria-labelledby="quick-facts-title"
      className={styles.section}
    >
      <ContainerWrapper>
        <div ref={rootRef} data-phase={phase} className={styles.wrap}>
          <header className={styles.head}>
            <div className={styles.headCopy}>
              <p className={`${styles.eyebrow} type-eyebrow`}>
                <span aria-hidden className={styles.eyebrowLine} />
                At a glance
              </p>
              <h2
                id="quick-facts-title"
                className={`${styles.title} type-section-title`}
              >
                {name} <span className={styles.accent}>Quick Facts</span>
              </h2>
              <p className={`${styles.lede} type-section-copy`}>
                Explore key information and discuss your study options with our
                counsellors.
              </p>
            </div>
            <ModalTrigger variant="custom" className={styles.cta}>
              <span className={styles.ctaLabel}>Talk to an Expert</span>
              <span aria-hidden className={styles.ctaIcon}>
                <LuArrowUpRight />
              </span>
            </ModalTrigger>
          </header>

          <div className={styles.board}>
            <aside className={styles.idCard} onPointerMove={trackSpot}>
              <span aria-hidden className={styles.idRing}>
                <span className={styles.idMonogram}>{monogram(name)}</span>
              </span>
              <div className={styles.idBody}>
                <p className={styles.idKicker}>University snapshot</p>
                <p className={styles.idName}>{name}</p>
                {countryHref ? (
                  <Link href={countryHref} className={styles.idCountry}>
                    <LuMapPin aria-hidden />
                    MBBS in {country}
                  </Link>
                ) : (
                  <span className={styles.idCountry}>
                    <LuMapPin aria-hidden />
                    MBBS in {country}
                  </span>
                )}
              </div>
              <p className={styles.idCount}>
                <b aria-hidden>{count}</b>
                <span>key facts to know before you apply</span>
              </p>
            </aside>

            <dl className={styles.grid}>
              {facts.map((fact, index) => {
                const Icon = iconFor(fact.label);
                return (
                  <div
                    key={fact.label}
                    className={styles.fact}
                    style={{ "--i": index } as CSSProperties}
                    onPointerMove={trackSpot}
                  >
                    <span aria-hidden className={styles.factNo}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span aria-hidden className={styles.factIcon}>
                      <Icon />
                    </span>
                    <dt className={styles.factLabel}>{fact.label}</dt>
                    <dd className={styles.factValue}>{fact.value}</dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>
      </ContainerWrapper>
    </section>
  );
}
