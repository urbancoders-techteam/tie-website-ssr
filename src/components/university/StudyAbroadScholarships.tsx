import CountryScholarships from "@/components/study-abroad/country/guide/CountryScholarships";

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

export default function StudyAbroadScholarships({
  university,
}: {
  university: string;
}) {
  return (
    <CountryScholarships
      id="scholarships"
      titleId="scholarships-title"
      country={university}
      ctaLabel="Explore Scholarships"
      scholarships={sources}
      tasks={requirements}
    />
  );
}
