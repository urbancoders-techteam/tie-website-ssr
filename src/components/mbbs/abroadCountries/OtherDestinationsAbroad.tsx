"use client";

import { useState } from "react";
import Link from "next/link";
import { MdArrowBack, MdArrowForward } from "react-icons/md";
import ModalTrigger from "@/components/ModalTrigger";
import UniversityDirectory from "@/components/university/UniversityDirectory";
import UniversityImage from "@/components/university/UniversityImage";
import { getAbroadOverviewMediaSrc } from "@/constants/abroad/abroadFullPageRegistry";

const destinations = [
  { slug: "russia", name: "Russia" },
  { slug: "georgia", name: "Georgia" },
  { slug: "kazakhstan", name: "Kazakhstan" },
  { slug: "kyrgyzstan", name: "Kyrgyzstan" },
  { slug: "uzbekistan", name: "Uzbekistan" },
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
      <div className="mt-6 grid overflow-hidden rounded-2xl border border-[#c8dcd6] bg-white md:grid-cols-[3fr_2fr]">
        <div className="grid gap-3 p-3 sm:grid-cols-2 sm:p-6">
          {items.map((item, index) => (
            <button
              key={item.slug}
              type="button"
              aria-pressed={index === active}
              onClick={() => setActive(index)}
              className={`relative min-h-36 overflow-hidden rounded-xl text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-button ${
                index === active ? "ring-2 ring-primary-button" : "ring-1 ring-[#c8dcd6]"
              }`}
            >
              <UniversityImage
                src={getAbroadOverviewMediaSrc(item.slug) || ""}
                sizes="(min-width: 768px) 25vw, 50vw"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-[#092934] via-[#092934]/35 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 p-4 text-lg font-bold text-white">
                MBBS in {item.name}
              </span>
            </button>
          ))}
        </div>
        <div className="relative isolate min-w-0 overflow-hidden bg-[#103541] p-5 text-white sm:p-8">
          <div aria-hidden className="absolute inset-0 -z-10">
            <UniversityImage
              src={getAbroadOverviewMediaSrc(selected.slug) || ""}
              sizes="(min-width: 768px) 40vw, 100vw"
              fallbackSrc={null}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#092934] via-[#092934]/90 to-[#092934]/80" />
          </div>
          <label className="block text-sm font-semibold">
            Choose a destination
            <select
              className="mt-2 block min-h-11 w-full rounded-lg bg-white px-3 text-base text-[#102941]"
              value={active}
              onChange={(event) => setActive(Number(event.target.value))}
            >
              {items.map((item, index) => (
                <option key={item.slug} value={index}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
          <h3 className="mt-6 text-3xl font-bold">{selected.name}</h3>
          <p className="mt-2 text-[#dcf0eb]">
            Explore universities, fees and admission guidance for MBBS abroad.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <Link
              href={`/mbbs/abroad/${selected.slug}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#beeee2] px-5 font-bold text-[#123840]"
            >
              Explore {selected.name} <MdArrowForward aria-hidden />
            </Link>
            <ModalTrigger
              variant="custom"
              aria-label={`Apply for MBBS in ${selected.name}`}
              className="min-h-11 font-semibold underline underline-offset-4"
              text="Apply Now"
            />
          </div>
          <div className="mt-5 flex items-center gap-3 border-t border-white/25 pt-3">
            <button
              type="button"
              className="grid size-11 place-items-center disabled:opacity-40"
              aria-label="Previous destination"
              disabled={active === 0}
              onClick={() => setActive(active - 1)}
            >
              <MdArrowBack />
            </button>
            <span className="text-sm tabular-nums">
              {active + 1} / {items.length}
            </span>
            <button
              type="button"
              className="grid size-11 place-items-center disabled:opacity-40"
              aria-label="Next destination"
              disabled={active === items.length - 1}
              onClick={() => setActive(active + 1)}
            >
              <MdArrowForward />
            </button>
          </div>
        </div>
      </div>
    </UniversityDirectory>
  );
}
