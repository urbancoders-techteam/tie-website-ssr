"use client";

import { useState } from "react";
import { FiArrowRight } from "react-icons/fi";
import ContainerWrapper from "@/components/ContainerWrapper";
import ModalTrigger from "@/components/ModalTrigger";
import type { AbroadFullPageCopy } from "@/constants/abroad/abroadFullPageRegistry";

export default function CostBreakdownAbroad({
  content,
}: {
  content: AbroadFullPageCopy["cost"];
}) {
  const [tab, setTab] = useState<"tuition" | "living">("tuition");
  const rows =
    tab === "tuition"
      ? content.tuitionRows.map((row) => [
          row.university,
          row.annualTuition,
          row.sixYearTotal,
        ])
      : content.livingRows.map((row) => [row.item, row.monthly, row.annual]);
  const columns =
    tab === "tuition"
      ? ["University", content.tuitionColAnnual, content.tuitionColSixYear]
      : ["Living expense", content.livingColMonthly, content.livingColAnnual];

  return (
    <section
      aria-labelledby="cost-breakdown-heading"
      className="scroll-mt-36 bg-[#f2f7f5] py-10 text-[#102941] md:py-14"
    >
      <ContainerWrapper>
        <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-button">
              {content.eyebrow}
            </p>
            <h2
              id="cost-breakdown-heading"
              className="mt-3 text-3xl font-bold leading-tight tracking-tight md:text-4xl"
            >
              {content.titlePrimary}{" "}
              <span className="text-primary-button">{content.titleAccent}</span>
            </h2>
            <p className="mt-3 max-w-prose leading-relaxed text-[#455e70]">
              {content.subtitle}
            </p>
            <ModalTrigger
              variant="custom"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary-button px-5 py-2.5 font-semibold text-white hover:bg-primary-button-hover"
            >
              Talk to our Counsellor <FiArrowRight aria-hidden />
            </ModalTrigger>
            <dl className="mt-8 grid gap-4 rounded-2xl bg-[#103541] p-6 text-white sm:p-8">
              {content.summaryLines.map((line) => (
                <div key={line.label}>
                  <dt className="font-semibold text-primary-button">{line.label}</dt>
                  <dd className="mt-1 text-2xl font-bold tracking-tight [overflow-wrap:anywhere]">
                    {line.value}
                  </dd>
                </div>
              ))}
              <div className="border-t border-white/20 pt-4">
                <dt className="font-semibold text-primary-button">
                  {content.summaryTotalLabel}
                </dt>
                <dd className="mt-1 text-2xl font-bold tracking-tight">
                  {content.summaryTotalValue}
                </dd>
              </div>
              <p className="text-sm leading-relaxed text-white/80">
                {content.summaryFootnote}
              </p>
            </dl>
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap gap-3" aria-label="Cost category">
              {(["tuition", "living"] as const).map((value) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={tab === value}
                  onClick={() => setTab(value)}
                  className={`rounded-full border px-5 py-2.5 font-bold transition ${
                    tab === value
                      ? "border-primary-button bg-primary-button text-white"
                      : "border-[#91b8b1] bg-white text-[#216168] hover:bg-[#e9f5f4]"
                  }`}
                >
                  {value === "tuition" ? "Fees Structure" : "Cost of Living"}
                </button>
              ))}
            </div>
            <div className="mt-5 overflow-hidden rounded-[0.875rem] border border-slate-200 bg-white">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[480px] border-collapse text-left text-sm sm:text-[0.9375rem]">
                  <caption className="sr-only">
                    {tab === "tuition"
                      ? content.tuitionTableTitle
                      : content.livingTableTitle}
                  </caption>
                  <thead className="bg-[#002147] text-white">
                    <tr>
                      {columns.map((column) => (
                        <th
                          key={column}
                          scope="col"
                          className="px-4 py-3 font-bold"
                        >
                          {column}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row, index) => (
                      <tr
                        key={`${row[0]}-${index}`}
                        className="border-b border-[#e8edf2] last:border-0 even:bg-[#f4f8fb] odd:bg-white"
                      >
                        {row.map((value, cellIndex) => (
                          <td
                            key={`${value}-${cellIndex}`}
                            className={`px-4 py-3 align-top ${
                              cellIndex === 0
                                ? "font-medium text-[#64748b]"
                                : "text-[#334155]"
                            }`}
                          >
                            {value}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#49626b]">
              {content.summaryCardTitle}. Indicative figures — confirm the
              latest amounts with our counsellors for your shortlisted
              universities.
            </p>
          </div>
        </div>
      </ContainerWrapper>
    </section>
  );
}
