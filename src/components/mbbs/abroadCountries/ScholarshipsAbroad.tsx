import CountryScholarships from "@/components/study-abroad/country/guide/CountryScholarships";
import type { AbroadFullPageCopy } from "@/constants/abroad/abroadFullPageRegistry";

/** "Scholarships for MBBS in Russia" → "Scholarships for" + accent "MBBS in Russia". */
function splitTitle(title: string) {
  const at = title.search(/\s(for|in)\s/i);
  if (at < 0) return title;
  const cut = title.indexOf(" ", at + 1) + 1;
  return (
    <>
      {title.slice(0, cut).trim()} <span>{title.slice(cut)}</span>
    </>
  );
}

export default function ScholarshipsAbroad({
  content,
  sectionSlug,
}: {
  content: AbroadFullPageCopy["scholarships"];
  sectionSlug?: string;
}) {
  const country =
    content.title.match(/\bin\s+(.+)$/i)?.[1]?.trim() ?? "your destination";

  return (
    <CountryScholarships
      id={sectionSlug ? `scholarships-${sectionSlug}` : "scholarships-abroad"}
      titleId="scholarships-heading"
      country={country}
      eyebrow={content.eyebrow}
      title={splitTitle(content.title)}
      description={content.subtitle}
      ctaLabel="Discuss Scholarship Options"
      scholarships={content.cards.map((card) => ({
        name: card.title,
        detail: card.description,
      }))}
      tasks={[
        "Check eligibility for your category, merit and nationality.",
        "Confirm the university is NMC-listed before accepting any award.",
        "Keep attested marksheets, NEET scorecard and admission letter ready.",
        "Confirm the application deadline with the granting body.",
      ]}
    />
  );
}
