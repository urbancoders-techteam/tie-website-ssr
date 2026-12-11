"use client";

import SectionNav from "@/components/navigation/SectionNav";
import type { UniversityDetail } from "./UniversityDetailPage";
import StudyAbroadOverview from "@/components/study-abroad/StudyAbroadOverview";

const tabs = [
  ["Overview", "overview"], ["Rankings", "rankings"], ["Courses & Fees", "courses"], ["Admissions", "admission"],
  ["Scholarships", "scholarships"], ["Career Outcomes", "roi"],
  ["Campus", "campus-locator"], ["FAQs", "faq"], ["Other Universities", "other-universities"], ["Blogs", "blogs"],
].map(([label, id]) => ({ label, id }));
export default function StudyAbroadUniversityIntro({ university }: { university: UniversityDetail }) {
  return <>
    <SectionNav label="University page sections" items={tabs} />
    <StudyAbroadOverview
      id="overview"
      label="University overview"
      title={university.name}
      destination={university.country}
      destinationHref="#campus-locator"
      image={university.image}
      primaryLink={{ href: "#courses", label: "Explore courses" }}
      secondaryLink={{ href: "#admission", label: "Admission requirements" }}
    >
      <p>Start with the subject you want to study, then check the entry requirements and funding options for your programme. Fees and deadlines can vary by course and campus.</p>
    </StudyAbroadOverview>
  </>;
}
