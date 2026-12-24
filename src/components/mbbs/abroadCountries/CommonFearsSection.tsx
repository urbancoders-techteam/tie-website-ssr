"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
import { FiCheck } from "react-icons/fi";
import ContainerWrapper from "@/components/ContainerWrapper";
import type { AbroadCountry } from "@/components/mbbs/abroadCountries/AbroadHeroSection";
import {
  abroadDefaultFearsContent,
  abroadDefaultFearsSectionContent,
  type AbroadFearsContent,
} from "@/constants/abroad/russiaAbroadConstent";
import styles from "./CommonFearsSection.module.css";

interface CommonFearsSectionProps {
  country: AbroadCountry;
  /** Full section copy from `*AbroadConstent`. Defaults to `abroadDefaultFearsContent`. */
  fears?: AbroadFearsContent;
}

function interpolateCountryTitle(text: string, countryTitle: string) {
  return text.replace(/\{country\}/g, countryTitle);
}

const pad = (n: number) => String(n).padStart(2, "0");

export default function CommonFearsSection({
  country,
  fears,
}: CommonFearsSectionProps) {
  const content = fears ?? abroadDefaultFearsContent;
  const section = content.section ?? abroadDefaultFearsSectionContent;
  const { title } = country;

  // Fears and answers are paired by position.
  const pairs = content.painPoints.map((fear, i) => ({
    fear,
    answer: content.solutions[i],
  }));
  const total = pairs.length;

  const rowRefs = useRef<(HTMLLIElement | null)[]>([]);
  const listRef = useRef<HTMLOListElement>(null);
  // Server render and reduced motion: everything answered.
  const [resolved, setResolved] = useState<boolean[]>(() =>
    pairs.map(() => true),
  );
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    const list = listRef.current;
    if (!list || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    // Only play the reveal when the section starts below the fold.
    if (list.getBoundingClientRect().top < window.innerHeight) return;

    setArmed(true);
    setResolved(rowRefs.current.map(() => false));
    const timers: number[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = Number((entry.target as HTMLElement).dataset.index);
          observer.unobserve(entry.target);
          timers.push(
            window.setTimeout(() => {
              setResolved((prev) =>
                prev.map((value, i) => (i === index ? true : value)),
              );
            }, 450),
          );
        });
      },
      { threshold: 0.45, rootMargin: "0px 0px -8% 0px" },
    );
    rowRefs.current.forEach((row) => row && observer.observe(row));
    return () => {
      observer.disconnect();
      timers.forEach(window.clearTimeout);
    };
  }, [total]);

  const answered = resolved.filter(Boolean).length;
  const ring = 2 * Math.PI * 22;

  const spot = (e: PointerEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - box.top}px`);
  };

  return (
    <section
      id="common-fears-abroad"
      aria-labelledby="common-fears-title"
      className={styles.section}
    >
      <ContainerWrapper>
        <header className={styles.head}>
          <div>
            <p className={`${styles.eyebrow} type-eyebrow`}>
              <span aria-hidden className={styles.eyebrowLine} />
              {interpolateCountryTitle(section.eyebrow, title)}
            </p>
            <h2 id="common-fears-title" className="mt-3 type-section-title">
              {section.titleLead}
              {title}
              {section.titleMiddle}
              <span className={styles.accent}>{section.titleAccent}</span>
              {section.titleTrail}
            </h2>
            <p className={`${styles.lede} type-section-copy`}>
              {interpolateCountryTitle(section.subtitle, title)}
            </p>
          </div>

          <div
            className={styles.meter}
            aria-hidden
            data-done={answered === total || undefined}
          >
            <svg viewBox="0 0 52 52">
              <circle cx="26" cy="26" r="22" className={styles.meterTrack} />
              <circle
                cx="26"
                cy="26"
                r="22"
                className={styles.meterArc}
                style={{
                  strokeDasharray: `${(answered / total) * ring} ${ring}`,
                }}
              />
            </svg>
            <span className={styles.meterIcon}>
              {answered === total ? <FiCheck /> : "?"}
            </span>
            <span className={styles.meterText}>
              <b key={answered}>
                {answered} of {total}
              </b>
              worries answered
            </span>
          </div>
        </header>

        <div className={styles.columns} aria-hidden>
          <span className={styles.colFear}>
            <span className={styles.colLine} />
            {content.painTitle}
          </span>
          <span />
          <span className={styles.colAnswer}>
            <span className={styles.colLine} />
            {content.solutionTitle}
          </span>
        </div>

        <ol
          ref={listRef}
          className={styles.list}
          data-armed={armed || undefined}
        >
          {pairs.map(({ fear, answer }, index) => (
            <li
              key={fear.title}
              ref={(node) => {
                rowRefs.current[index] = node;
              }}
              data-index={index}
              data-resolved={resolved[index] || undefined}
              className={styles.row}
              style={{ "--i": index } as CSSProperties}
            >
              <article className={styles.fear} onPointerMove={spot}>
                <span aria-hidden className={styles.quote}>
                  “
                </span>
                <p className={styles.tag}>
                  <span className="sr-only">{content.painTitle}: </span>
                  Fear {pad(index + 1)}
                  <span aria-hidden className={styles.addressed}>
                    <FiCheck /> Addressed
                  </span>
                </p>
                <div className={styles.cardBody}>
                  <span aria-hidden className={styles.icon}>
                    {fear.icon}
                  </span>
                  <div className={styles.copy}>
                    <h3>{fear.title}</h3>
                    <p>{fear.description}</p>
                  </div>
                </div>
              </article>

              <div className={styles.bridge} aria-hidden>
                <span className={styles.beam} />
                <span className={styles.spark} />
                <span className={styles.node}>
                  <span className={styles.nodeQ}>?</span>
                  <FiCheck className={styles.nodeCheck} />
                </span>
              </div>

              {answer && (
                <article className={styles.answer} onPointerMove={spot}>
                  <p className={styles.tag}>
                    <span className="sr-only">{content.solutionTitle}: </span>
                    <FiCheck aria-hidden className={styles.tagCheck} />
                    Our answer
                  </p>
                  <div className={styles.cardBody}>
                    <span aria-hidden className={styles.icon}>
                      {answer.icon}
                    </span>
                    <div className={styles.copy}>
                      <h3>{answer.title}</h3>
                      <p>{answer.description}</p>
                    </div>
                  </div>
                </article>
              )}
            </li>
          ))}
        </ol>
      </ContainerWrapper>
    </section>
  );
}
