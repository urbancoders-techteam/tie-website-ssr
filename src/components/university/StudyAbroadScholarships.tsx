"use client";

import { useEffect, useRef, useState } from "react";
import { FiBookOpen, FiCompass } from "react-icons/fi";

const sources = [
  {
    icon: FiBookOpen,
    mark: "01",
    title: "University awards",
    detail:
      "Look for scholarships on the university’s funding pages and in your chosen department.",
  },
  {
    icon: FiCompass,
    mark: "02",
    title: "External funding",
    detail:
      "Explore awards from government bodies, foundations and organisations in your field.",
  },
] as const;

const requirements = [
  "Check which nationalities and study levels qualify.",
  "Match your programme and grades to the award criteria.",
  "Gather the documents requested by the provider.",
  "Confirm how to apply and when applications close.",
];

export default function StudyAbroadScholarships({
  university,
}: {
  university: string;
}) {
  const stepsRef = useRef<HTMLOListElement>(null);
  const [phase, setPhase] = useState<"idle" | "wait" | "play">("idle");

  useEffect(() => {
    const node = stepsRef.current;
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
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <section
      id="scholarships"
      aria-labelledby="scholarships-title"
      className="scroll-mt-36 bg-white py-8 text-[#102941] md:py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <header className="max-w-3xl">
          <p className="flex items-center gap-3 type-eyebrow text-primary-button">
            <span aria-hidden className="h-px w-8 bg-current" />
            {university}
          </p>
          <h2 id="scholarships-title" className="mt-3 type-section-title">
            Scholarships & funding
          </h2>
        </header>

        <div className="mt-8 grid items-start gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.85fr)]">
          {sources.map((source, index) => {
            const Icon = source.icon;
            const featured = index === 0;
            return (
              <article
                key={source.title}
                className={
                  featured
                    ? "scholarship-in group relative overflow-hidden rounded-[1.75rem] bg-[#102941] px-6 py-7 text-white shadow-[0_18px_40px_rgba(16,41,65,0.14)] transition duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-[0_24px_48px_rgba(16,41,65,0.2)] sm:px-8 sm:py-8"
                    : "scholarship-in group relative overflow-hidden rounded-[1.75rem] border-t-[3px] border-primary-button bg-[#f7fbfa] px-6 py-7 ring-1 ring-[#d5ebe6] transition duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-[0_16px_36px_rgba(16,41,65,0.08)] sm:px-7 lg:mt-16"
                }
                style={{ animationRange: featured ? "entry 0% cover 26%" : "entry 8% cover 36%" }}
              >
                <span
                  aria-hidden
                  className={`pointer-events-none absolute top-3 right-5 text-[4.25rem] font-bold leading-none ${featured ? "text-white/10" : "text-[#102941]/[0.06]"}`}
                >
                  {source.mark}
                </span>
                <span
                  className={`grid size-11 place-items-center rounded-2xl transition duration-300 motion-safe:group-hover:scale-105 ${featured ? "bg-white/10 text-[#9ee8e0]" : "bg-white text-primary-button ring-1 ring-[#d5ebe6]"}`}
                >
                  <Icon aria-hidden className="size-5" />
                </span>
                <h3 className="mt-6 max-w-sm pr-10 text-[1.65rem] font-bold leading-tight">
                  {source.title}
                </h3>
                <p className={`mt-3 max-w-md text-base leading-relaxed ${featured ? "text-[#d5e4ea]" : "text-[#455e70]"}`}>
                  {source.detail}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-4 rounded-[1.75rem] bg-[#f3f8f7] px-5 py-6 sm:px-8">
          <h3 className="text-sm font-bold tracking-[0.16em] text-primary-button">
            Before you apply
          </h3>
          <ol
            ref={stepsRef}
            data-phase={phase}
            className="step-track relative mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            <span
              aria-hidden
              className="step-line pointer-events-none absolute top-[1.125rem] right-[12%] left-[12%] hidden h-px origin-left bg-[#9dccc4] lg:block"
            />
            {requirements.map((item, index) => (
              <li key={item} className="relative" style={{ ["--i" as string]: index }}>
                <span className="step-mark relative z-10 grid size-9 place-items-center rounded-full bg-white text-sm font-bold text-primary-button ring-2 ring-[#9dccc4]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="step-copy mt-3 text-pretty text-base leading-relaxed text-[#455e70]">{item}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
