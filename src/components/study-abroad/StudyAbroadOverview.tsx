"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { FiArrowRight, FiMapPin } from "react-icons/fi";
import UniversityImage from "@/components/university/UniversityImage";

type OverviewLink = { label: string; href: string };

type Props = {
  id: string;
  title: string;
  label: string;
  destination: string;
  destinationHref: string;
  image?: string;
  fallbackImage?: string;
  children: ReactNode;
  primaryLink: OverviewLink;
  secondaryLink?: OverviewLink;
};

const overviewActionClass =
  "inline-flex min-h-11 cursor-pointer items-center justify-center gap-3 rounded-full bg-primary-button px-5 py-2.5 font-semibold text-white hover:bg-primary-button-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-button-hover";

export default function StudyAbroadOverview({
  id,
  title,
  label,
  destination,
  destinationHref,
  image,
  fallbackImage,
  children,
  primaryLink,
  secondaryLink,
}: Props) {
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
      { threshold: 0.3 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-36 bg-[#f3f8f7] py-8 md:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div
          ref={boardRef}
          data-phase={phase}
          className="overview-board grid overflow-hidden rounded-3xl border border-[#cddfdb] bg-white md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"
        >
          <div className="overview-photo relative isolate flex min-h-40 items-end overflow-hidden bg-[#113a47] p-6 md:min-h-64 md:p-8">
            <UniversityImage
              src={image || ""}
              fallbackSrc={fallbackImage}
              sizes="(min-width: 768px) 33vw, 100vw"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-[#071f31] via-[#102f42]/30 to-transparent"
            />
            <a
              href={destinationHref}
              className="relative flex items-center gap-3 rounded text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <FiMapPin aria-hidden className="text-3xl text-[#88e4da]" />
              <span>
                <span className="block text-sm tracking-wide text-[#ccede8]">
                  Study destination
                </span>
                <strong className="text-2xl">{destination}</strong>
              </span>
            </a>
          </div>
          <div className="overview-copy min-w-0 p-6 sm:p-9 lg:px-12">
            <p className="flex items-center gap-3 type-eyebrow text-primary-button">
              <span aria-hidden className="h-px w-8 bg-current" />
              {label}
            </p>
            <h2
              id={`${id}-title`}
              className="mt-3 type-section-title text-[#102941]"
            >
              {title}
            </h2>
            <div className="type-section-copy mt-4 max-w-prose text-[#455e70] [overflow-wrap:anywhere]">
              {children}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-[#daebe7] pt-5">
              <a href={primaryLink.href} className={overviewActionClass}>
                {primaryLink.label} <FiArrowRight aria-hidden className="overview-arrow" />
              </a>
              {secondaryLink && (
                <a href={secondaryLink.href} className={overviewActionClass}>
                  {secondaryLink.label} <FiArrowRight aria-hidden className="overview-arrow" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
