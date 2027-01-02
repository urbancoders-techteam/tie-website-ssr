"use client";

import StudyReasons from "@/components/StudyReasons";
import FAQSection from "@/components/FAQSection";
import SectionNav, { SECTION_NAV_HEIGHT } from "@/components/navigation/SectionNav";

import { Fragment, useMemo, type ReactNode } from "react";
import { FiBookOpen, FiBriefcase, FiCpu, FiDatabase, FiDollarSign, FiFileText, FiFolder, FiSun, FiTool, FiTruck, FiUser, FiActivity } from "react-icons/fi";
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
  type GuideSectionKey,
  type GuideUniversity,
} from "./types";

/**
 * Fixed section order for every country guide. Country content only fills in
 * text; it never reorders sections. Optional blocks (glance, destinations)
 * render only when a country provides them and get no tab of their own: they
 * sit inside the preceding tab's section (Overview / Testimonials), so the
 * tab list always matches the standard sequence.
 */
const DEFAULT_ORDER: GuideSectionKey[] = [
  "overview", "glance", "why-study", "universities", "courses", "cost", "scholarships", "intakes",
  "admission", "documents", "visa", "student-city-life", "opportunities", "career",
  "pathways", "testimonials", "destinations", "why-us", "blogs", "faqs",
];

/** Blocks rendered within the previous tab's area, never shown as tabs. */
const UNTABBED: ReadonlySet<GuideSectionKey> = new Set(["glance", "destinations"]);

const DEFAULT_LABELS: Record<GuideSectionKey, string> = {
  overview: "Overview",
  glance: "At a Glance",
  "why-study": "Why Study",
  universities: "Universities",
  courses: "Top Courses",
  cost: "Study & Living Costs",
  scholarships: "Scholarships",
  intakes: "Intakes",
  admission: "Admission Process",
  documents: "Documents",
  visa: "Student Visa",
  "student-city-life": "Student City Life",
  opportunities: "Opportunities",
  career: "Career",
  pathways: "PR Pathways",
  testimonials: "Testimonials",
  destinations: "Destinations",
  "why-us": "Why Choose Us",
  blogs: "Blogs",
  faqs: "FAQs",
};

const documentIcons = { identity: FiUser, academic: FiBookOpen, application: FiFileText, finance: FiFolder };

function courseIcon(name: string) {
  if (/data|analytic/i.test(name)) return FiDatabase;
  if (/artificial|computer|information/i.test(name)) return FiCpu;
  if (/automotive|engineering/i.test(name)) return FiTool;
  if (/finance|econom|account/i.test(name)) return FiDollarSign;
  if (/energy|sustain/i.test(name)) return FiSun;
  if (/bio|life/i.test(name)) return FiActivity;
  if (/supply|logistic/i.test(name)) return FiTruck;
  return FiBriefcase;
}

/** Image for another destination's card, from the shared country data. */
function destinationImage(slug: string) {
  // Germany and the UK use the dedicated country layout with their own imagery.
  if (slug === "germany") return GERMANY_INTRO_GALLERY[0]?.src ?? "";
  if (slug === "uk") return UK_INTRO_GALLERY[0]?.src ?? "";
  const match = mapJsonData.find((item) => item.pathname.toLowerCase() === slug);
  return (match?.info as { image?: string } | undefined)?.image ?? "";
}
import AdmissionJourney from "@/components/study-abroad/AdmissionJourney";
import WhyChooseUsSection from "./WhyChooseUsSection";
import ScholarshipEnquiry from "./ScholarshipEnquiry";
import GuideCareerPlan from "./GuideCareerPlan";
import GuideResources from "./GuideResources";
import { GuideCallout, GuideEligibility, GuideTable, GuideTableSection } from "./GuideTable";
import DestinationExplorer from "@/components/mbbs/abroadCountries/DestinationExplorer";
import { getCountryGuideContent } from "@/constants/study-abroad/countryGuides";
import { mapJsonData } from "@/constants/map";
import { GERMANY_INTRO_GALLERY } from "@/constants/study-abroad/countryPages/germanyCountryPage";
import { UK_INTRO_GALLERY } from "@/constants/study-abroad/countryPages/ukCountryPage";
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
  const content = getCountryGuideContent(slug);
  const universityOptions = useMemo<CountryUniversity[]>(() => {
    const describe = (name: string) => {
      const custom = content?.universities?.descriptions.find(({ match }) =>
        new RegExp(match, "i").test(name),
      );
      return [
        custom?.text ??
          `Explore programmes, application information and study opportunities at ${name}.`,
      ];
    };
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
  }, [universities, data.universties, slug, content]);
  const offset = useStickyChromeOffset();
  const reasons = content?.whyStudy?.reasons ?? Object.entries(data.whyStudy ?? {})
    .filter(([key]) => key.startsWith("point"))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, title]) => ({ title, description: reasonDescription(title, country) }));
  const scholarshipNames = content?.scholarships?.items ?? countryWiseScholarshipContent.countries.find(
    (item) => item.country.toLowerCase() === country.toLowerCase(),
  )?.scholarships ?? [
    "University Merit Scholarships",
    "Departmental and Research Funding",
    "Need-Based Financial Support",
  ];
  const faqs = content?.faq ?? data.faq?.map(item => ({ question: item.title, answer: item.Desc })) ?? [];
  const intakeData = content?.intakes ? { ...data, intake: content.intakes.rows.map(row => ({ ...row, listitem: [...row.listitem] })) } : data;
  const sectionId = (id: string) => `study-guide-${id}`;
  const heroTitle = content?.hero.title ?? data.info?.title ?? `Study in ${country}`;
  const heroText = content?.hero.description ?? data.info?.content;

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

  const sections: Partial<Record<GuideSectionKey, () => ReactNode>> = {
    overview: () => (
      <StudyAbroadOverview
        id={sectionId("overview")}
        label="Country overview"
        title={content?.overview.title ?? data.info?.title ?? `Study in ${country}`}
        destination={country}
        destinationHref={`#${sectionId("universities")}`}
        image={data.info?.image}
        fallbackImage="/images/study-abroad-conversation.webp"
        primaryLink={{ href: `#${sectionId("universities")}`, label: "Explore Universities" }}
        secondaryLink={data.cost?.length || content?.cost
          ? { href: `#${sectionId("cost")}`, label: "Study & Living Costs" }
          : undefined}
      >
        {content
          ? content.overview.paragraphs.map((text) => <p key={text}>{text}</p>)
          : <p>{data.info?.content}</p>}
      </StudyAbroadOverview>
    ),

    glance: content?.glance ? () => (
      <GuideTableSection
        id={sectionId("glance")}
        eyebrow="At a glance"
        title={content.glance!.title}
        intro={content.glance!.intro}
        tables={[content.glance!.table]}
        tone="tint"
      />
    ) : undefined,

    "why-study": () => (
      <section id={sectionId("why-study")} aria-labelledby="why-study-title" className="scroll-mt-36 bg-white py-[46px]">
        <ContainerWrapper>
          <StudyReasons
            headingId="why-study-title"
            eyebrow="Why this destination"
            heading={<>Why study in <span className="text-primary-button">{country}</span>?</>}
            subtitle={content?.whyStudy?.intro ?? `Find a study experience that fits your goals. Explore what ${country} offers and discuss your options with our counsellors.`}
            enquiryLabel={`Enquire about studying in ${country}`}
            reasons={[...reasons]}
          />
          <ScholarshipEnquiry country={country} slug={slug} />
        </ContainerWrapper>
      </section>
    ),

    universities: () => (
      <>
        <CountryUniversities
          id={sectionId("universities")}
          eyebrow="Shortlist"
          titlePrimary="Universities to study in"
          titleAccent={country}
          intro={content?.universities?.intro ?? "Choose a university to explore its programmes, admission information and campus details."}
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
        {content?.universities?.extra && (
          <GuideTableSection
            id={sectionId("universities-by-course")}
            eyebrow="Compare by subject"
            title={content.universities.extra.title}
            intro={content.universities.extra.intro}
            tables={content.universities.extra.tables}
          >
            {content.universities.extra.callout && (
              <GuideCallout {...content.universities.extra.callout} />
            )}
          </GuideTableSection>
        )}
      </>
    ),

    courses: content?.courses ? () => (
      <CourseSection
        id={sectionId("courses")}
        context={country}
        title={content.courses!.title}
        intro={content.courses!.intro}
        listLabel={`Popular courses in ${country}`}
        actionText="Enquire"
        subjects={content.courses!.items.map((name) => ({
          name,
          description: "",
          icon: courseIcon(name),
          enquiryLabel: `Enquire about ${name} in ${country}`,
        }))}
        controls={
          <ModalTrigger variant="custom" aria-label="Check In-Demand Courses"
            className="mt-6 self-start rounded-full bg-primary-button px-5 py-3 font-bold text-white hover:bg-primary-button-hover">
            Check In-Demand Courses
          </ModalTrigger>
        }
      />
    ) : data.popular?.length ? () => (
      <CourseSection
        id={sectionId("courses")}
        context={country}
        title="Top courses"
        intro="Explore popular study areas and the specialisations available."
        tuitionNote="Course duration depends on your programme. Annual tuition varies by university."
        listLabel={`Popular study areas in ${country}`}
        actionText="View Course Options"
        subjects={data.popular!.map((course) => ({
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
    ) : undefined,

    cost: content?.cost ? () => (
      <GuideCosts
        id={sectionId("cost")}
        country={country}
        costs={content.cost!.items}
        title={content.cost!.title}
        intro={content.cost!.intro}
        currency={content.cost!.currency}
        note={content.cost!.note}
      >
        <div className={styles.costTables}>
          {content.cost!.tables.map((table) => <GuideTable key={table.caption} table={table} />)}
        </div>
      </GuideCosts>
    ) : data.cost?.length ? () => (
      <GuideCosts id={sectionId("cost")} costs={data.cost!} country={country} />
    ) : undefined,

    scholarships: () => (
      <CountryScholarships
        id={sectionId("scholarships")}
        country={country}
        scholarships={scholarshipNames}
        title={content?.scholarships ? <>Scholarships <span>in {country}</span></> : undefined}
        description={content?.scholarships?.description}
        tasks={content?.scholarships?.tasks}
      />
    ),

    intakes: intakeData.intake?.length ? () => (
      <GuideIntakes data={intakeData} country={country} intro={content?.intakes?.intro} note={content?.intakes?.note} />
    ) : undefined,

    admission: () => (
      <>
        <AdmissionJourney
          id={sectionId("admission")}
          eyebrow={`Study in ${country}`}
          title={
            <>
              Step-by-step{" "}
              <span className="text-primary-button">admission process</span>
            </>
          }
          intro={content?.admission?.intro ?? "Plan your application from course selection to arrival. Check your university’s requirements and deadlines at each step."}
          steps={content?.admission?.steps ?? admissionSteps}
          destination={`Study in ${country}`}
        />
        {content?.admission?.eligibility && (
          <div className="bg-white pb-8 md:pb-10">
            <ContainerWrapper>
              <GuideEligibility groups={content.admission.eligibility} note={content.admission.eligibilityNote} />
            </ContainerWrapper>
          </div>
        )}
      </>
    ),

    documents: () => (
      <CountryDocuments
        id={sectionId("documents")}
        titleId="guide-documents-title"
        country={country}
        destination={country}
        description={content?.documents?.description ?? "Indian students can use this checklist to prepare a university application. Confirm the documents your chosen programme requires."}
        groups={content?.documents
          ? content.documents.groups.map(group => ({ title: group.title, icon: documentIcons[group.icon], documents: [...group.documents] }))
          : applicationDocumentGroups}
      />
    ),

    visa: data.visa?.data?.length || content?.visa ? () => (
      <GuideVisa
        steps={content?.visa?.steps ?? data.visa!.data}
        country={country}
        intro={content?.visa?.intro}
        documents={content?.visa?.documents}
        note={content?.visa?.note}
      />
    ) : undefined,

    "student-city-life": () => (
      <StudentCityLife
        id={sectionId("student-city-life")}
        country={country}
        cities={data.places?.data ?? []}
        intro={content?.studentLife?.intro}
        items={content?.studentLife?.topics}
      />
    ),

    opportunities: () => (
      <GuideOpportunities
        country={country}
        title={content?.opportunities?.title}
        intro={content?.opportunities?.intro}
        items={content?.opportunities?.topics}
      />
    ),

    career: content?.career ? () => (
      <GuideCareerPlan
        id={sectionId("career")}
        country={country}
        title={content.career!.title}
        intro={content.career!.intro}
        steps={content.career!.steps}
        transition={content.career!.transition}
      />
    ) : data.post?.length ? () => (
      <GuideCareer id={sectionId("career")} country={country} fields={data.post!} />
    ) : undefined,

    pathways: () => (
      <GuidePathways
        id={sectionId("pathways")}
        country={country}
        title={content?.pathways?.title}
        intro={content?.pathways?.intro}
        stages={content?.pathways?.stages}
      />
    ),

    testimonials: () => <GuideTestimonials id={sectionId("testimonials")} />,

    destinations: content?.destinations ? () => (
      <DestinationExplorer
        id={sectionId("destinations")}
        program="Study"
        title={content.destinations!.title}
        intro={content.destinations!.intro}
        items={content.destinations!.items.map(item => ({
          ...item,
          image: destinationImage(item.slug),
          facts: item.facts ?? [],
        }))}
      />
    ) : undefined,

    "why-us": () => (
      <WhyChooseUsSection
        id={sectionId("why-us")}
        country={country}
        title={content?.whyUs?.title}
        description={content?.whyUs?.description}
        services={content?.whyUs?.services}
      />
    ),

    // Curated "Other Resources" links (when provided) sit at the top of Blogs.
    blogs: () => (
      <>
        {content?.resources && (
          <GuideResources
            id={sectionId("blogs")}
            title={content.resources.title}
            intro={content.resources.intro}
            links={content.resources.links}
          />
        )}
        <RelatedBlogsSection
          id={content?.resources ? sectionId("latest-blogs") : sectionId("blogs")}
          label={country}
          search={country}
          description={`Explore articles about studying in ${country}, including courses, universities and student life.`}
        />
      </>
    ),

    faqs: faqs.length ? () => (
      <FAQSection sectionId={sectionId("faqs")} initialVisibleCount={0}
        description={`Find answers to common questions about studying in ${country}.`}
        items={[...faqs]} />
    ) : undefined,
  };

  const order = DEFAULT_ORDER.filter((key) => sections[key]);
  const tabs = order
    .filter((key) => !UNTABBED.has(key))
    .map((key) => ({ id: sectionId(key), label: DEFAULT_LABELS[key] }));

  return (
    <div
      className={styles.page}
      style={{ ["--guide-scroll-offset" as string]: `${offset + SECTION_NAV_HEIGHT + 8}px` }}
    >
      <SplitBanner
        eyebrow="Study Abroad"
        title={heroTitle}
        description={heroText}
        image={data.info?.image}
        fallbackSrc="/images/universityViewBanner.png"
        imageAlt={heroTitle}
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

      {order.map((key) => (
        <Fragment key={key}>{sections[key]!()}</Fragment>
      ))}
      <LetsStart />
    </div>
  );
}
