"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaChevronRight, FaStar } from "react-icons/fa";
import ContainerWrapper from "@/components/ContainerWrapper";
import type {
  AbroadTopUniversitiesContent,
  QuickComparisonBlock,
} from "@/constants/abroad/russiaAbroadConstent";

function QuickComparisonTable({ block }: { block: QuickComparisonBlock }) {
  return (
    <div className="mt-14 md:mt-16">
      <h3 className="text-center text-[1.3125rem] font-bold leading-snug text-[#102941]">
        {block.title}
      </h3>
      <div className="mt-6 overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-[0_10px_40px_rgba(15,23,42,0.08)]">
        <div className="overflow-x-auto [-webkit-overflow-scrolling:touch]">
          <table className="min-w-[760px] w-full border-collapse text-left text-base leading-relaxed md:min-w-0">
            <caption className="sr-only">{block.title}</caption>
            <thead>
              <tr className="bg-primary-button text-white">
                <th
                  scope="col"
                  className="whitespace-nowrap px-3 py-3.5 font-semibold md:px-4"
                >
                  University
                </th>
                <th
                  scope="col"
                  className="whitespace-nowrap px-3 py-3.5 font-semibold md:px-4"
                >
                  City
                </th>
                <th
                  scope="col"
                  className="whitespace-nowrap px-3 py-3.5 font-semibold md:px-4"
                >
                  Est.
                </th>
                <th
                  scope="col"
                  className="whitespace-nowrap px-3 py-3.5 font-semibold md:px-4"
                >
                  Annual Fees
                </th>
                <th
                  scope="col"
                  className="whitespace-nowrap px-3 py-3.5 font-semibold md:px-4"
                >
                  FMGE Rate
                </th>
                <th
                  scope="col"
                  className="min-w-[10rem] whitespace-nowrap px-3 py-3.5 font-semibold md:px-4"
                >
                  Best For
                </th>
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr
                  key={`${row.university}-${i}`}
                  className={`transition-colors duration-200 hover:bg-[#eef8f6] ${i % 2 === 0 ? "bg-white" : "bg-[#f7fbfa]"}`}
                >
                  <th
                    scope="row"
                    className="sticky left-0 z-10 whitespace-nowrap bg-inherit px-3 py-3 font-semibold text-primary-button md:px-4"
                  >
                    <span className="mr-2 text-sm font-bold tracking-[0.12em] text-[#8ec9c4]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {row.university}
                  </th>
                  <td className="whitespace-nowrap px-3 py-3 text-[#374151] md:px-4">
                    {row.city}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3 text-[#374151] md:px-4">
                    {row.established}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3 text-[#374151] md:px-4">
                    {row.annualFees}
                  </td>
                  <td className="px-3 py-3 md:px-4">
                    <span
                      className={`inline-flex flex-wrap items-center gap-1 ${row.fmgeHighlight ? "font-semibold text-[#00999E]" : "text-[#374151]"}`}
                    >
                      {row.fmgeRate}
                      {row.fmgeHighlight ? (
                        <FaStar
                          className="inline h-3.5 w-3.5 shrink-0 text-amber-500"
                          aria-hidden
                        />
                      ) : null}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-[#374151] md:px-4">
                    {row.bestFor}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className="mx-auto mt-4 max-w-3xl text-center text-base leading-relaxed text-[#455e70]">
        {block.disclaimer}
      </p>
    </div>
  );
}

const countrySlugs: Record<string, string> = {
  RU: "russia",
  GE: "georgia",
  KZ: "kazakhstan",
  KG: "kyrgyzstan",
  UZ: "uzbekistan",
};

export default function TopTenUniversityAbroad({
  content,
}: {
  content: AbroadTopUniversitiesContent;
}) {
  const [selectedId, setSelectedId] = useState(content.universities[0]?.id);
  const [imageFailed, setImageFailed] = useState(false);
  const selected =
    content.universities.find((university) => university.id === selectedId) ??
    content.universities[0];
  const countrySlug = countrySlugs[content.cardWatermarkCode];
  const fees = selected?.stats.find((stat) => /fee|tuition/i.test(stat.label));
  return (
    <section className="relative scroll-mt-36 bg-white py-10 md:py-14" id="top-universities">
      <div
        id="indiaCriteria"
        className="pointer-events-none absolute left-0 top-0 h-px w-px"
        aria-hidden
      />
      <ContainerWrapper>
        <div className="mx-auto max-w-7xl">
          <p className="flex items-center gap-3 type-eyebrow text-primary-button">
            <span aria-hidden className="h-px w-8 bg-current" />
            {content.eyebrow}
          </p>
          <h2 className="mt-3 type-section-title text-[#102941]">
            {content.titlePrimary}{" "}
            <span className="text-primary-button">{content.titleAccent}</span>
          </h2>
          <p className="type-section-copy mt-3 max-w-5xl text-[#455e70]">
            {content.intro}
          </p>
          {selected ? (
            <div className="mt-9 grid items-stretch gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
              <div
                role="region"
                aria-label="Choose a university"
                tabIndex={0}
                className="overflow-y-auto rounded-xl border border-[#dce8eb] bg-[#f7faf9] max-lg:max-h-[620px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00999e] lg:h-0 lg:min-h-full"
              >
                {content.universities.map((university) => (
                  <button
                    key={university.id}
                    type="button"
                    aria-pressed={university.id === selected.id}
                    onClick={() => {
                      setSelectedId(university.id);
                      setImageFailed(false);
                    }}
                    className={`flex w-full items-center gap-3 border-b border-[#dce8eb] px-4 py-4 text-left transition last:border-b-0 ${university.id === selected.id ? "bg-[#007f83] text-white" : "text-[#203c4c] hover:bg-[#e6f4f2]"}`}
                  >
                    <span
                      aria-hidden
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${university.id === selected.id ? "bg-white/20 text-white" : "bg-white text-[#008b90]"}`}
                    >
                      {university.abbreviation?.slice(0, 4) || "UNI"}
                    </span>
                    <span className="min-w-0 flex-1 text-base font-semibold leading-snug">
                      {university.name}
                    </span>
                    <FaChevronRight className="shrink-0 text-xs" aria-hidden />
                  </button>
                ))}
              </div>
              <article
                aria-live="polite"
                className="rounded-2xl border border-[#dce8eb] bg-[#f8fbfa] p-4 shadow-sm sm:p-6"
              >
                <div className="relative h-56 overflow-hidden rounded-xl bg-[#e0efed] sm:h-80">
                  <Image
                    key={selected.id}
                    src={
                      imageFailed || !selected.imageSrc
                        ? "/images/universityViewBanner.png"
                        : selected.imageSrc
                    }
                    alt={`${selected.name} campus`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover"
                    onError={() => setImageFailed(true)}
                  />
                </div>
                <dl className="mt-4 grid gap-2 sm:grid-cols-3">
                  {[
                    { label: "Founded", value: selected.established },
                    { label: "City", value: selected.locationLine },
                    ...(fees ? [{ label: fees.label, value: fees.value }] : []),
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="flex justify-between gap-2 rounded-lg border border-[#e0e9e9] bg-white px-3 py-3 text-base"
                    >
                      <dt className="font-semibold text-[#52657a]">
                        {stat.label}
                      </dt>
                      <dd className="text-right font-semibold text-[#007f83]">
                        {stat.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <h3 className="mt-5 text-[1.3125rem] font-bold leading-snug text-[#102941]">
                  {selected.name}
                </h3>
                <div className="mt-1.5 space-y-2 text-base leading-relaxed text-[#455e70]">
                  {selected.description.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
                {countrySlug && (
                  <Link
                    href={`/universities/mbbs/${countrySlug}/${selected.id}`}
                    className="mt-6 inline-flex items-center gap-3 rounded-full bg-primary-button px-6 py-3 font-semibold text-white transition hover:bg-primary-button-hover"
                  >
                    Check University Details{" "}
                    <FaChevronRight aria-hidden className="text-xs" />
                  </Link>
                )}
              </article>
            </div>
          ) : (
            <p className="mt-8 text-[#52657a]">
              University details will be available soon.
            </p>
          )}
          {content.quickComparison && (
            <QuickComparisonTable block={content.quickComparison} />
          )}
        </div>
      </ContainerWrapper>
    </section>
  );
}
