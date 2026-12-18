"use client";

import FAQSection from "@/components/FAQSection";
import SectionNav, { SECTION_NAV_HEIGHT } from "@/components/navigation/SectionNav";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MdArrowForward,
} from "react-icons/md";
import { FiMapPin, FiFileText } from "react-icons/fi";
import ScholarshipSection from "@/components/study-abroad/ScholarshipSection";
import CourseSection from "@/components/study-abroad/CourseSection";
import { UniversityThumbnail } from "@/components/university/UniversityDirectory";
import ContainerWrapper from "@/components/ContainerWrapper";
import ModalTrigger from "@/components/ModalTrigger";
import RelatedBlogsSection from "@/components/RelatedBlogsSection";
import StudyAbroadOverview from "@/components/study-abroad/StudyAbroadOverview";
import SplitBanner, { splitBannerButtonClass } from "@/components/SplitBanner";
import LetsStart from "@/components/immersion/LetsStart";
import Places from "../Places";
import {
  GuideTestimonials,
  GuideIntakes,
  GuideDestinations,
  GuideCosts,
  GuideVisa,
  GuideOpportunities,
  GuidePathways,
  GuideStudentLife,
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
import AdmissionSection from "@/components/study-abroad/AdmissionSection";
import WhyChooseUsSection from "./WhyChooseUsSection";
import RecruitersSection from "./RecruitersSection";
import ScholarshipEnquiry from "./ScholarshipEnquiry";
import styles from "./CountryGuide.module.css";

const universityActionClass = "mt-5 inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-full bg-primary-button px-5 py-2.5 text-left font-semibold text-white hover:bg-primary-button-hover [overflow-wrap:anywhere]";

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
  const [selectedId, setSelectedId] = useState("");
  const universityOptions = useMemo<GuideUniversity[]>(
    () =>
      universities.length
        ? universities.map((item) => ({
            ...item,
            detailHref: `/study-abroad/country/${slug}/university/${item._id}`,
          }))
        : (data.universties?.content ?? []).map((item, index) => ({
            _id: `catalogue-${index}`,
            universitySortName: item.title,
            image: item.Image,
          })),
    [universities, data.universties, slug],
  );
  const selected =
    universityOptions.find((item) => item._id === selectedId) ??
    universityOptions[0];
  const selectedFacts = [
    ["Founded", selected?.founded],
    ["City", selected?.city],
    ["Fees", selected?.fees],
  ].filter(([, value]) => value != null && String(value).trim() !== "");
  const [failedUniversityImage, setFailedUniversityImage] = useState<
    string | null
  >(null);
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
      ["destinations", "Destinations"],
      ...(data.places?.data?.length ? [["cities", "Student Cities"]] : []),
      ["student-life", "Student Life"],
      ["opportunities", "Opportunities"],
      ...(data.post?.length ? [["career", "Career"]] : []),
      ...(data.recruiter?.length ? [["recruiters", "Recruiters"]] : []),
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
        destinationHref={`#${sectionId("destinations")}`}
        image={data.info?.image}
        fallbackImage="/images/study-abroad-conversation.webp"
        primaryLink={{ href: `#${sectionId("universities")}`, label: "Explore Universities" }}
        secondaryLink={data.cost?.length
          ? { href: `#${sectionId("cost")}`, label: "Study & Living Costs" }
          : undefined}
      >
        <p>{data.info?.content}</p>
      </StudyAbroadOverview>

      <section id={sectionId("why-study")} aria-labelledby="why-study-title" className="scroll-mt-36 bg-white py-8 md:py-10">
        <ContainerWrapper>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <header className="max-w-2xl">
              <p className="flex items-center gap-3 type-eyebrow text-primary-button">
                <span aria-hidden className="h-px w-8 bg-current" />
                Why this destination
              </p>
              <h2 id="why-study-title" className="mt-3 type-section-title text-[#102941]">
                Why study in <span className="text-primary-button">{country}?</span>
              </h2>
              <p className="type-section-copy mt-3 text-[#455e70]">
                Find a study experience that fits your goals. Explore what {country} offers and discuss your options with our counsellors.
              </p>
            </header>
            <ModalTrigger
              variant="custom"
              aria-label={`Enquire about studying in ${country}`}
              className="inline-flex min-h-11 w-fit shrink-0 items-center gap-2 rounded-full bg-primary-button px-5 py-2.5 font-semibold text-white hover:bg-primary-button-hover"
            >
              Enquire Now <MdArrowForward aria-hidden />
            </ModalTrigger>
          </div>
          {reasons.length > 0 && (
            <ol className="mt-8 border-t border-[#d5ebe6] sm:grid sm:grid-cols-2 sm:gap-x-12">
              {reasons.map((title, index) => (
                <li key={title} className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-3 border-b border-[#d5ebe6] py-5 sm:py-6">
                  <span className="pt-1 text-sm font-bold tabular-nums tracking-[0.14em] text-primary-button">{String(index + 1).padStart(2, "0")}</span>
                  <div className="min-w-0">
                    <h3 className="text-[1.3125rem] font-bold leading-snug text-[#102941]">{title}</h3>
                    <p className="mt-1.5 text-base leading-relaxed text-[#455e70]">{reasonDescription(title, country)}</p>
                  </div>
                </li>
              ))}
            </ol>
          )}
          <ScholarshipEnquiry country={country} slug={slug} />
        </ContainerWrapper>
      </section>

      <section id={sectionId("universities")} aria-labelledby="guide-universities-title" className="scroll-mt-36 bg-[#f7fbfa] py-8 text-[#102941] md:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <header className="max-w-3xl">
            <p className="flex items-center gap-3 type-eyebrow text-primary-button">
              <span aria-hidden className="h-px w-8 bg-current" />
              Shortlist
            </p>
            <h2 id="guide-universities-title" className="mt-3 type-section-title">
              Universities to study in <span className="text-primary-button">{country}</span>
            </h2>
            <p className="type-section-copy mt-3 text-[#455e70]">
              Choose a university to explore its programmes, admission information and campus details.
            </p>
          </header>
          {selected ? (
            <div className="mt-5 grid items-start gap-5 md:grid-cols-[minmax(0,4fr)_minmax(0,5fr)] md:gap-9">
              <label className="block min-w-0 text-sm font-semibold text-[#294653] md:hidden">
                Choose a university
                <select
                  className="mt-2 block min-h-12 w-full rounded-lg border border-[#91b8b1] bg-white px-3 text-base text-[#102941]"
                  value={selected._id}
                  onChange={(event) => setSelectedId(event.target.value)}
                  aria-controls="guide-university-details"
                >
                  {universityOptions.map((item) => (
                    <option key={item._id} value={item._id}>{item.universitySortName}</option>
                  ))}
                </select>
              </label>
              <div
                className="hidden max-h-96 overflow-y-auto [scrollbar-width:thin] md:block"
                role="tablist"
                aria-label="Universities"
                aria-orientation="vertical"
              >
                {universityOptions.map((university, index) => (
                  <button
                    key={university._id}
                    id={`guide-university-${index}`}
                    type="button"
                    className="flex w-full cursor-pointer items-center gap-4 border-b border-[#c4d9d4] px-3 py-3 text-left font-bold text-[#102941] hover:bg-[#e4f0ec] focus-visible:-outline-offset-4 aria-selected:bg-[#dbece6] aria-selected:shadow-[inset_3px_0_#007479]"
                    role="tab"
                    aria-selected={selected._id === university._id}
                    aria-controls="guide-university-details"
                    tabIndex={selected._id === university._id ? 0 : -1}
                    onClick={() => setSelectedId(university._id)}
                    onKeyDown={(event) => {
                      if (
                        !["ArrowDown", "ArrowUp", "Home", "End"].includes(
                          event.key,
                        )
                      )
                        return;
                      event.preventDefault();
                      const next =
                        event.key === "Home"
                          ? 0
                          : event.key === "End"
                            ? universityOptions.length - 1
                            : (index +
                                (event.key === "ArrowDown" ? 1 : -1) +
                                universityOptions.length) %
                              universityOptions.length;
                      setSelectedId(universityOptions[next]._id);
                      document
                        .getElementById(`guide-university-${next}`)
                        ?.focus();
                    }}
                  >
                    <UniversityThumbnail image={university.image} />
                    <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">{university.universitySortName}</span>
                    <MdArrowForward aria-hidden className="shrink-0 text-icon-accent" />
                  </button>
                ))}
              </div>
              <article
                className="overflow-hidden rounded-2xl border border-[#c8dcd6] bg-white"
                id="guide-university-details"
                role="tabpanel"
                aria-labelledby="guide-university-name"
                tabIndex={0}
              >
                <header className="relative isolate flex flex-col justify-end gap-2 bg-[#103541] p-6 text-white sm:p-8">
                  {selected.image && failedUniversityImage !== selected.image && (
                    <>
                      <Image
                        key={selected.image}
                        src={selected.image}
                        alt=""
                        fill
                        unoptimized={selected.image.startsWith("http")}
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="-z-20 object-cover"
                        onError={() => setFailedUniversityImage(selected.image!)}
                      />
                      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#071f31] via-[#071f31]/65 to-[#071f31]/20" />
                      <div aria-hidden className="h-14 sm:h-20" />
                    </>
                  )}
                  <span className="flex items-center gap-2 text-sm font-semibold text-primary-button"><FiMapPin className="text-icon-accent" aria-hidden />{country}</span>
                  <h3 id="guide-university-name" className="text-2xl font-bold leading-tight tracking-tight [overflow-wrap:anywhere] sm:text-3xl">{selected.universitySortName}</h3>
                </header>
                <div className="p-6 sm:p-8">
                  {selectedFacts.length > 0 && (
                    <dl className="mb-5 flex flex-wrap gap-x-8 gap-y-3 border-b border-[#d6e6df] pb-4">
                      {selectedFacts.map(([label, value]) => (
                        <div key={label} className="min-w-0">
                          <dt className="text-sm text-[#49626b]">{label}</dt>
                          <dd className="font-bold text-[#102941] [overflow-wrap:anywhere]">{value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  <p className="leading-relaxed text-[#455e70]">
                    Explore programmes, application information and study opportunities at {selected.universitySortName}.
                  </p>
                  {selected.detailHref ? (
                    <Link className={universityActionClass} href={selected.detailHref}>
                      Check University Details <MdArrowForward aria-hidden className="shrink-0 text-icon-accent" />
                    </Link>
                  ) : (
                    <ModalTrigger variant="custom" className={universityActionClass} aria-label={`Enquire About ${selected.universitySortName}`}>
                      Enquire About {selected.universitySortName} <MdArrowForward aria-hidden className="shrink-0 text-icon-accent" />
                    </ModalTrigger>
                  )}
                </div>
              </article>
            </div>
          ) : loading ? (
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
        </div>
      </section>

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
        <GuideCosts id={sectionId("cost")} data={data} country={country} />}

      <ScholarshipSection
        id={sectionId("scholarships")}
        context={country}
        sources={scholarshipNames.map(title => ({ title }))}
        requirements={[
          "Review the eligibility criteria for your nationality and study level.",
          "Check the funding offered and documents required by the provider.",
          "Confirm the current application dates before applying.",
        ]}
        intro={
          <div className="mt-4 max-w-prose space-y-3 leading-relaxed text-[#455e70]">
            <p>Explore funding options for your studies. Eligibility, award amounts and application windows depend on the scholarship, institution and programme.</p>
            <p>Our counsellors can help you check which options fit your profile and prepare the required documents.</p>
            <ModalTrigger variant="custom" className={universityActionClass} aria-label={`Explore Scholarships in ${country}`}>
              Explore Scholarships in {country} <MdArrowForward aria-hidden className="shrink-0 rounded-full bg-white p-0.5 text-icon-accent" />
            </ModalTrigger>
          </div>
        }
      />

      {!!data.intake?.length && <GuideIntakes data={data} country={country} />}

      <AdmissionSection
        id={sectionId("admission")}
        context={`Study in ${country}`}
        title="Step-by-step admission process"
        intro="Build your application plan, from researching courses to preparing for your arrival. Check the requirements and deadlines for your chosen university."
        steps={admissionSteps}
      />

      <section id={sectionId("documents")} aria-labelledby="guide-documents-title" className="scroll-mt-36 bg-[#f3f8f7] py-8 text-[#102941] md:py-10">
        <ContainerWrapper>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <header className="max-w-3xl">
              <h2 id="guide-documents-title" className="type-section-title">
                Application documents for <span className="text-primary-button">{country}</span>
              </h2>
              <p className="type-section-copy mt-3 text-[#455e70]">
                Indian students can use this checklist to prepare a university application. Confirm the documents your chosen programme requires.
              </p>
            </header>
            <ModalTrigger variant="custom" className={universityActionClass} aria-label={`Contact ${country} Admission Experts`}>
              Contact {country} Admission Experts <MdArrowForward aria-hidden className="shrink-0" />
            </ModalTrigger>
          </div>
          <div className="mt-8 grid items-stretch gap-4 md:grid-cols-3">
            {applicationDocumentGroups.map(({ title, documents }, index) => (
              <article key={title} className="flex h-full flex-col rounded-3xl bg-white p-5 ring-1 ring-[#d5ebe6] sm:p-6">
                <p className="text-sm font-bold tracking-[0.14em] text-primary-button">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 text-[1.3125rem] font-bold leading-snug text-[#102941]">{title}</h3>
                <ul className="mt-3">
                  {documents.map(document => (
                    <li key={document} className="flex items-start gap-3 border-b border-dashed border-[#d5ebe6] py-2.5 text-base leading-relaxed text-[#455e70] last:border-b-0">
                      <FiFileText aria-hidden className="mt-1 shrink-0 text-primary-button" />
                      {document}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </ContainerWrapper>
      </section>

      {!!data.visa?.data?.length && <GuideVisa data={data} country={country} />}
      <GuideDestinations slug={slug} country={country} />

      {!!data.places?.data?.length && (
        <Places id={sectionId("cities")} title={data.places.title} cities={data.places.data} />
      )}

      <GuideStudentLife country={country} />

      <GuideOpportunities country={country} />

      {!!data.post?.length && (
        <section id={sectionId("career")} aria-labelledby="guide-career-title" className="scroll-mt-36 bg-[#f6fbfa] py-8 text-[#102941] md:py-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <header className="max-w-3xl">
              <p className="flex items-center gap-3 type-eyebrow text-primary-button">
                <span aria-hidden className="h-px w-8 bg-current" />
                After graduation
              </p>
              <h2 id="guide-career-title" className="mt-3 type-section-title">
                Career opportunities in <span className="text-primary-button">{country}</span>
              </h2>
              <p className="type-section-copy mt-3 text-[#455e70]">
                Explore the career fields below as you plan your next step. Earnings vary by experience, qualifications, employer and location.
              </p>
            </header>
            <div className="mt-8 overflow-hidden rounded-[1.5rem] bg-white ring-1 ring-[#d5ebe6]">
              <table className="w-full text-left">
                <caption className="sr-only">Fields and indicative average annual salaries in {country} (INR)</caption>
                <thead>
                  <tr className="text-sm font-semibold text-[#5d7680]">
                    <th scope="col" className="px-5 py-3 font-semibold sm:px-6">Field</th>
                    <th scope="col" className="px-5 py-3 text-right font-semibold sm:px-6">Average annual salary (INR)</th>
                  </tr>
                </thead>
                <tbody>
                  {data.post.map(({ Field, Salary }) => (
                    <tr key={Field} className="border-t border-[#e4f1ee]">
                      <th scope="row" className="px-5 py-4 font-bold text-[#102941] sm:px-6">{Field}</th>
                      <td className="px-5 py-4 text-right font-semibold tabular-nums text-[#455e70] sm:px-6">{String(Salary ?? "")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {!!data.recruiter?.length && (
        <RecruitersSection id={sectionId("recruiters")} country={country} recruiters={data.recruiter} />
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
