"use client";

import useMediaQuery from "@mui/material/useMediaQuery";
import Link from "next/link";
import { Fragment, useId, useState, type ReactNode } from "react";
import { MdChevronRight } from "react-icons/md";
import ContainerWrapper from "./ContainerWrapper";

const TITLE = "#0B162C";

export interface FAQItem {
  question: string;
  fees?: readonly { GMAT: string; FEES: string }[];
  /** Single-block answer (default). */
  answer?: string;
  answerContent?: ReactNode;
  /** When set with `answerBullets`, shows intro paragraph + list + closing instead of `answer`. */
  answerIntro?: string;
  answerBullets?: string[];
  /** Text after bullets; `highlightTerms` apply to this (and `answer` when used). */
  answerClosing?: string;
  highlightTerms?: string[];
}

const ACCENT = "text-primary-button";

function renderAnswer(
  answer: string,
  highlightTerms: string[] | undefined,
): ReactNode {
  if (!highlightTerms?.length) return answer;

  const matches: { start: number; end: number; term: string }[] = [];
  for (const term of highlightTerms) {
    const idx = answer.indexOf(term);
    if (idx !== -1) matches.push({ start: idx, end: idx + term.length, term });
  }
  if (matches.length === 0) return answer;

  matches.sort((a, b) => a.start - b.start);

  const merged: { start: number; end: number }[] = [];
  for (const m of matches) {
    const prev = merged[merged.length - 1];
    if (prev && m.start < prev.end) {
      prev.end = Math.max(prev.end, m.end);
    } else {
      merged.push({ start: m.start, end: m.end });
    }
  }

  const parts: ReactNode[] = [];
  let lastEnd = 0;
  for (const m of merged) {
    if (m.start > lastEnd) parts.push(answer.slice(lastEnd, m.start));
    parts.push(
      <strong className={ACCENT}>{answer.slice(m.start, m.end)}</strong>,
    );
    lastEnd = m.end;
  }
  if (lastEnd < answer.length) parts.push(answer.slice(lastEnd));

  return parts.length > 0 ? (
    <>
      {parts.map((p, i) => (
        <Fragment key={i}>{p}</Fragment>
      ))}
    </>
  ) : (
    answer
  );
}

function Answer({ item }: { item: FAQItem }) {
  return (
    <>
      {item.fees?.length ? (
        <table className="mb-2 w-full text-left">
          <thead>
            <tr>
              <th>GMAT</th>
              <th>Fees</th>
            </tr>
          </thead>
          <tbody>
            {item.fees.map((fee, index) => (
              <tr key={index}>
                <td>{fee.GMAT}</td>
                <td>{fee.FEES}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : null}
      {item.answerBullets?.length ? (
        <>
          {item.answerIntro ? <p className="mb-0">{item.answerIntro}</p> : null}
          <ul className="list-disc space-y-1.5 pl-5 marker:text-gray-400">
            {item.answerBullets.map((line, i) => (
              <li key={i} className="min-w-0 break-words">
                {line}
              </li>
            ))}
          </ul>
          {item.answerClosing ? (
            <p className="mb-0 break-words">
              {renderAnswer(item.answerClosing, item.highlightTerms)}
            </p>
          ) : null}
        </>
      ) : (
        <div className="break-words">
          {item.answerContent ??
            renderAnswer(item.answer ?? "", item.highlightTerms)}
        </div>
      )}
    </>
  );
}

type FAQSectionProps = {
  items: readonly FAQItem[];
  heading?: string;
  description?: string;
  eyebrow?: string;
  cta?: { label: string; href: string };
  sectionId?: string;
  sectionSlug?: string;
  headingId?: string;
  initialVisibleCount?: number;
};

// The first three questions sit beside the introduction, then alternate columns.
function isLeftQuestion(index: number) {
  return index >= 3 && index % 2 === 1;
}

export default function FAQSection({
  items,
  heading = "Frequently Asked Questions",
  eyebrow = "Got Questions?",
  description = "Find answers to common questions, or ask our counsellors about your study plans.",
  cta = {
    label: "Ask Our Counsellors Directly",
    href: "https://wa.me/919831241212",
  },
  sectionId,
  sectionSlug,
  headingId,
  initialVisibleCount = 8,
}: FAQSectionProps) {
  const isDesktop = useMediaQuery("(min-width: 64rem)");
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const canExpand =
    initialVisibleCount > 0 && items.length > initialVisibleCount;
  const visibleItems =
    canExpand && !showAll ? items.slice(0, initialVisibleCount) : items;
  const titleId = headingId ?? `${baseId}-heading`;
  if (!items.length) return null;

  const cards = visibleItems.map((item, index) => {
    const isOpen = openIndex === index;
    const qId = `${baseId}-q-${index}`;
    const aId = `${baseId}-a-${index}`;
    return (
      <div
        key={qId}
        className={`rounded-xl border transition-colors duration-150 ${
          isOpen
            ? "border-icon-accent bg-[#f3faf8]"
            : "border-[#d4e4e1] bg-white hover:border-icon-accent"
        }`}
      >
        <button
          type="button"
          id={qId}
          className="flex min-h-14 w-full items-center gap-3 rounded-xl px-4 py-3 text-left focus-visible:outline-2 focus-visible:outline-icon-accent"
          aria-expanded={isOpen}
          aria-controls={aId}
          onClick={() => setOpenIndex(isOpen ? null : index)}
        >
          <span
            className="min-w-0 flex-1 text-sm font-semibold leading-snug sm:text-base"
            style={{ color: TITLE }}
          >
            {item.question}
          </span>
          <span
            className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#e6f3f0] text-icon-accent transition-transform duration-200"
            style={{
              transform: isOpen ? "rotate(180deg)" : undefined,
            }}
            aria-hidden
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden
            >
              <path
                d="M6 9l6 6 6-6"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </button>
        <div
          id={aId}
          role="region"
          inert={!isOpen}
          aria-labelledby={qId}
          className={`grid transition-[grid-template-rows] duration-200 ease-out ${
            isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="min-h-0 overflow-hidden">
            <div className="mx-4 border-t border-[#d4e4e1] py-3 text-sm leading-relaxed text-slate-600">
              <Answer item={item} />
            </div>
          </div>
        </div>
      </div>
    );
  });

  return (
    <section
      className="w-full scroll-mt-36 bg-white py-8 md:py-10"
      id={sectionId ?? (sectionSlug ? `faq-${sectionSlug}` : "faq")}
      aria-labelledby={titleId}
    >
      <ContainerWrapper>
        <div className="grid grid-cols-1 items-start gap-y-1.5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-12 xl:gap-x-14">
          <div className="flex min-w-0 flex-col gap-1.5">
            <div className="mb-4 flex flex-col rounded-2xl bg-[#eef7f5] p-5 sm:p-6 lg:mb-2">
              <p
                className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-primary-button sm:text-xs"
              >
                <span className="opacity-70" aria-hidden>
                  —
                </span>{" "}
                {eyebrow}{" "}
                <span className="opacity-70" aria-hidden>
                  —
                </span>
              </p>
              <h2
                id={titleId}
                className="mt-2.5 text-balance text-2xl font-bold leading-tight sm:text-3xl md:text-[1.75rem] lg:text-[1.85rem]"
                style={{ color: TITLE }}
              >
                {heading}
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600">
                {description}
              </p>
              <Link
                href={cta.href}
                className="mt-6 inline-flex w-fit items-center gap-1 rounded-full bg-primary-button px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-button-hover"
              >
                {cta.label}
                <MdChevronRight
                  className="h-[18px] w-[18px] shrink-0"
                  aria-hidden
                />
              </Link>
            </div>

            {isDesktop && cards.filter((_, index) => isLeftQuestion(index))}
          </div>
          <div className="flex min-w-0 flex-col gap-1.5">
            {isDesktop
              ? cards.filter((_, index) => !isLeftQuestion(index))
              : cards}
          </div>
          {canExpand && (
            <button
              type="button"
              aria-expanded={showAll}
              className="mt-3 justify-self-start rounded-lg lg:col-span-2 px-4 py-2 text-sm font-semibold text-primary-button underline"
              onClick={() => {
                if (
                  showAll &&
                  openIndex !== null &&
                  openIndex >= initialVisibleCount
                )
                  setOpenIndex(null);
                setShowAll(!showAll);
              }}
            >
              {showAll ? "Show Less" : "Explore All Questions"}
            </button>
          )}
        </div>
      </ContainerWrapper>
    </section>
  );
}
