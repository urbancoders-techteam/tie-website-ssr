"use client";

import StudyReasons from "@/components/StudyReasons";
import FAQSection from "@/components/FAQSection";
import SectionNav, { SECTION_NAV_HEIGHT } from "@/components/navigation/SectionNav";

import { useMemo } from "react";
import Link from "next/link";
import CountryDocuments from "@/components/CountryDocuments";
import CountryScholarships from "./CountryScholarships";
import CourseSection from "@/components/study-abroad/CourseSection";
import CountryUniversities, { type CountryUniversity } from "@/components/university/CountryUniversities";
import ContainerWrapper from "@/components/ContainerWrapper";
import ModalTrigger from "@/components/ModalTrigger";
import RelatedBlogsSection from "@/components/RelatedBlogsSection";
import StudyAbroadOverview from "@/components/study-abroad/StudyAbroadOverview";
import SplitBanner, { splitBannerButtonClass } from "@/components/SplitBanner";
import LetsStart from "@/components/immersion/LetsStart";
import GuideCosts from "./GuideCosts";
import GuidePathways from "./GuidePathways";
import GuideCareer from "./GuideCareer";
import GuideOpportunities from "./GuideOpportunities";
import GuideVisa from "./GuideVisa";
import StudentCityLife from "../StudentCityLife";
import {
  GuideTestimonials,
  GuideIntakes,
} from "./GuideMoreSections";
import { useStickyChromeOffset } from "@/hooks/useStickyChromeOffset";
import { countryWiseScholarshipContent } from "@/constants/study_abroad/countryWiseScholarship";
import {
  admissionSteps,
  applicationDocumentGroups,
  countryBasics,
  reasonDescription,
  type CountryGuideData,
  type GuideUniversity,
} from "./types";
import AdmissionJourney from "@/components/study-abroad/AdmissionJourney";
import WhyChooseUsSection from "./WhyChooseUsSection";
import ScholarshipEnquiry from "./ScholarshipEnquiry";
import styles from "./CountryGuide.module.css";


export default function CountryGuide({
  data,
  slug,
  universities,
  loading,
  universitiesError,
}: {
  data: CountryGuideData;
  slug: string;
  universities: GuideUniversity[];
  loading: boolean;
  universitiesError?: boolean;
}) {
  const basics = countryBasics[slug.toLowerCase()];
  const country = basics?.name ?? data.pathname.replaceAll("-", " ");
  const universityOptions = useMemo<CountryUniversity[]>(() => {
    const describe = (name: string) => [
      `Explore programmes, application information and study opportunities at ${name}.`,
    ];
    return universities.length
      ? universities.map((item) => ({
          id: item._id,
          name: item.universitySortName,
          imageSrc: item.image,
          established: item.founded,
          locationLine: item.city,
          fees: item.fees ? { label: "Fees", value: item.fees } : undefined,
          description: describe(item.universitySortName),
          detailHref: `/study-abroad/country/${slug}/university/${item._id}`,
        }))
      : (data.universties?.content ?? []).map((item, index) => ({
          id: `catalogue-${index}`,
          name: item.title,
          imageSrc: item.Image,
          description: describe(item.title),
          enquiry: true,
        }));
  }, [universities, data.universties, slug]);
  const offset = useStickyChromeOffset();
  const reasons = Object.entries(data.whyStudy ?? {})
    .filter(([key]) => key.startsWith("point"))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, title]) => title);
  const scholarshipNames = countryWiseScholarshipContent.countries.find(
    (item) => item.country.toLowerCase() === country.toLowerCase(),
  )?.scholarships ?? [
    "University Merit Scholarships",
    "Departmental and Research Funding",
    "Need-Based Financial Support",
  ];
  const tabs = useMemo(
    () => [
      ["overview", "Overview"],
      ["why-study", "Why Study"],
      ["universities", "Universities"],
      ...(data.popular?.length ? [["courses", "Top Courses"]] : []),
      ...(data.cost?.length ? [["cost", "Study & Living Costs"]] : []),
      ["scholarships", "Scholarships"],
      ...(data.intake?.length ? [["intakes", "Intakes"]] : []),
      ["admission", "Admission Process"],
      ["documents", "Documents"],
      ...(data.visa?.data?.length ? [["visa", "Student Visa"]] : []),
      ["student-city-life", "Student City Life"],
      ["opportunities", "Opportunities"],
      ...(data.post?.length ? [["career", "Career"]] : []),
      ["pathways", "PR Pathways"],
      ["testimonials", "Testimonials"],
      ["why-us", "Why Choose Us"],
      ["blogs", "Blogs"],
      ...(data.faq?.length ? [["faqs", "FAQs"]] : []),
    ].map(([id, label]) => ({ id: `study-guide-${id}`, label })),
    [data],
  );
  const sectionId = (id: string) => `study-guide-${id}`;

  function cta(text: string) {
    return (
      <ModalTrigger
        variant="custom"
        text={text}
        aria-label={text}
        className={styles.cta}
      />
    );
  }

  return (
    <div
      className={styles.page}
      style={{ ["--guide-scroll-offset" as string]: `${offset + SECTION_NAV_HEIGHT + 8}px` }}
    >
      <SplitBanner
        eyebrow="Study Abroad"
        title={data.info?.title ?? `Study in ${country}`}
        description={data.info?.content}
        image={data.info?.image}
        fallbackSrc="/images/universityViewBanner.png"
        imageAlt={data.info?.title ?? `Study in ${country}`}
        actions={
          <>
            <ModalTrigger
              variant="custom"
              text="Free Consultation"
              aria-label="Book a free consultation"
              className={splitBannerButtonClass}
            />
            <Link href={`#${sectionId("universities")}`} className={splitBannerButtonClass}>
              Explore Universities
            </Link>
          </>
        }
      />
      <SectionNav label={`${country} study guide sections`} items={tabs} />

      <StudyAbroadOverview
        id={sectionId("overview")}
        label="Country overview"
        title={data.info?.title ?? `Study in ${country}`}
        destination={country}
        destinationHref={`#${sectionId("universities")}`}
        image={data.info?.image}
        fallbackImage="/images/study-abroad-conversation.webp"
        primaryLink={{ href: `#${sectionId("universities")}`, label: "Explore Universities" }}
        secondaryLink={data.cost?.length
          ? { href: `#${sectionId("cost")}`, label: "Study & Living Costs" }
          : undefined}
      >
        <p>{data.info?.content}</p>
      </StudyAbroadOverview>

      <section id={sectionId("why-study")} aria-labelledby="why-study-title" className="scroll-mt-36 bg-white py-[46px]">
        <ContainerWrapper>
          <StudyReasons
            headingId="why-study-title"
            eyebrow="Why this destination"
            heading={<>Why study in <span className="text-primary-button">{country}</span>?</>}
            subtitle={`Find a study experience that fits your goals. Explore what ${country} offers and discuss your options with our counsellors.`}
            enquiryLabel={`Enquire about studying in ${country}`}
            reasons={reasons.map((title) => ({
              title,
              description: reasonDescription(title, country),
            }))}
          />
          <ScholarshipEnquiry country={country} slug={slug} />
        </ContainerWrapper>
      </section>

      <CountryUniversities
        id={sectionId("universities")}
        eyebrow="Shortlist"
        titlePrimary="Universities to study in"
        titleAccent={country}
        intro="Choose a university to explore its programmes, admission information and campus details."
        universities={universityOptions}
        empty={loading ? (
          <p role="status">Loading universities…</p>
        ) : (
          <div className={styles.empty} role="status">
            <p>
              {universitiesError
                ? "We couldn't load the university list. Please refresh to try again, or contact our counsellors."
                : "Contact our counsellors for help shortlisting universities in this destination."}
            </p>
            {cta("Get University Guidance")}
          </div>
        )}
      />

      {!!data.popular?.length && (
        <CourseSection
          id={sectionId("courses")}
          context={country}
          title="Top courses"
          intro="Explore popular study areas and the specialisations available."
          tuitionNote="Course duration depends on your programme. Annual tuition varies by university."
          listLabel={`Popular study areas in ${country}`}
          actionText="View Course Options"
          subjects={data.popular.map((course) => ({
            name: course.title,
            description: course.items.join(" · "),
            enquiryLabel: `View course options for ${course.title} in ${country}`,
          }))}
          controls={
            <ModalTrigger variant="custom" aria-label="Check In-Demand Courses"
              className="mt-6 self-start rounded-full bg-primary-button px-5 py-3 font-bold text-white hover:bg-primary-button-hover">
              Check In-Demand Courses
            </ModalTrigger>
          }
        />
      )}

      {!!data.cost?.length &&
        <GuideCosts id={sectionId("cost")} costs={data.cost} country={country} />}

      <CountryScholarships
        id={sectionId("scholarships")}
        country={country}
        scholarships={scholarshipNames}
      />

      {!!data.intake?.length && <GuideIntakes data={data} country={country} />}

      <AdmissionJourney
        id={sectionId("admission")}
        eyebrow={`Study in ${country}`}
        title={
          <>
            Step-by-step{" "}
            <span className="text-primary-button">admission process</span>
          </>
        }
        intro="Plan your application from course selection to arrival. Check your university’s requirements and deadlines at each step."
        steps={admissionSteps}
        destination={`Study in ${country}`}
      />

      <CountryDocuments
        id={sectionId("documents")}
        titleId="guide-documents-title"
        country={country}
        destination={country}
        description="Indian students can use this checklist to prepare a university application. Confirm the documents your chosen programme requires."
        groups={applicationDocumentGroups}
      />

      {!!data.visa?.data?.length && <GuideVisa steps={data.visa.data} country={country} />}

      <StudentCityLife
        id={sectionId("student-city-life")}
        country={country}
        cities={data.places?.data ?? []}
      />

      <GuideOpportunities country={country} />

      {!!data.post?.length && (
        <GuideCareer id={sectionId("career")} country={country} fields={data.post} />
      )}

      <GuidePathways id={sectionId("pathways")} country={country} />

      <GuideTestimonials id={sectionId("testimonials")} />

      <WhyChooseUsSection id={sectionId("why-us")} country={country} />

      <RelatedBlogsSection
        id={sectionId("blogs")}
        label={country}
        search={country}
        description={`Explore articles about studying in ${country}, including courses, universities and student life.`}
      />

      {!!data.faq?.length && (
        <FAQSection sectionId={sectionId("faqs")} initialVisibleCount={0}
          description={`Find answers to common questions about studying in ${country}.`}
          items={data.faq.map(item => ({ question: item.title, answer: item.Desc }))} />
      )}
      <LetsStart />
    </div>
  );
}
