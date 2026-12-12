import type { ReactNode } from "react";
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
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-36 bg-[#f3f8f7] py-8 md:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid overflow-hidden rounded-3xl border border-[#cddfdb] bg-white md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div className="relative isolate flex min-h-40 items-end bg-[#113a47] p-6 md:min-h-64 md:p-8">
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
              <FiMapPin aria-hidden className="text-2xl text-[#88e4da]" />
              <span>
                <span className="block text-xs tracking-wide text-[#ccede8]">
                  Study destination
                </span>
                <strong className="text-xl">{destination}</strong>
              </span>
            </a>
          </div>
          <div className="min-w-0 p-6 sm:p-9 lg:px-12">
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-primary-button">
              <span aria-hidden className="h-px w-8 bg-current" />
              {label}
            </p>
            <h2
              id={`${id}-title`}
              className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#102941] lg:text-4xl"
            >
              {title}
            </h2>
            <div className="mt-4 max-w-prose leading-relaxed text-[#455e70] [overflow-wrap:anywhere]">
              {children}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-[#daebe7] pt-5">
              <a href={primaryLink.href} className={overviewActionClass}>
                {primaryLink.label} <FiArrowRight aria-hidden />
              </a>
              {secondaryLink && (
                <a
                  href={secondaryLink.href}
                  className="font-semibold text-primary-button underline underline-offset-4 hover:text-primary-button-hover focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  {secondaryLink.label}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
