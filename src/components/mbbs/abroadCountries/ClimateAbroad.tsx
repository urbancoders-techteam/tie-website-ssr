"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { FiMapPin } from "react-icons/fi";
import ContainerWrapper from "@/components/ContainerWrapper";
import type { AbroadFullPageCopy } from "@/constants/abroad/abroadFullPageRegistry";
import styles from "./ClimateAbroad.module.css";

/* Climate band used by the MBBS abroad country page and the MBBS university page.
   Accepts every row shape the country copy uses:
     { city: "Kazan (KSMU)",        ranges: "Winter: -15 to -25°C | Summer: 22–28°C" }
     { city: "Summer (Jun–Aug)",    ranges: "28–35°C — Hot, sunny, and dry." }
     { city: "Almaty Winter (Dec–Feb)", ranges: "-5 to -15°C — Cold but manageable." }
     { city: "Winter",              ranges: "0°C to -5°C" } */

type ClimateContent = AbroadFullPageCopy["accommodation"]["climate"];
type Season = "winter" | "spring" | "summer" | "autumn";

const SEASONS: Season[] = ["winter", "spring", "summer", "autumn"];
const SEASON_META: Record<Season, { icon: string; label: string }> = {
  winter: { icon: "❄️", label: "Winter" },
  spring: { icon: "🌸", label: "Spring" },
  summer: { icon: "☀️", label: "Summer" },
  autumn: { icon: "🍂", label: "Autumn" },
};

type Reading = {
  season: Season;
  months?: string;
  text: string;
  note?: string;
  lo?: number;
  hi?: number;
};
type Row = { key: string; place?: string; readings: Reading[] };

function seasonIn(text: string): Season | undefined {
  const word = text
    .match(/\b(winter|spring|summer|autumn|fall)\b/i)?.[1]
    .toLowerCase();
  return word ? ((word === "fall" ? "autumn" : word) as Season) : undefined;
}

function reading(season: Season, raw: string, months?: string): Reading {
  const [temp, ...rest] = raw.split(/\s+[—–]\s+/);
  // "-10 to -20", "20–25", "0°C to -5°C": a minus sign only when not right after a digit.
  const nums = (temp.match(/(?<!\d)-?\d+(?:\.\d+)?/g) ?? []).map(Number);
  return {
    season,
    months,
    text: temp.trim(),
    note: rest.join(" — ").trim() || undefined,
    lo: nums.length ? Math.min(...nums) : undefined,
    hi: nums.length ? Math.max(...nums) : undefined,
  };
}

function toRows(content: ClimateContent): Row[] {
  const rows: Row[] = [];
  content.rows.forEach((row, index) => {
    // "(Dec–Feb)" is a month range; "(KSMU)" stays part of the place name.
    const monthGroup = row.city.match(
      /\(([^)]*\b(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[^)]*)\)/i,
    );
    const months = monthGroup?.[1];
    const place =
      row.city
        .replace(monthGroup?.[0] ?? "", "")
        .replace(/\b(winter|spring|summer|autumn|fall)\b/gi, "")
        .trim() || undefined;

    const readings = row.ranges.includes(":")
      ? row.ranges.split("|").flatMap((part) => {
          const [label, ...value] = part.split(":");
          const season = seasonIn(label);
          return season ? [reading(season, value.join(":"), months)] : [];
        })
      : seasonIn(row.city)
        ? [reading(seasonIn(row.city)!, row.ranges, months)]
        : [];
    if (!readings.length) return;

    const existing = place && rows.find((r) => r.place === place);
    if (existing) existing.readings.push(...readings);
    else
      rows.push({
        key: `${place ?? readings[0].season}-${index}`,
        place,
        readings,
      });
  });
  // Winter → autumn inside each row, so bars read left (cold) to right (warm).
  rows.forEach((r) =>
    r.readings.sort(
      (a, b) => SEASONS.indexOf(a.season) - SEASONS.indexOf(b.season),
    ),
  );
  return rows;
}

export default function ClimateAbroad({
  content,
  id,
  headingId,
  title,
  intro,
}: {
  content: ClimateContent;
  id: string;
  headingId: string;
  /** Overrides `content.title`. */
  title?: ReactNode;
  /** Overrides `content.intro`. */
  intro?: string;
}) {
  const rows = toRows(content);
  const all = rows.flatMap((r) => r.readings);
  const present = SEASONS.filter((s) => all.some((r) => r.season === s));
  const values = all.flatMap((r) => (r.lo === undefined ? [] : [r.lo, r.hi!]));
  const min = Math.min(0, Math.floor(Math.min(...values) / 10) * 10);
  const max = Math.max(10, Math.ceil(Math.max(...values) / 10) * 10);
  const span = max - min || 1;
  const at = (t: number) => `${((t - min) / span) * 100}%`;
  const ticks = Array.from({ length: span / 10 + 1 }, (_, i) => min + i * 10);
  const coldest = values.length ? Math.min(...values) : undefined;
  const warmest = values.length ? Math.max(...values) : undefined;

  const [focus, setFocus] = useState<Season | null>(null);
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
      { threshold: 0.2 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  if (!rows.length) return null;

  return (
    <section id={id} aria-labelledby={headingId} className={styles.section}>
      <ContainerWrapper>
        <div ref={rootRef} data-phase={phase} className={styles.wrap}>
          <header className={styles.head}>
            <div className={styles.headText}>
              <h2 id={headingId} className="type-section-title">
                {title ?? content.title}
              </h2>
              <p className={`${styles.lede} type-section-copy`}>
                {intro ?? content.intro}
              </p>
            </div>
            {coldest !== undefined && warmest !== undefined && (
              <dl className={styles.extremes}>
                <div className={styles.cold}>
                  <dt>Coldest</dt>
                  <dd>{coldest}°C</dd>
                </div>
                <span aria-hidden className={styles.thermo}>
                  <i />
                </span>
                <div className={styles.warm}>
                  <dt>Warmest</dt>
                  <dd>{warmest}°C</dd>
                </div>
              </dl>
            )}
          </header>

          <div className={styles.board}>
            {present.length > 1 && (
              <div
                className={styles.legend}
                role="group"
                aria-label="Highlight a season"
              >
                {present.map((season) => (
                  <button
                    key={season}
                    type="button"
                    className={`${styles.chip} ${styles[season]}`}
                    aria-pressed={focus === season}
                    onClick={() =>
                      setFocus((f) => (f === season ? null : season))
                    }
                  >
                    <span aria-hidden>{SEASON_META[season].icon}</span>
                    {SEASON_META[season].label}
                  </button>
                ))}
              </div>
            )}

            <div className={styles.axis} aria-hidden>
              <span />
              <div className={styles.scale}>
                {ticks.map((t) => (
                  <span
                    key={t}
                    style={{ left: at(t) }}
                    data-zero={t === 0 || undefined}
                  >
                    {t}°
                  </span>
                ))}
              </div>
            </div>

            <ul className={styles.rows} data-focus={focus ?? undefined}>
              {rows.map((row, index) => {
                const single = !row.place ? row.readings[0] : undefined;
                return (
                  <li
                    key={row.key}
                    className={styles.row}
                    style={{ "--i": index } as CSSProperties}
                  >
                    <div className={styles.label}>
                      <h3>
                        {single ? (
                          <span aria-hidden className={styles.seasonIcon}>
                            {SEASON_META[single.season].icon}
                          </span>
                        ) : (
                          <FiMapPin aria-hidden className={styles.pin} />
                        )}
                        {row.place ?? SEASON_META[single!.season].label}
                        {single?.months && <small>{single.months}</small>}
                      </h3>
                      <ul className={styles.readings}>
                        {row.readings.map((r) => (
                          <li
                            key={r.season}
                            className={`${styles.reading} ${styles[r.season]}`}
                            data-season={r.season}
                          >
                            {row.place && (
                              <span className={styles.readingSeason}>
                                <span aria-hidden>
                                  {SEASON_META[r.season].icon}
                                </span>{" "}
                                {SEASON_META[r.season].label}
                                {r.months && ` (${r.months})`}
                              </span>
                            )}
                            <b>{r.text}</b>
                            {r.note && (
                              <span className={styles.note}>{r.note}</span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className={styles.track} aria-hidden>
                      {min < 0 && (
                        <span className={styles.zero} style={{ left: at(0) }} />
                      )}
                      {row.readings.map((r, j) =>
                        r.lo === undefined ? null : (
                          <span
                            key={r.season}
                            className={`${styles.bar} ${styles[r.season]}`}
                            data-season={r.season}
                            data-tip={`${SEASON_META[r.season].label}: ${r.text}`}
                            style={
                              {
                                left: at(r.lo),
                                width: `max(${((r.hi! - r.lo) / span) * 100}%, 10px)`,
                                "--j": j,
                              } as CSSProperties
                            }
                          />
                        ),
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <aside className={styles.tip}>
            <span aria-hidden className={styles.tipIcon}>
              🧥
            </span>
            <p>
              <strong>{content.tipLabel}</strong>
              {content.tipBody}
            </p>
          </aside>
        </div>
      </ContainerWrapper>
    </section>
  );
}
