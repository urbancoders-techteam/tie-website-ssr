"use client";

import SectionNav from "@/components/navigation/SectionNav";
import StudyAbroadOverview from "@/components/study-abroad/StudyAbroadOverview";
import EligibilityCriteraAbroad from "@/components/mbbs/abroadCountries/EligibilityCriteraAbroad";
import AdmissionProcessAbroad from "@/components/mbbs/abroadCountries/AdmissionProcessAbroad";
import DocumentsRequiredAbroad from "@/components/mbbs/abroadCountries/DocumentsRequiredAbroad";
import IntakePeriodAbroad from "@/components/mbbs/abroadCountries/IntakePeriodAbroad";
import MbbsSylabusAbroad from "@/components/mbbs/abroadCountries/MbbsSylabusAbroad";
import TopTenUniversityAbroad from "@/components/mbbs/abroadCountries/TopTenUniversityAbroad";
import UniversityQuickFacts from "./UniversityQuickFacts";
import UniversityWhyChoose from "./UniversityWhyChoose";
import {
  UniversityCompliance,
  UniversityFees,
  UniversityRecognition,
} from "./UniversityInfoSections";
import MbbsUniversityMoreSections from "./MbbsUniversityMoreSections";
import { universityDetailSample as sample } from "@/constants/university/detailContent";
import { getAbroadFullPageCopy } from "@/constants/abroad/abroadFullPageRegistry";
import type { UniversityDetail } from "./UniversityDetailPage";

const tabs = [
  ["Overview", "overview"],
  ["Quick Facts", "quick-facts"],
  ["Why Choose", "why-choose"],
  ["Recognition", "recognition"],
  ["NMC Compliance", "compliance"],
  ["University Fees", "fees"],
  ["Eligibility Criteria", "eligibility-criteria-abroad"],
  ["Admission Process", "admission-process-abroad"],
  ["Documents Required", "documents-required-abroad"],
  ["MBBS Intakes", "intake-period-heading"],
  ["Syllabus", "mbbs-syllabus-heading"],
  ["Universities", "top-universities"],
  ["Student Life", "student-life"],
  ["Testimonials", "student-testimonials"],
  ["Climate", "university-climate"],
  ["Career Opportunities", "career-opportunities-abroad"],
  ["Why Choose Us", "why-taksheela-abroad"],
  ["Blogs", "related-blogs"],
  ["FAQs", "university-faq"],
] as const;

const complianceItems = [
  { title: "Course duration", text: "Check the programme duration and clinical training requirements." },
  { title: "Medium of instruction", text: "Confirm the language of instruction for your chosen programme." },
  { title: "Mandatory subjects", text: "Review the required subjects and curriculum before applying." },
  { title: "Validity of the degree", text: "Check the qualification and registration requirements for your intended destination." },
  { title: "Clinical internship", text: "Review the internship and practical training requirements for your programme." },
];

export default function MbbsUniversitySections({
  university,
}: {
  university: UniversityDetail;
}) {
  const copy = getAbroadFullPageCopy(university.country.toLowerCase());
  const country = { title: university.country, path: university.countryHref };

  return (
    <>
      <SectionNav
        label="University page sections"
        historyMode="push"
        items={tabs
          .filter(
            ([, id]) =>
              copy ||
              ![
                "intake-period-heading",
                "mbbs-syllabus-heading",
                "top-universities",
                "career-opportunities-abroad",
                "why-taksheela-abroad",
              ].includes(id),
          )
          .map(([label, id]) => ({ label, id }))}
      />

      <StudyAbroadOverview
        id="overview"
        label="University overview"
        title={university.name}
        destination={university.country}
        destinationHref={university.countryHref}
        image={university.image}
        primaryLink={{ href: "#eligibility-criteria-abroad", label: "Check eligibility" }}
        secondaryLink={{ href: "#admission-process-abroad", label: "Admission requirements" }}
      >
        <div className="space-y-3.5">
          {sample.overview.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </StudyAbroadOverview>

      <UniversityQuickFacts
        name={university.name}
        country={university.country}
        countryHref={university.countryHref}
        facts={sample.facts}
      />

      <UniversityWhyChoose
        name={university.name}
        country={university.country}
        image={university.image}
        reasons={sample.reasons}
      />

      <UniversityRecognition name={university.name} />

      <UniversityCompliance name={university.name} items={complianceItems} />

      <UniversityFees name={university.name} />

      <EligibilityCriteraAbroad country={country} />
      <AdmissionProcessAbroad country={country} destination={university.name} />
      <DocumentsRequiredAbroad country={country} />
      {copy && (
        <>
          <IntakePeriodAbroad content={copy.intake} />
          <MbbsSylabusAbroad content={copy.syllabus} showCurriculumHighlights />
          <TopTenUniversityAbroad content={copy.topUniversities} />
        </>
      )}
      <MbbsUniversityMoreSections university={university} />
    </>
  );
}
