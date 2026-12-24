"use client";

import { useState } from "react";
import {
  FiArrowDown, FiArrowUp, FiBarChart2, FiBookOpen, FiBriefcase, FiCode,
  FiCpu, FiEdit3, FiHeart, FiInfo, FiTrendingUp,
} from "react-icons/fi";
import type { CountryGuideData } from "./types";
import styles from "./GuideCareer.module.css";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 0,
});

function parseSalary(value: string | number) {
  const match = String(value).replaceAll(",", "").trim().match(/^₹?\s*(\d+)(?:\s*[-–—]\s*₹?\s*(\d+))?$/);
  if (!match) return null;
  const low = Number(match[1]);
  const high = Number(match[2] ?? match[1]);
  return high >= low ? { low, high } : null;
}

function fieldIcon(field: string) {
  if (/computer/i.test(field)) return FiCode;
  if (/health|medicine/i.test(field)) return FiHeart;
  if (/finance|economics/i.test(field)) return FiTrendingUp;
  if (/stem/i.test(field)) return FiCpu;
  if (/design|art/i.test(field)) return FiEdit3;
  if (/literature|law/i.test(field)) return FiBookOpen;
  return FiBriefcase;
}

type Props = { id: string; country: string; fields: NonNullable<CountryGuideData["post"]> };

export default function GuideCareer({ id, country, fields }: Props) {
  const [monthly, setMonthly] = useState(false);
  const [sort, setSort] = useState<"none" | "ascending" | "descending">("none");
  const rows = fields.map(({ Field, Salary }) => ({
    field: Field, original: Salary, range: parseSalary(Salary), Icon: fieldIcon(Field),
  }));
  const canCompare = rows.every(row => row.range);
  const max = Math.max(1, ...rows.map(row => row.range?.high ?? 0));
  const scale = Math.ceil(max / 400000) * 400000;
  const amount = (salary: number) => inr.format(monthly ? salary / 12 : salary);
  const hasRange = rows.some(({ range }) => range && range.low !== range.high);
  if (sort !== "none") {
    rows.sort((a, b) => ((a.range?.high ?? 0) - (b.range?.high ?? 0)) * (sort === "ascending" ? 1 : -1));
  }

  return (
    <section id={id} aria-labelledby="guide-career-title" className="scroll-mt-36 bg-[#f6fbfa] py-8 text-[#102941] md:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="flex items-center gap-3 type-eyebrow text-primary-button">
          <span aria-hidden className="h-px w-8 bg-current" />After graduation
        </p>
        <h2 id="guide-career-title" className="mt-3 type-section-title">
          Career opportunities in <span className="text-primary-button">{country}</span>
        </h2>
        <div className={styles.panel}>
          <div className={styles.toolbar}>
            <h3><FiBarChart2 aria-hidden />Compare salaries</h3>
            {canCompare && (
              <div role="group" aria-label="Salary period" className={styles.switch}>
                <button type="button" aria-pressed={!monthly} onClick={() => setMonthly(false)}>Annual</button>
                <button type="button" aria-pressed={monthly} onClick={() => setMonthly(true)}>Monthly</button>
              </div>
            )}
          </div>
          <table className={styles.table}>
            <caption className="sr-only">Indicative {monthly ? "monthly" : "annual"} salaries in {country}, in Indian rupees</caption>
            <thead>
              <tr>
                <th scope="col">Career field</th>
                <th scope="col" className={styles.axis}>
                  <span className="sr-only">Salary scale</span>
                  <div aria-hidden>{[0, 0.5, 1].map(tick => <span key={tick}>{amount(scale * tick)}</span>)}</div>
                </th>
                <th scope="col" aria-sort={sort}>
                  {canCompare ? (
                    <button type="button"
                      title={hasRange ? "Sort by the upper end of each range" : "Sort by salary"}
                      onClick={() => setSort(sort === "none" ? "descending" : sort === "descending" ? "ascending" : "none")}>
                      {monthly ? "Monthly" : "Annual"} salary (INR)
                      {hasRange && <span className="sr-only">, sort by upper amount</span>}
                      {sort === "descending" ? <FiArrowDown aria-hidden /> : <FiArrowUp aria-hidden />}
                    </button>
                  ) : "Annual salary (INR)"}
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ field, range, original, Icon }) => (
                <tr key={field}>
                  <th scope="row"><span className={styles.field}><Icon aria-hidden />{field}</span></th>
                  <td className={styles.plot}>
                    {range && (
                      <div className={styles.track} aria-hidden>
                        <div className={styles.range} style={{
                          left: `${100 * range.low / scale}%`,
                          width: `${100 * (range.high - range.low) / scale}%`,
                        }} />
                      </div>
                    )}
                  </td>
                  <td className={styles.value}>
                    <span key={String(monthly)}>
                      {range ? amount(range.low) : original}
                      {range && range.high !== range.low && <> – {amount(range.high)}</>}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.note} aria-live="polite">
          <FiInfo aria-hidden />
          <span>{monthly && "Monthly estimates are annual figures divided by 12, rounded to the nearest rupee. "}
            Earnings vary by experience, qualifications, employer and location.</span>
        </p>
      </div>
    </section>
  );
}
