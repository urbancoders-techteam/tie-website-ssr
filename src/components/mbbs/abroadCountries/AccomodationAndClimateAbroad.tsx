"use client";

import { useState } from "react";
import Image from "next/image";
import ContainerWrapper from "@/components/ContainerWrapper";
import type { AbroadFullPageCopy } from "@/constants/abroad/abroadFullPageRegistry";

export default function AccomodationAndClimateAbroad({
  content,
}: {
  content: AbroadFullPageCopy["accommodation"];
}) {
  const [index, setIndex] = useState(0);
  const bullets = content.hostel.bullets;
  const active = Math.min(index, Math.max(0, bullets.length - 1));
  const seasons = ["Summer", "Winter"] as const;
  const seasonRows = (season: string) =>
    content.climate.rows.flatMap((row) => {
      if (row.city.toLowerCase().includes(season.toLowerCase())) {
        return [{ label: row.city, value: row.ranges }];
      }
      const part = row.ranges
        .split("|")
        .map((value) => value.trim())
        .find((value) =>
          value.toLowerCase().startsWith(`${season.toLowerCase()}:`),
        );
      return part
        ? [{ label: row.city, value: part.replace(/^[^:]+:\s*/, "") }]
        : [];
    });
  const otherRows = content.climate.rows.filter(
    (row) => !/summer|winter/i.test(`${row.city} ${row.ranges}`),
  );

  return (
    <>
      <section
        id="accommodation-climate"
        aria-labelledby="accommodation-climate-heading"
        className="scroll-mt-36 bg-white py-10 md:py-14"
      >
        <ContainerWrapper>
          <div className="mx-auto max-w-7xl">
            <header className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-button">
                {content.eyebrow}
              </p>
              <h2
                id="accommodation-climate-heading"
                className="mt-3 text-3xl font-bold tracking-tight text-[#102941] md:text-4xl"
              >
                {content.hostel.title}
              </h2>
              <p className="mt-3 leading-relaxed text-[#455e70]">
                Explore accommodation options and details to consider when
                planning your stay.
              </p>
            </header>
            <div className="mt-8 grid items-start gap-5 rounded-2xl border border-[#c7e1dc] bg-[#eff8f5] p-5 lg:grid-cols-[0.7fr_1fr_1.2fr] lg:p-7">
              <div className="max-h-[340px] space-y-2 overflow-y-auto">
                {bullets.map((line, i) => (
                  <button
                    key={line}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-pressed={i === active}
                    className={`w-full rounded-full border px-4 py-3 text-left text-sm font-semibold transition ${
                      i === active
                        ? "border-primary-button bg-primary-button text-white"
                        : "border-[#d7e8e7] bg-white text-[#344b5c] hover:bg-[#eaf7f5]"
                    }`}
                  >
                    Accommodation detail {i + 1}
                  </button>
                ))}
              </div>
              <div className="relative h-56 overflow-hidden rounded-xl lg:h-72">
                <Image
                  src="/images/accomodation.png"
                  alt="Student accommodation"
                  fill
                  sizes="(max-width: 1024px) 100vw, 30vw"
                  className="object-cover"
                />
              </div>
              <p aria-live="polite" className="leading-relaxed text-[#455e70]">
                {bullets[active]}
              </p>
            </div>
          </div>
        </ContainerWrapper>
      </section>

      <section
        id="climate-conditions"
        aria-labelledby="climate-conditions-heading"
        className="scroll-mt-36 bg-[#f7fbfa] py-10 md:py-14"
      >
        <ContainerWrapper>
          <div className="mx-auto max-w-7xl">
            <header className="max-w-3xl">
              <h2
                id="climate-conditions-heading"
                className="text-3xl font-bold tracking-tight text-[#102941] md:text-4xl"
              >
                {content.climate.title}
              </h2>
              <p className="mt-3 leading-relaxed text-[#455e70]">
                {content.climate.intro}
              </p>
            </header>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {seasons.map((season) => (
                <article
                  key={season}
                  className={`rounded-2xl border p-6 sm:p-8 ${
                    season === "Summer"
                      ? "border-[#f4dec5] bg-[#fff8ef]"
                      : "border-[#c6e5ee] bg-[#f3f9fd]"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span aria-hidden className="text-3xl">
                      {season === "Summer" ? "☀️" : "❄️"}
                    </span>
                    <h3 className="text-xl font-bold text-[#102941]">
                      {season} Season
                    </h3>
                  </div>
                  <ul className="mt-6 space-y-3">
                    {seasonRows(season).map((row, i) => (
                      <li
                        key={`${row.label}-${i}`}
                        className="text-sm leading-relaxed text-[#455e70] sm:text-base"
                      >
                        <strong className="text-[#102941]">{row.label}: </strong>
                        {row.value}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            {otherRows.length > 0 && (
              <details className="mt-5 rounded-xl border border-[#c7e1dc] bg-white p-5 text-[#455e70]">
                <summary className="cursor-pointer font-semibold text-[#102941]">
                  Other seasons
                </summary>
                <ul className="mt-3 space-y-2">
                  {otherRows.map((row, i) => (
                    <li key={`${row.city}-${i}`}>
                      <strong>{row.city}: </strong>
                      {row.ranges}
                    </li>
                  ))}
                </ul>
              </details>
            )}
            <div className="mt-5 rounded-xl border-l-4 border-primary-button bg-[#eaf8f4] p-5 text-[#455e70]">
              <strong className="text-[#102941]">
                {content.climate.tipLabel}:{" "}
              </strong>
              {content.climate.tipBody}
            </div>
          </div>
        </ContainerWrapper>
      </section>
    </>
  );
}
