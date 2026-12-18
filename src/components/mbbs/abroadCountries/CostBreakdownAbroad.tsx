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
        <div className="mx-auto grid max-w-7xl items-stretch gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">
          <div>
            <p className="flex items-center gap-3 type-eyebrow text-primary-button">
              <span aria-hidden className="h-px w-8 bg-current" />
              {content.eyebrow}
            </p>
            <h2
              id="cost-breakdown-heading"
              className="mt-3 type-section-title"
            >
              {content.titlePrimary}{" "}
              <span className="text-primary-button">{content.titleAccent}</span>
            </h2>
            <p className="type-section-copy mt-3 max-w-prose text-[#455e70]">
              {content.subtitle}
            </p>
            <ModalTrigger
              variant="custom"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary-button px-5 py-2.5 font-semibold text-white hover:bg-primary-button-hover"
            >
              Talk to our Counsellor <FiArrowRight aria-hidden />
            </ModalTrigger>
          </div>

          <div className="flex min-w-0 flex-col lg:h-0 lg:min-h-full">
            <div className="flex shrink-0 flex-wrap gap-3" aria-label="Cost category">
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
            <div className="mt-5 min-h-0 flex-1 overflow-hidden rounded-[0.875rem] border border-slate-200 bg-white max-lg:max-h-96">
              <div className="h-full overflow-auto [scrollbar-color:#8fd4cc_transparent] [scrollbar-width:thin]">
                <table className="w-full min-w-[480px] border-collapse text-left text-base leading-relaxed">
                  <caption className="sr-only">
                    {tab === "tuition"
                      ? content.tuitionTableTitle
                      : content.livingTableTitle}
                  </caption>
                  <thead className="sticky top-0 z-10 bg-primary-button text-white">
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
          </div>
        </div>
      </ContainerWrapper>
    </section>
  );
}
