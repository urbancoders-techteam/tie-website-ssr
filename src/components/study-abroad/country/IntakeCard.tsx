import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import styles from "./Intake.module.css";

/* Shared seasonal intake card: used by the study-abroad country page (Intake)
   and the MBBS abroad country / university pages (IntakePeriodAbroad). */

export type Season = "fall" | "spring" | "summer" | "winter";

export type IntakeCardRow = {
  label: string;
  value: ReactNode;
  icon: IconType;
};

const themes: Record<Season, string> = {
  fall: styles.fall,
  spring: styles.spring,
  summer: styles.summer,
  winter: styles.winter,
};

const MONTH_SEASON: Season[] = [
  "winter",
  "winter",
  "spring",
  "spring",
  "spring",
  "summer",
  "summer",
  "summer",
  "fall",
  "fall",
  "fall",
  "winter",
];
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

/** Season named in the text ("Fall intake"), else the season of the first month named ("September"). */
export function seasonOf(text: string): Season | undefined {
  const named = text
    .match(/\b(fall|autumn|spring|summer|winter)\b/i)?.[1]
    .toLowerCase();
  if (named) return (named === "autumn" ? "fall" : named) as Season;
  const month = text
    .toLowerCase()
    .match(/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\b/)?.[1];
  return month ? MONTH_SEASON[MONTHS.indexOf(month)] : undefined;
}

/** First full month name in the text, e.g. "September". */
export function monthOf(text: string) {
  const match = text.match(
    /\b(january|february|march|april|may|june|july|august|september|october|november|december)\b/i,
  );
  return match
    ? match[1][0].toUpperCase() + match[1].slice(1).toLowerCase()
    : undefined;
}

function Campus() {
  return (
    <svg
      aria-hidden="true"
      className={styles.scene}
      viewBox="0 0 400 140"
      preserveAspectRatio="xMaxYMax meet"
    >
      <circle
        className={styles.sun}
        cx="309"
        cy="58"
        r="36"
        fill="var(--sun)"
      />
      <g className={styles.clouds} fill="white" opacity=".9">
        <path d="M183 41q3-9 15-8a16 16 0 0 1 30 0q12-3 17 8Z" />
        <path d="M339 53q3-7 12-6a12 12 0 0 1 23-2q12 0 14 8Z" />
      </g>
      <g
        className={styles.birds}
        fill="none"
        stroke="#205063"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <path d="M252 26q6-1 9 5 2-6 8-7M277 17q4 0 6 4 1-4 6-5" />
      </g>
      <path
        fill="var(--green)"
        opacity=".28"
        d="M-300 140Q-90 112 0 132Q70 75 171 108T400 79v61H0Z"
      />
      <path
        fill="var(--green)"
        opacity=".52"
        d="M-300 140Q-90 136 0 115Q60 88 180 121T400 96v44H0Z"
      />
      <g fill="#367080">
        <path d="M180 92h166v46H180Z" />
        <path fill="#164658" d="M188 80h150l12 13H176Z" />
        {[190, 207, 313, 330].map((x) => (
          <path
            key={x}
            fill="#ffedbd"
            d={`M${x} 100h7v11h-7Z m0 17h7v11h-7Z`}
          />
        ))}
        <path fill="#fff9e8" d="M245 76V60h36v16M224 89h78v47h-78Z" />
        <path
          fill="#17495a"
          d="M242 60a21 21 0 0 1 42 0ZM216 89l47-25 47 25Z"
        />
        <path fill="var(--tree)" d="M262 22h17l-5 5 5 5h-17Z" />
        <path stroke="#17495a" strokeWidth="2" d="M263 22v20" />
        <circle cx="263" cy="79" r="4" fill="#fff4ca" />
        <path fill="#325e69" d="M230 95h66v37h-66Z" />
        {[234, 248, 278, 292].map((x) => (
          <path key={x} stroke="#fff9e8" strokeWidth="7" d={`M${x} 94v38`} />
        ))}
        <path fill="#16394d" d="M255 132v-19a8 8 0 0 1 16 0v19Z" />
        <path
          stroke="#fff9e8"
          strokeWidth="5"
          d="M218 91h90m-88 42h86m-91 5h96"
        />
      </g>
      {[137, 169, 357, 389].map((x, i) => (
        <g key={x} className={styles.tree}>
          <ellipse
            cx={x}
            cy={i % 2 ? 88 : 106}
            rx={i % 2 ? 19 : 15}
            ry={i % 2 ? 35 : 23}
            fill={i % 2 ? "var(--tree)" : "var(--green)"}
          />
          <path
            d={`M${x} 140v-47m0 25 9-9m-9 2-8-8`}
            stroke="#224c55"
            strokeWidth="2"
            fill="none"
          />
        </g>
      ))}
      <path
        fill="var(--green)"
        d="M-300 140Q-90 92 0 120q45-10 104 8t115 12H0Zm305 20q58-16 95-12v12Z"
      />
    </svg>
  );
}

export default function IntakeCard({
  label,
  badge,
  season,
  intro,
  rows,
  note,
}: {
  /** Shown as "{label} Intake". */
  label: string;
  /** Small pill above the heading, e.g. "Primary · Recommended". */
  badge?: string;
  season?: Season;
  intro?: string;
  rows: IntakeCardRow[];
  note?: string;
}) {
  return (
    <li className={`${styles.card} ${season ? themes[season] : ""}`}>
      <div className={styles.banner}>
        <Campus />
        <h3>
          {badge && <span>{badge}</span>}
          {label} <br />
          Intake
        </h3>
      </div>
      {intro && <p className={styles.intro}>{intro}</p>}
      <dl>
        {rows.map(({ label: rowLabel, value, icon: Icon }) => (
          <div key={rowLabel} className={styles.row}>
            <dt>
              <Icon aria-hidden />
              {rowLabel}
            </dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      {note && <p className={styles.note}>{note}</p>}
    </li>
  );
}
