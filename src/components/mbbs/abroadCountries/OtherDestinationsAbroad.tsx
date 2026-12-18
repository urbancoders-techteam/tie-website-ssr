"use client";

import { useState } from "react";
import Link from "next/link";
import { MdArrowBack, MdArrowForward } from "react-icons/md";
import ModalTrigger from "@/components/ModalTrigger";
import UniversityDirectory from "@/components/university/UniversityDirectory";
import UniversityImage from "@/components/university/UniversityImage";
import { getAbroadOverviewMediaSrc } from "@/constants/abroad/abroadFullPageRegistry";

const destinations = [
  { slug: "russia", name: "Russia", code: "RUS" },
  { slug: "georgia", name: "Georgia", code: "GEO" },
  { slug: "kazakhstan", name: "Kazakhstan", code: "KAZ" },
  { slug: "kyrgyzstan", name: "Kyrgyzstan", code: "KGZ" },
  { slug: "uzbekistan", name: "Uzbekistan", code: "UZB" },
] as const;

export default function OtherDestinationsAbroad({
  currentSlug,
}: {
  currentSlug: string;
}) {
  const items = destinations.filter((item) => item.slug !== currentSlug);
  const [active, setActive] = useState(0);
  const selected = items[active] ?? items[0];
  if (!selected) return null;

  return (
    <UniversityDirectory
      id="other-destinations"
      title={
        <>
          Explore other <span className="text-primary-button">MBBS destinations</span>
        </>
      }
      description="Compare MBBS destinations and discover the universities and opportunities available in each country."
    >
      <div className="relative mt-8">
        <div
          aria-hidden
          className="absolute top-7 right-[10%] left-[10%] hidden h-px bg-[#b7e4dc] sm:block"
        />
        <div className="relative grid grid-cols-2 gap-4 sm:grid-cols-4">
          {items.map((item, index) => {
            const isActive = index === active;
            return (
              <button
                key={item.slug}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActive(index)}
                className="flex flex-col items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-button"
              >
                <span
                  className={`relative size-16 overflow-hidden rounded-full bg-white ring-offset-4 ring-offset-[#f1f7f5] ${
                    isActive
                      ? "ring-2 ring-primary-button"
                      : "ring-1 ring-[#d5ebe6]"
                  }`}
                >
                  <UniversityImage
                    src={getAbroadOverviewMediaSrc(item.slug) || ""}
                    sizes="64px"
                  />
                </span>
                <span
                  className={`text-sm font-bold tracking-[0.16em] ${
                    isActive ? "text-primary-button" : "text-[#7aa8a4]"
                  }`}
                >
                  {item.code}
                </span>
                <span className="text-base font-semibold leading-snug text-[#102941]">
                  {item.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 grid rounded-[1.75rem] border border-[#d5ebe6] bg-white shadow-[0_16px_40px_rgba(16,41,65,0.06)] lg:grid-cols-[minmax(0,1.45fr)_minmax(17rem,0.72fr)]">
        <div className="relative min-h-64 overflow-hidden rounded-t-[1.7rem] lg:min-h-full lg:rounded-tr-none lg:rounded-l-[1.7rem]">
          <div aria-hidden className="absolute inset-0">
            <UniversityImage
              src={getAbroadOverviewMediaSrc(selected.slug) || ""}
              sizes="(min-width: 1024px) 55vw, 100vw"
              fallbackSrc={null}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#092934]/55 via-[#092934]/10 to-transparent" />
          </div>
          <p className="absolute bottom-5 left-5 text-sm font-bold tracking-[0.16em] text-white">
            {selected.code}
          </p>
        </div>
        <div className="relative flex flex-col justify-between gap-6 rounded-b-[1.7rem] border-t border-dashed border-[#8fd4cc] bg-[#f7fbfa] p-5 sm:p-7 lg:rounded-r-[1.7rem] lg:rounded-bl-none lg:border-t-0 lg:border-l">
          <span aria-hidden className="absolute -top-3 -left-3 hidden size-6 rounded-full bg-[#f1f7f5] lg:block" />
          <span aria-hidden className="absolute -bottom-3 -left-3 hidden size-6 rounded-full bg-[#f1f7f5] lg:block" />
          <div>
            <p className="text-sm font-bold tracking-[0.16em] text-primary-button">
              Stop {String(active + 1).padStart(2, "0")} of {String(items.length).padStart(2, "0")}
            </p>
            <h3 className="mt-2 text-[1.3125rem] font-bold leading-snug text-[#102941]">
              MBBS in {selected.name}
            </h3>
            <p className="mt-1.5 text-base leading-relaxed text-[#455e70]">
              Explore universities, fees and admission guidance for MBBS abroad.
            </p>
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href={`/mbbs/abroad/${selected.slug}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary-button px-5 font-bold text-white hover:bg-primary-button-hover"
              >
                Explore {selected.name} <MdArrowForward aria-hidden />
              </Link>
              <ModalTrigger
                variant="custom"
                aria-label={`Apply for MBBS in ${selected.name}`}
                className="min-h-11 font-semibold text-primary-button underline underline-offset-4"
                text="Apply Now"
              />
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-[#d5ebe6] pt-3">
              <button
                type="button"
                className="grid size-11 place-items-center rounded-full text-[#102941] hover:bg-white disabled:opacity-40"
                aria-label="Previous destination"
                disabled={active === 0}
                onClick={() => setActive(active - 1)}
              >
                <MdArrowBack />
              </button>
              <span className="text-base font-semibold tabular-nums text-[#455e70]">
                {selected.code}
              </span>
              <button
                type="button"
                className="grid size-11 place-items-center rounded-full text-[#102941] hover:bg-white disabled:opacity-40"
                aria-label="Next destination"
                disabled={active === items.length - 1}
                onClick={() => setActive(active + 1)}
              >
                <MdArrowForward />
              </button>
            </div>
          </div>
        </div>
      </div>
    </UniversityDirectory>
  );
}
