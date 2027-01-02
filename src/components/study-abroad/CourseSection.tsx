"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { IconType } from "react-icons";
import { FiArrowUpRight, FiBookOpen, FiCreditCard } from "react-icons/fi";
import ModalTrigger from "@/components/ModalTrigger";

type Subject = {
  name: string;
  description: string;
  enquiryLabel: string;
  icon?: IconType;
};

export default function CourseSection({
  id,
  context,
  title,
  intro,
  controls,
  tuitionNote,
  subjects,
  listLabel,
  actionText = "Enquire",
  animated = false,
  comfortable = false,
  fitContent = false,
}: {
  id: string;
  context: string;
  title: string;
  intro: string;
  controls?: ReactNode;
  tuitionNote?: string;
  subjects: Subject[];
  listLabel: string;
  actionText?: string;
  animated?: boolean;
  comfortable?: boolean;
  /** Let the panel and list grow with long copy on desktop instead of a fixed 460px box. */
  fitContent?: boolean;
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
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [animated]);

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-36 bg-white py-8 md:py-12"
    >
      <style>{`
        .course-board[data-phase="wait"] .course-panel { opacity: 0; translate: -22px 0; }
        .course-board[data-phase="wait"] .course-card { opacity: 0; translate: 0 16px; }
        .course-board[data-phase="play"] .course-panel {
          animation: rank-from-left 0.7s cubic-bezier(0.22, 1, 0.36, 1) backwards;
        }
        .course-board[data-phase="play"] .course-card {
          animation: rank-note-in 0.5s cubic-bezier(0.22, 1, 0.36, 1) calc(0.1s + var(--i) * 0.07s) backwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .course-board[data-phase="wait"] .course-panel,
          .course-board[data-phase="wait"] .course-card { opacity: 1; translate: 0 0; }
          .course-board[data-phase="play"] .course-panel,
          .course-board[data-phase="play"] .course-card { animation: none; }
        }
      `}</style>
      <div
        ref={boardRef}
        data-phase={animated ? phase : undefined}
        className="course-board mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.7fr)]"
      >
        <div
          className={`course-panel relative isolate flex flex-col overflow-x-hidden overflow-y-auto rounded-3xl bg-gradient-to-br from-[#102941] via-[#103847] to-[#07545a] text-white ${fitContent ? "lg:min-h-[460px]" : "lg:h-[460px]"} lg:max-xl:p-5 ${comfortable ? "p-7 sm:p-9" : "p-6 sm:p-8"}`}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-28 -z-10 h-56 w-56 rounded-full border border-white/10 ring-8 ring-white/5"
          />
          <p className={"font-semibold text-base text-primary-button"}>
            {context}
          </p>
          <h2
            id={`${id}-heading`}
            className={`font-bold tracking-tight ${comfortable ? `mt-3 leading-tight ${fitContent ? "text-[2.1rem]" : "text-[2.5rem]"}` : "mt-2 text-4xl"}`}
          >
            {title}
          </h2>
          <p
            className={`mt-5 leading-relaxed text-[#deeeef] ${fitContent ? "text-base" : "text-lg"}`}
          >
            {intro}
          </p>
          {comfortable ? (
            controls ? (
              <div
                className={`mt-auto w-full ${fitContent ? "pt-7" : "pt-10"}`}
              >
                {controls}
              </div>
            ) : null
          ) : (
            controls
          )}
          {tuitionNote ? (
            <div className="mt-auto pt-8 lg:pt-4">
              <div className="border-t border-white/20 pt-4">
                <p className="flex items-center gap-2 font-bold">
                  <FiCreditCard aria-hidden className="text-icon-accent" />{" "}
                  Tuition &amp; duration
                </p>
                <p className="mt-1 text-base leading-relaxed text-[#deeeef]">
                  {tuitionNote}
                </p>
              </div>
            </div>
          ) : null}
        </div>
        <ul
          aria-label={listLabel}
          className={`grid h-[460px] min-w-0 gap-3 overflow-y-auto [scrollbar-width:thin] sm:grid-cols-2 ${fitContent ? "lg:h-auto lg:content-start lg:overflow-visible" : ""}`}
        >
          {subjects.map(
            (
              { name, icon: Icon = FiBookOpen, description, enquiryLabel },
              index,
            ) => (
              <li
                key={name}
                className="course-card"
                style={{ ["--i" as string]: index }}
              >
                <ModalTrigger
                  variant="custom"
                  aria-label={enquiryLabel}
                  className="group flex h-full w-full flex-col items-start rounded-2xl border border-[#cfe2df] bg-[#f6faf9] px-5 py-4 text-left transition-colors hover:border-[#549d96] hover:bg-[#edf7f4] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-primary-button-hover"
                >
                  <span className="mb-2.5 flex w-full items-center justify-between">
                    <Icon aria-hidden className="text-2xl text-icon-accent" />
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary-button group-hover:text-primary-button-hover">
                      {actionText}{" "}
                      <FiArrowUpRight
                        aria-hidden
                        className="text-icon-accent"
                      />
                    </span>
                  </span>
                  <span className="text-[1.3125rem] font-bold leading-snug text-[#102941]">
                    {name}
                  </span>
                  {description && (
                    <span className="mt-1.5 text-base leading-relaxed text-[#516772]">
                      {description}
                    </span>
                  )}
                </ModalTrigger>
              </li>
            ),
          )}
        </ul>
      </div>
    </section>
  );
}
