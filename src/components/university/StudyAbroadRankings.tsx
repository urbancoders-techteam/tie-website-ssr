"use client";

import { useEffect, useRef, useState } from "react";
import { FiAward, FiBookOpen, FiGlobe, FiInfo } from "react-icons/fi";
import type { StudyUniversityContent } from "@/constants/study-abroad/universityProfiles";
import UniversityLinks from "./UniversityLinks";

const lenses = [
  {
    mark: "01",
    title: "World rankings",
    icon: FiGlobe,
    description:
      "Compare the university as a whole with institutions worldwide. Use the same publisher and year when comparing places on your shortlist.",
  },
  {
    mark: "02",
    title: "Subject rankings",
    icon: FiBookOpen,
    description:
      "Narrow the comparison to your field of study. Check which discipline the ranking covers and how closely it matches your chosen course.",
  },
];

type RankingData = NonNullable<StudyUniversityContent["rankings"]>;

export default function StudyAbroadRankings({
  university,
  data,
}: {
  university: string;
  /** Verified positions; the generic explainer shows when absent. */
  data?: RankingData;
}) {
  const ranked = Boolean(data?.items.length);
  const boardRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"idle" | "wait" | "play">("idle");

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
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="rankings"
      aria-labelledby="rankings-heading"
      className="scroll-mt-36 bg-white py-8 text-[#102941] md:py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <header className="max-w-4xl">
          <p className="flex items-center gap-3 type-eyebrow text-primary-button">
            <span aria-hidden className="h-px w-8 bg-current" />
            {university}
          </p>
          <h2 id="rankings-heading" className="mt-3 type-section-title">
            {data?.title ?? "University rankings"}
          </h2>
          {data?.intro && (
            <p className="type-section-copy mt-3 text-[#455e70]">
              {data.intro}
            </p>
          )}
        </header>

        <div ref={boardRef} data-phase={phase} className="rank-board mt-8">
          <div className="grid items-stretch gap-3 lg:grid-cols-[minmax(0,1fr)_1.5rem_minmax(0,1fr)] lg:gap-0">
            {(ranked ? data!.items.slice(0, 2) : lenses).map((entry, index) => {
              const lens =
                "system" in entry
                  ? {
                      mark: String(index + 1).padStart(2, "0"),
                      title: entry.system,
                      icon: index === 0 ? FiGlobe : FiAward,
                      description: "",
                    }
                  : entry;
              const rank = "system" in entry ? entry : null;
              const Icon = lens.icon;
              const side = index === 0 ? "rank-panel-left" : "rank-panel-right";
              return (
                <article
                  key={lens.title}
                  className={`${side} relative overflow-hidden rounded-[1.75rem] px-6 py-7 transition duration-300 sm:px-8 sm:py-9 lg:row-start-1 ${
                    index === 0
                      ? "bg-[#102941] text-white lg:col-start-1 lg:rounded-r-none motion-safe:hover:bg-[#0d2438]"
                      : "border-t-[3px] border-primary-button bg-[#f7fbfa] ring-1 ring-[#d5ebe6] lg:col-start-3 lg:rounded-l-none lg:border-t-0 motion-safe:hover:bg-white"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`pointer-events-none absolute top-4 right-5 text-[4.5rem] font-bold leading-none ${
                      index === 0 ? "text-white/10" : "text-[#102941]/[0.06]"
                    }`}
                  >
                    {lens.mark}
                  </span>
                  <span
                    className={`rank-icon grid size-11 place-items-center rounded-2xl ${
                      index === 0
                        ? "bg-white/10 text-[#9ee8e0]"
                        : "bg-white text-primary-button ring-1 ring-[#d5ebe6]"
                    }`}
                  >
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <h3 className="mt-6 max-w-sm pr-12 text-[1.65rem] font-bold leading-tight">
                    {lens.title}
                  </h3>
                  <span
                    aria-hidden
                    className={`rank-rule mt-4 block h-0.5 w-14 origin-left ${
                      index === 0 ? "bg-[#9ee8e0]" : "bg-primary-button"
                    }`}
                  />
                  {rank ? (
                    <dl className="mt-5 grid grid-cols-2 gap-3">
                      {[
                        ["Global rank", rank.global],
                        [rank.nationalLabel ?? "Italy rank", rank.national],
                      ].map(([label, value]) => (
                        <div
                          key={label}
                          className={`rounded-2xl px-4 py-3.5 transition duration-300 motion-safe:hover:-translate-y-0.5 ${
                            index === 0
                              ? "bg-white/[0.07] ring-1 ring-white/15"
                              : "bg-white ring-1 ring-[#d5ebe6]"
                          }`}
                        >
                          <dt
                            className={`text-xs font-bold uppercase tracking-[0.12em] ${
                              index === 0
                                ? "text-[#9ee8e0]"
                                : "text-primary-button"
                            }`}
                          >
                            {label}
                          </dt>
                          <dd className="mt-1 text-3xl font-bold leading-none tracking-tight sm:text-4xl">
                            {value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  ) : (
                    <p
                      className={`mt-4 max-w-md text-base leading-relaxed ${
                        index === 0 ? "text-[#d5e4ea]" : "text-[#455e70]"
                      }`}
                    >
                      {lens.description}
                    </p>
                  )}
                </article>
              );
            })}
            <span
              aria-hidden
              className="rank-axis relative z-10 hidden w-px origin-top justify-self-center bg-[#9dccc4] lg:col-start-2 lg:row-start-1 lg:row-span-1 lg:block lg:h-auto lg:self-stretch"
            />
          </div>
          {(!ranked || data?.note) && (
            <p className="rank-note mt-4 flex items-center gap-2 text-base leading-snug text-[#49616d]">
              <FiInfo
                aria-hidden
                className="size-4 shrink-0 text-primary-button"
              />
              {ranked
                ? data!.note
                : "Verified ranking positions are currently unavailable for this profile."}
            </p>
          )}
          {data?.links?.length ? <UniversityLinks links={data.links} /> : null}
        </div>
      </div>
    </section>
  );
}
