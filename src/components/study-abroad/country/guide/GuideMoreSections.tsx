"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import {
  MdArrowBack,
  MdArrowForward,
  MdFormatQuote,
  MdDescription,
} from "react-icons/md";
import ModalTrigger from "@/components/ModalTrigger";
import { mapJsonData } from "@/constants/map";
import { baseUrl } from "@/utils/config";
import {
  normalizeWebTestimonial,
  initialFromName,
  type TestimonialViewModel,
  type TestimonialWebRaw,
} from "@/utils/testimonialWeb";
import { realStudentsJourneysContent } from "@/constants/study_abroad/realStudentsJourneys";
import type { CountryGuideData } from "./types";
import GuideCarousel from "./GuideCarousel";
import styles from "./CountryGuide.module.css";
import { fetchBlogsWebPaginated } from "@/lib/blog/fetch";
import { blogHref, mapApiBlogToPost, excerptFrom } from "@/lib/blog/map";
import type { BlogPostHome } from "@/components/home/BlogsCarousel";

const DestinationMap = dynamic(() => import("./DestinationMap"), {
  ssr: false,
  loading: () => <p role="status">Loading destinations map…</p>,
});

export function GuideTestimonials() {
  const [reviews, setReviews] = useState<TestimonialViewModel[]>([]);
  const [status, setStatus] = useState("Loading student testimonials…");
  useEffect(() => {
    const controller = new AbortController();
    fetch(`${baseUrl}testimonial/web`, {
      method: "POST",
      signal: controller.signal,
    })
      .then(async (response) => {
        if (!response.ok) throw new Error("Unable to load reviews");
        const result = await response.json();
        if (!result.success || !Array.isArray(result.data))
          throw new Error("No reviews");
        setReviews(
          result.data
            .map((item: TestimonialWebRaw) => normalizeWebTestimonial(item))
            .filter((item: TestimonialViewModel) => item.paragraph.trim()),
        );
        setStatus("Student testimonials will be available soon.");
      })
      .catch(() => {
        if (!controller.signal.aborted)
          setStatus(
            "Student testimonials are currently unavailable. Please try again later.",
          );
      });
    return () => controller.abort();
  }, []);
  return (
    <>
      <h2>
        Students Say <span>About Us</span>
      </h2>
      <p>
        Hear from students who have shared their experiences with Taksheela,
        from choosing a course to preparing for their next chapter abroad.
      </p>
      {reviews.length ? (
        <div className={styles.testimonials}>
          <GuideCarousel label="student testimonials" controlsTop>
            {reviews.map((review) => (
              <article key={review.id} className={styles.review}>
                <blockquote>
                  <MdFormatQuote aria-hidden />
                  <p>{review.paragraph}</p>
                  <MdFormatQuote aria-hidden />
                </blockquote>
                <footer>
                  <span className={styles.avatar}>
                    {initialFromName(review.studentName)}
                  </span>
                  <div>
                    <strong>{review.studentName}</strong>
                    {review.university && <small>{review.university}</small>}
                  </div>
                </footer>
              </article>
            ))}
          </GuideCarousel>
        </div>
      ) : (
        <p role="status">{status}</p>
      )}
    </>
  );
}

export function GuideIntakes({
  data,
  country,
}: {
  data: CountryGuideData;
  country: string;
}) {
  const [active, setActive] = useState(0);
  const intakes =
    data.intake?.find((item) => item.title.toLowerCase() === "intake")
      ?.listitem ?? [];
  const duration =
    data.intake?.find((item) => item.title.toLowerCase() === "duration")
      ?.listitem ?? [];
  const applications =
    data.intake?.find((item) =>
      item.title.toLowerCase().includes("applications"),
    )?.listitem ?? [];
  const photos = data.places?.data ?? [];
  return (
    <>
      <h2>
        Intakes in <span>{country}</span>
      </h2>
      <p>
        Plan your studies around the available academic intakes. Explore the
        study periods and application windows below, then confirm deadlines for
        your chosen programme.
      </p>
      <div className={styles.intakeLayout}>
        <div
          id="guide-intake-panel"
          role="tabpanel"
          aria-labelledby={`guide-intake-tab-${active}`}
        >
          <h3>{intakes[active]}</h3>
          <p>
            Explore programmes available for this intake in {country}. Start
            preparing your documents early so you have time to review your
            university options.
          </p>
          <dl>
            <dt>Study period</dt>
            <dd>{duration[active] ?? "Confirm with your university"}</dd>
            <dt>Applications open</dt>
            <dd>{applications[active] ?? "Confirm with your university"}</dd>
          </dl>
        </div>
        <div className={styles.intakePhoto}>
          {(photos[active % Math.max(photos.length, 1)]?.img ||
            data.info?.image) && (
            <Image
              src={
                photos[active % Math.max(photos.length, 1)]?.img ||
                data.info!.image
              }
              alt={
                photos[active % Math.max(photos.length, 1)]?.city ??
                `Study in ${country}`
              }
              fill
              sizes="(max-width: 768px) 100vw, 35vw"
            />
          )}
          <span>
            {String(active + 1).padStart(2, "0")}
            <small>{intakes[active]}</small>
          </span>
        </div>
        <div
          className={styles.intakeTabs}
          role="tablist"
          aria-label="Study intakes"
        >
          {intakes.map((intake, index) => (
            <button
              key={intake}
              type="button"
              id={`guide-intake-tab-${index}`}
              role="tab"
              aria-selected={active === index}
              aria-controls="guide-intake-panel"
              tabIndex={active === index ? 0 : -1}
              onKeyDown={(event) => {
                if (
                  !["ArrowLeft", "ArrowRight", "Home", "End"].includes(
                    event.key,
                  )
                )
                  return;
                event.preventDefault();
                const next =
                  event.key === "Home"
                    ? 0
                    : event.key === "End"
                      ? intakes.length - 1
                      : (index +
                          (event.key === "ArrowRight" ? 1 : -1) +
                          intakes.length) %
                        intakes.length;
                setActive(next);
                document.getElementById(`guide-intake-tab-${next}`)?.focus();
              }}
              onClick={() => setActive(index)}
            >
              <MdArrowForward aria-hidden />
              <span>{intake}</span>
              <b>{String(index + 1).padStart(2, "0")}</b>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

export function GuideDestinations({
  slug,
  country,
}: {
  slug: string;
  country: string;
}) {
  const options = mapJsonData.filter(
    (item) => item.pathname.toLowerCase() !== slug.toLowerCase(),
  );
  const [active, setActive] = useState(0);
  const selected = options[active];
  return (
    <>
      <h2>
        Explore Other Study Abroad <span>Destinations</span>
      </h2>
      <p>
        Compare study destinations beyond {country}. Explore universities,
        courses and student life to find the right fit for your plans.
      </p>
      <div className={styles.destinationLayout}>
        <div
          className={styles.destinationMap}
          role="region"
          aria-label="Study destinations world map"
        >
          <DestinationMap
            selected={selected.pathname}
            onSelect={(name) => {
              const index = options.findIndex((item) => item.pathname === name);
              if (index >= 0) setActive(index);
            }}
          />
        </div>
        <div>
          <article className={styles.destinationCard}>
            <Image
              src={selected.info.image}
              alt={selected.info.title}
              width={650}
              height={380}
            />
            <div>
              <h3>{selected.pathname.replaceAll("-", " ")}</h3>
              <p>Explore courses, universities and application guidance.</p>
              <div className={styles.destinationActions}>
                <ModalTrigger
                  variant="custom"
                  className={styles.cta}
                  text="Apply Now"
                />
                <Link
                  href={`/study-abroad/country/${selected.pathname}`}
                  className={styles.cta}
                >
                  Explore
                  <MdArrowForward />
                </Link>
              </div>
            </div>
          </article>
          <div className={styles.destinationControls}>
            <button
              type="button"
              disabled={active === 0}
              onClick={() => setActive(active - 1)}
              aria-label="Previous destination"
            >
              <MdArrowBack />
            </button>
            <progress
              value={active + 1}
              max={options.length}
              aria-label="Destination position"
            />
            <button
              type="button"
              disabled={active === options.length - 1}
              onClick={() => setActive(active + 1)}
              aria-label="Next destination"
            >
              <MdArrowForward />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export function GuideCosts({
  data,
  country,
}: {
  data: CountryGuideData;
  country: string;
}) {
  const [tab, setTab] = useState("study");
  const [calculator, setCalculator] = useState(false);
  const [tuition, setTuition] = useState("");
  const [living, setLiving] = useState("");
  const costs = data.cost ?? [];
  const rows = costs.filter((item) =>
    tab === "study"
      ? /tuition/i.test(item.title)
      : !/tuition/i.test(item.title),
  );
  return (
    <div className={styles.split}>
      <div>
        <h2>
          Cost of Studying in <span>{country}</span>
        </h2>
        <p>
          Plan for tuition and everyday living expenses. Your budget depends on
          your course, university, accommodation and lifestyle.
        </p>
        <p>
          Compare the cost categories, then use your own tuition quote and
          monthly living budget to estimate a year of study.
        </p>
        <button
          type="button"
          className={styles.cta}
          onClick={() => setCalculator(!calculator)}
          aria-expanded={calculator}
          aria-controls="guide-budget"
        >
          {calculator ? "Close Calculator" : "Calculate Total Cost"}
          <MdArrowForward />
        </button>
        {calculator && (
          <div id="guide-budget" className={styles.budget}>
            <label>
              Annual tuition (INR)
              <input
                type="number"
                min="0"
                value={tuition}
                onChange={(event) => setTuition(event.target.value)}
              />
            </label>
            <label>
              Monthly living expenses (INR)
              <input
                type="number"
                min="0"
                value={living}
                onChange={(event) => setLiving(event.target.value)}
              />
            </label>
            <output aria-live="polite">
              {tuition !== "" && living !== "" && +tuition >= 0 && +living >= 0
                ? `Estimated annual total: ₹${(+tuition + +living * 12).toLocaleString("en-IN")}`
                : "Enter both amounts to calculate your annual estimate."}
            </output>
          </div>
        )}
      </div>
      <div>
        <div className={styles.costTabs} aria-label="Cost categories">
          {["study", "living"].map((value) => (
            <button
              type="button"
              key={value}
              aria-pressed={tab === value}
              onClick={() => setTab(value)}
            >
              {value === "study"
                ? `Study in ${country} Cost`
                : "Living Expenses"}
            </button>
          ))}
        </div>
        <dl className={styles.costRows}>
          {rows.map((item) => (
            <div key={item.title}>
              <dt>{item.title}</dt>
              <dd>{item.cost}</dd>
            </div>
          ))}
        </dl>
        <p className={styles.costNote}>
          Indicative figures in INR. Confirm the billing period and current
          amounts with your institution or accommodation provider. Calculator
          totals exclude travel, insurance and visa costs.
        </p>
      </div>
    </div>
  );
}

export function GuideVisa({
  data,
  country,
}: {
  data: CountryGuideData;
  country: string;
}) {
  const checklist = [
    "Valid passport",
    "Application form",
    "Admission evidence",
    "Financial documents",
    "Photographs, if required",
    "Supporting documents for your application",
  ];
  return (
    <>
      <h2>
        How to Prepare Your <span>{country} Student Visa Application</span>
      </h2>
      <p>
        Use the steps below to organise your application. Confirm the current
        checklist for your circumstances with the relevant immigration authority
        before submitting.
      </p>
      <div className={styles.visaLayout}>
        <ol className={styles.timeline}>
          {data.visa?.data.map((step, index) => (
            <li key={step}>
              <span>{index + 1}</span>
              <div>
                <h3>{step}</h3>
              </div>
            </li>
          ))}
        </ol>
        <div className={styles.visaPanel}>
          <div className={styles.visaFacts}>
            {[
              ["Application", "Check the official portal"],
              ["Fees", "Confirm current charges"],
              ["Processing", "Check current timelines"],
              ["Documents", "Review your checklist"],
            ].map(([label, value]) => (
              <article key={label}>
                <h3>{label}</h3>
                <p>{value}</p>
              </article>
            ))}
          </div>
          <div className={styles.visaDocuments}>
            {checklist.map((item) => (
              <article key={item}>
                <MdDescription aria-hidden />
                <strong>{item}</strong>
              </article>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export function GuideOpportunities({ country }: { country: string }) {
  return (
    <>
      <h2>
        Post-Study Work <span>Opportunities in {country}</span>
      </h2>
      <p>
        Plan your next step beyond graduation by exploring career support,
        potential employers and the work permissions relevant to your
        circumstances.
      </p>
      <div className={styles.opportunityLayout}>
        <Image
          src={realStudentsJourneysContent.gallery[3].src}
          alt={realStudentsJourneysContent.gallery[3].alt}
          width={650}
          height={650}
        />
        <div
          className={styles.opportunityCards}
          role="region"
          tabIndex={0}
          aria-label="Post-study planning"
        >
          <article>
            <h3>Career Planning</h3>
            <p>
              Use your university’s careers service to explore roles, improve
              your CV and prepare for interviews.
            </p>
          </article>
          <article>
            <h3>Build Professional Connections</h3>
            <p>
              Attend employer events, connect with alumni and learn about the
              skills valued in your chosen field.
            </p>
          </article>
          <article>
            <h3>Check Work Permissions</h3>
            <p>
              Review the official requirements that apply to your qualification
              and immigration status before making post-study work plans.
            </p>
          </article>
          <article>
            <h3>Explore Further Study</h3>
            <p>
              Compare postgraduate courses and research opportunities with your
              longer-term academic and career goals.
            </p>
          </article>
        </div>
      </div>
    </>
  );
}

export function GuidePathways({ country }: { country: string }) {
  const [active, setActive] = useState(0);
  const steps = [
    [
      "Study",
      `Explore recognised programmes in ${country} and check the conditions attached to your student status.`,
    ],
    [
      "Post-Study",
      "Review the official options available after your course, including eligibility, application deadlines and work permissions.",
    ],
    [
      "Long-term",
      "Explore longer-term work or residence options and check their requirements with the relevant immigration authority.",
    ],
    [
      "PR / Settlement",
      "Permanent residence depends on the destination’s current rules and your circumstances. Studying abroad does not automatically grant residence.",
    ],
  ];
  return (
    <>
      <h2>
        PR and Long-Term <span>Career Pathway in {country}</span>
      </h2>
      <p>
        Plan ahead for your future after graduation. Immigration and residence
        options depend on your circumstances and current government
        requirements. Explore the stages below and confirm the latest guidance
        with the relevant authorities.
      </p>
      <div className={styles.pathwayLayout}>
        <div className={styles.pathwaySteps}>
          {steps.map(([title, description], index) => (
            <div
              className={active === index ? styles.pathwayActive : undefined}
              key={title}
            >
              <button
                type="button"
                aria-expanded={active === index}
                aria-controls={`pathway-panel-${index}`}
                onClick={() => setActive(index)}
              >
                {title}
              </button>
              <div id={`pathway-panel-${index}`} hidden={active !== index}>
                <p>{description}</p>
              </div>
            </div>
          ))}
        </div>
        <Image
          src={realStudentsJourneysContent.gallery[3].src}
          alt={realStudentsJourneysContent.gallery[3].alt}
          width={800}
          height={560}
        />
      </div>
    </>
  );
}

export function GuideStudentLife({ country }: { country: string }) {
  const items = [
    [
      "Academic Life",
      "Explore teaching styles, campus facilities and academic support offered by your chosen university.",
    ],
    [
      "Daily Life & Independence",
      "Plan your accommodation, travel and everyday budget as you settle into a new environment.",
    ],
    [
      "Community & Culture",
      "Meet fellow students through societies and campus events, and explore the local community.",
    ],
    [
      "Student Support",
      "Find out about wellbeing, career and international student services available at your institution.",
    ],
  ];
  return (
    <div className={styles.studentLifeLayout}>
      <Image
        src={realStudentsJourneysContent.gallery[2].src}
        alt={realStudentsJourneysContent.gallery[2].alt}
        width={800}
        height={600}
      />
      <div>
        <span className={styles.studentLifeBadge}>Study in {country}</span>
        <h2>
          Student Life <span>in {country}</span>
        </h2>
        <div
          className={styles.studentLifeCards}
          role="region"
          tabIndex={0}
          aria-label="Student life topics"
        >
          {items.map(([title, text]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export function GuideRelatedBlogs({ country, searchTerm }: { country: string; searchTerm?: string }) {
  const [posts, setPosts] = useState<BlogPostHome[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    setLoading(true);
    setPosts([]);
    fetchBlogsWebPaginated({ search: searchTerm || country, limit: 12 })
      .then((result) => {
        if (!active) return;
        setPosts(
          result.blogs.map((blog, index) => {
            const post = mapApiBlogToPost(blog, index);
            return {
              title: post.title,
              description: blog.description,
              image: post.image || "",
              slugUrl: blogHref(blog.slugUrl),
              date: post.date,
            };
          }),
        );
      })
      .catch(() => {
        if (active) setPosts([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [country, searchTerm]);
  return (
    <>
      <h2>
        Related <span>Blogs</span>
      </h2>
      <p>
        Explore articles about {searchTerm || `studying in ${country}`}, including courses,
        universities and student life.
      </p>
      {posts.length ? (
        <GuideCarousel label="related blogs">
          {posts.map((post, index) => (
            <article
              className={styles.guideBlog}
              key={`${post.slugUrl}-${index}`}
            >
              <Link href={post.slugUrl} className={styles.guideBlogImage}>
                {post.image ? (
                  <Image
                    src={post.image}
                    alt=""
                    fill
                    sizes="(max-width: 600px) 90vw, 33vw"
                    unoptimized
                  />
                ) : (
                  <span>Study in {country}</span>
                )}
              </Link>
              <div>
                {post.date && <time>{post.date}</time>}
                <h3>
                  <Link href={post.slugUrl}>{post.title}</Link>
                </h3>
                <p>{excerptFrom(post.description, 22)}</p>
                <Link href={post.slugUrl} className={styles.guideBlogLink}>
                  Read More <MdArrowForward aria-hidden />
                </Link>
              </div>
            </article>
          ))}
        </GuideCarousel>
      ) : (
        <p role="status">
          {loading ? "Loading articles…" : "No related articles available yet."}{" "}
          {!loading && <Link href="/blogs">Explore all blogs</Link>}
        </p>
      )}
    </>
  );
}

export function GuideFaqs({
  items,
}: {
  items: { title: string; Desc: string }[];
}) {
  return (
    <>
      <h2>
        Frequently Asked <span>Questions</span>
      </h2>
      <div className={styles.guideFaqs}>
        {items.map((item, index) => (
          <details key={`${item.title}-${index}`}>
            <summary>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{item.title}</strong>
              <b aria-hidden>+</b>
            </summary>
            <p>{item.Desc}</p>
          </details>
        ))}
      </div>
    </>
  );
}
