"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import {
  LuArrowLeft,
  LuArrowRight,
  LuArrowUpRight,
  LuBookOpen,
  LuCheck,
  LuFlaskConical,
  LuHospital,
  LuMicroscope,
  LuStethoscope,
} from "react-icons/lu";
import type { IconType } from "react-icons";
import ContainerWrapper from "@/components/ContainerWrapper";
import ModalTrigger from "@/components/ModalTrigger";
import type { AbroadFullPageCopy } from "@/constants/abroad/abroadFullPageRegistry";
import styles from "./MbbsSylabusAbroad.module.css";

type Year = AbroadFullPageCopy["syllabus"]["years"][number];
type Stage = {
  key: "pre" | "para" | "clinical" | "intern";
  label: string;
  icon: IconType;
};

const stages: Record<Stage["key"], Stage> = {
  pre: { key: "pre", label: "Pre-clinical", icon: LuMicroscope },
  para: { key: "para", label: "Para-clinical", icon: LuFlaskConical },
  clinical: { key: "clinical", label: "Clinical", icon: LuStethoscope },
  intern: { key: "intern", label: "Internship", icon: LuHospital },
};

function stageOf(year: Year, index: number, total: number): Stage {
  const text = `${year.title} ${year.yearLabel}`;
  if (/intern/i.test(text) || year.badgeTone === "internship")
    return stages.intern;
  if (/para[-\s]?clinical/i.test(text)) return stages.para;
  if (/pre[-\s]?clinical|basic|foundation/i.test(text)) return stages.pre;
  if (/clinical/i.test(text)) return stages.clinical;
  // Fallback by position in a ~6-year programme.
  const at = (index + 1) / Math.max(total, 1);
  return at <= 0.34
    ? stages.pre
    : at <= 0.5
      ? stages.para
      : at < 1
        ? stages.clinical
        : stages.intern;
}

/** Subject chips from `subjectTags`, or from a "A, B, C. Rest." description. */
function subjectsOf(year: Year) {
  if (year.subjectTags?.length)
    return { subjects: year.subjectTags, note: year.description };
  const text = year.description.trim();
  const cut = text.search(/\.\s/);
  const lead = cut > 0 ? text.slice(0, cut) : text.replace(/\.$/, "");
  const parts = lead.split(/,\s*(?![^()]*\))/).map((p) => p.trim());
  if (parts.length >= 3 && parts.every((p) => p.length <= 48))
    return {
      subjects: parts,
      note: cut > 0 ? text.slice(cut + 1).trim() : "",
    };
  return { subjects: [], note: text };
}

const yearNo = (label: string, index: number) =>
  label.match(/\d+/)?.[0] ?? String(index + 1);

export default function MbbsSylabusAbroad({
  content,
  showCurriculumHighlights = false,
}: {
  content: AbroadFullPageCopy["syllabus"];
  showCurriculumHighlights?: boolean;
}) {
  const years = content.years;
  const total = years.length;
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<"idle" | "wait" | "play">("idle");
  const rootRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const node = rootRef.current;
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
      { threshold: 0.2 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const go = (next: number) => {
    const clamped = Math.max(0, Math.min(total - 1, next));
    setIndex(clamped);
    return clamped;
  };

  const onRailKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const delta = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    const jump = e.key === "Home" ? 0 : e.key === "End" ? total - 1 : null;
    if (!delta && jump === null) return;
    e.preventDefault();
    const next = go(jump ?? index + delta);
    tabRefs.current[next]?.focus();
  };

  const year = years[index];
  if (!year) return null;
  const stage = stageOf(year, index, total);
  const StageIcon = stage.icon;
  const { subjects, note } = subjectsOf(year);
  const progress = total > 1 ? (index / (total - 1)) * 100 : 100;

  return (
    <section
      id="mbbs-syllabus"
      aria-labelledby="mbbs-syllabus-heading"
      className={styles.section}
    >
      <ContainerWrapper>
        <div ref={rootRef} data-phase={phase} className={styles.layout}>
          <div className={styles.intro}>
            <p className={`${styles.eyebrow} type-eyebrow`}>
              <span aria-hidden className={styles.eyebrowLine} />
              {content.eyebrow}
            </p>
            <h2 id="mbbs-syllabus-heading" className="type-section-title mt-3">
              {content.titlePrimary}{" "}
              <span className={styles.accent}>{content.titleAccent}</span>
            </h2>
            <p className={`${styles.lede} type-section-copy`}>
              {content.subtitle}
            </p>

            {/* Degree meter */}
            <div className={styles.meter} aria-hidden>
              <div className={styles.meterHead}>
                <span>Your degree progress</span>
                <b>
                  Year {yearNo(year.yearLabel, index)} of {total}
                </b>
              </div>
              <div className={styles.meterBar}>
                <span
                  style={
                    { "--p": (index + 1) / Math.max(total, 1) } as CSSProperties
                  }
                />
              </div>
              <ul className={styles.legend}>
                {Object.values(stages)
                  .filter((s) =>
                    years.some((y, i) => stageOf(y, i, total).key === s.key),
                  )
                  .map((s) => (
                    <li
                      key={s.key}
                      className={styles[s.key]}
                      data-on={s.key === stage.key || undefined}
                    >
                      <span />
                      {s.label}
                    </li>
                  ))}
              </ul>
            </div>

            <ModalTrigger variant="custom" className={styles.cta}>
              <span>Learn More About MBBS Syllabus</span>
              <span aria-hidden className={styles.ctaIcon}>
                <LuArrowUpRight />
              </span>
            </ModalTrigger>
          </div>

          <div className={styles.board}>
            {/* Year rail */}
            <div
              className={styles.rail}
              role="tablist"
              aria-label="Syllabus year"
              onKeyDown={onRailKey}
              style={{ "--f": progress / 100, "--n": total } as CSSProperties}
            >
              <span aria-hidden className={styles.track} />
              <span aria-hidden className={styles.trackFill} />
              {years.map((item, i) => {
                const s = stageOf(item, i, total);
                return (
                  <button
                    key={`${item.yearLabel}-${i}`}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`syllabus-tab-${i}`}
                    aria-selected={i === index}
                    aria-controls="syllabus-panel"
                    tabIndex={i === index ? 0 : -1}
                    onClick={() => go(i)}
                    className={`${styles.node} ${styles[s.key]}`}
                    data-done={i < index || undefined}
                    style={{ "--i": i } as CSSProperties}
                  >
                    <span className={styles.dot}>
                      {i < index ? (
                        <LuCheck aria-hidden />
                      ) : (
                        yearNo(item.yearLabel, i)
                      )}
                    </span>
                    <span className={styles.nodeLabel}>{item.yearLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* Year card */}
            <article
              key={index}
              id="syllabus-panel"
              role="tabpanel"
              aria-labelledby={`syllabus-tab-${index}`}
              aria-live="polite"
              className={`${styles.card} ${styles[stage.key]}`}
            >
              <span aria-hidden className={styles.bigNo}>
                {yearNo(year.yearLabel, index).padStart(2, "0")}
              </span>
              <div className={styles.cardHead}>
                <span aria-hidden className={styles.stageIcon}>
                  <StageIcon />
                </span>
                <div>
                  <p className={styles.cardMeta}>
                    {year.yearLabel}
                    <span className={styles.stageChip}>{stage.label}</span>
                  </p>
                  <h3>{year.title}</h3>
                </div>
              </div>
              {subjects.length > 0 && (
                <ul className={styles.subjects} aria-label="Subjects">
                  {subjects.map((subject, i) => (
                    <li key={subject} style={{ "--i": i } as CSSProperties}>
                      <LuBookOpen aria-hidden />
                      {subject}
                    </li>
                  ))}
                </ul>
              )}
              {note && <p className={styles.note}>{note}</p>}
            </article>

            <div className={styles.nav}>
              <span className={styles.count}>
                <b>{String(index + 1).padStart(2, "0")}</b> /{" "}
                {String(total).padStart(2, "0")}
              </span>
              <button
                type="button"
                aria-label="Previous syllabus year"
                disabled={index === 0}
                onClick={() => go(index - 1)}
                className={styles.arrow}
              >
                <LuArrowLeft />
              </button>
              <button
                type="button"
                aria-label="Next syllabus year"
                disabled={index === total - 1}
                onClick={() => go(index + 1)}
                className={styles.arrow}
              >
                <LuArrowRight />
              </button>
            </div>
            {content.footerNote && (
              <p className={styles.footer}>{content.footerNote}</p>
            )}
          </div>
        </div>

        {showCurriculumHighlights && (
          <aside className={styles.highlights}>
            <span aria-hidden className={styles.highlightsIcon}>
              <LuBookOpen />
            </span>
            <div>
              <h3>Curriculum Highlights</h3>
              <p>
                Explore the programme&apos;s academic subjects and practical
                training. Course structure and requirements vary by university;
                our counsellors can help you find the latest details.
              </p>
            </div>
          </aside>
        )}
      </ContainerWrapper>
    </section>
  );
}
