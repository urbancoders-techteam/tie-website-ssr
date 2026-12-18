"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import ModalTrigger from "@/components/ModalTrigger";
import { UniversityThumbnail } from "./UniversityDirectory";

export type DirectoryUniversity = {
  name: string;
  slug: string;
  image?: string;
};

function UniversityEntry({
  item,
  countrySlug,
  index,
}: {
  item: DirectoryUniversity;
  countrySlug: string;
  index: number;
}) {
  return (
    <li className="uni-card min-w-0" style={{ ["--i" as string]: index }}>
      <Link
        href={`/universities/study-abroad/${encodeURIComponent(countrySlug)}/${encodeURIComponent(item.slug)}`}
        className="group relative flex h-full items-center gap-3 rounded-2xl bg-white px-4 py-4 text-[#102941] ring-1 ring-[#d5ebe6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-button-hover sm:gap-4"
      >
        <span aria-hidden className="uni-rule pointer-events-none absolute top-0 right-5 left-5 h-0.5 origin-left bg-primary-button" />
        <span className="uni-mark grid size-9 shrink-0 place-items-center rounded-full bg-[#f3f8f7] text-sm font-bold text-primary-button ring-1 ring-[#c9e4de]">
          {String(index + 1).padStart(2, "0")}
        </span>
        <UniversityThumbnail image={item.image} className="uni-thumb" />
        <span className="min-w-0 flex-1">
          <span className="uni-name block text-lg font-bold leading-tight [overflow-wrap:anywhere]">
            {item.name}
          </span>
          <span className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-[#466467]">
            View university
            <FiArrowRight
              aria-hidden
              className="uni-arrow text-icon-accent"
            />
          </span>
        </span>
      </Link>
    </li>
  );
}

export default function OtherStudyUniversities({
  country,
  countrySlug,
  universities,
}: {
  country: string;
  countrySlug: string;
  universities: DirectoryUniversity[];
}) {
  const boardRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"idle" | "wait" | "play">("idle");
  const count = universities.length;

  useEffect(() => {
    const node = boardRef.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPhase("play");
          observer.disconnect();
          return;
        }
        setPhase((current) => (current === "play" ? current : "wait"));
      },
      { threshold: 0.12 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="other-universities"
      aria-labelledby="other-universities-heading"
      className="scroll-mt-36 bg-[#f1f7f5] py-9 text-[#102941] md:py-14"
    >
      <div
        ref={boardRef}
        data-phase={phase}
        className="uni-board mx-auto max-w-7xl px-4 sm:px-6"
      >
        <header className="uni-head flex flex-wrap items-end justify-between gap-5">
          <div className="min-w-0 max-w-2xl">
            <p className="flex items-center gap-3 text-sm font-bold tracking-[0.16em] text-primary-button uppercase">
              <span aria-hidden className="h-px w-8 bg-current" />
              {country}
              {count > 0 && (
                <span className="rounded-full bg-white px-2.5 py-1 text-xs tracking-normal ring-1 ring-[#c9e4de]">
                  {String(count).padStart(2, "0")}
                </span>
              )}
            </p>
            <h2 id="other-universities-heading" className="mt-3 type-section-title">
              Explore other <span className="text-primary-button">universities</span>
            </h2>
            <p className="type-section-copy mt-3 text-[#455e70]">
              {count
                ? `Open another profile in ${country} and compare courses, campus and funding.`
                : `Other universities in ${country} are not listed yet.`}
            </p>
          </div>
          <ModalTrigger
            variant="custom"
            aria-label="Start your journey"
            className="inline-flex min-h-11 items-center gap-3 rounded-full bg-primary-button px-5 py-2.5 text-sm font-bold text-white hover:bg-primary-button-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-button-hover"
          >
            Start Your Journey <FiArrowRight aria-hidden />
          </ModalTrigger>
        </header>

        {count ? (
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {universities.map((item, index) => (
              <UniversityEntry
                key={item.slug}
                item={item}
                countrySlug={countrySlug}
                index={index}
              />
            ))}
          </ul>
        ) : (
          <p className="mt-8 text-[#49626b]">
            Other universities are not available in this directory yet.
          </p>
        )}
      </div>
    </section>
  );
}
