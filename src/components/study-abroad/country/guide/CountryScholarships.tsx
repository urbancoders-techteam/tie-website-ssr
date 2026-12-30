"use client";

import { useState, type ReactNode } from "react";
import { FiArrowRight, FiBookmark, FiCheck, FiInfo } from "react-icons/fi";
import ModalTrigger from "@/components/ModalTrigger";
import styles from "./CountryScholarships.module.css";

const defaultTasks = [
  "Check eligibility for your nationality and study level.",
  "Review what the award covers and gather your documents.",
  "Confirm the application deadline with the provider.",
];

function GraduationArt() {
  return (
    <svg aria-hidden="true" viewBox="0 0 440 200" className={styles.art}>
      <defs>
        <linearGradient id="capTop" x2="1" y2="1">
          <stop stopColor="#b0ffed" />
          <stop offset=".55" stopColor="#37d5c6" />
          <stop offset="1" stopColor="#009298" />
        </linearGradient>
        <linearGradient id="capBand">
          <stop stopColor="#00697a" />
          <stop offset=".36" stopColor="#19bcb4" />
          <stop offset="1" stopColor="#00465d" />
        </linearGradient>
        <path id="glint" d="M0 -12Q1 -1 10 0Q1 1 0 12Q-1 1 -10 0Q-1 -1 0 -12" />
      </defs>
      <g fill="none" stroke="#73ebda" opacity=".34">
        <ellipse cx="220" cy="105" rx="199" ry="53" transform="rotate(-12 220 105)" strokeDasharray="5 6" />
        <circle cx="220" cy="213" r="196" />
        <circle cx="220" cy="213" r="178" />
      </g>
      <ellipse cx="220" cy="184" rx="89" ry="6" fill="#031d32" opacity=".55"/>
      <g className={styles.cap}>
        <g transform="rotate(-9 220 100)">
          <path fill="url(#capBand)" d="M144 77h152v58q-74 49-152 0Z" />
          <path fill="#003e54" d="M144 82h152v16l-76 28-76-28Z" />
          <path fill="#007e89" d="M91 69h258v9l-129 44L91 78Z" />
          <path fill="url(#capTop)" stroke="#84f8df" d="M91 69l129-44 129 44-129 44Z" />
          <path stroke="#ffcd65" strokeWidth="4" strokeLinecap="round" fill="none" d="M220 68l-92 13-7 45" />
          <ellipse cx="220" cy="67" rx="10" ry="5" fill="#ffe7a0"/>
          <path fill="#ffbc45" d="M117 126q-10 10-10 31l17 3q7-18 0-34Z" />
          <circle cx="121" cy="126" r="6" fill="#ffe7a0"/>
        </g>
      </g>
      <g fill="#ffd574" className={styles.stars}>
        <use href="#glint" x="82" y="53" />
        <use href="#glint" x="355" y="119" />
        <use href="#glint" x="306" y="20" />
        <circle cx="61" cy="126" r="3" />
        <circle cx="383" cy="61" r="4" />
      </g>
    </svg>
  );
}

export type ScholarshipOption = string | { name: string; detail?: string };

/**
 * Shared scholarships section: study-abroad country + university pages and
 * MBBS abroad country pages. Only `id`, `country` and `scholarships` are required.
 */
export default function CountryScholarships({
  id,
  country,
  scholarships,
  titleId = `${id}-title`,
  eyebrow = country,
  title,
  description = "Our counsellors can help you find scholarships that fit your profile, check eligibility and prepare your application.",
  ctaLabel,
  tasks = defaultTasks,
  tasksTitle = "Before you apply",
  note,
}: {
  id: string;
  country: string;
  scholarships: readonly ScholarshipOption[];
  titleId?: string;
  eyebrow?: ReactNode;
  /** Wrap the second line in <span> to get the accent colour. */
  title?: ReactNode;
  description?: ReactNode;
  ctaLabel?: string;
  tasks?: readonly string[];
  tasksTitle?: string;
  /** Closing line under the checklist. */
  note?: ReactNode;
}) {
  const [saved, setSaved] = useState<string[]>([]);
  const [done, setDone] = useState<string[]>([]);
  const action = ctaLabel ?? `Explore Scholarships in ${country}`;
  const options = scholarships.map(item => (typeof item === "string" ? { name: item } : item));

  function toggle(items: string[], item: string) {
    return items.includes(item) ? items.filter(value => value !== item) : [...items, item];
  }

  return (
    <section id={id} aria-labelledby={titleId} className="scroll-mt-36 bg-white py-8 text-[#102941] md:py-10">
      <div className={`${styles.layout} mx-auto max-w-7xl px-4 sm:px-6`}>
        <header className={styles.hero}>
          <p className="flex items-center gap-3 type-eyebrow text-[#85eee0]">
            <span aria-hidden className="h-px w-8 bg-current" />{eyebrow}
          </p>
          <h2 id={titleId} className="mt-4 type-section-title">
            {title ?? <>Scholarships <span>&amp; funding</span></>}
          </h2>
          <p className={styles.description}>{description}</p>
          <ModalTrigger variant="custom" className={styles.cta} aria-label={action}>
            {action} <FiArrowRight aria-hidden />
          </ModalTrigger>
          <GraduationArt />
        </header>
        <div className={styles.content}>
          <div className={styles.heading}>
            <h3>Funding options</h3>
            <span aria-live="polite"><FiBookmark aria-hidden />{saved.length} shortlisted</span>
          </div>
          <ul className={styles.options}>
            {options.map(({ name, detail }, index) => (
              <li key={name}>
                <button type="button" aria-label={`Shortlist ${name}`} aria-pressed={saved.includes(name)}
                  onClick={() => setSaved(current => toggle(current, name))}>
                  <span aria-hidden className={styles.num}>{String(index + 1).padStart(2, "0")}</span>
                  {detail ? (
                    <span className={styles.optionText}>
                      {name}
                      <small>{detail}</small>
                    </span>
                  ) : name}
                  <FiBookmark aria-hidden />
                </button>
              </li>
            ))}
          </ul>
          <aside className={styles.checklist}>
            <div className={styles.heading}>
              <h3>{tasksTitle}</h3>
              <span aria-live="polite">{done.length} of {tasks.length} done</span>
            </div>
            <div className={styles.track} aria-hidden>
              <div style={{ transform: `scaleX(${done.length / tasks.length})` }} />
            </div>
            {tasks.map(task => (
              <label key={task}>
                <input type="checkbox" checked={done.includes(task)}
                  onChange={() => setDone(current => toggle(current, task))} />
                <span aria-hidden><FiCheck /></span>
                {task}
              </label>
            ))}
            {note && <p className={styles.note}><FiInfo aria-hidden />{note}</p>}
          </aside>
        </div>
      </div>
    </section>
  );
}
