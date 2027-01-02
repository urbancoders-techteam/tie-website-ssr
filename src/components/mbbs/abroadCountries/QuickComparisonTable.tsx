"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import type { IconType } from "react-icons";
import {
  LuActivity,
  LuArrowUpDown,
  LuCalendar,
  LuChevronDown,
  LuColumns2,
  LuGitCompareArrows,
  LuInfo,
  LuList,
  LuMapPin,
  LuStar,
  LuTarget,
  LuTrophy,
  LuWallet,
} from "react-icons/lu";
import type {
  QuickComparisonBlock,
  QuickComparisonRow,
} from "@/constants/abroad/russiaAbroadConstent";
import styles from "./QuickComparisonTable.module.css";

type SortKey = "default" | "fees" | "metric" | "founded";

/** Rough rupee amount so rows can be ranked and drawn as bars. */
function toRupees(text: string) {
  const match = text.replace(/,/g, "").match(/\d+(?:\.\d+)?/);
  if (!match) return null;
  let value = Number(match[0]);
  if (text.includes("$")) value *= 84;
  else if (/\dL\b|\dL\/|lakh/i.test(text.replace(/\s+/g, ""))) value *= 1e5;
  return value;
}

function toRate(text: string) {
  const match = text.match(/^~?(\d+(?:\.\d+)?)(?:[–-](\d+(?:\.\d+)?))?%$/);
  return match
    ? { low: Number(match[1]), high: Number(match[2] ?? match[1]) }
    : null;
}

function Bar({
  value,
  max,
  accent,
}: {
  value: number;
  max: number;
  accent?: boolean;
}) {
  return (
    <span aria-hidden className={styles.bar}>
      <span
        className={styles.barFill}
        data-accent={accent || undefined}
        style={
          { "--w": `${Math.max(6, (value / max) * 100)}%` } as CSSProperties
        }
      />
    </span>
  );
}

export default function QuickComparisonTable({
  block,
  code,
}: {
  block: QuickComparisonBlock;
  code: string;
}) {
  const { rows } = block;
  const [compare, setCompare] = useState(false);
  const [pair, setPair] = useState([0, 1]);
  const [sort, setSort] = useState<SortKey>("default");
  if (!rows.length) return null;

  // The source stores different country-specific metrics under fmgeRate.
  const metric =
    code === "UZ" ? "6-year total" : code === "KG" ? "NMC status" : "FMGE rate";
  const isRate = metric === "FMGE rate";
  const isMoneyMetric = metric === "6-year total";

  const fees = rows.map((r) => toRupees(r.annualFees));
  const maxFee = Math.max(...fees.map((f) => f ?? 0));
  const minFee = Math.min(...fees.filter((f): f is number => f != null));
  const rates = rows.map((r) => (isRate ? toRate(r.fmgeRate) : null));
  const metricMoney = rows.map((r) =>
    isMoneyMetric ? toRupees(r.fmgeRate) : null,
  );
  const metricScore = (i: number) =>
    isRate ? (rates[i]?.low ?? null) : isMoneyMetric ? metricMoney[i] : null;
  const hasMetricSort = rows.some((_, i) => metricScore(i) != null);

  const order = rows.map((_, i) => i);
  const by = (score: (i: number) => number | null, desc = false) =>
    order.sort((a, b) => {
      const x = score(a);
      const y = score(b);
      if (x == null) return 1;
      if (y == null) return -1;
      return desc ? y - x : x - y;
    });
  if (sort === "fees") by((i) => fees[i]);
  if (sort === "metric") by(metricScore, isRate);
  if (sort === "founded") by((i) => Number(rows[i].established) || null);

  const sorts: [SortKey, string][] = [
    ["default", "Default"],
    ["fees", "Lowest fees"],
    ...(hasMetricSort
      ? [
          ["metric", isRate ? "Highest FMGE" : `Lowest ${metric}`] as [
            SortKey,
            string,
          ],
        ]
      : []),
    ["founded", "Oldest first"],
  ];

  const renderMetric = (i: number) => {
    const row = rows[i];
    const rate = rates[i];
    return (
      <span className={styles.metric}>
        <span className={styles.metricValue}>
          {row.fmgeRate}
          {row.fmgeHighlight && <LuStar aria-hidden className={styles.star} />}
        </span>
        {rate && (
          <span aria-hidden className={styles.bar}>
            <span
              className={styles.barFill}
              style={{ "--w": `${rate.low}%` } as CSSProperties}
            />
            {rate.high > rate.low && (
              <span
                className={styles.barRange}
                style={{ "--w": `${rate.high - rate.low}%` } as CSSProperties}
              />
            )}
          </span>
        )}
        {isMoneyMetric && metricMoney[i] != null && (
          <Bar
            value={metricMoney[i]!}
            max={Math.max(...metricMoney.map((m) => m ?? 0))}
          />
        )}
      </span>
    );
  };

  const renderFee = (i: number) => (
    <span className={styles.fee}>
      <strong>{rows[i].annualFees}</strong>
      {fees[i] != null && <Bar value={fees[i]!} max={maxFee} accent />}
      {fees[i] === minFee && rows.length > 2 && (
        <span className={styles.tag}>Lowest fees</span>
      )}
    </span>
  );

  const age = (row: QuickComparisonRow) => {
    const year = Number(row.established);
    return year ? `${new Date().getFullYear() - year} yrs` : "";
  };

  /* ---------- Side by side ---------- */
  type Field = {
    label: string;
    icon: IconType;
    value: (i: number) => ReactNode;
    score?: (i: number) => number | null;
    higherWins?: boolean;
    winLabel?: string;
  };
  const fields: Field[] = [
    { label: "City", icon: LuMapPin, value: (i) => rows[i].city },
    {
      label: "Founded",
      icon: LuCalendar,
      value: (i) => (
        <>
          {rows[i].established}
          <small className={styles.sub}>{age(rows[i])}</small>
        </>
      ),
      score: (i) => Number(rows[i].established) || null,
      winLabel: "Older",
    },
    {
      label: "Annual fees",
      icon: LuWallet,
      value: renderFee,
      score: (i) => fees[i],
      winLabel: "Lower",
    },
    {
      label: metric,
      icon: isRate ? LuActivity : LuTarget,
      value: renderMetric,
      score: metricScore,
      higherWins: isRate,
      winLabel: isRate ? "Higher" : "Lower",
    },
    { label: "Best for", icon: LuTrophy, value: (i) => rows[i].bestFor },
  ];
  const winner = (field: Field) => {
    if (!field.score) return -1;
    const [a, b] = pair.map((i) => field.score!(i));
    if (a == null || b == null || a === b) return -1;
    return (field.higherWins ? a > b : a < b) ? 0 : 1;
  };

  const openCompare = (index: number) => {
    setPair([index, index === 0 ? 1 : 0]);
    setCompare(true);
  };

  return (
    <section className={styles.root} aria-label="University comparison">
      <div className={styles.top}>
        <h3 className={styles.heading}>
          Quick <span>comparison</span>
          <small className={styles.count}>{rows.length} universities</small>
        </h3>
        {rows.length > 1 && (
          <div
            role="group"
            aria-label="Comparison view"
            className={styles.switcher}
            style={{ "--x": compare ? 1 : 0 } as CSSProperties}
          >
            <span aria-hidden className={styles.thumb} />
            <button
              type="button"
              aria-pressed={!compare}
              onClick={() => setCompare(false)}
            >
              <LuList aria-hidden />
              All ({rows.length})
            </button>
            <button
              type="button"
              aria-pressed={compare}
              onClick={() => setCompare(true)}
            >
              <LuColumns2 aria-hidden />
              Side by side
            </button>
          </div>
        )}
      </div>

      {compare ? (
        <div className={styles.pair}>
          <div className={styles.versus}>
            {pair.map((index, slot) => (
              <label key={slot} className={styles.slot} data-slot={slot}>
                <span className={styles.slotKicker}>University {slot + 1}</span>
                <span className={styles.choice}>
                  <span key={index} aria-hidden className={styles.choiceName}>
                    {rows[index].university}
                  </span>
                  <LuChevronDown aria-hidden />
                  <select
                    value={index}
                    onChange={(event) => {
                      const next = Number(event.target.value);
                      setPair(
                        pair.map((current, i) => (i === slot ? next : current)),
                      );
                    }}
                  >
                    {rows.map((row, i) => (
                      <option key={i} value={i} disabled={i === pair[1 - slot]}>
                        {row.university}
                      </option>
                    ))}
                  </select>
                </span>
              </label>
            ))}
            <span aria-hidden className={styles.vs}>
              VS
            </span>
          </div>
          <dl className={styles.pairRows}>
            {fields.map((field, f) => {
              const win = winner(field);
              const Icon = field.icon;
              return (
                <div
                  key={field.label}
                  className={styles.pairRow}
                  style={{ "--i": f } as CSSProperties}
                >
                  <dt>
                    <span aria-hidden className={styles.pairIcon}>
                      <Icon />
                    </span>
                    {field.label}
                  </dt>
                  {pair.map((i, slot) => (
                    <dd
                      key={`${slot}-${i}`}
                      data-slot={slot}
                      data-win={win === slot || undefined}
                    >
                      <span className="sr-only">{rows[i].university}: </span>
                      {field.value(i)}
                      {win === slot && (
                        <span className={styles.win}>
                          <LuTrophy aria-hidden /> {field.winLabel}
                        </span>
                      )}
                    </dd>
                  ))}
                </div>
              );
            })}
          </dl>
        </div>
      ) : (
        <div className={styles.listWrap}>
          <div
            className={styles.sortBar}
            role="group"
            aria-label="Sort universities"
          >
            <span className={styles.sortLabel}>
              <LuArrowUpDown aria-hidden /> Sort
            </span>
            {sorts.map(([key, label]) => (
              <button
                key={key}
                type="button"
                aria-pressed={sort === key}
                className={styles.sortChip}
                onClick={() => setSort(key)}
              >
                {label}
              </button>
            ))}
          </div>
          <table className={styles.table}>
            <caption className="sr-only">{block.title}</caption>
            <thead>
              <tr>
                <th scope="col">University</th>
                <th scope="col">Founded</th>
                <th scope="col">Annual fees</th>
                <th scope="col">{metric}</th>
                <th scope="col">Best for</th>
                <th scope="col">
                  <span className="sr-only">Compare</span>
                </th>
              </tr>
            </thead>
            <tbody key={sort}>
              {order.map((i, position) => {
                const row = rows[i];
                return (
                  <tr key={i} style={{ "--i": position } as CSSProperties}>
                    <th scope="row">
                      <span className={styles.uni}>
                        <span aria-hidden className={styles.number}>
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span>
                          {row.university}
                          <span className={styles.city}>
                            <LuMapPin aria-hidden />
                            {row.city}
                          </span>
                        </span>
                      </span>
                    </th>
                    <td>
                      <span aria-hidden className={styles.label}>
                        Founded
                      </span>
                      {row.established}
                      <small className={styles.sub}>{age(row)}</small>
                    </td>
                    <td>
                      <span aria-hidden className={styles.label}>
                        Annual fees
                      </span>
                      {renderFee(i)}
                    </td>
                    <td>
                      <span aria-hidden className={styles.label}>
                        {metric}
                      </span>
                      {renderMetric(i)}
                    </td>
                    <td>
                      <span aria-hidden className={styles.label}>
                        Best for
                      </span>
                      <span className={styles.best}>{row.bestFor}</span>
                    </td>
                    <td className={styles.actionCell}>
                      {rows.length > 1 && (
                        <button
                          type="button"
                          className={styles.compareBtn}
                          onClick={() => openCompare(i)}
                          aria-label={`Compare ${row.university} side by side`}
                        >
                          <LuGitCompareArrows aria-hidden />
                          <span>Compare</span>
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <p className={styles.disclaimer}>
        <LuInfo aria-hidden />
        {block.disclaimer}
      </p>
    </section>
  );
}
