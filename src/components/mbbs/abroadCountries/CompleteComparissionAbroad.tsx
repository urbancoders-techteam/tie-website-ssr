"use client";

import { useState } from "react";
import { FiArrowRight } from "react-icons/fi";
import ContainerWrapper from "@/components/ContainerWrapper";
import ModalTrigger from "@/components/ModalTrigger";
import type { AbroadFullPageCopy } from "@/constants/abroad/abroadFullPageRegistry";

export default function CompleteComparissionAbroad({
  content,
}: {
  content: AbroadFullPageCopy["comparison"];
}) {
  const [index, setIndex] = useState(0);
  const [column, setColumn] = useState<
    "indiaGovt" | "indiaPrivate" | "bangladesh" | "philippines"
  >("indiaGovt");
  const row = content.rows[index];
  const options = [
    { key: "indiaGovt", label: content.colIndiaGovt },
    { key: "indiaPrivate", label: content.colIndiaPrivate },
    { key: "bangladesh", label: content.colBangladesh },
    { key: "philippines", label: content.colPhilippines },
  ] as const;

  return (
    <section
      id="complete-comparison"
      aria-labelledby="complete-comparison-heading"
      className="scroll-mt-36 bg-white py-10 md:py-14"
    >
      <ContainerWrapper>
        <div className="mx-auto max-w-7xl">
          <header className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-button">
              {content.eyebrow}
            </p>
            <h2
              id="complete-comparison-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-[#102941] md:text-4xl"
            >
              {content.titlePrimary}{" "}
              <span className="text-primary-button">{content.titleAccent}</span>
            </h2>
            <p className="mt-3 leading-relaxed text-[#455e70]">{content.subtitle}</p>
          </header>

          {row && (
            <div className="mt-8 grid items-start gap-4 lg:grid-cols-[0.6fr_1fr_1fr]">
              <div>
                <h3 className="rounded-xl bg-[#103541] p-4 font-bold text-white">
                  {content.colParameter}
                </h3>
                <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
                  {content.rows.map((item, i) => (
                    <button
                      type="button"
                      key={`${item.parameter}-${i}`}
                      aria-pressed={index === i}
                      onClick={() => setIndex(i)}
                      className={`rounded-full border px-4 py-3 text-left font-semibold transition ${
                        index === i
                          ? "border-primary-button bg-primary-button text-white"
                          : "border-[#dce8e7] bg-[#f8faf9] text-[#344b5c] hover:bg-[#edf7f5]"
                      }`}
                    >
                      {item.parameter}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="rounded-xl bg-[#103541] p-4 font-bold text-white">
                  {content.colFeatured}
                </h3>
                <article
                  aria-live="polite"
                  className="mt-3 min-h-48 rounded-2xl border border-[#dce8e7] bg-[#f7faf9] p-6 leading-relaxed text-[#344b5c]"
                >
                  <span className="mr-2 text-icon-accent">✓</span>
                  {row.featured}
                </article>
              </div>
              <div>
                <label className="sr-only" htmlFor="comparison-destination">
                  Compare with
                </label>
                <select
                  id="comparison-destination"
                  value={column}
                  onChange={(event) =>
                    setColumn(event.target.value as typeof column)
                  }
                  className="w-full rounded-xl bg-[#103541] p-4 font-bold text-white"
                >
                  {options.map((option) => (
                    <option key={option.key} value={option.key}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <article
                  aria-live="polite"
                  className="mt-3 min-h-48 rounded-2xl border border-[#dce8e7] bg-[#f7faf9] p-6 leading-relaxed text-[#344b5c]"
                >
                  <span className="mr-2 text-icon-accent">✓</span>
                  {row[column]}
                </article>
              </div>
            </div>
          )}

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
