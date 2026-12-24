"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
import type { IconType } from "react-icons";
import {
  LuArrowDownNarrowWide,
  LuArrowUpRight,
  LuBed,
  LuBookOpen,
  LuBus,
  LuGraduationCap,
  LuHeartPulse,
  LuInfo,
  LuLandmark,
  LuReceipt,
  LuShirt,
  LuShoppingCart,
  LuSmartphone,
  LuSparkles,
  LuTrendingDown,
  LuUtensils,
  LuWallet,
} from "react-icons/lu";
import ContainerWrapper from "@/components/ContainerWrapper";
import ModalTrigger from "@/components/ModalTrigger";
import type { AbroadFullPageCopy } from "@/constants/abroad/abroadFullPageRegistry";
import styles from "./CostBreakdownAbroad.module.css";

type Tab = "tuition" | "living";
type Row = {
  name: string;
  primary: string;
  secondary: string;
  value: number | null;
};

const USD_TO_INR = 84;
const UNIT: Record<string, number> = {
  k: 1e3,
  l: 1e5,
  lakh: 1e5,
  lakhs: 1e5,
  cr: 1e7,
};

/** Midpoint of the first ₹ (or USD) amount or range in a fee string, in rupees. */
function toRupees(text: string): number | null {
  const inr = text.match(
    /₹\s*([\d.,]+)\s*(K|L|Cr|Lakhs?)?\s*(?:[–-]\s*₹?\s*([\d.,]+)\s*(K|L|Cr|Lakhs?)?)?/i,
  );
  if (inr) {
    const [, a, ua, b, ub] = inr;
    const scale = (unit?: string) => (unit ? UNIT[unit.toLowerCase()] : 1);
    const low = parseFloat(a.replace(/,/g, "")) * scale(ua ?? ub);
    const high = b ? parseFloat(b.replace(/,/g, "")) * scale(ub ?? ua) : low;
    return (low + high) / 2;
  }
  const usd = text.match(/(?:\$|USD\s*)([\d,]+)(?:\s*[–-]\s*([\d,]+))?/i);
  if (usd) {
    const low = parseFloat(usd[1].replace(/,/g, ""));
    const high = usd[2] ? parseFloat(usd[2].replace(/,/g, "")) : low;
    return ((low + high) / 2) * USD_TO_INR;
  }
  return null;
}

const livingIcons: [RegExp, IconType][] = [
  [/hostel|accommodation|rent|housing/i, LuBed],
  [/mess|food|meal|dining/i, LuUtensils],
  [/grocer/i, LuShoppingCart],
  [/transport|travel|bus|metro/i, LuBus],
  [/mobile|internet|phone/i, LuSmartphone],
  [/cloth|laundry|personal/i, LuShirt],
  [/book|study|supplies/i, LuBookOpen],
  [/insurance|health|medical/i, LuHeartPulse],
  [/visa|registration|fee/i, LuReceipt],
];
const livingIcon = (name: string) =>
  livingIcons.find(([rule]) => rule.test(name))?.[1] ?? LuWallet;

function trackSpot(e: PointerEvent<HTMLElement>) {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - box.top}px`);
}

export default function CostBreakdownAbroad({
  content,
}: {
  content: AbroadFullPageCopy["cost"];
}) {
  const [tab, setTab] = useState<Tab>("tuition");
  const [sorted, setSorted] = useState(false);
  const [phase, setPhase] = useState<"idle" | "wait" | "play">("idle");
  const rootRef = useRef<HTMLDivElement>(null);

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
      { threshold: 0.12 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const tuition: Row[] = content.tuitionRows.map((row) => ({
    name: row.university,
    primary: row.annualTuition,
    secondary: row.sixYearTotal,
    value: toRupees(row.annualTuition),
  }));
  const living: Row[] = content.livingRows.map((row) => ({
    name: row.item,
    primary: row.monthly,
    secondary: row.annual,
    value: toRupees(row.monthly),
  }));

  const base = tab === "tuition" ? tuition : living;
  const sortable = base.filter((row) => row.value !== null).length > 1;
  const rows =
    sorted && sortable
      ? [...base].sort((a, b) => (a.value ?? Infinity) - (b.value ?? Infinity))
      : base;
  const max = Math.max(0, ...base.map((row) => row.value ?? 0));
  const cheapest =
    tab === "tuition" && sortable
      ? base.reduce<Row | null>(
          (best, row) =>
            row.value !== null &&
            (!best || row.value < (best.value ?? Infinity))
              ? row
              : best,
          null,
        )
      : null;

  const labels =
    tab === "tuition"
      ? [content.tuitionColAnnual, content.tuitionColSixYear]
      : [content.livingColMonthly, content.livingColAnnual];
  const tabs: { key: Tab; label: string; count: number; Icon: IconType }[] = [
    {
      key: "tuition",
      label: "Fees Structure",
      count: tuition.length,
      Icon: LuGraduationCap,
    },
    {
      key: "living",
      label: "Cost of Living",
      count: living.length,
      Icon: LuWallet,
    },
  ];

  return (
    <section
      aria-labelledby="cost-breakdown-heading"
      className={styles.section}
    >
      <ContainerWrapper>
        <div ref={rootRef} data-phase={phase} className={styles.layout}>
          {/* ---------- Intro + total ---------- */}
          <div className={styles.intro}>
            <p className="flex items-center gap-3 type-eyebrow text-primary-button">
              <span aria-hidden className="h-px w-8 bg-current" />
              {content.eyebrow}
            </p>
            <h2 id="cost-breakdown-heading" className="mt-3 type-section-title">
              {content.titlePrimary}{" "}
              <span className="text-primary-button">{content.titleAccent}</span>
            </h2>
            <p className="type-section-copy mt-3 text-[#455e70]">
              {content.subtitle}
            </p>

            {content.summaryLines?.length > 0 && (
              <div className={styles.total}>
                <span aria-hidden className={styles.totalGlow} />
                <p className={styles.totalLabel}>
                  <LuLandmark aria-hidden /> {content.summaryCardTitle}
                </p>
                <p className={styles.totalValue}>{content.summaryTotalValue}</p>
                <p className={styles.totalSub}>{content.summaryTotalLabel}</p>
                <ul className={styles.lines}>
                  {content.summaryLines.map((line, i) => (
                    <li key={line.label} style={{ "--i": i } as CSSProperties}>
                      <span>{line.label}</span>
                      <strong>{line.value}</strong>
                    </li>
                  ))}
                </ul>
                {content.summaryFootnote && (
                  <p className={styles.footnote}>
                    <LuTrendingDown aria-hidden />
                    {content.summaryFootnote}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* ---------- Explorer ---------- */}
          <div className={styles.explorer}>
            <div className={styles.toolbar}>
              <div
                role="tablist"
                aria-label="Cost category"
                className={styles.tabs}
                data-active={tab}
              >
                <span aria-hidden className={styles.thumb} />
                {tabs.map(({ key, label, count, Icon }) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    id={`cost-tab-${key}`}
                    aria-selected={tab === key}
                    aria-controls="cost-panel"
                    className={styles.tab}
                    onClick={() => setTab(key)}
                  >
                    <Icon aria-hidden />
                    {label}
                    <span className={styles.tabCount}>{count}</span>
                  </button>
                ))}
              </div>
              {sortable && (
                <button
                  type="button"
                  aria-pressed={sorted}
                  className={styles.sort}
                  onClick={() => setSorted((v) => !v)}
                >
                  <LuArrowDownNarrowWide aria-hidden />
                  {sorted ? "Lowest first" : "Sort by cost"}
                </button>
              )}
            </div>

            <div
              id="cost-panel"
              role="tabpanel"
              aria-labelledby={`cost-tab-${tab}`}
              className={styles.panel}
            >
              <div className={styles.colHead} aria-hidden>
                <span>{tab === "tuition" ? "University" : "Expense"}</span>
                <span>{labels[0]}</span>
                <span>{labels[1]}</span>
              </div>
              <ul key={`${tab}-${sorted}`} className={styles.rows}>
                {rows.map((row, i) => {
                  const Icon = tab === "living" ? livingIcon(row.name) : null;
                  const best = cheapest === row;
                  // Some rows carry an explanatory note instead of figures.
                  const isNote =
                    row.primary.length > 48 || row.secondary.length > 48;
                  return (
                    <li
                      key={`${row.name}-${i}`}
                      className={styles.row}
                      data-best={best || undefined}
                      data-note={isNote || undefined}
                      style={{ "--i": i } as CSSProperties}
                      onPointerMove={trackSpot}
                    >
                      <span className={styles.rowName}>
                        <span aria-hidden className={styles.rowMark}>
                          {Icon ? <Icon /> : String(i + 1).padStart(2, "0")}
                        </span>
                        <span className={styles.rowText}>
                          {row.name}
                          {best && (
                            <small className={styles.bestTag}>
                              <LuSparkles aria-hidden /> Most affordable
                            </small>
                          )}
                        </span>
                      </span>
                      {isNote ? (
                        <span className={styles.rowNote}>
                          {[row.primary, row.secondary]
                            .filter(
                              (text) => text && !/^[—–-]$/.test(text.trim()),
                            )
                            .join(" · ")}
                        </span>
                      ) : (
                        <>
                          <span className={styles.rowPrimary}>
                            <span className={styles.mobileLabel}>
                              {labels[0]}
                            </span>
                            {row.primary}
                            {row.value !== null && max > 0 && (
                              <span aria-hidden className={styles.bar}>
                                <span
                                  style={{
                                    transform: `scaleX(${row.value / max})`,
                                  }}
                                />
                              </span>
                            )}
                          </span>
                          <span className={styles.rowSecondary}>
                            <span className={styles.mobileLabel}>
                              {labels[1]}
                            </span>
                            {row.secondary}
                          </span>
                        </>
                      )}
                    </li>
                  );
                })}
              </ul>
              <p className={styles.note}>
                <LuInfo aria-hidden />
                Figures are approximate. Bars compare{" "}
                {tab === "tuition" ? "annual tuition" : "monthly cost"} within
                this list.
              </p>
            </div>
            <ModalTrigger variant="custom" className={styles.cta}>
              <span className={styles.ctaLabel}>Talk to our Counsellor</span>
              <span aria-hidden className={styles.ctaIcon}>
                <LuArrowUpRight />
              </span>
            </ModalTrigger>
          </div>
        </div>
      </ContainerWrapper>
    </section>
  );
}
