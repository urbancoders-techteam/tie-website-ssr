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
import { CountryDataTable } from "@/components/study-abroad/new-changes/countries/components/countrySectionUi";
import UniversityDirectory from "@/components/university/UniversityDirectory";
import UniversityImage from "@/components/university/UniversityImage";
import Intake from "../Intake";
import GuideCarousel from "./GuideCarousel";
import styles from "./CountryGuide.module.css";
import { useRelatedBlogs } from "@/hooks/useRelatedBlogs";
import { excerptFrom } from "@/lib/blog/map";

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
  return (
    <section id="study-guide-intakes" aria-labelledby="guide-intakes-title" className="bg-[#f2f7f5] py-10 text-[#102941] md:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <header className="mb-6">
          <h2 id="guide-intakes-title" className="text-3xl font-bold tracking-tight md:text-4xl">
            Intakes in <span className="text-[#007479]">{country}</span>
          </h2>
          <p className="mt-3 max-w-prose leading-relaxed text-[#455e70]">
            Compare study periods and application windows, then confirm deadlines for your chosen programme.
          </p>
        </header>
        <Intake data={data.intake} />
        <p className="mt-4 text-sm leading-relaxed text-[#455e70]">
          Start preparing your documents early so you have time to review your university options.
        </p>
      </div>
    </section>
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
  if (!selected) return null;
  const name = selected.pathname.replaceAll("-", " ");
  return (
    <UniversityDirectory id="study-guide-destinations" title={<>Explore other <span className="text-[#007479]">study destinations</span></>}
      description={`Compare study destinations beyond ${country}. Explore universities, courses and student life to find the right fit for your plans.`}>
      <div className="mt-6 grid overflow-hidden rounded-2xl border border-[#c8dcd6] bg-white md:grid-cols-[3fr_2fr]">
        <div className="aspect-[2/1] w-full self-center p-3 sm:p-6" role="region" aria-label="Study destinations world map">
          <DestinationMap selected={selected.pathname} excluded={slug} onSelect={name => {
            const index = options.findIndex(item => item.pathname === name);
            if (index >= 0) setActive(index);
          }} />
        </div>
        <div className="relative isolate min-w-0 overflow-hidden bg-[#103541] p-5 text-white sm:p-8">
          <div aria-hidden className="absolute inset-0 -z-10">
            <UniversityImage src={selected.info.image} sizes="(min-width: 768px) 40vw, 100vw" fallbackSrc={null} />
            <div className="absolute inset-0 bg-gradient-to-t from-[#092934] via-[#092934]/90 to-[#092934]/80" />
          </div>
          <label className="block text-sm font-semibold">Choose a destination
            <select className="mt-2 block min-h-11 w-full rounded-lg bg-white px-3 text-base text-[#102941]" value={active} onChange={event => setActive(Number(event.target.value))}>
              {options.map((item,index) => <option key={item.pathname} value={index}>{item.pathname.replaceAll("-", " ")}</option>)}
            </select>
          </label>
          <h3 className="mt-6 text-3xl font-bold">{name}</h3>
          <p className="mt-2 text-[#dcf0eb]">Explore courses, universities and application guidance.</p>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <Link href={`/study-abroad/country/${selected.pathname}`} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#beeee2] px-5 font-bold text-[#123840]">Explore {name} <MdArrowForward aria-hidden /></Link>
            <ModalTrigger variant="custom" aria-label={`Apply to study in ${name}`} className="min-h-11 font-semibold underline underline-offset-4" text="Apply Now" />
          </div>
          <div className="mt-5 flex items-center gap-3 border-t border-white/25 pt-3">
            <button type="button" className="grid size-11 place-items-center disabled:opacity-40" aria-label="Previous destination" disabled={active===0} onClick={() => setActive(active-1)}><MdArrowBack /></button>
            <span className="text-sm tabular-nums">{active+1} / {options.length}</span>
            <button type="button" className="grid size-11 place-items-center disabled:opacity-40" aria-label="Next destination" disabled={active===options.length-1} onClick={() => setActive(active+1)}><MdArrowForward /></button>
          </div>
        </div>
      </div>
    </UniversityDirectory>
  );
}

export function GuideCosts({
  id, data, country,
}: {
  id: string;
  data: CountryGuideData;
  country: string;
}) {
  const [calculator, setCalculator] = useState(false);
  const [tuition, setTuition] = useState("");
  const [living, setLiving] = useState("");
  const fees = (data.cost ?? []).filter(item => /tuition/i.test(item.title));
  const expenses = (data.cost ?? []).filter(item => !/tuition/i.test(item.title));
  const inputClass = "mt-1 block min-h-11 w-full rounded-lg border border-[#94b6af] bg-white px-3 text-base text-[#102941]";
  return (
    <section id={id} aria-labelledby="guide-cost-title" className="bg-[#f2f7f5] py-10 text-[#102941] md:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 id="guide-cost-title" className="text-3xl font-bold tracking-tight md:text-4xl">
          Study &amp; living costs in <span className="text-[#007479]">{country}</span>
        </h2>
        <p className="mt-3 max-w-prose leading-relaxed text-[#455e70]">
          Plan for tuition and everyday living expenses. Your budget depends on your course, university, accommodation and lifestyle.
        </p>
        <div className="mt-7 flex flex-col items-start gap-6 lg:flex-row lg:gap-10">
          {fees.length > 0 && (
            <dl className="grid w-full gap-4 rounded-2xl bg-[#103541] p-6 text-white sm:p-8 lg:max-w-sm">
              {fees.map(item => (
                <div key={item.title}>
                  <dt className="font-semibold text-[#aee8db]">{item.title}</dt>
                  <dd className="mt-2 text-3xl font-bold tracking-tight [overflow-wrap:anywhere]">{item.cost}</dd>
                </div>
              ))}
            </dl>
          )}
          {expenses.length > 0 && (
            <div className="w-full min-w-0 flex-1">
              <h3 className="text-xl font-bold">Living expenses</h3>
              <CountryDataTable headers={["Expense", "Indicative cost (INR)"]} rows={expenses.map(item => ({parameter: item.title, details: item.cost}))} />
            </div>
          )}
        </div>
        <p className="mt-4 text-sm leading-relaxed text-[#49626b]">
          Indicative figures in INR. Confirm the billing period and current amounts with your institution or accommodation provider.
        </p>
        <div className="mt-7 rounded-2xl border border-[#cbded7] bg-white p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold">Your annual study budget</h3>
              <p className="mt-1 max-w-prose text-[#455e70]">Use your own tuition quote and monthly living budget to estimate a year of study. Calculator totals exclude travel, insurance and visa costs.</p>
            </div>
            <button type="button" aria-expanded={calculator} aria-controls="guide-budget" onClick={() => setCalculator(!calculator)}
              className="inline-flex min-h-11 items-center gap-3 rounded-full bg-[#006e73] px-5 py-2 font-bold text-white hover:bg-[#07565c]">
              {calculator ? "Close Calculator" : "Calculate Total Cost"} <MdArrowForward aria-hidden />
            </button>
          </div>
          <div id="guide-budget" hidden={!calculator}>
            <div className="mt-5 grid items-end gap-4 border-t border-[#d6e6df] pt-5 sm:grid-cols-2 lg:grid-cols-3">
              <label className="text-sm font-semibold">Annual tuition (INR)
                <input className={inputClass} type="number" min="0" value={tuition} onChange={event => setTuition(event.target.value)} />
              </label>
              <label className="text-sm font-semibold">Monthly living expenses (INR)
                <input className={inputClass} type="number" min="0" value={living} onChange={event => setLiving(event.target.value)} />
              </label>
              <output aria-live="polite" className="rounded-lg bg-[#e2f1eb] p-3 font-semibold text-[#124b48] [overflow-wrap:anywhere]">
                {tuition !== "" && living !== "" && +tuition >= 0 && +living >= 0
                  ? `Estimated annual total: ₹${(+tuition + +living * 12).toLocaleString("en-IN")}`
                  : "Enter both amounts to calculate your annual estimate."}
              </output>
            </div>
          </div>
        </div>
      </div>
    </section>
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
    <section id="study-guide-visa" aria-labelledby="guide-visa-title" className="bg-white py-10 text-[#102941] md:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 id="guide-visa-title" className="text-3xl font-bold tracking-tight md:text-4xl">Student visa application for <span className="text-[#007479]">{country}</span></h2>
        <p className="mt-3 max-w-prose leading-relaxed text-[#455e70]">Use the steps below to organise your application. Confirm the current checklist for your circumstances with the relevant immigration authority before submitting.</p>
        <div className="mt-7 grid items-start gap-7 md:grid-cols-[3fr_2fr] md:gap-12">
          <div>
            <h3 className="text-xl font-bold">Application steps</h3>
            <ol className="mt-3 divide-y divide-[#ccdfd9] border-y border-[#ccdfd9]">
              {data.visa?.data.map((step,index) => <li key={step} className="flex items-baseline gap-4 py-4"><span aria-hidden className="text-sm font-bold tabular-nums text-[#007479]">{String(index+1).padStart(2,"0")}</span><span className="font-semibold leading-relaxed">{step}</span></li>)}
            </ol>
          </div>
          <aside className="rounded-2xl bg-[#edf6f2] p-5 sm:p-7">
            <h3 className="text-xl font-bold">Visa document checklist</h3>
            <ul className="mt-4 space-y-3">
              {checklist.map(item => <li key={item} className="flex items-start gap-3 text-[#354f60]"><MdDescription aria-hidden className="mt-1 shrink-0 text-[#007479]" />{item}</li>)}
            </ul>
          </aside>
        </div>
        <p className="mt-6 border-l-4 border-[#72b9ae] pl-4 text-sm leading-relaxed text-[#455e70]">Before applying, review your checklist and check the official portal for current fees and processing times.</p>
      </div>
    </section>
  );
}

export function GuideOpportunities({ country }: { country: string }) {
  return (
    <GuidePhotoTopics
      id="study-guide-opportunities"
      title="Post-Study Work"
      accent={`Opportunities in ${country}`}
      description="Plan your next step beyond graduation by exploring career support, potential employers and the work permissions relevant to your circumstances."
      photo={realStudentsJourneysContent.gallery[3]}
      items={[
        ["Career Planning", "Use your university’s careers service to explore roles, improve your CV and prepare for interviews."],
        ["Build Professional Connections", "Attend employer events, connect with alumni and learn about the skills valued in your chosen field."],
        ["Check Work Permissions", "Review the official requirements that apply to your qualification and immigration status before making post-study work plans."],
        ["Explore Further Study", "Compare postgraduate courses and research opportunities with your longer-term academic and career goals."],
      ]}
    />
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
  const items: [string, string][] = [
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
    <GuidePhotoTopics
      id="study-guide-student-life"
      title="Student Life"
      accent={`in ${country}`}
      photo={realStudentsJourneysContent.gallery[2]}
      items={items}
    />
  );
}

function GuidePhotoTopics({ id, title, accent, description, photo, items }: {
  id: string;
  title: string;
  accent: string;
  description?: string;
  photo: { src: string; alt: string };
  items: [string, string][];
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-36 bg-white py-9 text-[#102941] md:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 id={`${id}-heading`} className="border-b-2 border-[#1b494c] pb-6 text-3xl font-bold leading-tight tracking-tight md:text-[40px]">
          {title} <span className="text-[#00767a]">{accent}</span>
        </h2>
        {description && <p className="mt-4 max-w-3xl leading-relaxed text-[#49626b]">{description}</p>}
        <div className="mt-6 grid gap-6 lg:grid-cols-[2fr_3fr] lg:gap-10">
          <div className="relative aspect-[2/1] overflow-hidden rounded-2xl lg:aspect-auto">
            <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1280px) 480px, (min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
          <div className="grid gap-x-8 sm:grid-cols-2">
            {items.map(([title, text]) => (
              <article key={title} className="border-t border-[#c9deda] py-5">
                <h3 className="text-xl font-bold text-[#006e73]">{title}</h3>
                <p className="mt-2 leading-relaxed text-[#49626b]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function GuideRelatedBlogs({ country, searchTerm }: { country: string; searchTerm?: string }) {
  const { posts, loading } = useRelatedBlogs(searchTerm || country);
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
