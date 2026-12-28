"use client";

import { useState } from "react";
import { FiCheck, FiInfo } from "react-icons/fi";
import styles from "./GuideVisa.module.css";

const defaultDocuments = [
  "Valid passport",
  "Application form",
  "Admission evidence",
  "Financial documents",
  "Photographs, if required",
  "Supporting documents for your application",
];

function TravelArt() {
  return (
    <svg className={styles.art} viewBox="0 0 190 140" aria-hidden="true">
      <circle cx="108" cy="78" r="58" fill="#71e5d5" opacity=".13" />
      <path d="M9 111Q-3 44 84 36T166 11" fill="none" stroke="#99e7d9" strokeDasharray="4 4" />
      <path className={styles.plane} fill="#ffda83" d="m146 17 8-4-9-10 4-1 13 8 10-4q8-1 3 4l-11 5-4 15-4 1 1-14-9 3-3 6-2 1-1-9-5-6 3-1Z" />
      <g className={styles.ticket}>
        <g transform="rotate(21 128 82)">
          <rect x="97" y="32" width="63" height="99" rx="6" fill="#fff4d9"/>
          <path d="M97 52V38q0-6 6-6h51q6 0 6 6v14Z" fill="#ffbc58" />
          <path d="M106 62h43m-43 8h28m-28 8h39" stroke="#77a9ac" strokeWidth="3" />
          <path d="M99 97h59" stroke="#486577" strokeDasharray="4 3" />
          <path d="M108 114h42" stroke="#244453" strokeWidth="13" strokeDasharray="1 2 3 1 2 2" />
        </g>
      </g>
      <g className={styles.passport}>
        <g transform="rotate(-13 80 82)">
          <rect x="42" y="34" width="79" height="100" rx="7" fill="#053443"/>
          <rect x="42" y="31" width="79" height="100" rx="7" fill="#098485" stroke="#76e2ce"/>
          <path d="M49 32v98" stroke="#05696d" strokeWidth="3" />
          <g fill="none" stroke="#ffe1a0" strokeWidth="2">
            <circle cx="84" cy="80" r="20"/>
            <ellipse cx="84" cy="80" rx="9" ry="20"/>
            <path d="M64 80h40m-37-10q17 6 34 0M67 90q17-6 34 0M64 48h40m-27 65h14v7H77Z"/>
          </g>
        </g>
      </g>
    </svg>
  );
}

function Checklist({ items, numbered = false }: { items: readonly string[]; numbered?: boolean }) {
  const [checked, setChecked] = useState<number[]>([]);
  const List = numbered ? "ol" : "ul";
  return (
    <>
      {!numbered && (
        <div className={styles.progress}>
          <span role="status">{checked.length} of {items.length} checked</span>
          <div aria-hidden><div style={{ transform: `scaleX(${checked.length / items.length})` }} /></div>
        </div>
      )}
      <List className={numbered ? styles.steps : styles.documents}>
        {items.map((item, index) => (
          <li key={item}>
            <label>
              {numbered && <span className={styles.number} aria-hidden>{String(index + 1).padStart(2, "0")}</span>}
              <input type="checkbox" checked={checked.includes(index)}
                onChange={() => setChecked(current => current.includes(index)
                  ? current.filter(value => value !== index)
                  : [...current, index])} />
              <span className={styles.box} aria-hidden><FiCheck /></span>
              <span>{item}</span>
            </label>
          </li>
        ))}
      </List>
    </>
  );
}

export default function GuideVisa({
  steps,
  country,
  intro,
  documents = defaultDocuments,
  note,
}: {
  steps: readonly string[];
  country: string;
  intro?: string;
  documents?: readonly string[];
  note?: string;
}) {
  return (
    <section id="study-guide-visa" aria-labelledby="guide-visa-title" className="scroll-mt-36 bg-white py-8 text-[#102941] md:py-10">
      <div className={`${styles.layout} mx-auto max-w-7xl px-4 sm:px-6`}>
        <div>
          <p className="flex items-center gap-3 type-eyebrow text-primary-button">
            <span aria-hidden className="h-px w-8 bg-current" />
            Before you travel
          </p>
          <h2 id="guide-visa-title" className="mt-3 type-section-title">
            Student visa application for <span className="text-primary-button">{country}</span>
          </h2>
          <p className="type-section-copy mt-3 text-[#455e70]">
            {intro ?? "Tick off each step as you complete it and track the documents you’ve gathered."}
          </p>
          <Checklist items={steps} numbered />
          <p className={styles.note}>
            <FiInfo aria-hidden />
            {note ?? "Check the official immigration portal for current requirements, fees and processing times before applying."}
          </p>
        </div>
        <aside className={styles.pass} aria-labelledby="visa-documents-title">
          <header>
            <h3 id="visa-documents-title">Visa document checklist</h3>
            <TravelArt />
          </header>
          <Checklist items={documents} />
        </aside>
      </div>
    </section>
  );
}
