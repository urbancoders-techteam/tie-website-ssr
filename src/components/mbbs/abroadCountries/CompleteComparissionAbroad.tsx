"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { IconType } from "react-icons";
import {
  LuArmchair,
  LuArrowUpRight,
  LuBadgeCheck,
  LuCalendarClock,
  LuCircleCheck,
  LuClipboardCheck,
  LuCoins,
  LuGlobe,
  LuGraduationCap,
  LuHandCoins,
  LuHospital,
  LuLanguages,
  LuSparkles,
  LuTrophy,
  LuTriangleAlert,
  LuWallet,
} from "react-icons/lu";
import ContainerWrapper from "@/components/ContainerWrapper";
import ModalTrigger from "@/components/ModalTrigger";
import type { AbroadFullPageCopy } from "@/constants/abroad/abroadFullPageRegistry";
import styles from "./CompleteComparissionAbroad.module.css";

type CompareKey = "indiaGovt" | "indiaPrivate" | "bangladesh" | "philippines";

const paramIcons: [RegExp, IconType][] = [
  [/nepal|bangladesh|npr|bdt|equiv/i, LuCoins],
  [/cost|fee|budget|tuition/i, LuWallet],
  [/seat|availab/i, LuArmchair],
  [/donation|capitation/i, LuHandCoins],
  [/admission|process|entry/i, LuClipboardCheck],
  [/neet|eligib|score/i, LuGraduationCap],
  [/duration|year|length/i, LuCalendarClock],
  [/medium|language|instruction/i, LuLanguages],
  [/licens|fmge|next|exam/i, LuBadgeCheck],
  [/recogni|global|world/i, LuGlobe],
  [/clinic|hospital|exposure|practical/i, LuHospital],
  [/best|summary|ideal/i, LuTrophy],
];
const iconFor = (text: string) =>
  paramIcons.find(([rule]) => rule.test(text))?.[1] ?? LuSparkles;

/** "🇮🇳 IN India (Govt. College)" → { code: "IN", name: "India (Govt. College)" } */
function parseLabel(label: string) {
  // Flag emoji are pairs of regional-indicator letters, e.g. 🇰🇬 → "KG".
  const flag = [...label]
    .filter((ch) => /[\u{1F1E6}-\u{1F1FF}]/u.test(ch))
    .map((ch) => String.fromCharCode(ch.codePointAt(0)! - 0x1f1e6 + 65))
    .join("");
  const clean = label.replace(/[\u{1F1E6}-\u{1F1FF}]/gu, "").trim();
  const match = clean.match(/^([A-Z]{2})\s+(.+)$/);
  if (match) return { code: match[1], name: match[2] };
  const word = clean.match(/\b(?!MBBS\b)([A-Z][a-z]+)/)?.[1] ?? clean;
  return {
    code: flag.slice(0, 2) || word.slice(0, 2).toUpperCase(),
    name: clean,
  };
}

/** Donation rows: "None"/"Zero" is the good outcome. */
const noDonation = (text: string) => /^(none|zero|no\b|nil)/i.test(text.trim());

export default function CompleteComparissionAbroad({
  content,
}: {
  content: AbroadFullPageCopy["comparison"];
}) {
  const options = (
    [
      { key: "indiaGovt", label: content.colIndiaGovt },
      { key: "indiaPrivate", label: content.colIndiaPrivate },
      { key: "bangladesh", label: content.colBangladesh },
      { key: "philippines", label: content.colPhilippines },
    ] as { key: CompareKey; label: string }[]
  )
    .filter((option) => option.label?.trim())
    .map((option) => ({ ...option, ...parseLabel(option.label) }));

  const [column, setColumn] = useState<CompareKey>(
    options[0]?.key ?? "indiaGovt",
  );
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
      { threshold: 0.08 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const featured = parseLabel(content.colFeatured);
  const rival = options.find((option) => option.key === column) ?? options[0];
  const rows = content.rows.filter(
    (row) => row.featured?.trim() || row[column]?.trim(),
  );

  return (
    <section
      id="complete-comparison"
      aria-labelledby="complete-comparison-heading"
      className={styles.section}
    >
      <ContainerWrapper>
        <div ref={rootRef} data-phase={phase} className={styles.board}>
          <header className={styles.head}>
            <div className={styles.intro}>
              <p className="flex items-center gap-3 type-eyebrow text-primary-button">
                <span aria-hidden className="h-px w-8 bg-current" />
                {content.eyebrow}
              </p>
              <h2
                id="complete-comparison-heading"
                className="mt-3 type-section-title text-[#102941]"
              >
                {content.titlePrimary}{" "}
                <span className="text-primary-button">
                  {content.titleAccent}
                </span>
              </h2>
              <p className="type-section-copy mt-3 text-[#455e70]">
                {content.subtitle}
              </p>
            </div>
          </header>

          {options.length > 1 && (
            <div className={styles.picker}>
              <span className={styles.pickerLabel}>
                Compare {featured.name} with
              </span>
              <div
                role="tablist"
                aria-label="Compare with"
                className={styles.chips}
              >
                {options.map((option) => (
                  <button
                    key={option.key}
                    type="button"
                    role="tab"
                    aria-selected={option.key === column}
                    aria-controls="comparison-table"
                    className={styles.chip}
                    onClick={() => setColumn(option.key)}
                  >
                    <span aria-hidden className={styles.chipCode}>
                      {option.code}
                    </span>
                    {option.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div id="comparison-table" role="tabpanel" className={styles.table}>
            {/* Versus header */}
            <div className={styles.versus}>
              <div className={styles.side} data-side="featured">
                <span aria-hidden className={styles.code}>
                  {featured.code}
                </span>
                <span className={styles.sideText}>
                  <small>This page</small>
                  {featured.name}
                </span>
              </div>
              <span aria-hidden className={styles.vs}>
                VS
              </span>
              <div key={rival?.key} className={styles.side} data-side="rival">
                <span className={styles.sideText}>
                  <small>Compared with</small>
                  {rival?.name}
                </span>
                <span aria-hidden className={styles.code}>
                  {rival?.code}
                </span>
              </div>
            </div>

            <ul className={styles.rows}>
              {rows.map((row, i) => {
                const Icon = iconFor(row.parameter);
                const other = row[column] ?? "";
                const kind = row.isSummaryRow
                  ? "summary"
                  : row.isDonationRow
                    ? "donation"
                    : undefined;
                return (
                  <li
                    key={row.parameter}
                    className={styles.row}
                    data-kind={kind}
                    style={{ "--i": i } as CSSProperties}
                  >
                    <span className={styles.param}>
                      <span aria-hidden className={styles.paramIcon}>
                        <Icon />
                      </span>
                      <h3>{row.parameter}</h3>
                    </span>
                    <span className={styles.value} data-side="featured">
                      <span className={styles.valueLabel}>{featured.name}</span>
                      {row.isDonationRow && (
                        <DonationMark text={row.featured} />
                      )}
                      {row.featured || "—"}
                    </span>
                    <span
                      key={column}
                      className={styles.value}
                      data-side="rival"
                    >
                      <span className={styles.valueLabel}>{rival?.name}</span>
                      {row.isDonationRow && <DonationMark text={other} />}
                      {other || "—"}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className={styles.footer}>
            <p>
              Not sure which route fits your NEET score and budget? Get a
              personalised comparison from a counsellor.
            </p>
            <ModalTrigger variant="custom" className={styles.cta}>
              <span className={styles.ctaLabel}>Get Free Counselling</span>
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

function DonationMark({ text }: { text: string }) {
  if (!text) return null;
  const good = noDonation(text);
  return (
    <span className={styles.mark} data-good={good || undefined}>
      {good ? <LuCircleCheck aria-hidden /> : <LuTriangleAlert aria-hidden />}
      <span className="sr-only">
        {good ? "No donation" : "Donation involved"}
      </span>
    </span>
  );
}
