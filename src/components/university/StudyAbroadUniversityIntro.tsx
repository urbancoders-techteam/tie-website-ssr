"use client";

import SectionNav from "@/components/navigation/SectionNav";
import type { UniversityDetail } from "./UniversityDetailPage";
import StudyAbroadOverview from "@/components/study-abroad/StudyAbroadOverview";
import { GuideTable } from "@/components/study-abroad/country/guide/GuideTable";
import UniversityLinks from "./UniversityLinks";

const tabs = [
  ["Overview", "overview"],
  ["Rankings", "rankings"],
  ["Courses", "courses"],
  ["Admissions", "admission"],
  ["Scholarships", "scholarships"],
  ["Career Outcomes", "roi"],
  ["Campus", "campus-locator"],
  ["FAQs", "faq"],
  ["Other Universities", "other-universities"],
  ["Blogs", "blogs"],
].map(([label, id]) => ({ label, id }));
export default function StudyAbroadUniversityIntro({
  university,
}: {
  university: UniversityDetail;
}) {
  const overview = university.content?.overview;
  return (
    <>
      <SectionNav label="University page sections" items={tabs} />
      <StudyAbroadOverview
        id="overview"
        label={overview?.label ?? "University overview"}
        title={university.name}
        destination={university.country}
        destinationHref="#campus-locator"
        image={university.image}
        primaryLink={{ href: "#courses", label: "Explore courses" }}
        secondaryLink={{ href: "#admission", label: "Admission requirements" }}
      >
        {overview?.paragraphs.length ? (
          <div className="space-y-3">
            {overview.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
            {overview.links?.length ? (
              <UniversityLinks links={overview.links} />
            ) : null}
          </div>
        ) : (
          <p>
            Start with the subject you want to study, then check the entry
            requirements and funding options for your programme. Fees and
            deadlines can vary by course and campus.
          </p>
        )}
      </StudyAbroadOverview>
      {overview?.facts && (
        <div className="bg-[#f3f8f7] pb-8 md:pb-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <GuideTable table={overview.facts} />
          </div>
        </div>
      )}
    </>
  );
}
