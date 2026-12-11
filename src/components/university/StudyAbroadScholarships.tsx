import { FiBookOpen, FiCompass } from "react-icons/fi";

import ScholarshipSection from "@/components/study-abroad/ScholarshipSection";

const sources = [
  {
    icon: FiBookOpen,
    title: "University awards",
    detail:
      "Look for scholarships on the university’s funding pages and in your chosen department.",
  },
  {
    icon: FiCompass,
    title: "External funding",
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
    <ScholarshipSection
      id="scholarships"
      context={university}
      sources={sources}
      requirements={requirements}
    />
  );
}
