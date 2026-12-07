"use client";

import { useCallback, useState, type ReactNode, Fragment, memo } from "react";
import { FaMinus, FaPlus } from "react-icons/fa";
import { ABROAD_SECTION_ACCENT, ABROAD_SECTION_TITLE } from "@/constants/abroadSectionTheme";
import {
  MBBS_HUB_SECTION_TITLE,
  MBBS_HUB_SECTION_UNDERLINE,
} from "@/constants/mbbsHubSectionTheme";

export interface FAQItem {
  question: string;
  /** Single-block answer (default). */
  answer?: string;
  /** When set with `answerBullets`, shows intro paragraph + list + closing instead of `answer`. */
  answerIntro?: string;
  answerBullets?: string[];
  /** Text after bullets; `highlightTerms` apply to this (and `answer` when used). */
  answerClosing?: string;
  highlightTerms?: string[];
}

const ACCENT = "text-[#00999E]";

function renderAnswer(
  answer: string,
  highlightTerms: string[] | undefined,
  renderHighlight: (text: string) => ReactNode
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
    parts.push(renderHighlight(answer.slice(m.start, m.end)));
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

function formatItemNumber(n: number) {
  return String(n).padStart(2, "0");
}

export interface FAQSectionProps {
  items: FAQItem[];
  /** Custom section title. When omitted, uses the default "Frequently Asked Questions" copy. */
  heading?: string;
  /** `abroad` uses TIE navy + serif title (MBBS abroad pages). `hub` matches `/mbbs` hub sections. */
  variant?: "default" | "abroad" | "hub" | "dubai";
  /** Inline inside blog article — no full-bleed background or page padding. */
  embedded?: boolean;
  /** Hide the built-in heading (e.g. when rendered by a parent server component). */
  hideHeading?: boolean;
  /**
   * Country slug for a stable section anchor, e.g. `georgia` → `id="faq-georgia"`.
   * Omit to keep `id="faq"` (campaign pages and backward-compatible links).
   */
  sectionSlug?: string;
  /**
   * Explicit section element id (e.g. `uk-faq` for UK country tab layout).
   * Overrides the default `faq` / `faq-{slug}` id when set.
   */
  sectionId?: string;
  /** Root id for the section heading (`abroad`); defaults to `faq-heading`. */
  headingId?: string;
  /**
   * How many FAQs to show before the expand control. Embedded sections show all by default.
   * Pass `0` to always show every item with no expand button.
   */
  initialVisibleCount?: number;
  /** Optional section background; overrides the variant default wash. */
  background?: string;
}

type FAQCardProps = {
  item: FAQItem;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
  idPrefix: string;
  variant: "default" | "abroad" | "hub" | "dubai";
  embedded?: boolean;
  renderHighlight: (text: string) => ReactNode;
};

const FAQCard = memo(function FAQCard({
  item,
  index,
  isOpen,
  onToggle,
  idPrefix,
  variant,
  embedded = false,
  renderHighlight,
}: FAQCardProps) {
  const qId = `${idPrefix}-question-${index}`;
  const aId = `${idPrefix}-answer-${index}`;

  return (
    <div className={`min-w-0 overflow-hidden rounded-xl border bg-white shadow-sm transition duration-300 ${variant === "dubai" ? "border-[#E6D9C4] hover:-translate-y-0.5 hover:border-[var(--sa-accent,#C6A35A)] hover:shadow-[0_16px_36px_-24px_color-mix(in_srgb,var(--sa-accent,#C6A35A)_70%,transparent)]" : "border-gray-200"}`}>
      <button
        type="button"
        onClick={onToggle}
        className={`flex w-full items-center gap-4 px-5 text-left transition-colors hover:bg-gray-50/50 ${variant === "abroad" ? "min-h-24 py-5" : "py-4"}`}
        aria-expanded={isOpen}
        aria-controls={aId}
        id={qId}
      >
        <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-medium ${variant === "dubai" ? "bg-[#122033] text-[var(--sa-accent-soft,#E8D5A3)]" : "bg-gray-100 text-gray-600"}`}>
          {formatItemNumber(index + 1)}
        </span>
        <span
          className={`min-w-0 flex-1 pr-2 text-sm font-medium leading-snug md:text-base ${
            variant === "abroad" ? "text-[#143C83]" : "text-gray-800"
          }`}
        >
          {item.question}
        </span>
        <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${variant === "dubai" ? "text-[var(--sa-accent,#C6A35A)]" : ACCENT}`} aria-hidden>
          {isOpen ? <FaMinus className="h-4 w-4" /> : <FaPlus className="h-4 w-4" />}
        </span>
      </button>
      <div
        id={aId}
        role="region"
        aria-labelledby={qId}
        className={`grid transition-[grid-template-rows] duration-200 ease-out ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className={`space-y-3 px-5 pb-4 pt-0 text-sm leading-relaxed text-gray-600 md:text-base ${embedded ? "text-justify" : ""} ${embedded ? "" : "border-t border-gray-100"}`}>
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
                    {renderAnswer(item.answerClosing, item.highlightTerms, renderHighlight)}
                  </p>
                ) : null}
              </>
            ) : (
              <p className="mb-0 pt-2 break-words">
                {renderAnswer(item.answer ?? "", item.highlightTerms, renderHighlight)}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
});

export default function FAQSection({
  items,
  heading: customHeading,
  variant = "default",
  embedded = false,
  hideHeading = false,
  sectionSlug,
  sectionId,
  headingId = "faq-heading",
  initialVisibleCount = embedded ? 0 : 8,
  background,
}: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);

  const hasExpandControl = initialVisibleCount > 0 && items.length > initialVisibleCount;
  const visibleItems = hasExpandControl && !showAll ? items.slice(0, initialVisibleCount) : items;

  const handleToggleShowAll = () => {
    setShowAll((prev) => {
      const next = !prev;
      if (!next) {
        setOpenIndex((current) =>
          current !== null && current >= initialVisibleCount ? null : current
        );
      }
      return next;
    });
  };

  /** Prefix for question/answer region ids — `faq-georgia-*` when slug set, else `faq-*` (campaigns). */
  const idPrefix = sectionSlug ? `faq-${sectionSlug}` : sectionId ?? "faq";

  /** Public section anchor: explicit `sectionId`, else `faq-{slug}`, else `faq`. */
  const sectionDomId = sectionId ?? (sectionSlug ? `faq-${sectionSlug}` : "faq");

  const renderHighlight = useCallback(
    (text: string) => (
      <span className={`${variant === "dubai" ? "text-[var(--sa-accent-muted,#A7843E)]" : ACCENT} font-bold`}>{text}</span>
    ),
    [variant]
  );

  const themedCustomHeading = customHeading ? (
    <span className={variant === "abroad" ? ABROAD_SECTION_ACCENT : variant === "dubai" ? "text-[#122033]" : "text-[#00999E]"}>
      {customHeading}
    </span>
  ) : null;

  const heading =
    variant === "hub" ? (
      <>
        <h2 id={headingId} className={`text-center ${MBBS_HUB_SECTION_TITLE}`}>
          {customHeading ?? "Frequently Asked Questions"}
        </h2>
        <div className={`${MBBS_HUB_SECTION_UNDERLINE} mx-auto`} />
      </>
    ) : variant === "abroad" ? (
      <h2 id={headingId} className={ABROAD_SECTION_TITLE}>
        {themedCustomHeading ?? (
          <>
            Frequently asked <span className={ABROAD_SECTION_ACCENT}>Questions</span>
          </>
        )}
      </h2>
    ) : embedded ? (
      <h2
        id={headingId}
        className="font-sans text-xl font-extrabold text-[#0B162C] sm:text-2xl"
      >
        {themedCustomHeading ?? (
          <>
            Frequently Asked <span className="text-[#00999E]">Questions</span>
          </>
        )}
      </h2>
    ) : variant === "dubai" ? (
      <h2
        id={headingId}
        className="text-center font-sans text-xl font-[700] text-[#122033] sm:text-2xl md:text-4xl"
      >
        {themedCustomHeading ?? (
          <>
            Frequently Asked <span className="text-[#00999E]">Questions</span>
          </>
        )}
      </h2>
    ) : (
      <h2 className="font-sans text-xl font-[700] text-gray-900 sm:text-2xl md:text-4xl">
        <span className="relative inline-block pb-1">
          {themedCustomHeading ?? (
            <>
              Frequently Asked <span className="text-[#00999E]">Questions</span>
            </>
          )}
        </span>
      </h2>
    );

  return (
    <section
      id={sectionDomId}
      className={
        embedded
          ? hideHeading
            ? "mt-6 min-w-0 overflow-x-hidden scroll-mt-24"
            : "mt-10 min-w-0 overflow-x-hidden scroll-mt-24"
          : `overflow-x-hidden py-12 sm:py-14 md:py-16${variant === "abroad" ? "" : " scroll-mt-24"} ${background ? "" : variant === "dubai" ? "bg-[#FBF8F3]" : "bg-[#f9fafb]"}`
      }
      style={background ? { background } : undefined}
      aria-labelledby={variant === "abroad" || variant === "hub" || embedded ? headingId : undefined}
    >
      <div className={embedded ? "min-w-0" : "mx-auto min-w-0 max-w-7xl px-4"}>
        {!hideHeading ? heading : null}

        <div
          className={
            embedded
              ? hideHeading
                ? "grid grid-cols-1 gap-4"
                : "mt-6 grid grid-cols-1 gap-4"
              : "mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5"
          }
        >
          {visibleItems.map((item, index) => (
            <FAQCard
              key={`${item.question}-${index}`}
              item={item}
              index={index}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex((prev) => (prev === index ? null : index))}
              idPrefix={idPrefix}
              variant={variant}
              embedded={embedded}
              renderHighlight={renderHighlight}
            />
          ))}
        </div>

        {hasExpandControl ? (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={handleToggleShowAll}
              className="cursor-pointer rounded-full bg-[#00999E] px-6 py-2.5 text-base font-medium text-white transition hover:bg-[#007a7f] sm:px-8 sm:py-3 sm:text-lg"
            >
              {showAll ? "Show Less" : "Explore All Questions"}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
