"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
import { FiArrowRight, FiCheck, FiMessageCircle } from "react-icons/fi";
import ContainerWrapper from "@/components/ContainerWrapper";
import ModalTrigger from "@/components/ModalTrigger";
import type { AbroadCountry } from "./AbroadHeroSection";
import {
  abroadDefaultQuickFactsContent,
  type AbroadQuickFactItem,
  type AbroadQuickFactsSectionContent,
} from "@/constants/abroad/russiaAbroadConstent";
import styles from "./QuickFactsAbroad.module.css";

export type { AbroadQuickFactItem };

type Phase = "idle" | "wait" | "play";
type Kind =
  | "degree"
  | "duration"
  | "intakes"
  | "recognised"
  | "fmge"
  | "money"
  | "count"
  | "none"
  | "plain";

const WIDE: Kind[] = ["degree", "duration", "intakes", "recognised"];
const MONTHS = [
  "jan",
  "feb",
  "mar",
  "apr",
  "may",
  "jun",
  "jul",
  "aug",
  "sep",
  "oct",
  "nov",
  "dec",
];
const PLAIN_TINTS = [
  "tintTeal",
  "tintBlue",
  "tintAmber",
  "tintViolet",
] as const;

function kindOf({ label, value }: AbroadQuickFactItem): Kind {
  if (/degree/i.test(label)) return "degree";
  if (/duration/i.test(label) && /\d/.test(value)) return "duration";
  if (/intake/i.test(label) && monthsIn(value).some(Boolean)) return "intakes";
  if (/recogni/i.test(label) && value.includes("·")) return "recognised";
  if (/fmge|pass rate/i.test(label) && /\d+(\.\d+)?\s*%/.test(value))
    return "fmge";
  if (/^(not required|zero|none|no\b)/i.test(value.trim())) return "none";
  if (/tuition|cost|living|hostel|fee/i.test(label)) return "money";
  if (/^[~]?\d[\d,]*\+?\s/.test(value.trim())) return "count";
  return "plain";
}

/* Intakes: 0 = not an intake, 1 = primary, 2 = secondary */
function monthsIn(value: string) {
  const marks: number[] = Array(12).fill(0);
  value.split("·").forEach((part, partIndex) => {
    const found = [
      ...part
        .toLowerCase()
        .matchAll(/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*/g),
    ].map((m) => MONTHS.indexOf(m[1]));
    if (!found.length) return;
    const level = partIndex === 0 ? 1 : 2;
    const ranged = found.length === 2 && /[–-]/.test(part);
    const months = ranged
      ? Array.from(
          { length: ((found[1] - found[0] + 12) % 12) + 1 },
          (_, i) => (found[0] + i) % 12,
        )
      : found;
    months.forEach((m) => {
      if (!marks[m] || level < marks[m]) marks[m] = level;
    });
  });
  return marks;
}

function splitUnit(value: string) {
  const match = value.match(
    /^(.*?)\s*((?:\/|per)\s*(?:year|month|yr|annum).*)$/i,
  );
  return match ? { main: match[1], unit: match[2] } : { main: value, unit: "" };
}

/* ---------- Tile visuals ---------- */

function Diploma() {
  return (
    <svg viewBox="0 0 160 110" aria-hidden className={styles.diploma}>
      <g className={styles.scroll}>
        <rect x="18" y="16" width="118" height="78" rx="6" fill="#fff" />
        <rect
          x="26"
          y="24"
          width="102"
          height="62"
          rx="3"
          fill="none"
          stroke="#00999e"
          strokeOpacity=".35"
          strokeDasharray="3 3"
        />
        <rect
          x="46"
          y="34"
          width="62"
          height="6"
          rx="3"
          fill="#102e3c"
          opacity=".8"
        />
        <path
          d="M40 50h74M48 59h58M56 68h26"
          stroke="#102e3c"
          strokeOpacity=".2"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </g>
      <g className={styles.ribbon}>
        <path
          d="M110 80l-6 26 9-6 6 8 4-26Z M126 80l6 26-9-6-6 8-4-26Z"
          fill="#00999e"
        />
        <circle cx="118" cy="78" r="13" fill="#ffce67" />
        <circle
          cx="118"
          cy="78"
          r="8.5"
          fill="none"
          stroke="#b7791f"
          strokeWidth="1.5"
          strokeDasharray="2 2"
        />
        <path
          d="m118 72 1.8 3.7 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6Z"
          fill="#b7791f"
        />
      </g>
    </svg>
  );
}

function YearBar({ value }: { value: string }) {
  const total = Math.min(Number(value.match(/\d+/)?.[0] ?? 6), 8);
  const intern = Number(
    value.match(/(\d+)\s*(?:year\s*)?intern/i)?.[1] ??
      (/intern/i.test(value) ? 1 : 0),
  );
  return (
    <div className={styles.years} aria-hidden>
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className={styles.year}
          data-intern={i >= total - intern || undefined}
          style={{ "--i": i } as CSSProperties}
        >
          <i />
          <b>Y{i + 1}</b>
        </span>
      ))}
    </div>
  );
}

function MonthStrip({ value }: { value: string }) {
  const marks = monthsIn(value);
  return (
    <div className={styles.months} aria-hidden>
      {MONTHS.map((m, i) => (
        <span
          key={m}
          className={styles.month}
          data-level={marks[i] || undefined}
          style={{ "--i": i } as CSSProperties}
        >
          {m[0].toUpperCase() + m.slice(1, 3)}
        </span>
      ))}
    </div>
  );
}

function Gauge({ value }: { value: string }) {
  const pct = Math.min(
    Number(value.match(/(\d+(?:\.\d+)?)\s*%/)?.[1] ?? 0),
    100,
  );
  const C = 2 * Math.PI * 26;
  return (
    <svg
      viewBox="0 0 64 64"
      className={styles.gauge}
      aria-hidden
      style={{ "--dash": `${(pct / 100) * C}`, "--c": `${C}` } as CSSProperties}
    >
      <circle
        cx="32"
        cy="32"
        r="26"
        fill="none"
        stroke="var(--tint)"
        strokeWidth="7"
      />
      <circle
        className={styles.gaugeArc}
        cx="32"
        cy="32"
        r="26"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <text x="32" y="36" textAnchor="middle">
        {Number.isInteger(pct) ? pct : pct.toFixed(1)}%
      </text>
    </svg>
  );
}

function CountUp({ value, phase }: { value: string; phase: Phase }) {
  const match = value.trim().match(/^(~?)(\d[\d,]*)(\+?)\s*(.*)$/);
  const target = match ? Number(match[2].replace(/,/g, "")) : 0;
  const [n, setN] = useState(target);

  useEffect(() => {
    if (phase === "wait") setN(0);
    if (phase !== "play") return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / 1400, 1);
      setN(Math.round(target * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    const delay = window.setTimeout(
      () => (raf = requestAnimationFrame(tick)),
      500,
    );
    return () => {
      window.clearTimeout(delay);
      cancelAnimationFrame(raf);
    };
  }, [phase, target]);

  if (!match) return <p className={styles.value}>{value}</p>;
  return (
    <p className={styles.count}>
      <span aria-hidden>
        <b>
          {match[1]}
          {n.toLocaleString("en-US")}
          {match[3]}
        </b>{" "}
        {match[4]}
      </span>
      <span className="sr-only">{value}</span>
    </p>
  );
}

/* ---------- Section ---------- */

export default function QuickFactsAbroad({
  country,
  facts,
  section,
}: {
  country: AbroadCountry;
  facts?: AbroadQuickFactItem[];
  section?: AbroadQuickFactsSectionContent;
}) {
  const items = facts?.length ? facts : abroadDefaultQuickFactsContent;
  const rootRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("idle");

  useEffect(() => {
    const node = rootRef.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    let first = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          if (!first) setPhase("play");
          return;
        }
        if (first) setPhase("wait");
        first = false;
      },
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const tiles = items.map((fact) => ({ fact, kind: kindOf(fact) }));
  // Fill the last row with the counsellor tile (4 columns on desktop, 2 below).
  const cells = tiles.reduce(
    (sum, t) => sum + (WIDE.includes(t.kind) ? 2 : 1),
    0,
  );
  const ctaStyle = {
    "--span-lg": 4 - (cells % 4) || 4,
  } as CSSProperties;

  const spot = (e: PointerEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - box.top}px`);
  };

  let plainIndex = 0;

  return (
    <section
      id="quick-facts-abroad"
      aria-labelledby="quick-facts-abroad-title"
      className={styles.section}
    >
      <ContainerWrapper>
        <div ref={rootRef} data-phase={phase} className={styles.wrap}>
          <header className={styles.head}>
            {section?.eyebrow && (
              <p className={`${styles.eyebrow} type-eyebrow`}>
                <span aria-hidden className={styles.eyebrowLine} />
                {section.eyebrow}
              </p>
            )}
            <h2
              id="quick-facts-abroad-title"
              className="mt-3 type-section-title"
            >
              {section?.titleLead ?? `MBBS in ${country.title} —`}{" "}
              <span className={styles.accent}>
                {section?.titleAccent ?? "Quick Facts"}
              </span>
            </h2>
            <p className={`${styles.lede} type-section-copy`}>
              {section?.subtitle ??
                `Explore key information about studying MBBS in ${country.title}.`}
            </p>
          </header>

          <dl className={styles.grid}>
            {tiles.map(({ fact, kind }, index) => {
              const tint =
                kind === "plain"
                  ? PLAIN_TINTS[plainIndex++ % PLAIN_TINTS.length]
                  : "";
              const short = fact.mValue && fact.mValue !== fact.value;
              const money = kind === "money" ? splitUnit(fact.value) : null;
              return (
                <div
                  key={fact.label}
                  className={`${styles.tile} ${styles[kind]} ${tint ? styles[tint] : ""} ${WIDE.includes(kind) ? styles.wide : ""} ${
                    cells % 2 && index === tiles.length - 1
                      ? styles.stretch
                      : ""
                  }`}
                  style={{ "--i": index } as CSSProperties}
                  onPointerMove={spot}
                >
                  <dt className={styles.label}>
                    <span aria-hidden className={styles.icon}>
                      {fact.icon}
                    </span>
                    {fact.label}
                  </dt>
                  <dd className={styles.content}>
                    {kind === "degree" && <Diploma />}
                    {kind === "duration" && <YearBar value={fact.value} />}
                    {kind === "intakes" && <MonthStrip value={fact.value} />}
                    {kind === "fmge" && <Gauge value={fact.value} />}
                    {kind === "none" && (
                      <span aria-hidden className={styles.stamp}>
                        <FiCheck />
                      </span>
                    )}

                    {kind === "recognised" ? (
                      <ul className={styles.stamps} aria-label={fact.value}>
                        {fact.value.split("·").map((body, i) => (
                          <li key={body} style={{ "--s": i } as CSSProperties}>
                            <FiCheck aria-hidden />
                            {body.trim()}
                          </li>
                        ))}
                      </ul>
                    ) : kind === "count" ? (
                      <CountUp value={fact.value} phase={phase} />
                    ) : money ? (
                      <p className={styles.value}>
                        {money.main}
                        {money.unit && (
                          <small className={styles.unit}> {money.unit}</small>
                        )}
                      </p>
                    ) : (
                      <p className={styles.value}>
                        {short && !WIDE.includes(kind) ? (
                          <>
                            <span className={styles.full}>{fact.value}</span>
                            <span className={styles.short} aria-hidden>
                              {fact.mValue}
                            </span>
                          </>
                        ) : (
                          fact.value
                        )}
                      </p>
                    )}
                    {kind === "intakes" && (
                      <span aria-hidden className={styles.legend}>
                        <i data-level="1" /> Primary
                        {monthsIn(fact.value).includes(2) && (
                          <>
                            <i data-level="2" /> Secondary
                          </>
                        )}
                      </span>
                    )}
                  </dd>
                </div>
              );
            })}

            <div
              className={`${styles.tile} ${styles.cta}`}
              data-narrow={4 - (cells % 4) === 1 || undefined}
              style={{ ...ctaStyle, "--i": tiles.length } as CSSProperties}
              onPointerMove={spot}
            >
              <dt className="sr-only">Need guidance?</dt>
              <dd className={styles.ctaInner}>
                <span aria-hidden className={styles.ctaBubble}>
                  <FiMessageCircle />
                </span>
                <span className={styles.ctaText}>
                  <strong>Questions about MBBS in {country.title}?</strong>
                  <span>Get these facts checked against your profile.</span>
                </span>
                <ModalTrigger variant="custom" className={styles.ctaButton}>
                  Talk to our Counsellor
                  <span aria-hidden className={styles.ctaArrow}>
                    <FiArrowRight />
                  </span>
                </ModalTrigger>
              </dd>
            </div>
          </dl>
        </div>
      </ContainerWrapper>
    </section>
  );
}
