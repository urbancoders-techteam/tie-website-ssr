"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
import Image from "next/image";
import type { IconType } from "react-icons";
import {
  LuBuilding2,
  LuGraduationCap,
  LuMicroscope,
  LuPlaneTakeoff,
  LuStethoscope,
} from "react-icons/lu";
import { realStudentsJourneysContent } from "@/constants/study_abroad/realStudentsJourneys";
import type { AbroadFullPageCopy } from "@/constants/abroad/abroadFullPageRegistry";
import styles from "./CareerOpportunitiesAbroad.module.css";

type Group = "india" | "abroad" | "beyond";

const GROUPS: Record<Group, string> = {
  india: "In India",
  abroad: "Abroad",
  beyond: "Beyond clinic",
};

const DESTINATIONS: [RegExp, string][] = [
  [/\b(uk|united kingdom|nhs|plab)\b/i, "GB"],
  [/\b(usa|united states|usmle)\b/i, "US"],
  [/\b(australia|amc)\b/i, "AU"],
  [/\b(germany|europe)\b/i, "DE"],
  [/\bgulf\b/i, "GCC"],
  [/\bcentral asia|cis\b/i, "CIS"],
  [/\brussia\b/i, "RU"],
  [/\buzbekistan\b/i, "UZ"],
  [/\bkyrgyzstan\b/i, "KG"],
  [/\bkazakhstan\b/i, "KZ"],
  [/\bgeorgia\b/i, "GE"],
  [/\bindia\b/i, "IN"],
];

function describe(title: string) {
  const group: Group = /research|admin|management/i.test(title)
    ? "beyond"
    : /india|^(pg|md\/ms)\b|postgrad/i.test(title)
      ? "india"
      : "abroad";
  // "Practice in UK (PLAB)" → PLAB, "USMLE — Practice in USA" → USMLE
  const exam =
    title.match(/\(([A-Z][A-Z0-9 ]{1,9})\)/)?.[1] ??
    title.match(/^([A-Z]{3,6})\s+[—–-]\s/)?.[1];
  const code =
    group === "beyond"
      ? undefined
      : DESTINATIONS.find(([pattern]) => pattern.test(title))?.[1];
  const icon: IconType =
    group === "beyond"
      ? /research/i.test(title)
        ? LuMicroscope
        : LuBuilding2
      : group === "india"
        ? /pg|md\/ms|postgrad|speciali/i.test(title)
          ? LuGraduationCap
          : LuStethoscope
        : LuPlaneTakeoff;
  return { group, exam, code, icon };
}

export default function CareerOpportunitiesAbroad({
  content,
}: {
  content: AbroadFullPageCopy["career"];
}) {
  const items = content.items.map((item) => ({
    ...item,
    ...describe(item.title),
  }));
  const groups = (Object.keys(GROUPS) as Group[]).filter((g) =>
    items.some((i) => i.group === g),
  );
  const countries = new Set(
    items.flatMap((i) => (i.code && i.code !== "IN" ? [i.code] : [])),
  ).size;
  const photo = realStudentsJourneysContent.gallery[3];

  const [filter, setFilter] = useState<Group | "all">("all");
  const rootRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"idle" | "wait" | "play">("idle");

  useEffect(() => {
    const node = rootRef.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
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

  // Desktop: cards scroll inside a box that shows ~2.2 rows, so the column
  // ends level with the panel. Measured on "All paths" and kept while filtering.
  const gridRef = useRef<HTMLUListElement>(null);
  const [cap, setCap] = useState<number>();
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    grid.scrollTop = 0;
    setAtEnd(false);
    if (filter !== "all") return;
    const measure = () => {
      const cards = [...grid.children] as HTMLElement[];
      const tops = [...new Set(cards.map((c) => c.offsetTop))].sort(
        (a, b) => a - b,
      );
      const third = cards.find((c) => c.offsetTop === tops[2]);
      setCap(
        third ? Math.round(tops[2] + third.offsetHeight * 0.2) : undefined,
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(grid);
    return () => observer.disconnect();
  }, [filter]);

  const onScroll = () => {
    const grid = gridRef.current;
    if (grid)
      setAtEnd(grid.scrollTop + grid.clientHeight >= grid.scrollHeight - 4);
  };

  const spot = (e: PointerEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - box.top}px`);
  };

  const shown = items.filter((i) => filter === "all" || i.group === filter);

  return (
    <section
      id="career-opportunities-abroad"
      aria-labelledby="career-opportunities-heading"
      className={styles.section}
    >
      <div ref={rootRef} data-phase={phase} className={styles.wrap}>
        <header className={styles.head}>
          {content.eyebrow && (
            <p className={`${styles.eyebrow} type-eyebrow`}>
              <span aria-hidden className={styles.eyebrowLine} />
              {content.eyebrow}
            </p>
          )}
          <h2
            id="career-opportunities-heading"
            className="mt-3 type-section-title"
          >
            {content.titlePrimary}{" "}
            <span className={styles.accent}>{content.titleAccent}</span>
          </h2>
          {content.intro && (
            <p className={`${styles.lede} type-section-copy`}>
              {content.intro}
            </p>
          )}
        </header>

        <div className={styles.layout}>
          <aside className={styles.panel}>
            <div className={styles.photo}>
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1024px) 420px, 100vw"
                className={styles.photoImg}
              />
              <span aria-hidden className={styles.badge}>
                <span className={styles.ring} />
                MD
              </span>
            </div>
            <div className={styles.panelBody}>
              <p className={styles.panelKicker}>One degree.</p>
              <p className={styles.panelTitle}>Many pathways.</p>
              <dl className={styles.stats}>
                <div>
                  <dt>Career paths</dt>
                  <dd>{items.length}</dd>
                </div>
                {countries > 0 && (
                  <div>
                    <dt>Countries abroad</dt>
                    <dd>{countries}</dd>
                  </div>
                )}
              </dl>
              <ul className={styles.codes} aria-hidden>
                {[
                  ...new Set(items.flatMap((i) => (i.code ? [i.code] : []))),
                ].map((code, i) => (
                  <li key={code} style={{ "--k": i } as CSSProperties}>
                    {code}
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div className={styles.main}>
            {groups.length > 1 && (
              <div
                className={styles.filters}
                role="group"
                aria-label="Filter career paths"
              >
                {(["all", ...groups] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    aria-pressed={filter === g}
                    className={styles.filter}
                    onClick={() => setFilter(g)}
                  >
                    {g === "all" ? "All paths" : GROUPS[g]}
                    <span>
                      {g === "all"
                        ? items.length
                        : items.filter((i) => i.group === g).length}
                    </span>
                  </button>
                ))}
              </div>
            )}

            <ul
              ref={gridRef}
              className={styles.grid}
              data-scroll={cap ? "" : undefined}
              data-end={atEnd || undefined}
              style={
                cap ? ({ "--cap": `${cap}px` } as CSSProperties) : undefined
              }
              onScroll={onScroll}
            >
              {shown.map((item, index) => {
                const Icon = item.icon;
                return (
                  <li
                    key={`${filter}-${item.title}`}
                    className={`${styles.card} ${styles[item.group]}`}
                    style={{ "--i": index } as CSSProperties}
                    onPointerMove={spot}
                  >
                    <div className={styles.cardTop}>
                      <span aria-hidden className={styles.icon}>
                        <Icon />
                      </span>
                      <span className={styles.tags}>
                        {item.exam && (
                          <span className={styles.exam}>{item.exam}</span>
                        )}
                        {item.code && (
                          <span aria-hidden className={styles.code}>
                            {item.code}
                          </span>
                        )}
                      </span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </li>
                );
              })}
            </ul>
            {cap && !atEnd && (
              <span aria-hidden className={styles.more}>
                More paths ↓
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
