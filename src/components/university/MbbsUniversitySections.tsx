"use client";

import { useRef, useState } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import GlanceSection, { glanceEnquiryClass } from "@/components/GlanceSection";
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
  ["City Glance", "city-glance"],
  ["Hostel", "hostel"],
  ["Student Life", "student-life"],
  ["Testimonials", "student-testimonials"],
  ["Climate", "university-climate"],
  ["Career Opportunities", "career-opportunities-abroad"],
  ["Why Choose Us", "why-taksheela-abroad"],
  ["Blogs", "related-blogs"],
  ["FAQs", "university-faq"],
] as const;

const wrap = "mx-auto max-w-7xl px-4 sm:px-6";
const title = "text-3xl font-bold leading-tight tracking-tight text-[#102941] md:text-4xl";
const sectionPad = "scroll-mt-36 py-10 md:py-14";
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
  const complianceRef = useRef<HTMLDivElement>(null);
  const scrollCompliance = (direction: number) => {
    const container = complianceRef.current;
    const card = container?.querySelector<HTMLElement>("article");
    if (container && card) {
      container.scrollBy({
        left: direction * (card.offsetWidth + 16),
        behavior: "smooth",
      });
    }
  };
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
        destinationHref="#city-glance"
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

      <GlanceSection
        id="quick-facts"
        titleId="quick-facts-title"
        className="scroll-mt-36"
        title={
          <>
            {university.name}{" "}
            <span className="text-primary-button">Quick Facts</span>
          </>
        }
        description="Explore key information and discuss your study options with our counsellors."
        highlights={sample.facts.slice(0, 2).map((fact) => ({
          label: fact.label,
          value: fact.value,
          icon: (
            <span aria-hidden className="text-lg leading-none">
              {fact.icon}
            </span>
          ),
        }))}
        rows={sample.facts
          .slice(2)
          .map((fact) => ({ parameter: fact.label, details: fact.value }))}
        tableCaption={`${university.name} quick facts`}
        action={
          <ModalTrigger variant="custom" className={glanceEnquiryClass}>
            Talk to an Expert <FiArrowRight aria-hidden />
          </ModalTrigger>
        }
      />

      <section id="why-choose" className={`${sectionPad} bg-white`}>
        <div className={`${wrap} grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-12`}>
          <div>
            <h2 className={title}>
              Why Choose{" "}
              <span className="text-primary-button">{university.name}</span>
            </h2>
            <p className="mt-3 max-w-prose leading-relaxed text-[#455e70]">
              Explore the learning environment and support available to
              international students.
            </p>
            <div className="relative mt-6 min-h-[260px] overflow-hidden rounded-2xl bg-[#102941] lg:min-h-[320px]">
              <UniversityImage
                src={university.image}
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </div>
          <ul>
            {sample.reasons.map((reason) => (
              <li key={reason.title} className="border-t border-[#b9d7cf] py-4 sm:py-5">
                <h3 className="text-lg font-bold leading-snug text-[#102941]">
                  {reason.title}
                </h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#455e70]">
                  {reason.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="recognition" className={`${sectionPad} bg-[#f2f7f5]`}>
        <div className={wrap}>
          <header className="max-w-3xl">
            <h2 className={title}>Recognition &amp; Accreditation</h2>
            <p className="mt-3 leading-relaxed text-[#455e70]">
              Explore the recognition and accreditation details relevant to{" "}
              {university.name}. Our counsellors can help you check the latest
              information for your programme.
            </p>
          </header>
          <ul className="mt-7 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "University accreditation",
              "Medical school directory",
              "National authorities",
              "International pathways",
            ].map((item) => (
              <li
                key={item}
                className="border-t border-[#b9d7cf] py-5 text-lg font-bold text-[#102941]"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="compliance" className={`${sectionPad} bg-white`}>
        <div className={wrap}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-3xl">
              <h2 className={title}>
                NMC Compliance for{" "}
                <span className="text-primary-button">{university.name}</span>
              </h2>
              <p className="mt-3 leading-relaxed text-[#455e70]">
                Review the applicable requirements for your chosen programme and
                future registration with our counsellors.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Previous compliance requirements"
                onClick={() => scrollCompliance(-1)}
                className="grid size-11 place-items-center rounded-full border border-[#bbd8d0] bg-white text-icon-accent hover:bg-[#e4f4ef]"
              >
                <FiArrowLeft size={18} />
              </button>
              <button
                type="button"
                aria-label="Next compliance requirements"
                onClick={() => scrollCompliance(1)}
                className="grid size-11 place-items-center rounded-full border border-[#bbd8d0] bg-white text-icon-accent hover:bg-[#e4f4ef]"
              >
                <FiArrowRight size={18} />
              </button>
            </div>
          </div>
          <div
            ref={complianceRef}
            role="region"
            aria-label="NMC compliance requirements"
            tabIndex={0}
            className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 [scrollbar-width:thin]"
          >
            {complianceItems.map((item) => (
              <article
                key={item.title}
                className="flex min-h-[200px] w-[85%] shrink-0 snap-start flex-col rounded-2xl border border-[#cbe9e9] bg-[#f6fbfa] p-6 sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)]"
              >
                <h3 className="text-xl font-bold text-[#102941]">{item.title}</h3>
                <p className="mt-4 leading-relaxed text-[#455e70]">{item.text}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 rounded-xl border-l-4 border-primary-button bg-[#eff8f5] p-6">
            <h3 className="text-xl font-bold text-[#102941]">Our Commitment</h3>
            <p className="mt-2 text-[#455e70]">
              Our team can help you find current information and understand the
              requirements for your study plans.
            </p>
          </div>
        </div>
      </section>

      <section id="fees" className={`${sectionPad} bg-[#f2f7f5]`}>
        <div className={`${wrap} grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr]`}>
          <div>
            <h2 className={title}>
              {university.name}{" "}
              <span className="text-primary-button">Fees</span>
            </h2>
            <p className="mt-3 leading-relaxed text-[#455e70]">
              Plan your studies with a breakdown of tuition and living expenses.
              Contact our team for the latest university-specific figures.
            </p>
            <ModalTrigger
              variant="custom"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary-button px-5 py-2.5 font-semibold text-white hover:bg-primary-button-hover"
            >
              Get a Cost Breakdown <FiArrowRight aria-hidden />
            </ModalTrigger>
          </div>
          <div>
            <div className="flex flex-wrap gap-3" aria-label="Select fee year">
              {(
                [
                  ["first", "1st Year"],
                  ["sixth", "6th Year"],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setFeeYear(value)}
                  aria-pressed={feeYear === value}
                  className={`rounded-full border px-5 py-2.5 font-bold transition ${
                    feeYear === value
                      ? "border-primary-button bg-primary-button text-white"
                      : "border-[#91b8b1] bg-white text-[#216168] hover:bg-[#e9f5f4]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="mt-5 space-y-3">
              {[
                "Tuition fee",
                "Hostel fee",
                "Food and living",
                "Other expenses",
              ].map((item) => (
                <div
                  key={item}
                  className="flex flex-wrap justify-between gap-2 rounded-xl border border-[#cddedb] bg-white px-5 py-4 text-[#102941]"
                >
                  <span className="font-semibold">{item}</span>
                  <span className="text-[#64748b]">Details available on request</span>
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm leading-relaxed text-[#49626b]">
              Fees vary by university and academic year. Please contact our team
              for the current {feeYear === "first" ? "first" : "sixth"}-year
              breakdown.
            </p>
          </div>
        </div>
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
