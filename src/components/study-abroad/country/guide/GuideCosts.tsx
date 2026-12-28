"use client";

import { useState, type ReactNode } from "react";
import { FiBookOpen, FiCoffee, FiGrid, FiHome, FiInfo, FiRotateCcw, FiTruck } from "react-icons/fi";
import type { CountryGuideData } from "./types";
import styles from "./GuideCosts.module.css";

const categories = {
  "Tuition Fees": { Icon: FiBookOpen, tone: styles.tuition },
  Accommodation: { Icon: FiHome, tone: styles.home },
  Food: { Icon: FiCoffee, tone: styles.food },
  Miscellaneous: { Icon: FiGrid, tone: styles.other },
  Transportation: { Icon: FiTruck, tone: styles.transport },
};

const rupees = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: 0 });

function Wallet() {
  return (
    <svg viewBox="0 0 158 116" aria-hidden className={styles.wallet}>
      <circle cx="82" cy="61" r="54" fill="#72edde" opacity=".13" />
      <g transform="rotate(-9 78 70)">
        <rect x="26" y="34" width="100" height="68" rx="11" fill="#076968" stroke="#5fdfce" />
        <g className={styles.notes}>
          <rect x="43" y="27" width="70" height="40" rx="4" fill="#3bc193" transform="rotate(-18 43 27)" />
          <rect x="49" y="19" width="68" height="40" rx="4" fill="#b5f6c9" transform="rotate(8 49 19)" />
          <circle cx="82" cy="43" r="13" fill="#52c895" />
        </g>
        <rect x="26" y="44" width="104" height="60" rx="10" fill="#27c4b6" />
        <rect x="31" y="49" width="94" height="50" rx="7" fill="none" stroke="#b0fff0" strokeDasharray="3 3" />
        <path fill="#0b5964" d="M133 63h-24a12 12 0 0 0 0 24h24Z" />
        <circle cx="109" cy="75" r="5" fill="#ffcf6b" />
      </g>
      <g className={styles.coin}>
        <circle cx="35" cy="85" r="22" fill="#e59133" />
        <circle cx="33" cy="82" r="21" fill="#ffce60" stroke="#ffeac1" strokeWidth="2" />
        <path d="M26 73h14m-14 5h14m-12-5c11 0 11 10 0 10l9 9" stroke="#9c5418" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      </g>
      <path fill="#ffdd84" d="M14 26q1 9 8 10-7 1-8 10-1-9-8-10 7-1 8-10M139 10q1 7 7 8-6 1-7 8-1-7-7-8 6-1 7-8"/>
    </svg>
  );
}

function BudgetCalculator() {
  const [tuition, setTuition] = useState("");
  const [living, setLiving] = useState("");
  const invalid = Number(tuition) < 0 || Number(living) < 0;
  const total = Number(tuition) + Number(living) * 12;
  const ready = tuition !== "" && living !== "" && !invalid && Number.isFinite(total);
  const share = ready && total > 0 ? Math.round(Number(tuition) / total * 100) : null;

  return (
    <div id="guide-budget" className={styles.calculator}>
      <header>
        <div>
          <h3>Your annual budget</h3>
          <p>Enter your own costs to estimate one year of study.</p>
        </div>
        <Wallet />
      </header>
      <div className={styles.inputs}>
        <label>Annual tuition
          <span><span aria-hidden>₹</span>
            <input type="number" inputMode="decimal" min="0" step="any" placeholder="0" aria-label="Annual tuition (INR)"
              value={tuition} onChange={event => setTuition(event.target.value)} />
          </span>
        </label>
        <label>Monthly living expenses
          <span><span aria-hidden>₹</span>
            <input type="number" inputMode="decimal" min="0" step="any" placeholder="0" aria-label="Monthly living expenses (INR)"
              value={living} onChange={event => setLiving(event.target.value)} />
          </span>
        </label>
      </div>
      <div className={styles.result}>
        <div className={styles.caption}>
          Estimated annual total
          <button type="button" disabled={!tuition && !living} onClick={() => { setTuition(""); setLiving(""); }}>
            <FiRotateCcw aria-hidden />Reset
          </button>
        </div>
        <output aria-label="Estimated annual total">
          {ready ? rupees.format(total) : invalid ? "Use zero or positive amounts." : "Enter both amounts"}
        </output>
        <div className={styles.track} aria-hidden>
          <div style={{ width: `${share ?? 0}%` }} />
          <div style={{ width: `${share === null ? 0 : 100 - share}%` }} />
        </div>
        <div className={styles.legend}>
          <span>Tuition{share !== null && ` · ${share}%`}</span>
          <span>Living{share !== null && ` · ${100 - share}%`}</span>
        </div>
      </div>
      <p className={styles.exclusions}>Excludes travel, insurance and visa costs.</p>
    </div>
  );
}

type Props = {
  id: string;
  country: string;
  costs: readonly { title: string; cost: string }[] | NonNullable<CountryGuideData["cost"]>;
  title?: ReactNode;
  intro?: ReactNode;
  currency?: string;
  note?: string;
  children?: ReactNode;
};

function categoryFor(title: string) {
  if (/tuition/i.test(title)) return categories["Tuition Fees"];
  if (/accom|rent|living/i.test(title)) return categories.Accommodation;
  if (/food/i.test(title)) return categories.Food;
  if (/transport/i.test(title)) return categories.Transportation;
  return categories.Miscellaneous;
}

export default function GuideCosts({ id, costs, country, title, intro, currency = "INR", note, children }: Props) {
  return (
    <section id={id} aria-labelledby="guide-cost-title" className="scroll-mt-36 bg-[#f3f8f7] py-8 text-[#102941] md:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="flex items-center gap-3 type-eyebrow text-primary-button">
          <span aria-hidden className="h-px w-8 bg-current" />Plan your budget
        </p>
        <h2 id="guide-cost-title" className="mt-3 type-section-title">
          {title ?? <>Study &amp; living costs in <span className="text-primary-button">{country}</span></>}
        </h2>
        {intro && <p className="type-section-copy mt-3 max-w-4xl text-[#455e70]">{intro}</p>}
        <div className={styles.layout}>
          <div className={styles.list}>
            <h3>Cost breakdown <span>{currency}</span></h3>
            <dl>
              {costs.map(item => {
                const title = item.title === "Accomodation" ? "Accommodation" : item.title;
                const { Icon, tone } = categories[title as keyof typeof categories] ?? categoryFor(title);
                return (
                  <div key={item.title} className={tone}>
                    <dt><Icon aria-hidden />{title}</dt>
                    <dd>{item.cost}</dd>
                  </div>
                );
              })}
            </dl>
            <p><FiInfo aria-hidden />{note ?? "These figures are indicative. Confirm the billing period and current fees with your university or provider."}</p>
          </div>
          <BudgetCalculator />
        </div>
        {children}
      </div>
    </section>
  );
}
