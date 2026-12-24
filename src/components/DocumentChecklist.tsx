"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
} from "react";
import type { IconType } from "react-icons";
import {
  LuArrowUpRight,
  LuCamera,
  LuCheck,
  LuClipboardCheck,
  LuFileText,
  LuFileUser,
  LuFolderOpen,
  LuGraduationCap,
  LuHouse,
  LuIdCard,
  LuLanguages,
  LuMailCheck,
  LuPenLine,
  LuRotateCcw,
  LuStamp,
  LuStethoscope,
  LuUsers,
} from "react-icons/lu";
import ModalTrigger from "@/components/ModalTrigger";
import styles from "./CountryDocuments.module.css";

type Group = { title: string; icon: ReactNode; documents: string[] };

const tones = ["teal", "blue", "amber", "violet"] as const;

const docIcons: [RegExp, IconType][] = [
  [/passport.*photo|photo/i, LuCamera],
  [/passport|identity|id card|aadhaar/i, LuIdCard],
  [/address/i, LuHouse],
  [/neet|score card|test result|ielts|toefl/i, LuClipboardCheck],
  [/language/i, LuLanguages],
  [/medical|health/i, LuStethoscope],
  [/visa/i, LuStamp],
  [/offer|admission|invitation/i, LuMailCheck],
  [/reference|recommendation/i, LuUsers],
  [/statement|sop|essay/i, LuPenLine],
  [/cv|resume/i, LuFileUser],
  [/portfolio/i, LuFolderOpen],
  [/mark sheet|marksheet|transcript|certificate|degree/i, LuGraduationCap],
];

const OPTIONAL =
  /\s*(?:,\s*|\()\s*((?:if|where|when) (?:required|applicable|needed))\s*\)?\s*$/i;

function splitDoc(doc: string) {
  const match = doc.match(OPTIONAL);
  const label = match ? doc.slice(0, match.index).trim() : doc;
  const note = match ? match[1][0].toUpperCase() + match[1].slice(1) : null;
  const Icon = docIcons.find(([rule]) => rule.test(label))?.[1] ?? LuFileText;
  return { label, note, Icon };
}

function status(done: number, total: number) {
  if (done === 0) return "Tick what you already have to see what’s left.";
  if (done === total) return "File complete! Get it reviewed before you apply.";
  if (done / total >= 0.6)
    return `Almost there — ${total - done} left to arrange.`;
  return `Good start — ${total - done} more to go.`;
}

const RING = 2 * Math.PI * 26;

export default function DocumentChecklist({
  groups,
  total,
  country,
  storageKey,
}: {
  groups: Group[];
  total: number;
  country: string;
  storageKey: string;
}) {
  const [ready, setReady] = useState<Set<string>>(() => new Set());
  const [loaded, setLoaded] = useState(false);
  const [phase, setPhase] = useState<"idle" | "wait" | "play">("idle");
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
      if (Array.isArray(saved)) setReady(new Set(saved.map(String)));
    } catch {
      /* ignore unreadable storage */
    }
    setLoaded(true);
  }, [storageKey]);

  useEffect(() => {
    if (!loaded) return;
    try {
      if (ready.size)
        localStorage.setItem(storageKey, JSON.stringify([...ready]));
      else localStorage.removeItem(storageKey);
    } catch {
      /* storage may be unavailable */
    }
  }, [ready, loaded, storageKey]);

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

  const keyOf = (group: number, doc: number) => `${group}:${doc}`;
  const toggle = (key: string) =>
    setReady((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  const markAll = () =>
    setReady(
      new Set(
        groups.flatMap((group, g) =>
          group.documents.map((_, d) => keyOf(g, d)),
        ),
      ),
    );

  const trackSpot = (e: PointerEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - box.top}px`);
  };

  const done = groups.reduce(
    (sum, group, g) =>
      sum + group.documents.filter((_, d) => ready.has(keyOf(g, d))).length,
    0,
  );
  const complete = total > 0 && done === total;
  const percent = total ? Math.round((done / total) * 100) : 0;

  return (
    <div ref={rootRef} data-phase={phase} className={styles.board}>
      <span aria-hidden className={styles.glow} />

      <div className={styles.tracker} data-complete={complete || undefined}>
        <div className={styles.meter}>
          <svg viewBox="0 0 64 64" aria-hidden className={styles.ring}>
            <circle cx="32" cy="32" r="26" className={styles.ringTrack} />
            <circle
              cx="32"
              cy="32"
              r="26"
              className={styles.ringFill}
              strokeDasharray={RING}
              strokeDashoffset={RING * (1 - done / (total || 1))}
            />
          </svg>
          <span className={styles.meterValue}>
            {complete ? <LuCheck aria-hidden /> : `${percent}%`}
          </span>
        </div>
        <div className={styles.trackerText}>
          <p className={styles.trackerCount} aria-live="polite">
            <strong>{done}</strong> of {total} documents ready
          </p>
          <p className={styles.trackerHint}>{status(done, total)}</p>
        </div>
        <div className={styles.trackerActions}>
          {done > 0 ? (
            <button
              type="button"
              className={styles.ghost}
              onClick={() => setReady(new Set())}
            >
              <LuRotateCcw aria-hidden /> Reset
            </button>
          ) : (
            <button type="button" className={styles.ghost} onClick={markAll}>
              <LuCheck aria-hidden /> I have all
            </button>
          )}
          <ModalTrigger
            variant="custom"
            aria-label={`Contact ${country} Admission Experts`}
            className={styles.cta}
          >
            <span className={styles.ctaLabel}>
              Contact {country} Admission Experts
            </span>
            <span aria-hidden className={styles.ctaIcon}>
              <LuArrowUpRight />
            </span>
          </ModalTrigger>
        </div>
      </div>

      <div className={styles.grid}>
        {groups.map((group, g) => {
          const count = group.documents.filter((_, d) =>
            ready.has(keyOf(g, d)),
          ).length;
          const full = count === group.documents.length && count > 0;
          return (
            <div
              key={group.title}
              className={styles.folder}
              data-tone={tones[g % tones.length]}
              data-full={full || undefined}
              style={{ "--i": g } as CSSProperties}
            >
              <span className={styles.tab}>
                <span>0{g + 1}</span>
                <span className={styles.tabCount}>
                  {count}/{group.documents.length}
                </span>
              </span>
              <article className={styles.card} onPointerMove={trackSpot}>
                <span aria-hidden className={styles.stamp}>
                  <LuStamp /> Ready
                </span>
                <div className={styles.cardHead}>
                  <span className={styles.groupIcon}>{group.icon}</span>
                  <h3 className={styles.cardTitle}>{group.title}</h3>
                </div>
                <span aria-hidden className={styles.bar}>
                  <span
                    style={{
                      transform: `scaleX(${count / (group.documents.length || 1)})`,
                    }}
                  />
                </span>
                <ul className={styles.list}>
                  {group.documents.map((doc, d) => {
                    const key = keyOf(g, d);
                    const on = ready.has(key);
                    const { label, note, Icon } = splitDoc(doc);
                    return (
                      <li key={doc} style={{ "--d": d } as CSSProperties}>
                        <button
                          type="button"
                          role="checkbox"
                          aria-checked={on}
                          className={styles.doc}
                          data-on={on || undefined}
                          onClick={() => toggle(key)}
                        >
                          <span aria-hidden className={styles.box}>
                            <LuCheck />
                          </span>
                          <span aria-hidden className={styles.docIcon}>
                            <Icon />
                          </span>
                          <span className={styles.docText}>
                            {label}
                            {note && (
                              <small className={styles.note}>{note}</small>
                            )}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </article>
            </div>
          );
        })}
      </div>

      <p className={styles.footnote}>
        Tap a document to mark it ready. Your checklist is saved on this device
        only. Requirements can change, so confirm the final list with your
        university.
      </p>
    </div>
  );
}
