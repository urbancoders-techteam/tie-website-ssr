"use client";

import { useKeepActiveTabVisible } from "@/hooks/useKeepActiveTabVisible";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MdArrowForward,
  MdCheckCircleOutline,
  MdDescription,
  MdSchool,
  MdSearch,
  MdAssignment,
  MdSend,
  MdFlightTakeoff,
  MdVerified,
  MdSchedule,
  MdPayments,
} from "react-icons/md";
import ContainerWrapper from "@/components/ContainerWrapper";
import ModalTrigger from "@/components/ModalTrigger";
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
  applicationDocuments,
  countryBasics,
  reasonDescription,
  type CountryGuideData,
  type GuideUniversity,
} from "./types";
import { realStudentsJourneysContent } from "@/constants/study_abroad/realStudentsJourneys";
import GuideCarousel from "./GuideCarousel";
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
  const [expanded, setExpanded] = useState(false);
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
  const [failedUniversityImage, setFailedUniversityImage] = useState<
    string | null
  >(null);
  const offset = useStickyChromeOffset();
  const nav = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const [formTop, setFormTop] = useState(offset + 80);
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
  const facts = [
    ...(basics
      ? [
          [basics.capitalLabel ?? "Capital", basics.capital],
          ["Currency", basics.currency],
        ]
      : []),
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
  ].filter((row): row is [string, string] => Boolean(row[1]));
  const tabs = useMemo(
    () => [
      ["overview", "Overview"],
      ["glance", "Glance"],
      ["why-study", "Why Study"],
      ["universities", "Universities"],
      ["admission", "Admission Process"],
      ["documents", "Documents"],
      ...(data.popular?.length ? [["courses", "Top Courses"]] : []),
      ["scholarships", "Scholarships"],
      ["testimonials", "Testimonials"],
      ...(data.intake?.length ? [["intakes", "Intakes"]] : []),
      ["destinations", "Destinations"],
      ...(data.cost?.length ? [["cost", "Study & Living Costs"]] : []),
      ...(data.visa?.data?.length ? [["visa", "Student Visa"]] : []),
      ["opportunities", "Opportunities"],
      ...(data.post?.length ? [["career", "Career"]] : []),
      ["pathways", "PR Pathways"],
      ["student-life", "Student Life"],
      ["why-us", "Why Choose Us"],
      ["blogs", "Blogs"],
      ...(data.places?.data?.length ? [["cities", "Student Cities"]] : []),
      ...(data.recruiter?.length ? [["recruiters", "Recruiters"]] : []),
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

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const update = () =>
      setFormTop(
        Math.min(
          offset + (nav.current?.offsetHeight ?? 0) + 16,
          window.innerHeight - form.offsetHeight - 16,
        ),
      );
    const observer = new ResizeObserver(update);
    observer.observe(form);
    window.addEventListener("resize", update);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [offset]);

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

      {section(
        "overview",
        <>
          <h2>Overview</h2>
          <p>{data.info?.content}</p>
          <div id="study-guide-overview-more" hidden={!expanded}>
            <p>
              Explore study options in {country}, from choosing a course and
              university to preparing your application. Compare locations,
              programme requirements and costs before making your shortlist.
            </p>
            <p>
              Use this guide to explore{" "}
              {data.popular
                ?.slice(0, 3)
                .map((item) => item.title)
                .join(", ") || "popular study areas"}
              , plan your documents and find guidance on scholarships and
              student life.
            </p>
          </div>
          <button
            className={styles.cta}
            type="button"
            aria-expanded={expanded}
            aria-controls="study-guide-overview-more"
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? "Show Less" : "Show More"}
            <MdArrowForward />
          </button>
        </>,
      )}

      {section(
        "glance",
        <div className={styles.split}>
          <div>
            <h2>
              Key Highlights for Study in <span>{country} at a Glance</span>
            </h2>
            <p>
              Get familiar with your destination, explore popular study areas
              and plan around the available intakes. Programme availability and
              application dates vary by institution.
            </p>
          </div>
          <div className={styles.facts}>
            {facts.map(([label, value]) => (
              <article key={label}>
                <h3>{label}</h3>
                <p>{value}</p>
              </article>
            ))}
          </div>
        </div>,
        true,
      )}

      {section(
        "why-study",
        <>
          <h2>
            Why Study in <span>{country}?</span>
          </h2>
          <p>
            Find a study experience that fits your goals. Explore what {country}{" "}
            offers and discuss your options with our counsellors.
          </p>
          <div className={`${styles.split} ${styles.why}`}>
            <div className={styles.reasons}>
              {reasons.map((title, index) => (
                <article
                  key={title}
                  style={{ top: offset + 80 + index * 12, zIndex: index + 1 }}
                >
                  <h3>{title}</h3>
                  <p>{reasonDescription(title, country)}</p>
                  {cta("Enquire Now")}
                </article>
              ))}
            </div>
            <div
              ref={formRef}
              className={styles.stickyForm}
              style={{ top: formTop }}
            >
              <ScholarshipEnquiry country={country} slug={slug} />
            </div>
          </div>
        </>,
      )}

      {section(
        "universities",
        <>
          <h2>
            Universities to Study in <span>{country}</span>
          </h2>
          <p>
            Choose a university to explore its programmes, admission information
            and campus details.
          </p>
          {selected ? (
            <div className={styles.universities}>
              <div
                className={styles.universityList}
                role="tablist"
                aria-label="Universities"
                aria-orientation="vertical"
              >
                {universityOptions.map((university, index) => (
                  <button
                    key={university._id}
                    id={`guide-university-${index}`}
                    type="button"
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
                    <span className={styles.universityBadge} aria-hidden>
                      {university.universitySortName
                        .split(/\s+/)
                        .filter(
                          (word) => !["of", "the"].includes(word.toLowerCase()),
                        )
                        .map((word) => word[0])
                        .join("")
                        .slice(0, 4)}
                    </span>
                    <span>{university.universitySortName}</span>
                    <MdArrowForward aria-hidden />
                  </button>
                ))}
              </div>
              <article
                className={styles.universityDetail}
                id="guide-university-details"
                role="tabpanel"
                aria-labelledby={`guide-university-${universityOptions.indexOf(selected)}`}
                tabIndex={0}
              >
                {selected.image && failedUniversityImage !== selected._id ? (
                  <Image
                    key={selected._id}
                    src={selected.image}
                    width={900}
                    height={480}
                    sizes="(max-width: 1023px) 100vw, 55vw"
                    className={styles.universityImage}
                    alt={selected.universitySortName}
                    onError={() => setFailedUniversityImage(selected._id)}
                  />
                ) : (
                  <div className={styles.universityImagePlaceholder}>
                    <MdSchool aria-hidden />
                    <span>{selected.universitySortName}</span>
                  </div>
                )}
                <dl className={styles.universityFacts}>
                  {[
                    ["Founded", selected.founded],
                    ["City", selected.city],
                    ["Fees", selected.fees],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value || "—"}</dd>
                    </div>
                  ))}
                </dl>
                <h3>{selected.universitySortName}</h3>
                <p>
                  Explore programmes, application information and study
                  opportunities at {selected.universitySortName}.
                </p>
                {selected.detailHref ? (
                  <Link className={styles.cta} href={selected.detailHref}>
                    Check University Details
                    <MdArrowForward />
                  </Link>
                ) : (
                  cta(`Enquire About ${selected.universitySortName}`)
                )}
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
        </>,
      )}

      <section
        id={sectionId("admission")}
        className={`${styles.section} ${styles.dark} ${styles.admission}`}
      >
        <Image
          src={realStudentsJourneysContent.gallery[2].src}
          alt=""
          fill
          sizes="100vw"
          className={styles.admissionImage}
        />
        <ContainerWrapper className="relative z-10">
          <h2>
            Study in {country}: Step-by-Step <span>Admission Process</span>
          </h2>
          <p>
            Build your application plan, from researching courses to preparing
            for your arrival. Check the requirements and deadlines for your
            chosen university.
          </p>
          <GuideCarousel label="admission steps" controlsTop>
            {admissionSteps.map((step, index) => {
              const StepIcon = [
                MdSearch,
                MdAssignment,
                MdDescription,
                MdSend,
                MdVerified,
                MdFlightTakeoff,
              ][index];
              return (
                <article className={styles.step} key={step.title}>
                  <div className={styles.stepMarker} aria-hidden />
                  <span className={styles.stepNumber}>Step {index + 1}</span>
                  <div className={styles.stepBody}>
                    <StepIcon className={styles.icon} aria-hidden />
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </GuideCarousel>
          <div className={styles.center}>
            {cta("Start Your Admission Process")}
          </div>
        </ContainerWrapper>
      </section>

      {section(
        "documents",
        <div className={styles.split}>
          <div>
            <h2>
              Documents Required to{" "}
              <span>Study in {country} for Indian Students</span>
            </h2>
            <p>
              University admission documents commonly include a valid passport,
              academic transcripts, English-language evidence where required, a
              Statement of Purpose (SOP), CV/resume, references or Letters of
              Recommendation (LORs), and a portfolio for relevant courses.
              Requirements vary by university and programme. Check the key
              prerequisites.
            </p>
            {cta(`Contact ${country} Admission Experts`)}
          </div>
          <div className={styles.documents}>
            {applicationDocuments.map((document) => (
              <article key={document}>{document}</article>
            ))}
          </div>
        </div>,
      )}

      {!!data.popular?.length &&
        section(
          "courses",
          <>
            <h2>
              Top Courses to <span>Study in {country}</span>
            </h2>
            <p>
              Explore popular study areas and the specialisations available.
              Course duration and tuition depend on your selected university and
              programme.
            </p>
            <GuideCarousel label="courses" controlsTop textControls>
              {data.popular.map((course) => (
                <article className={styles.course} key={course.title}>
                  <MdSchool className={styles.icon} />
                  <h3>{course.title}</h3>
                  <ul className={styles.courseSubjects}>
                    {course.items.map((item, index) => (
                      <li key={`${index}-${item}`}>{item}</li>
                    ))}
                  </ul>
                  <div className={styles.courseFacts}>
                    <div>
                      <span>
                        <MdSchedule aria-hidden />
                        Duration
                      </span>
                      <strong>By programme</strong>
                    </div>
                    <div>
                      <span>
                        <MdPayments aria-hidden />
                        Fee / Year
                      </span>
                      <strong>By university</strong>
                    </div>
                  </div>
                  {cta("View Course Options")}
                </article>
              ))}
            </GuideCarousel>
            <div className={styles.center}>
              {cta("Check In-Demand Courses")}
            </div>
          </>,
        )}

      {section(
        "scholarships",
        <div className={styles.split}>
          <div>
            <h2>
              Scholarships in <span>{country}</span>
            </h2>
            <p>
              Explore funding options for your studies. Eligibility, award
              amounts and application windows depend on the scholarship,
              institution and programme.
            </p>
            <p>
              Our counsellors can help you check which options fit your profile
              and prepare the required documents.
            </p>
            <ModalTrigger
              variant="custom"
              aria-label={`Explore Scholarships in ${country}`}
              className={styles.cta}
            >
              Explore Scholarships in {country}
              <MdArrowForward aria-hidden />
            </ModalTrigger>
          </div>
          <div className={styles.scholarships}>
            <GuideCarousel label="scholarships" two>
              {scholarshipNames.map((name) => (
                <article className={styles.scholarship} key={name} tabIndex={0}>
                  <MdSchool
                    className={styles.scholarshipHoverIcon}
                    aria-hidden
                  />
                  <h3>{name}</h3>
                  <ul>
                    <li>
                      <MdCheckCircleOutline aria-hidden />
                      Review the eligibility criteria for your nationality and
                      study level.
                    </li>
                    <li>
                      <MdCheckCircleOutline aria-hidden />
                      Check the funding offered and documents required by the
                      provider.
                    </li>
                    <li>
                      <MdCheckCircleOutline aria-hidden />
                      Confirm the current application dates before applying.
                    </li>
                  </ul>
                </article>
              ))}
            </GuideCarousel>
          </div>
        </div>,
        true,
      )}

      {section("testimonials", <GuideTestimonials />)}
      {!!data.intake?.length &&
        section(
          "intakes",
          <GuideIntakes data={data} country={country} />,
          true,
        )}
      {section(
        "destinations",
        <GuideDestinations slug={slug} country={country} />,
      )}
      {!!data.cost?.length &&
        section("cost", <GuideCosts data={data} country={country} />, true)}
      {!!data.visa?.data?.length &&
        section("visa", <GuideVisa data={data} country={country} />)}
      {section("opportunities", <GuideOpportunities country={country} />)}
      {!!data.post?.length &&
        section(
          "career",
          <>
            <h2>
              Career Opportunities in <span>{country}</span>
            </h2>
            <p>
              Explore the career fields below as you plan your next step.
              Earnings vary by experience, qualifications, employer and
              location.
            </p>
            <div className={styles.tableWrap}>
              <table>
                <caption className="sr-only">
                  Fields and indicative average annual salaries (INR)
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Field</th>
                    <th scope="col">Average Annual Salary (INR)</th>
                  </tr>
                </thead>
                <tbody>
                  {data.post.map((item) => (
                    <tr key={item.Field}>
                      <td>{item.Field}</td>
                      <td>{item.Salary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>,
          true,
        )}
      {section("pathways", <GuidePathways country={country} />)}
      {section("student-life", <GuideStudentLife country={country} />)}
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
      {!!data.places?.data?.length && (
        <section id={sectionId("cities")} className={styles.destinationSection}>
          <Places data={{ title: data.places.title, data: data.places.data }} />
        </section>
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
      {!!data.faq?.length && section("faqs", <GuideFaqs items={data.faq} />)}
      <LetsStart />
    </div>
  );
}
