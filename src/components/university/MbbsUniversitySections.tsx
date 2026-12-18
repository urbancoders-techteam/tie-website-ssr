"use client";

import { useState } from "react";
import { FiArrowRight } from "react-icons/fi";
import ContainerWrapper from "@/components/ContainerWrapper";
import SectionNav from "@/components/navigation/SectionNav";
import StudyAbroadOverview from "@/components/study-abroad/StudyAbroadOverview";
import EligibilityCriteraAbroad from "@/components/mbbs/abroadCountries/EligibilityCriteraAbroad";
import AdmissionProcessAbroad from "@/components/mbbs/abroadCountries/AdmissionProcessAbroad";
import DocumentsRequiredAbroad from "@/components/mbbs/abroadCountries/DocumentsRequiredAbroad";
import IntakePeriodAbroad from "@/components/mbbs/abroadCountries/IntakePeriodAbroad";
import MbbsSylabusAbroad from "@/components/mbbs/abroadCountries/MbbsSylabusAbroad";
import TopTenUniversityAbroad from "@/components/mbbs/abroadCountries/TopTenUniversityAbroad";
import ModalTrigger from "@/components/ModalTrigger";
import UniversityImage from "./UniversityImage";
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

const title = "type-section-title text-[#102941]";
const sectionPad = "scroll-mt-36 py-8 md:py-10";
const enquiryClass =
  "inline-flex min-h-11 w-fit shrink-0 items-center justify-center gap-2 rounded-full bg-primary-button px-5 py-2.5 font-semibold text-white transition hover:bg-primary-button-hover";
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
  const [feeYear, setFeeYear] = useState<"first" | "sixth">("first");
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

      <section id="quick-facts" aria-labelledby="quick-facts-title" className={`${sectionPad} bg-[#f3f8f7]`}>
        <ContainerWrapper>
          <div className="overflow-hidden rounded-[1.75rem] bg-white shadow-[0_18px_50px_rgba(16,41,65,0.06)] ring-1 ring-[#d5ebe6]">
            <div className="flex flex-col gap-6 px-6 py-7 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="flex items-center gap-3 type-eyebrow text-primary-button">
                  <span aria-hidden className="h-px w-8 bg-current" />
                  At a glance
                </p>
                <h2 id="quick-facts-title" className={`mt-3 ${title}`}>
                  {university.name} <span className="text-primary-button">Quick Facts</span>
                </h2>
                <p className="type-section-copy mt-3 text-[#455e70]">
                  Explore key information and discuss your study options with our counsellors.
                </p>
              </div>
              <ModalTrigger variant="custom" className={enquiryClass}>
                Talk to an Expert <FiArrowRight aria-hidden />
              </ModalTrigger>
            </div>
            <dl className="grid gap-px border-t border-[#e6f1ee] bg-[#e6f1ee] sm:grid-cols-2 lg:grid-cols-4">
              {sample.facts.map((fact) => (
                <div key={fact.label} className="bg-white px-5 py-5 sm:px-6">
                  <dt className="flex items-center gap-2 text-sm font-semibold text-primary-button">
                    <span aria-hidden className="text-lg leading-none">{fact.icon}</span>
                    {fact.label}
                  </dt>
                  <dd className="mt-2 text-[1.3125rem] font-bold leading-snug text-[#102941]">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </ContainerWrapper>
      </section>

      <section id="why-choose" className={`${sectionPad} bg-white`}>
        <ContainerWrapper>
          <div className="grid items-stretch gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
            <div className="flex flex-col">
              <h2 className={title}>
                Why Choose <span className="text-primary-button">{university.name}</span>
              </h2>
              <p className="type-section-copy mt-3 max-w-prose text-[#455e70]">
                Explore the learning environment and support available to international students.
              </p>
              <div className="relative mt-6 min-h-64 flex-1 overflow-hidden rounded-[1.5rem] bg-[#102941]">
                <UniversityImage src={university.image} sizes="(max-width: 1024px) 100vw, 40vw" />
              </div>
            </div>
            <ol className="grid content-start gap-4">
              {sample.reasons.map((reason, index) => (
                <li key={reason.title} className="rounded-3xl bg-[#f7fbfa] p-5 ring-1 ring-[#d5ebe6] sm:p-6">
                  <p className="text-sm font-bold tracking-[0.14em] text-primary-button">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 text-[1.3125rem] font-bold leading-snug text-[#102941]">{reason.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-[#455e70]">{reason.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </ContainerWrapper>
      </section>

      <section id="recognition" className={`${sectionPad} bg-[#f3f8f7]`}>
        <ContainerWrapper>
          <header className="max-w-3xl">
            <h2 className={title}>Recognition &amp; Accreditation</h2>
            <p className="type-section-copy mt-3 text-[#455e70]">
              Explore the recognition and accreditation details relevant to {university.name}. Our counsellors can help you check the latest information for your programme.
            </p>
          </header>
          <ul className="mt-8 grid gap-px overflow-hidden rounded-3xl bg-[#d5ebe6] sm:grid-cols-2 lg:grid-cols-4">
            {[
              "University accreditation",
              "Medical school directory",
              "National authorities",
              "International pathways",
            ].map((item, index) => (
              <li key={item} className="bg-white p-5 sm:p-6">
                <span className="text-sm font-bold tracking-[0.14em] text-primary-button">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-[1.3125rem] font-bold leading-snug text-[#102941]">{item}</h3>
              </li>
            ))}
          </ul>
        </ContainerWrapper>
      </section>

      <section id="compliance" className={`${sectionPad} bg-white`}>
        <ContainerWrapper>
          <div className="max-w-3xl">
            <h2 className={title}>
              NMC Compliance for <span className="text-primary-button">{university.name}</span>
            </h2>
            <p className="type-section-copy mt-3 text-[#455e70]">
              Review the applicable requirements for your chosen programme and future registration with our counsellors.
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {complianceItems.map((item, index) => (
              <article
                key={item.title}
                className={`flex h-full flex-col rounded-3xl bg-[#f7fbfa] p-5 ring-1 ring-[#d5ebe6] sm:p-6 ${index < 3 ? "lg:col-span-2" : "lg:col-span-3"}`}
              >
                <h3 className="text-[1.3125rem] font-bold leading-snug text-[#102941]">{item.title}</h3>
                <p className="mt-2 flex-1 text-base leading-relaxed text-[#455e70]">{item.text}</p>
              </article>
            ))}
          </div>
          <div className="mt-4 rounded-3xl bg-[#102941] px-6 py-5 text-white sm:px-7">
            <h3 className="text-[1.3125rem] font-bold">Our Commitment</h3>
            <p className="mt-2 max-w-3xl text-base leading-relaxed text-[#d7ece9]">
              Our team can help you find current information and understand the requirements for your study plans.
            </p>
          </div>
        </ContainerWrapper>
      </section>

      <section id="fees" className={`${sectionPad} bg-[#f3f8f7]`}>
        <ContainerWrapper>
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-12">
            <div>
              <h2 className={title}>
                {university.name} <span className="text-primary-button">Fees</span>
              </h2>
              <p className="type-section-copy mt-3 text-[#455e70]">
                Plan your studies with a breakdown of tuition and living expenses. Contact our team for the latest university-specific figures.
              </p>
              <ModalTrigger variant="custom" className={`${enquiryClass} mt-6`}>
                Get a Cost Breakdown <FiArrowRight aria-hidden />
              </ModalTrigger>
            </div>
            <div className="overflow-hidden rounded-[1.5rem] bg-white ring-1 ring-[#d5ebe6]">
              <div className="flex flex-wrap gap-2 border-b border-[#e6f1ee] px-5 py-4" aria-label="Select fee year">
                {([
                  ["first", "1st Year"],
                  ["sixth", "6th Year"],
                ] as const).map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setFeeYear(value)}
                    aria-pressed={feeYear === value}
                    className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                      feeYear === value
                        ? "bg-primary-button text-white"
                        : "bg-[#f3faf8] text-[#216168] hover:bg-[#e7f4f1]"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <dl>
                {["Tuition fee", "Hostel fee", "Food and living", "Other expenses"].map((item) => (
                  <div key={item} className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#e6f1ee] px-5 py-4 last:border-b-0">
                    <dt className="font-semibold text-[#102941]">{item}</dt>
                    <dd className="text-base text-[#455e70]">Details available on request</dd>
                  </div>
                ))}
              </dl>
              <p className="px-5 py-4 text-sm leading-relaxed text-[#49626b]">
                Fees vary by university and academic year. Please contact our team for the current {feeYear === "first" ? "first" : "sixth"}-year breakdown.
              </p>
            </div>
          </div>
        </ContainerWrapper>
      </section>

      <EligibilityCriteraAbroad country={country} />
      <AdmissionProcessAbroad country={country} />
      <DocumentsRequiredAbroad country={country} />
      {copy && (
        <>
          <IntakePeriodAbroad content={copy.intake} showPlanningNote={false} />
          <MbbsSylabusAbroad content={copy.syllabus} showCurriculumHighlights />
          <TopTenUniversityAbroad content={copy.topUniversities} />
        </>
      )}
      <MbbsUniversityMoreSections university={university} />
    </>
  );
}
