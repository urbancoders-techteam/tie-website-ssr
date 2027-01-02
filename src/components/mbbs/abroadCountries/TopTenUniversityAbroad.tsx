"use client";

import QuickComparisonTable from "./QuickComparisonTable";
import CountryUniversities from "@/components/university/CountryUniversities";
import type {
  AbroadTopUniversitiesContent,
} from "@/constants/abroad/russiaAbroadConstent";

const countrySlugs: Record<string, string> = {
  RU: "russia",
  GE: "georgia",
  KZ: "kazakhstan",
  KG: "kyrgyzstan",
  UZ: "uzbekistan",
};

export default function TopTenUniversityAbroad({
  content,
}: {
  content: AbroadTopUniversitiesContent;
}) {
  const countrySlug = countrySlugs[content.cardWatermarkCode];
  return (
    <CountryUniversities
      id="top-universities"
      eyebrow={content.eyebrow}
      titlePrimary={content.titlePrimary}
      titleAccent={content.titleAccent}
      intro={content.intro}
      universities={content.universities.map((item) => ({
        ...item,
        fees: item.stats.find((stat) => /fee|tuition/i.test(stat.label)),
        detailHref: countrySlug ? `/universities/mbbs/${countrySlug}/${item.id}` : undefined,
      }))}
    >
      <div id="indiaCriteria" className="pointer-events-none absolute left-0 top-0 h-px w-px" aria-hidden />
      {content.quickComparison && <QuickComparisonTable key={countrySlug} block={content.quickComparison} code={content.cardWatermarkCode} />}
    </CountryUniversities>
  );
}
