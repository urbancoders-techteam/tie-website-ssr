"use client";

import ContainerWrapper from "@/components/ContainerWrapper";
import type { AbroadCountry } from "@/components/mbbs/abroadCountries/AbroadHeroSection";
import type { AbroadOverviewContent } from "@/constants/abroad/russiaAbroadConstent";
import { ABROAD_SECTION_EYEBROW, ABROAD_SECTION_TITLE } from "@/constants/abroadSectionTheme";
import { useState } from "react";
import OverviewTestimonials from "./OverviewTestimonials";

interface OverviewAbroadProps {
  country: AbroadCountry;
  /** When set, all overview copy is driven from this object (fully custom). */
  overview?: AbroadOverviewContent;
  /** When set, shown in the media card instead of the emoji placeholder (e.g. Russia campus photo). */
  mediaImageSrc?: string;
}

function applyOverviewPlaceholders(
  template: string,
  countryName: string,
  universityCount: number
) {
  return template
    .replaceAll("{countryName}", countryName)
    .replaceAll("{universityCount}", String(universityCount));
}

function getOverviewParagraphs(country: AbroadCountry) {
  const safe = country.content?.trim() ?? "";
  if (!safe) return [];

  const parts = safe
    .split(/(?<=[.!?])\s+/)
    .map((p) => p.trim())
    .filter(Boolean);

  if (parts.length <= 3) return parts;
  return [
    parts.slice(0, 2).join(" "),
    parts.slice(2, 4).join(" "),
    parts.slice(4).join(" "),
  ].filter(Boolean);
}

type OverviewView = {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  officialLead: string;
  officialBefore: string;
  officialBold: string;
  officialAfter: string;
  media: AbroadOverviewContent["mediaPlaceholder"];
  recognised: AbroadOverviewContent["recognisedStrip"];
};

function buildOverviewView(
  country: AbroadCountry,
  overview: AbroadOverviewContent | undefined,
  universityCount: number
): OverviewView {
  if (overview) {
    const { leadBold, textBeforeBold, textBold, textAfterBold } = overview.officialData;
    return {
      eyebrow: overview.eyebrow,
      heading: overview.heading,
      paragraphs: overview.paragraphs,
      officialLead: leadBold,
      officialBefore: applyOverviewPlaceholders(textBeforeBold, country.title, universityCount),
      officialBold: applyOverviewPlaceholders(textBold, country.title, universityCount),
      officialAfter: textAfterBold,
      media: overview.mediaPlaceholder,
      recognised: overview.recognisedStrip,
    };
  }

  return {
    eyebrow: "Overview",
    heading: `Overview of MBBS in ${country.title}`,
    paragraphs: getOverviewParagraphs(country),
    officialLead: "Official Data (MEA, Dec 2025):",
    officialBefore: `${country.title} has `,
    officialBold: `${universityCount}+ recognised medical universities`,
    officialAfter:
      " and remains one of the strongest MBBS destinations for South Asian students pursuing globally accepted medical degrees.",
    media: {
      emoji: "🏛️",
      title: `[${country.title} Medical University Campus Image]`,
      subtitle: "Replace with actual asset",
    },
    recognised: {
      label: "Recognised by:",
      body: "WHO (WDOMS) · NMC India · Russian Ministry of Health · ECFMG · FAIMER - enabling FMGE/NExT (India), USMLE (USA), PLAB (UK), AMC (Australia).",
    },
  };
}

export default function OverviewAbroad({ country, overview }: OverviewAbroadProps) {
  const [expanded, setExpanded] = useState(false);
  const universityCount = country.colleges?.length ?? 10;
  const view = buildOverviewView(country, overview, universityCount);

  return (
    <section className="bg-white py-10 md:py-14" id="overview-abroad">
      <ContainerWrapper>
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-[1.55fr_1fr] gap-8 lg:gap-12 items-start">
          <div>
            <p className={ABROAD_SECTION_EYEBROW}>{view.eyebrow}</p>
            <h2 className={`${ABROAD_SECTION_TITLE} max-lg:leading-snug`}>
              {view.heading}
            </h2>

            <div className="mt-5 space-y-3.5 text-[15px] leading-relaxed text-[#5B6475] md:text-[16px] md:leading-[1.7]">
              {(expanded ? view.paragraphs : view.paragraphs.slice(0, 2)).map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
            {view.paragraphs.length > 2 && <button type="button" onClick={() => setExpanded(!expanded)} aria-expanded={expanded} className="mt-6 rounded-lg bg-[#00999E] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#007c80] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007c80]">{expanded ? "Show Less" : "Show More"} <span aria-hidden>›</span></button>}
          </div>

          <div className="pt-1"><OverviewTestimonials /></div>
        </div>
      </ContainerWrapper>
    </section>
  );
}
