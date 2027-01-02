"use client";

import { useState } from "react";
import StudyAbroadOverview from "@/components/study-abroad/StudyAbroadOverview";
import type { AbroadCountry } from "@/components/mbbs/abroadCountries/AbroadHeroSection";
import type { AbroadOverviewContent } from "@/constants/abroad/russiaAbroadConstent";

interface OverviewAbroadProps {
  country: AbroadCountry;
  /** When set, all overview copy is driven from this object (fully custom). */
  overview?: AbroadOverviewContent;
  /** Campus or destination image shown in the overview card. */
  mediaImageSrc?: string;
}

function getOverviewParagraphs(country: AbroadCountry) {
  const safe = country.content?.trim() ?? "";
  if (!safe) return [];

  const parts = safe
    .split(/(?<=[.!?])\s+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  if (parts.length <= 3) return parts;
  return [
    parts.slice(0, 2).join(" "),
    parts.slice(2, 4).join(" "),
    parts.slice(4).join(" "),
  ].filter(Boolean);
}

export default function OverviewAbroad({ country, overview, mediaImageSrc }: OverviewAbroadProps) {
  const [expanded, setExpanded] = useState(false);
  const paragraphs = overview?.paragraphs?.length
    ? overview.paragraphs
    : getOverviewParagraphs(country);
  const visible = expanded ? paragraphs : paragraphs.slice(0, 1);

  return (
    <StudyAbroadOverview
      id="overview-abroad"
      label="Country overview"
      title={overview?.heading ?? `Overview of MBBS in ${country.title}`}
      destination={country.title}
      destinationHref="#top-universities"
      image={mediaImageSrc}
      fallbackImage="/images/universityViewBanner.png"
      primaryLink={{ href: "#top-universities", label: "View Universities" }}
      secondaryLink={{ href: "#eligibility-criteria-abroad", label: "Check eligibility" }}
    >
      <div className="space-y-3.5">
        {visible.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
      {paragraphs.length > 1 && (
        <button
          type="button"
          onClick={() => setExpanded((open) => !open)}
          aria-expanded={expanded}
          className="mt-4 font-semibold text-primary-button underline underline-offset-4 hover:text-primary-button-hover focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          {expanded ? "Show Less" : "Show More"}
        </button>
      )}
    </StudyAbroadOverview>
  );
}
