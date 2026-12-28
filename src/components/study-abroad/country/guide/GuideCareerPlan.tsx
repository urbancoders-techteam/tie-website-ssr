"use client";

import { useState, type CSSProperties } from "react";
import { LuCheck, LuClock, LuArrowUpRight } from "react-icons/lu";
import ModalTrigger from "@/components/ModalTrigger";
import styles from "./GuideCareerPlan.module.css";

/** Career-readiness checklist with a "transition period" timeline card. */
export default function GuideCareerPlan({
  id,
  country,
  title,
  intro,
  steps,
  transition,
}: {
  id: string;
  country: string;
  title: string;
  intro: string;
  steps: readonly string[];
  transition: { title: string; paragraphs: readonly string[] };
}) {
  const [done, setDone] = useState<number[]>([]);
  const progress = done.length / steps.length;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-36 bg-[#f6fbfa] py-8 text-[#102941] md:py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="flex items-center gap-3 type-eyebrow text-primary-button">
          <span aria-hidden className="h-px w-8 bg-current" />
          After graduation
        </p>
        <h2 id={`${id}-title`} className="mt-3 type-section-title">
          {title} <span className="text-primary-button">in {country}</span>
        </h2>
        <p className="type-section-copy mt-3 max-w-4xl text-[#455e70]">
          {intro}
        </p>

        <div className={styles.layout}>
          <div className={styles.plan}>
            <div className={styles.planHead}>
              <h3>Prepare before you graduate</h3>
              <span role="status">
                {done.length} of {steps.length} ready
              </span>
            </div>
            <div className={styles.track} aria-hidden>
              <div style={{ transform: `scaleX(${progress})` }} />
            </div>
            <ol className={styles.steps}>
              {steps.map((step, index) => {
                const checked = done.includes(index);
                return (
                  <li key={step} style={{ "--i": index } as CSSProperties}>
                    <label data-checked={checked || undefined}>
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() =>
                          setDone((current) =>
                            current.includes(index)
                              ? current.filter((value) => value !== index)
                              : [...current, index],
                          )
                        }
                      />
                      <span aria-hidden className={styles.num}>
                        {checked ? (
                          <LuCheck />
                        ) : (
                          String(index + 1).padStart(2, "0")
                        )}
                      </span>
                      <span>{step}</span>
                    </label>
                  </li>
                );
              })}
            </ol>
          </div>

          <aside className={styles.transition}>
            <span aria-hidden className={styles.glow} />
            <div className={styles.timeline} aria-hidden>
              <span className={styles.dial}>
                <LuClock />
              </span>
              <span className={styles.months}>
                <b>12</b> months
              </span>
            </div>
            <h3>{transition.title}</h3>
            {transition.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <ModalTrigger
              variant="custom"
              aria-label={`Plan your career in ${country}`}
              className={styles.cta}
            >
              <span>Plan My Career Path</span>
              <span aria-hidden className={styles.ctaIcon}>
                <LuArrowUpRight />
              </span>
            </ModalTrigger>
          </aside>
        </div>
      </div>
    </section>
  );
}
