import CountryScholarships from "@/components/study-abroad/country/guide/CountryScholarships";
import type { StudyUniversityContent } from "@/constants/study-abroad/universityProfiles";

const sources = [
  {
    name: "University awards",
    detail:
      "Look for scholarships on the university’s funding pages and in your chosen department.",
  },
  {
    name: "External funding",
    detail:
      "Explore awards from government bodies, foundations and organisations in your field.",
  },
];

const requirements = [
  "Check which nationalities and study levels qualify.",
  "Match your programme and grades to the award criteria.",
  "Gather the documents requested by the provider.",
  "Confirm how to apply and when applications close.",
];

/** "Scholarships at X" → second line "at X" in the accent colour. */
function splitAt(title: string) {
  const at = title.indexOf(" at ");
  if (at < 0) return title;
  return (
    <>
      {title.slice(0, at)} <span>{title.slice(at + 1)}</span>
    </>
  );
}

export default function StudyAbroadScholarships({
  university,
  data,
}: {
  university: string;
  /** Real funding options; the generic sources show when absent. */
  data?: StudyUniversityContent["scholarships"];
}) {
  return (
    <CountryScholarships
      id="scholarships"
      titleId="scholarships-title"
      country={university}
      ctaLabel="Explore Scholarships"
      scholarships={data?.items.length ? data.items : sources}
      tasks={data?.tasks?.length ? data.tasks : requirements}
      {...(data?.intro ? { description: data.intro } : {})}
      {...(data?.tasksTitle ? { tasksTitle: data.tasksTitle } : {})}
      {...(data?.note ? { note: data.note } : {})}
      {...(data?.title ? { title: splitAt(data.title) } : {})}
    />
  );
}
