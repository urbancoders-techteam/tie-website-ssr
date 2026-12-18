"use client";

import Link from "next/link";
import Tooltip from "@mui/material/Tooltip";
import { Fragment, useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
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

function QuestionLabel({ question }: { question: string }) {
  const textRef = useRef<HTMLSpanElement>(null);
  const [truncated, setTruncated] = useState(false);

  useLayoutEffect(() => {
    const el = textRef.current;
    if (!el) return;
    const measure = () => setTruncated(el.scrollWidth > el.clientWidth + 1);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [question]);

  return (
    <Tooltip
      title={question}
      arrow
      placement="top"
      disableHoverListener={!truncated}
      disableFocusListener={!truncated}
      disableTouchListener={!truncated}
      slotProps={{
        tooltip: {
          sx: { maxWidth: 360, fontSize: "0.875rem", lineHeight: 1.45 },
        },
      }}
    >
      <span
        ref={textRef}
        className="min-w-0 flex-1 truncate text-[15px] font-medium leading-snug sm:text-[16px]"
        style={{ color: TITLE }}
      >
        {question}
      </span>
    </Tooltip>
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
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const canExpand =
    initialVisibleCount > 0 && items.length > initialVisibleCount;
  const visibleItems =
    canExpand && !showAll ? items.slice(0, initialVisibleCount) : items;
  const titleId = headingId ?? `${baseId}-heading`;
  const introRef = useRef<HTMLDivElement>(null);
  const introContentRef = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const [fitCount, setFitCount] = useState(visibleItems.length);

  useLayoutEffect(() => {
    const intro = introContentRef.current;
    const board = boardRef.current;
    if (!intro || !board) return;

    const measure = () => {
      const cards = [...board.querySelectorAll<HTMLElement>("[data-faq-card]")];
      const wide = window.matchMedia("(min-width: 1024px)").matches;
      if (!wide || cards.length === 0) {
        setFitCount(cards.length);
        return;
      }

      const shell = introRef.current;
      const shellStyle = shell ? getComputedStyle(shell) : null;
      const introH =
        intro.getBoundingClientRect().height +
        (shellStyle ? parseFloat(shellStyle.paddingTop) + parseFloat(shellStyle.paddingBottom) : 0);
      const sample =
        cards.find((card) => card.querySelector("button")?.getAttribute("aria-expanded") !== "true") ??
        cards[0];
      const button = sample.querySelector("button");
      const sampleStyle = getComputedStyle(sample);
      const slot = button
        ? button.getBoundingClientRect().height +
          parseFloat(sampleStyle.borderTopWidth) +
          parseFloat(sampleStyle.borderBottomWidth)
        : sample.getBoundingClientRect().height;
      const gap = parseFloat(getComputedStyle(board).rowGap) || 6;
      let used = 0;
      let best = 1;
      let bestDiff = Number.POSITIVE_INFINITY;
      for (let index = 0; index < cards.length; index += 1) {
        used += (index === 0 ? 0 : gap) + slot;
        const diff = Math.abs(used - introH);
        if (diff < bestDiff || (diff === bestDiff && index + 1 > best)) {
          bestDiff = diff;
          best = index + 1;
        }
        if (used > introH && diff > bestDiff) break;
      }
      setFitCount((current) => (current === best ? current : best));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(intro);
    observer.observe(board);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [visibleItems.length, description, heading]);

  if (!items.length) return null;

  const cards = visibleItems.map((item, index) => {
    const isOpen = openIndex === index;
    const qId = `${baseId}-q-${index}`;
    const aId = `${baseId}-a-${index}`;
    return (
      <div
        key={qId}
        data-faq-card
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
            <QuestionLabel question={item.question} />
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
            <div className="mx-4 border-t border-[#d4e4e1] py-3 text-[0.875rem] leading-relaxed text-slate-600">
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
        <div
          ref={boardRef}
          className="grid grid-cols-1 items-start gap-1.5 lg:grid-cols-2 lg:gap-x-12 xl:gap-x-14"
        >
          <div ref={introRef} className="mb-4 flex flex-col rounded-2xl bg-[#eef7f5] p-5 sm:p-6 lg:mb-0 lg:self-stretch">
            <div ref={introContentRef} className="flex flex-col">
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-primary-button">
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
              className="mt-2.5 text-balance text-[28px] font-bold leading-[1.15] sm:text-[30px]"
              style={{ color: TITLE }}
            >
              {heading}
            </h2>
            <p className="mt-3 max-w-md text-[14px] font-normal leading-relaxed text-slate-600">
              {description}
            </p>
            <Link
              href={cta.href}
              className="mt-6 inline-flex w-fit items-center gap-1 rounded-full bg-primary-button px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-primary-button-hover"
            >
              {cta.label}
              <MdChevronRight
                className="h-[18px] w-[18px] shrink-0"
                aria-hidden
              />
            </Link>
            </div>
          </div>
          <div className="flex min-w-0 flex-col gap-1.5">{cards.slice(0, fitCount)}</div>
          {cards.slice(fitCount).map((card, index) => (
            <div
              key={`faq-rest-${index}`}
              className={index % 2 === 0 ? "min-w-0 lg:col-start-1" : "min-w-0 lg:col-start-2"}
            >
              {card}
            </div>
          ))}
          {canExpand && (
            <button
              type="button"
              aria-expanded={showAll}
              className="mt-3 justify-self-start rounded-lg px-4 py-2 text-[0.875rem] font-semibold text-primary-button underline lg:col-span-2"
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
