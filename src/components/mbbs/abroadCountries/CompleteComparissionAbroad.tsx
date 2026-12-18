"use client";

import { useState } from "react";
import { FiArrowRight } from "react-icons/fi";
import ContainerWrapper from "@/components/ContainerWrapper";
import ModalTrigger from "@/components/ModalTrigger";
import type { AbroadFullPageCopy } from "@/constants/abroad/abroadFullPageRegistry";

type CompareKey = "indiaGovt" | "indiaPrivate" | "bangladesh" | "philippines";

export default function CompleteComparissionAbroad({
  content,
}: {
  content: AbroadFullPageCopy["comparison"];
}) {
  const [column, setColumn] = useState<CompareKey>("indiaGovt");
  const options = [
    { key: "indiaGovt" as const, label: content.colIndiaGovt },
    { key: "indiaPrivate" as const, label: content.colIndiaPrivate },
    { key: "bangladesh" as const, label: content.colBangladesh },
    { key: "philippines" as const, label: content.colPhilippines },
  ];
  const selected = options.find((option) => option.key === column) ?? options[0];

  return (
    <section
      id="complete-comparison"
      aria-labelledby="complete-comparison-heading"
      className="scroll-mt-36 bg-white py-10 md:py-14"
    >
      <ContainerWrapper>
        <div className="mx-auto max-w-7xl">
          <header className="max-w-3xl">
            <p className="flex items-center gap-3 type-eyebrow text-primary-button">
              <span aria-hidden className="h-px w-8 bg-current" />
              {content.eyebrow}
            </p>
            <h2
              id="complete-comparison-heading"
              className="mt-3 type-section-title text-[#102941]"
            >
              {content.titlePrimary}{" "}
              <span className="text-primary-button">{content.titleAccent}</span>
            </h2>
            <p className="type-section-copy mt-3 text-[#455e70]">{content.subtitle}</p>
          </header>

          <div
            className="mt-8 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Compare with"
          >
            {options.map((option) => {
              const active = option.key === column;
              return (
                <button
                  key={option.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setColumn(option.key)}
                  className={`rounded-full border px-4 py-2.5 text-base font-semibold transition ${
                    active
                      ? "border-primary-button bg-primary-button text-white"
                      : "border-[#d5ebe6] bg-[#f6fbfa] text-[#216168] hover:bg-[#e7f6f3]"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          <div className="mt-5 overflow-hidden rounded-3xl border border-[#d5ebe6] bg-white shadow-[0_16px_40px_rgba(16,41,65,0.05)]">
            <div className="grid text-white md:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)_minmax(0,1fr)]">
              <div className="hidden items-center bg-[#102941] px-5 py-4 text-base font-bold md:flex">
                {content.colParameter}
              </div>
              <div className="flex items-center bg-primary-button px-5 py-4 text-[1.3125rem] font-bold leading-snug">
                {content.colFeatured}
              </div>
              <div className="flex items-center bg-[#102941] px-5 py-4 text-[1.3125rem] font-bold leading-snug">
                {selected.label}
              </div>
            </div>
            {content.rows.map((row) => (
              <article
                key={row.parameter}
                className={`border-t border-[#e3efec] md:grid md:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)_minmax(0,1fr)] ${
                  row.isSummaryRow ? "bg-[#f3faf8]" : ""
                }`}
              >
                <h3 className="px-5 py-4 text-[1.3125rem] font-bold leading-snug text-[#102941]">
                  {row.parameter}
                </h3>
                <p className="bg-[#f6fbfa] px-5 py-4 text-base leading-relaxed text-[#24343c] md:bg-transparent">
                  {row.featured}
                </p>
                <p className="px-5 py-4 text-base leading-relaxed text-[#455e70]">
                  {row[column]}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-8">
            <ModalTrigger
              variant="custom"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary-button px-6 py-2.5 font-bold text-white hover:bg-primary-button-hover"
            >
              Get Free Counselling <FiArrowRight aria-hidden />
            </ModalTrigger>
          </div>
        </div>
      </ContainerWrapper>
    </section>
  );
}
