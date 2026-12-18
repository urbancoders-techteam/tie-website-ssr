"use client";
import { useState } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import ContainerWrapper from "@/components/ContainerWrapper";
import ModalTrigger from "@/components/ModalTrigger";
import type { AbroadFullPageCopy } from "@/constants/abroad/abroadFullPageRegistry";
export default function MbbsSylabusAbroad({
  content,
  showCurriculumHighlights = false,
}: {
  content: AbroadFullPageCopy["syllabus"];
  showCurriculumHighlights?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const year = content.years[index];
  return (
    <section
      id="mbbs-syllabus"
      aria-labelledby="mbbs-syllabus-heading"
      className="bg-gradient-to-br from-[#09283e] via-[#104a5b] to-[#008f91] py-8 text-white md:py-10"
    >
      <ContainerWrapper>
        <div className="mx-auto grid min-w-0 max-w-7xl items-center gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div className="min-w-0">
            <p className="flex items-center gap-3 type-eyebrow text-[#8ce3d9]">
              <span aria-hidden className="h-px w-8 bg-current" />
              {content.eyebrow}
            </p>
            <h2
              id="mbbs-syllabus-heading"
              className="mt-3 type-section-title"
            >
              {content.titlePrimary}{" "}
              <span className="text-[#8ce3d9]">{content.titleAccent}</span>
            </h2>
            <div className="mt-5 h-1 w-14 rounded bg-[#8ce3d9]" />
            <p className="type-section-copy mt-5 text-white/85">
              {content.subtitle}
            </p>
            <ModalTrigger
              variant="custom"
              className="mt-7 rounded-lg bg-white px-6 py-3 font-semibold text-[#007f83] hover:bg-[#e5f8f5]"
            >
              Learn More About MBBS Syllabus <span aria-hidden>→</span>
            </ModalTrigger>
          </div>
          {year && (
            <div className="min-w-0 rounded-2xl border border-white/25 bg-[#0a2a40]/50 p-4 sm:p-6">
              <article
                key={year.yearLabel}
                aria-live="polite"
                className="motion-rise min-h-[250px] rounded-xl bg-white p-6 text-[#102941] sm:p-8"
              >
                <p className="type-eyebrow text-[#008b90]">
                  {year.yearLabel}
                </p>
                <h3 className="mt-2 text-[1.3125rem] font-bold leading-snug">{year.title}</h3>
                <p className="mt-1.5 text-base leading-relaxed text-[#455e70]">
                  {year.description}
                </p>
                {year.subjectTags?.length ? (
                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {year.subjectTags.map((tag) => (
                      <li key={tag} className="text-base leading-relaxed text-[#455e70]">
                        <span className="mr-2 text-[#00999e]">✓</span>
                        {tag}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
              <div className="mt-4 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {content.years.map((item, yearIndex) => (
                  <button
                    key={item.yearLabel}
                    type="button"
                    aria-pressed={yearIndex === index}
                    onClick={() => setIndex(yearIndex)}
                    className={`shrink-0 rounded-full px-3 py-1.5 text-sm font-bold tracking-[0.12em] transition ${
                      yearIndex === index
                        ? "bg-white text-[#007f83]"
                        : "bg-white/10 text-white hover:bg-white/20"
                    }`}
                  >
                    {item.yearLabel}
                  </button>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-end gap-3">
                <span className="mr-auto text-base text-white/75">
                  {index + 1} / {content.years.length}
                </span>
                <button
                  type="button"
                  aria-label="Previous syllabus year"
                  disabled={index === 0}
                  onClick={() => setIndex(index - 1)}
                  className="rounded-full bg-white p-3 text-[#007f83] disabled:opacity-35"
                >
                  <FiArrowLeft />
                </button>
                <button
                  type="button"
                  aria-label="Next syllabus year"
                  disabled={index === content.years.length - 1}
                  onClick={() => setIndex(index + 1)}
                  className="rounded-full bg-white p-3 text-[#007f83] disabled:opacity-35"
                >
                  <FiArrowRight />
                </button>
              </div>
              {content.footerNote && (
                <p className="mt-4 text-sm text-white/75">
                  {content.footerNote}
                </p>
              )}
            </div>
          )}
        </div>
        {showCurriculumHighlights && (
          <aside className="mx-auto mt-10 max-w-7xl rounded-2xl border-l-[6px] border-[#00ae9d] bg-[#eaf8f4] p-6 text-[#102941] shadow-sm sm:p-8">
            <div className="flex items-center gap-4">
              <span
                aria-hidden="true"
                className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-2xl shadow-sm"
              >
                📚
              </span>
              <h3 className="text-[1.3125rem] font-bold leading-snug">Curriculum Highlights</h3>
            </div>
            <p className="mt-1.5 text-base leading-relaxed text-[#455e70]">
              Explore the programme&apos;s academic subjects and practical
              training. Course structure and requirements vary by university;
              our counsellors can help you find the latest details.
            </p>
          </aside>
        )}
      </ContainerWrapper>
    </section>
  );
}
