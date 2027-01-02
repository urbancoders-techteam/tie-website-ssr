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
  LuArrowUpRight,
  LuCalendarClock,
  LuCheck,
  LuFolderCheck,
  LuInfo,
  LuLandmark,
  LuPercent,
  LuShieldCheck,
  LuWallet,
  LuZap,
} from "react-icons/lu";
import ContainerWrapper from "@/components/ContainerWrapper";
import ModalTrigger from "@/components/ModalTrigger";
import type { AbroadFullPageCopy } from "@/constants/abroad/abroadFullPageRegistry";
import styles from "./EducationLoanAbroad.module.css";

type Card = AbroadFullPageCopy["educationLoan"]["nationalised"];

const FIGURE =
  /~?₹\s?[\d.,]+(?:\s?[–-]\s?[\d.,]+)?\s?(?:L\b|lakhs?|crore|cr\b)?|[\d.]+(?:\s?[–-]\s?[\d.]+)?\s?%|\d+(?:\s?[–-]\s?\d+)?\s?months?/i;
const LENDER =
  /\b(SBI|Bank|Credila|Avanse|Auxilo|InCred|HDFC|ICICI|Axis|Canara|Prodigy|MPower|Leap)\b/;

type Term = {
  label: string;
  figure: string | null;
  text: string;
  icon: IconType;
};

function termIcon(text: string): IconType {
  if (/interest|%/i.test(text)) return LuPercent;
  if (/morator|months?/i.test(text)) return LuCalendarClock;
  if (/collateral/i.test(text)) return LuShieldCheck;
  return LuWallet;
}

/** Sort bullets into lenders, key terms and plain notes. */
function parse(bullets: readonly string[]) {
  const lenders: { name: string; detail?: string }[] = [];
  const terms: Term[] = [];
  const notes: string[] = [];
  for (const line of bullets) {
    const dash = line.split(/\s[—–]\s/);
    const labelled = line.match(/^([^:]{2,22}):\s*(.+)$/);
    if (
      dash.length > 1 &&
      dash[0].length <= 32 &&
      !labelled &&
      LENDER.test(dash[0])
    ) {
      lenders.push({ name: dash[0], detail: dash.slice(1).join(" — ") });
    } else if (labelled) {
      const [, label, rest] = labelled;
      terms.push({
        label,
        figure: rest.match(FIGURE)?.[0]?.trim() ?? null,
        text: rest,
        icon: termIcon(`${label} ${rest}`),
      });
    } else if (FIGURE.test(line) && !LENDER.test(line)) {
      terms.push({
        label: /collateral/i.test(line)
          ? "Collateral"
          : /up to|amount/i.test(line)
            ? "Loan amount"
            : "Key term",
        figure: line.match(FIGURE)?.[0]?.trim() ?? null,
        text: line,
        icon: termIcon(line),
      });
    } else if (LENDER.test(line) && !/[:]/.test(line)) {
      lenders.push({ name: line });
    } else {
      notes.push(line);
    }
  }
  return { lenders, terms, notes };
}

/** "…file: a, b, c, and d — so you can…" → ["a", "b", "c", "d"] */
function documentsOf(text: string) {
  const start = text.search(/:\s|\s—\s/);
  const body = start >= 0 ? text.slice(start).replace(/^[:\s—]+/, "") : text;
  const end = body.search(/\s—\s|\.\s|\.$/);
  const list = end >= 0 ? body.slice(0, end) : body;
  const parts = list
    .split(/,\s*(?:and\s+)?|\s+and\s+(?=[^,]*$)/)
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.length < 3 || parts.some((p) => p.length > 70)) return null;
  return {
    lead: start > 0 ? text.slice(0, start).trim() : null,
    docs: parts.map((p) => p.charAt(0).toUpperCase() + p.slice(1)),
  };
}

const initials = (name: string) =>
  name
    .replace(/[^A-Za-z\s]/g, "")
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => (/^[A-Z]{2,}$/.test(w) ? w.slice(0, 4) : w[0]))
    .join("")
    .slice(0, 4);

function LenderCard({
  card,
  tone,
  icon: Icon,
  tag,
  index,
}: {
  card: Card;
  tone: "teal" | "blue";
  icon: IconType;
  tag: string;
  index: number;
}) {
  const { lenders, terms, notes } = parse(card.bullets);
  const trackSpot = (e: PointerEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - box.top}px`);
  };

  return (
    <li
      className={`${styles.card} ${styles[tone]}`}
      style={{ "--i": index } as CSSProperties}
      onPointerMove={trackSpot}
    >
      <div className={styles.cardHead}>
        <span aria-hidden className={styles.cardIcon}>
          <Icon />
        </span>
        <div>
          <span className={styles.tag}>{tag}</span>
          <h3>{card.title}</h3>
        </div>
      </div>
      <p className={styles.cardText}>{card.description}</p>

      {terms.length > 0 && (
        <ul className={styles.terms} aria-label="Key loan terms">
          {terms.map((term) => {
            const TermIcon = term.icon;
            return (
              <li key={term.text}>
                <span className={styles.termLabel}>
                  <TermIcon aria-hidden />
                  {term.label}
                </span>
                {term.figure && <strong>{term.figure}</strong>}
                <span className={styles.termText}>{term.text}</span>
              </li>
            );
          })}
        </ul>
      )}

      {lenders.length > 0 && (
        <>
          <p className={styles.subhead}>Lenders</p>
          <ul className={styles.lenders}>
            {lenders.map((lender) => (
              <li key={lender.name}>
                <span aria-hidden className={styles.avatar}>
                  {initials(lender.name) || "₹"}
                </span>
                <span className={styles.lenderText}>
                  <b>{lender.name}</b>
                  {lender.detail && <small>{lender.detail}</small>}
                </span>
                <LuCheck aria-hidden className={styles.lenderCheck} />
              </li>
            ))}
          </ul>
        </>
      )}

      {notes.length > 0 && (
        <ul className={styles.notes}>
          {notes.map((note) => (
            <li key={note}>
              <LuInfo aria-hidden />
              {note}
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

export default function EducationLoanAbroad({
  content,
  sectionSlug,
}: {
  content: AbroadFullPageCopy["educationLoan"];
  sectionSlug?: string;
}) {
  const [phase, setPhase] = useState<"idle" | "wait" | "play">("idle");
  const rootRef = useRef<HTMLDivElement>(null);
  const support = documentsOf(content.support.description);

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

  return (
    <section
      id={
        sectionSlug ? `education-loan-${sectionSlug}` : "education-loan-abroad"
      }
      aria-labelledby="education-loan-heading"
      className={styles.section}
    >
      <ContainerWrapper>
        <div ref={rootRef} data-phase={phase} className={styles.wrap}>
          <header className={styles.head}>
            <p className={`${styles.eyebrow} type-eyebrow`}>
              <span aria-hidden className={styles.eyebrowLine} />
              {content.eyebrow}
            </p>
            <h2 id="education-loan-heading" className="type-section-title mt-3">
              {content.title}
            </h2>
            {content.intro && (
              <p className={`${styles.lede} type-section-copy`}>
                {content.intro}
              </p>
            )}
          </header>

          <ul className={styles.grid}>
            <LenderCard
              card={content.nationalised}
              tone="teal"
              icon={LuLandmark}
              tag="Public sector"
              index={0}
            />
            <LenderCard
              card={content.privateNbfc}
              tone="blue"
              icon={LuZap}
              tag="Private & NBFC"
              index={1}
            />
          </ul>

          <article className={styles.support}>
            <div className={styles.supportMain}>
              <span aria-hidden className={styles.supportIcon}>
                <LuFolderCheck />
              </span>
              <div>
                <h3>{content.support.title}</h3>
                <p>
                  {support
                    ? (support.lead ??
                      "We help you put together a lender-ready file")
                    : content.support.description}
                </p>
              </div>
            </div>
            {support && (
              <ul className={styles.docs} aria-label="Documents we help with">
                {support.docs.map((doc, i) => (
                  <li key={doc} style={{ "--i": i } as CSSProperties}>
                    <span aria-hidden>
                      <LuCheck />
                    </span>
                    {doc}
                  </li>
                ))}
              </ul>
            )}
            <ModalTrigger
              variant="custom"
              aria-label="Get help with your education loan"
              className={styles.cta}
            >
              <span>Get loan guidance</span>
              <span aria-hidden className={styles.ctaIcon}>
                <LuArrowUpRight />
              </span>
            </ModalTrigger>
          </article>
        </div>
      </ContainerWrapper>
    </section>
  );
}
