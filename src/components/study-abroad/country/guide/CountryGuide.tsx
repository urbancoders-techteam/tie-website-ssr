"use client";

import { useKeepActiveTabVisible } from "@/hooks/useKeepActiveTabVisible";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MdArrowForward,
} from "react-icons/md";
import { CountryDataTable } from "@/components/study-abroad/new-changes/countries/components/countrySectionUi";
import { FiMapPin, FiCreditCard, FiFileText } from "react-icons/fi";
import ScholarshipSection from "@/components/study-abroad/ScholarshipSection";
import CourseSection from "@/components/study-abroad/CourseSection";
import UniversityDirectory, { UniversityThumbnail } from "@/components/university/UniversityDirectory";
import ContainerWrapper from "@/components/ContainerWrapper";
import ModalTrigger from "@/components/ModalTrigger";
import StudyAbroadOverview from "@/components/study-abroad/StudyAbroadOverview";
import TwoColumnContent from "@/components/TwoColumnContent";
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
  GuideRelatedBlogs,
  GuideFaqs,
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
import ScholarshipEnquiry from "./ScholarshipEnquiry";
import styles from "./CountryGuide.module.css";

const universityActionClass = "mt-5 inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-full bg-[#006e73] px-5 py-2.5 text-left font-semibold text-white hover:bg-[#07565c] [overflow-wrap:anywhere]";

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
  const nav = useRef<HTMLElement>(null);
  const [active, setActive] = useState("overview");
  useKeepActiveTabVisible(nav, active);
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
  const studyFacts = [
    [
      "Popular Study Areas",
      data.popular
        ?.slice(0, 3)
        .map((item) => item.title)
        .join(", "),
    ],
    ["Student Cities", data.places?.data?.map((item) => item.city).join(", ")],
    [
      "Intakes",
      data.intake
        ?.find((item) => item.title.toLowerCase() === "intake")
        ?.listitem.join(" · "),
    ],
    [
      "Application Windows",
      data.intake
        ?.find((item) => item.title.toLowerCase().includes("applications"))
        ?.listitem.join(" · "),
    ],
  ]
    .filter((row): row is [string, string] => Boolean(row[1]))
    .map(([parameter, details]) => ({ parameter, details }));
  const tabs = useMemo(
    () => [
      ["overview", "Overview"],
      ["glance", "Glance"],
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
    ],
    [data],
  );
  const sectionId = (id: string) => `study-guide-${id}`;

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let next = tabs[0][0];
      for (const [id] of tabs) {
        const section = document.getElementById(`study-guide-${id}`);
        if (
          section &&
          section.getBoundingClientRect().top <=
            offset + (nav.current?.offsetHeight ?? 0) + 50
        )
          next = id;
      }
      setActive(next);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [offset, tabs]);

  function section(id: string, children: ReactNode, dark = false) {
    return (
      <section
        id={sectionId(id)}
        className={`${styles.section} ${dark ? styles.dark : ""} ${styles[`${id}Section`] ?? ""}`}
      >
        <ContainerWrapper>{children}</ContainerWrapper>
      </section>
    );
  }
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
      style={{ ["--guide-scroll-offset" as string]: `${offset + 56}px` }}
    >
      <TwoColumnContent
        heading={data.info?.title ?? `Study in ${country}`}
        headingAs="h1"
        imageUrl={data.info?.image ?? ""}
        bgColor={false}
        reverse
        description={
          <>
            <p>{data.info?.content}</p>
            <div className="mt-6">
              <ModalTrigger className="text-white" />
            </div>
          </>
        }
      />
      <div className={styles.navWrap} style={{ top: offset }}>
        <div className={styles.navContainer}>
          <nav
            ref={nav}
            className={styles.nav}
            aria-label={`${country} study guide sections`}
          >
            {tabs.map(([id, label]) => (
              <a
                key={id}
                href={`#${sectionId(id)}`}
                aria-current={active === id ? "location" : undefined}
                onClick={(event) => {
                  const target = document.getElementById(sectionId(id));
                  if (!target) return;
                  event.preventDefault();
                  window.history.replaceState(null, "", `#${sectionId(id)}`);
                  window.scrollTo({
                    top:
                      target.getBoundingClientRect().top +
                      window.scrollY -
                      offset -
                      (nav.current?.offsetHeight ?? 0) -
                      8,
                    behavior: window.matchMedia(
                      "(prefers-reduced-motion: reduce)",
                    ).matches
                      ? "auto"
                      : "smooth",
                  });
                  setActive(id);
                }}
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </div>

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

      <section
        id={sectionId("glance")}
        aria-labelledby="country-glance-title"
        className="bg-[#f3f8f7] py-8 text-[#102941] md:py-12"
      >
        <ContainerWrapper>
          <header className="grid items-end gap-6 rounded-2xl bg-[#113744] p-6 text-white sm:p-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-12">
            <div>
              <h2 id="country-glance-title" className="text-3xl font-bold leading-tight tracking-tight md:text-4xl">
                {country} <span className="text-[#a9e7d9]">at a glance</span>
              </h2>
              <p className="mt-3 max-w-prose text-base leading-relaxed text-[#deecee]">
                Get familiar with your destination, explore popular study areas
                and plan around the available intakes. Programme availability and
                application dates vary by institution.
              </p>
            </div>
            {basics && (
              <dl className="grid gap-4 border-t border-white/25 pt-5 min-[420px]:grid-cols-2 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
                <div>
                  <dt className="flex items-center gap-2 text-sm font-semibold text-[#a9e7d9]">
                    <FiMapPin aria-hidden /> {basics.capitalLabel ?? "Capital"}
                  </dt>
                  <dd className="mt-1 text-xl font-bold leading-snug">{basics.capital}</dd>
                </div>
                <div>
                  <dt className="flex items-center gap-2 text-sm font-semibold text-[#a9e7d9]">
                    <FiCreditCard aria-hidden /> Currency
                  </dt>
                  <dd className="mt-1 text-xl font-bold leading-snug">{basics.currency}</dd>
                </div>
              </dl>
            )}
          </header>
          <CountryDataTable rows={studyFacts} />
        </ContainerWrapper>
      </section>

      <section id={sectionId("why-study")} aria-labelledby="why-study-title" className="bg-white py-10 md:py-14">
        <ContainerWrapper>
          <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-14">
            <header>
              <h2 id="why-study-title" className="text-3xl font-bold leading-tight tracking-tight text-[#102941] md:text-4xl">
                Why study in <span className="text-[#007579]">{country}?</span>
              </h2>
              <p className="mt-3 max-w-prose leading-relaxed text-[#455e70]">
                Find a study experience that fits your goals. Explore what {country} offers and discuss your options with our counsellors.
              </p>
              <ModalTrigger
                variant="custom"
                aria-label={`Enquire about studying in ${country}`}
                className="mt-3 inline-flex min-h-11 items-center gap-2 font-bold text-[#006e73] underline decoration-[#8acdc5] underline-offset-4 hover:decoration-current"
              >
                Enquire Now <MdArrowForward aria-hidden />
              </ModalTrigger>
            </header>
            {reasons.length > 0 && (
              <ul className="grid gap-x-8 sm:grid-cols-2">
                {reasons.map((title) => (
                  <li key={title} className="border-t border-[#b9d7cf] py-4 sm:py-5">
                    <h3 className="text-lg font-bold leading-snug text-[#102941]">{title}</h3>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#455e70]">{reasonDescription(title, country)}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <ScholarshipEnquiry country={country} slug={slug} />
        </ContainerWrapper>
      </section>

      <UniversityDirectory
        id={sectionId("universities")}
        title={<>Universities to study in <span className="text-[#007479]">{country}</span></>}
        description="Choose a university to explore its programmes, admission information and campus details."
      >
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
                    <MdArrowForward aria-hidden className="shrink-0 text-[#007479]" />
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
                  <span className="flex items-center gap-2 text-sm font-semibold text-[#bcf0e5]"><FiMapPin aria-hidden />{country}</span>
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
                      Check University Details <MdArrowForward aria-hidden />
                    </Link>
                  ) : (
                    <ModalTrigger variant="custom" className={universityActionClass} aria-label={`Enquire About ${selected.universitySortName}`}>
                      Enquire About {selected.universitySortName} <MdArrowForward aria-hidden className="shrink-0" />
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
      </UniversityDirectory>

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
              className="mt-6 self-start rounded-full bg-[#bceee3] px-5 py-3 font-bold text-[#123a41] hover:bg-white">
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
              Explore Scholarships in {country} <MdArrowForward aria-hidden />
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

      <section id={sectionId("documents")} aria-labelledby="guide-documents-title" className="bg-white py-10 text-[#102941] md:py-14">
        <ContainerWrapper>
          <header className="max-w-3xl">
            <h2 id="guide-documents-title" className="text-3xl font-bold tracking-tight md:text-4xl">
              Application documents for <span className="text-[#007479]">{country}</span>
            </h2>
            <p className="mt-3 leading-relaxed text-[#455e70]">
              Indian students can use this checklist to prepare a university application. Confirm the documents your chosen programme requires.
            </p>
          </header>
          <div className="mt-7 grid gap-6 border-y border-[#ccdfd9] py-6 md:grid-cols-[1fr_1fr_1.3fr] md:gap-0">
            {applicationDocumentGroups.map(({ title, documents }) => (
              <div key={title} className="min-w-0 md:border-l md:border-[#ccdfd9] md:px-6 md:first:border-0 md:first:pl-0">
                <h3 className="text-lg font-bold text-[#106664]">{title}</h3>
                <ul className="mt-3 grid gap-3">
                  {documents.map(document => (
                    <li key={document} className="flex items-start gap-3 leading-relaxed text-[#354f60]">
                      <FiFileText aria-hidden className="mt-1 shrink-0 text-[#49827b]" />
                      {document}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <ModalTrigger variant="custom" className={universityActionClass} aria-label={`Contact ${country} Admission Experts`}>
            Contact {country} Admission Experts <MdArrowForward aria-hidden className="shrink-0" />
          </ModalTrigger>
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
        <UniversityDirectory
          id={sectionId("career")}
          title={<>Career Opportunities in <span className="text-[#00767a]">{country}</span></>}
          description="Explore the career fields below as you plan your next step. Earnings vary by experience, qualifications, employer and location."
        >
          <CountryDataTable
            caption={`Fields and indicative average annual salaries in ${country} (INR)`}
            headers={["Field", "Average annual salary (INR)"]}
            rows={data.post.map(({ Field, Salary }) => ({ parameter: Field, details: String(Salary ?? "") }))}
            className="[&_tbody_td:last-child]:tabular-nums"
          />
        </UniversityDirectory>
      )}

      {!!data.recruiter?.length &&
        section(
          "recruiters",
          <>
            <h2>
              Popular <span>Recruiters</span>
            </h2>
            <div className={styles.recruiters}>
              {data.recruiter.map((item, index) => (
                <article
                  className={styles.card}
                  key={`${item.title[0]}-${index}`}
                >
                  {item.Image && (
                    <Image
                      src={item.Image}
                      alt={item.title[0]}
                      width={180}
                      height={100}
                    />
                  )}
                  <h3>{item.title[0]}</h3>
                </article>
              ))}
            </div>
          </>,
        )}

      {section("pathways", <GuidePathways country={country} />)}

      {section("testimonials", <GuideTestimonials />)}

      {section(
        "why-us",
        <div className={styles.whyUsLayout}>
          <div>
            <h2>
              How <span>Taksheela</span> Can Help You Study in {country}
            </h2>
            <p>
              Our counsellors help you explore study options and plan your
              application journey, from choosing a programme to preparing for
              your next steps abroad.
            </p>
            {cta("Talk to Our Counsellors")}
          </div>
          <div className={styles.whyUsCards}>
            {[
              [
                "Counselling Sessions",
                "Discuss your academic background, budget and goals with our counsellors.",
              ],
              [
                "Admissions & Course Selection",
                "Explore universities and programmes that align with your interests and qualifications.",
              ],
              [
                "SOP & Documentation Review",
                "Get guidance on preparing your statement of purpose and supporting documents.",
              ],
              [
                "Scholarship Support",
                "Explore funding opportunities and check their application requirements.",
              ],
              [
                "Visa Application Support",
                "Prepare for your visa application with guidance on the applicable process and documents.",
              ],
              [
                "Pre- and Post-Admission Support",
                "Plan your next steps after receiving an offer, including travel and accommodation considerations.",
              ],
            ].map(([title, text]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>,
        true,
      )}

      {section("blogs", <GuideRelatedBlogs country={country} />)}

      {!!data.faq?.length && section("faqs", <GuideFaqs items={data.faq} />)}
      <LetsStart />
    </div>
  );
}
