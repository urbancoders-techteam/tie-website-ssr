"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { FiArrowUpRight } from "react-icons/fi";
import ModalTrigger from "@/components/ModalTrigger";
import { realStudentsJourneysContent } from "@/constants/study_abroad/realStudentsJourneys";

export default function AdmissionSection({
  id,
  context,
  title,
  intro,
  steps,
  animated = false,
}: {
  id: string;
  context: string;
  title: string;
  intro?: string;
  steps: readonly { title: string; description: string }[];
  animated?: boolean;
}) {
  const boardRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"idle" | "wait" | "play">("idle");

  useEffect(() => {
    if (!animated) return;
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
      { threshold: 0.2 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [animated]);

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-36 bg-[#edf5f3] py-10 text-[#102941] md:py-14"
    >
      <div
        ref={boardRef}
        data-phase={animated ? phase : undefined}
        className={`mx-auto max-w-7xl px-4 sm:px-6 ${animated ? "admit-board" : ""}`}
      >
        <header className="admit-head overflow-hidden rounded-t-3xl bg-[#102e3c] text-white sm:grid sm:grid-cols-[3fr_2fr]">
          <div className="self-center p-6 sm:p-9">
            <p className="flex items-center gap-3 type-eyebrow text-primary-button">
              <span aria-hidden className="h-px w-8 bg-current" />
              {context}
            </p>
            <h2
              id={`${id}-heading`}
              className="mt-2 type-section-title"
            >
              {title}
            </h2>
            {intro && (
              <p className="type-section-copy mt-3 max-w-prose text-[#d6e9e6]">
                {intro}
              </p>
            )}
          </div>
          <div className="relative h-28 sm:h-auto">
            <Image
              src={realStudentsJourneysContent.gallery[2].src}
              alt=""
              fill
              sizes="(min-width: 1280px) 500px, (min-width: 640px) 40vw, 100vw"
              className="admit-photo object-cover object-center"
            />
            <div
              aria-hidden
              className="absolute inset-0 sm:bg-gradient-to-r sm:from-[#102e3c] sm:via-transparent"
            />
          </div>
        </header>
        <div className="rounded-b-3xl border border-t-0 border-[#cfdfda] bg-white px-6 pb-6 pt-8 sm:px-9">
          <ol
            className={
              steps.length > 4
                ? "grid md:grid-cols-3 md:gap-y-10"
                : "grid md:grid-cols-4 md:gap-y-10"
            }
          >
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="admit-step relative pb-6 pl-12 last:pb-0 md:px-4 md:pb-0 md:pl-4 md:text-center"
                style={{ ["--i" as string]: index }}
              >
                {/* Mobile: vertical timeline between steps */}
                {index < steps.length - 1 && (
                  <span
                    aria-hidden
                    className="admit-spine absolute bottom-0 left-4 top-8 w-px origin-top bg-[#a8d4ca] md:hidden"
                  />
                )}
                {/* Desktop: full-width track through each cell (incl. after 03 / last in row) */}
                <span
                  aria-hidden
                  className="admit-line pointer-events-none absolute inset-x-0 top-4 hidden h-px origin-left bg-[#a8d4ca] md:block"
                />
                <span
                  aria-hidden
                  className="admit-mark absolute left-0 top-0 z-10 grid size-8 place-items-center rounded-full bg-[#d8f0ea] text-sm font-bold tabular-nums text-primary-button md:relative md:mx-auto md:ring-4 md:ring-white"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="admit-copy">
                  <h3 className="pt-1 text-[1.3125rem] font-bold leading-snug md:mt-4">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-[#455e70]">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
            <li className="admit-action flex items-end justify-start pb-6 md:col-span-full md:-mt-6 md:justify-start md:px-0 md:pb-0">
              <ModalTrigger
                variant="custom"
                aria-label="Start your admission process"
                className="inline-flex whitespace-nowrap items-center gap-3 rounded-full bg-primary-button px-5 py-3 font-semibold text-white hover:bg-primary-button-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-button-hover"
              >
                Start your admission process <FiArrowUpRight aria-hidden />
              </ModalTrigger>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
