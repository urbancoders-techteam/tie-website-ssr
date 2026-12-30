"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { LuCheck, LuInfo } from "react-icons/lu";
import type { GuideCell, GuideTableData } from "./types";
import styles from "./GuideTable.module.css";

function Cell({ value }: { value: GuideCell }) {
  if (typeof value === "string") return <>{value}</>;
  return (
    <ul className={styles.list}>
      {value.map((line) => {
        const [label, ...rest] = line.split(": ");
        return (
          <li key={line}>
            {rest.length ? (
              <>
                <b>{label}</b> {rest.join(": ")}
              </>
            ) : (
              line
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** Reveal rows once the table scrolls into view. */
function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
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
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return { ref, phase };
}

/** Responsive comparison table: a table on wide screens, stacked cards on phones. */
export function GuideTable({ table }: { table: GuideTableData }) {
  const { ref, phase } = useReveal<HTMLDivElement>();
  const valueColumns = table.columns.slice(1);

  return (
    <div ref={ref} data-phase={phase} className={styles.wrap}>
      {table.title && <h3 className={styles.title}>{table.title}</h3>}
      <div className={styles.frame}>
        <table className={styles.table}>
          <caption className="sr-only">{table.caption}</caption>
          <thead>
            <tr>
              {table.columns.map((column, index) => (
                <th
                  key={column}
                  scope="col"
                  data-highlight={index === table.highlight || undefined}
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, rowIndex) => (
              <tr key={rowIndex} style={{ "--i": rowIndex } as CSSProperties}>
                <th scope="row">
                  <span className={styles.rowLabel}>
                    <span aria-hidden className={styles.dot}>
                      <LuCheck />
                    </span>
                    <Cell value={row[0]} />
                  </span>
                </th>
                {row.slice(1).map((cell, index) => (
                  <td
                    key={index}
                    data-label={valueColumns[index]}
                    data-highlight={index + 1 === table.highlight || undefined}
                  >
                    <Cell value={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.note && (
        <p className={styles.note}>
          <LuInfo aria-hidden />
          {table.note}
        </p>
      )}
    </div>
  );
}

/** Section wrapper with an eyebrow, heading, intro and one or more tables. */
export function GuideTableSection({
  id,
  eyebrow,
  title,
  intro,
  tables,
  children,
  tone = "white",
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  tables: readonly GuideTableData[];
  children?: ReactNode;
  tone?: "white" | "tint";
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`scroll-mt-36 py-8 text-[#102941] md:py-10 ${
        tone === "tint" ? "bg-[#f3f8f7]" : "bg-white"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="flex items-center gap-3 type-eyebrow text-primary-button">
          <span aria-hidden className="h-px w-8 bg-current" />
          {eyebrow}
        </p>
        <h2 id={`${id}-title`} className="mt-3 type-section-title">
          {title}
        </h2>
        {intro && (
          <p className="type-section-copy mt-3 max-w-4xl text-[#455e70]">
            {intro}
          </p>
        )}
        <div className={styles.stack}>
          {tables.map((table) => (
            <GuideTable key={table.caption} table={table} />
          ))}
        </div>
        {children}
      </div>
    </section>
  );
}

/** Two-column eligibility cards, e.g. Bachelor's vs Master's. */
export function GuideEligibility({
  groups,
  note,
  heading = "Eligibility criteria",
}: {
  groups: readonly { title: string; items: readonly string[] }[];
  note?: string;
  heading?: string;
}) {
  const { ref, phase } = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} data-phase={phase} className={styles.eligibility}>
      <h3 className={styles.title}>{heading}</h3>
      <div className={styles.eligibilityGrid}>
        {groups.map((group, index) => (
          <article
            key={group.title}
            className={styles.eligibilityCard}
            style={{ "--i": index } as CSSProperties}
          >
            <span aria-hidden className={styles.level}>
              {String(index + 1).padStart(2, "0")}
            </span>
            <h4>{group.title}</h4>
            <ul>
              {group.items.map((item) => (
                <li key={item}>
                  <span aria-hidden>
                    <LuCheck />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      {note && (
        <p className={styles.note}>
          <LuInfo aria-hidden />
          {note}
        </p>
      )}
    </div>
  );
}

/** Highlighted callout used for short editorial notes. */
export function GuideCallout({
  title,
  paragraphs,
}: {
  title: string;
  paragraphs: readonly string[];
}) {
  return (
    <aside className={styles.callout}>
      <h3>{title}</h3>
      {paragraphs.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </aside>
  );
}
