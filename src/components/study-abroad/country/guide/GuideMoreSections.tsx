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
import { FiMinus, FiPlus } from "react-icons/fi";
import ContainerWrapper from "@/components/ContainerWrapper";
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
import UniversityDirectory from "@/components/university/UniversityDirectory";
import UniversityImage from "@/components/university/UniversityImage";
import Intake from "../Intake";
import { useRelatedBlogs } from "@/hooks/useRelatedBlogs";
import { excerptFrom } from "@/lib/blog/map";

const DestinationMap = dynamic(() => import("./DestinationMap"), {
  ssr: false,
  loading: () => <p role="status">Loading destinations map…</p>,
});

export function GuideTestimonials({
  id,
  titleId,
}: {
  id: string;
  titleId?: string;
}) {
  const headingId = titleId ?? `${id}-title`;
  const [active, setActive] = useState(0);
  const [failedPhoto, setFailedPhoto] = useState<string>();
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
  const review = reviews[active];
  const controlClass = "grid size-11 place-items-center rounded-full border border-[#bbd8d0] bg-white text-icon-accent enabled:hover:bg-[#e4f4ef] disabled:opacity-35";

  return (
    <section id={id} aria-labelledby={headingId} className="scroll-mt-36 bg-[#f2f7f5] py-10 text-[#102941] md:py-14">
      <ContainerWrapper>
        <header className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id={headingId} className="type-section-title">
              Student <span className="text-primary-button">testimonials</span>
            </h2>
            <p className="type-section-copy mt-2 max-w-prose text-[#455e70]">
              Students share their experience with Taksheela, from choosing a course to preparing for life abroad.
            </p>
          </div>
          {reviews.length > 1 && (
            <div className="flex items-center gap-2">
              <span className="mr-2 text-sm font-semibold tabular-nums text-[#455e70]">{active + 1} / {reviews.length}</span>
              <button type="button" aria-label="Previous testimonial" aria-controls={`${id}-review`} disabled={active === 0}
                onClick={() => setActive(active - 1)} className={controlClass}><MdArrowBack aria-hidden /></button>
              <button type="button" aria-label="Next testimonial" aria-controls={`${id}-review`} disabled={active === reviews.length - 1}
                onClick={() => setActive(active + 1)} className={controlClass}><MdArrowForward aria-hidden /></button>
            </div>
          )}
        </header>
        {review ? (
          <figure id={`${id}-review`} aria-live="polite" aria-atomic="true"
            className="grid overflow-hidden rounded-2xl border border-[#c9ded8] bg-white md:grid-cols-[minmax(14rem,1fr)_minmax(0,2.5fr)]">
            <figcaption className="flex items-center gap-4 bg-[#103541] p-5 text-white md:flex-col md:items-start md:justify-center md:p-8">
              <span aria-hidden className="relative grid size-14 shrink-0 place-items-center overflow-hidden rounded-full bg-[#d7eee7] text-2xl font-bold text-icon-accent md:size-16">
                {initialFromName(review.studentName)}
                {review.studentImage && /^(https?:\/\/|\/(?!\/))/.test(review.studentImage) && failedPhoto !== review.studentImage && (
                  <Image src={review.studentImage} alt="" fill sizes="64px" unoptimized className="object-cover"
                    onError={() => setFailedPhoto(review.studentImage)} />
                )}
              </span>
              <div className="min-w-0 [overflow-wrap:anywhere]">
                <p className="text-[1.3125rem] font-bold leading-snug">{review.studentName}</p>
                {review.university && <p className="mt-1 text-base leading-relaxed text-[#d5e9e4]">{review.university}</p>}
              </div>
            </figcaption>
            <blockquote className="min-w-0 self-center p-5 sm:p-8 lg:px-10">
              <MdFormatQuote aria-hidden className="mb-2 size-9 text-icon-accent" />
              <p className="type-section-copy max-w-prose whitespace-pre-line text-[#102941] [overflow-wrap:anywhere]">{review.paragraph}</p>
            </blockquote>
          </figure>
        ) : (
          <p role="status" className="rounded-2xl border border-[#c9ded8] bg-white p-6 text-[#455e70]">{status}</p>
        )}
      </ContainerWrapper>
    </section>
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
    <section id="study-guide-intakes" aria-labelledby="guide-intakes-title" className="scroll-mt-36 bg-white py-8 text-[#102941] md:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <header className="mb-6 max-w-3xl">
          <p className="flex items-center gap-3 type-eyebrow text-primary-button">
            <span aria-hidden className="h-px w-8 bg-current" />
            When to apply
          </p>
          <h2 id="guide-intakes-title" className="mt-3 type-section-title">
            Intakes in <span className="text-primary-button">{country}</span>
          </h2>
          <p className="type-section-copy mt-3 max-w-prose text-[#455e70]">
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
    <section id={id} aria-labelledby="guide-cost-title" className="scroll-mt-36 bg-[#f3f8f7] py-8 text-[#102941] md:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <header className="max-w-3xl">
          <p className="flex items-center gap-3 type-eyebrow text-primary-button">
            <span aria-hidden className="h-px w-8 bg-current" />
            Plan your budget
          </p>
          <h2 id="guide-cost-title" className="mt-3 type-section-title">
            Study &amp; living costs in <span className="text-primary-button">{country}</span>
          </h2>
          <p className="type-section-copy mt-3 text-[#455e70]">
            Plan for tuition and everyday living expenses. Your budget depends on your course, university, accommodation and lifestyle.
          </p>
        </header>
        <div className="mt-8 grid items-start gap-4 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-5">
          {fees.length > 0 && (
            <dl className="grid gap-px overflow-hidden rounded-[1.5rem] bg-[#d5ebe6]">
              {fees.map(item => (
                <div key={item.title} className="bg-[#102941] px-6 py-6 text-white sm:px-7">
                  <dt className="text-sm font-semibold text-[#9ee8e0]">{item.title}</dt>
                  <dd className="mt-2 text-[1.75rem] font-bold leading-tight tracking-tight [overflow-wrap:anywhere]">{item.cost}</dd>
                </div>
              ))}
            </dl>
          )}
          {expenses.length > 0 && (
            <div className="min-w-0 overflow-hidden rounded-[1.5rem] bg-white ring-1 ring-[#d5ebe6]">
              <h3 className="border-b border-[#e4f1ee] px-5 py-4 text-[1.3125rem] font-bold sm:px-6">Living expenses</h3>
              <dl>
                {expenses.map(item => (
                  <div key={item.title} className="flex items-baseline justify-between gap-4 border-b border-[#e4f1ee] px-5 py-4 last:border-b-0 sm:px-6">
                    <dt className="font-semibold text-[#102941]">{item.title}</dt>
                    <dd className="shrink-0 text-right font-bold tabular-nums text-[#455e70]">{item.cost}</dd>
                  </div>
                ))}
              </dl>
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
              className="inline-flex min-h-11 items-center gap-3 rounded-full bg-primary-button px-5 py-2 font-bold text-white hover:bg-primary-button-hover">
              {calculator ? "Close Calculator" : "Calculate Total Cost"} <MdArrowForward aria-hidden className="rounded-full bg-white p-0.5 text-icon-accent" />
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
    <section id="study-guide-visa" aria-labelledby="guide-visa-title" className="scroll-mt-36 bg-white py-8 text-[#102941] md:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <header className="max-w-3xl">
          <p className="flex items-center gap-3 type-eyebrow text-primary-button">
            <span aria-hidden className="h-px w-8 bg-current" />
            Before you travel
          </p>
          <h2 id="guide-visa-title" className="mt-3 type-section-title">Student visa application for <span className="text-primary-button">{country}</span></h2>
          <p className="type-section-copy mt-3 text-[#455e70]">Use the steps below to organise your application. Confirm the current checklist for your circumstances with the relevant immigration authority before submitting.</p>
        </header>
        <div className="mt-8 grid items-start gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-5">
          <ol className="overflow-hidden rounded-[1.5rem] bg-[#f7fbfa] ring-1 ring-[#d5ebe6]">
            {data.visa?.data.map((step, index) => (
              <li key={step} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 border-b border-[#e4f1ee] px-5 py-4 last:border-b-0 sm:px-6">
                <span aria-hidden className="grid size-8 place-items-center rounded-full bg-white text-sm font-bold tabular-nums text-primary-button ring-1 ring-[#d5ebe6]">{String(index + 1).padStart(2, "0")}</span>
                <span className="pt-1 font-semibold leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
          <aside className="rounded-[1.5rem] bg-[#102941] p-5 text-white sm:p-6">
            <h3 className="text-[1.3125rem] font-bold">Visa document checklist</h3>
            <ul className="mt-4">
              {checklist.map(item => (
                <li key={item} className="flex items-start gap-3 border-b border-white/10 py-3 text-[#d5e4ea] last:border-b-0">
                  <MdDescription aria-hidden className="mt-0.5 shrink-0 text-[#9ee8e0]" />
                  {item}
                </li>
              ))}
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
      ruled={false}
      className="scroll-mt-36 bg-white py-8 text-[#102941] md:py-10"
      items={[
        ["Career Planning", "Use your university’s careers service to explore roles, improve your CV and prepare for interviews."],
        ["Build Professional Connections", "Attend employer events, connect with alumni and learn about the skills valued in your chosen field."],
        ["Check Work Permissions", "Review the official requirements that apply to your qualification and immigration status before making post-study work plans."],
        ["Explore Further Study", "Compare postgraduate courses and research opportunities with your longer-term academic and career goals."],
      ]}
    />
  );
}

export function GuidePathways({ id, country }: { id: string; country: string }) {
  const [active, setActive] = useState<number | null>(0);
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
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-36 bg-white py-8 text-[#102941] md:py-10">
      <ContainerWrapper>
        <div className="grid overflow-hidden rounded-3xl border border-[#c9ded8] lg:grid-cols-[0.95fr_1.25fr]">
          <header className="flex flex-col bg-[#103541] text-white">
            <div className="relative min-h-36 flex-1 sm:min-h-44">
              <Image src={realStudentsJourneysContent.gallery[3].src}
                alt={realStudentsJourneysContent.gallery[3].alt} fill
                sizes="(min-width: 1280px) 520px, (min-width: 1024px) 43vw, 100vw"
                className="object-cover object-[center_35%]" />
            </div>
            <h2 id={`${id}-title`} className="p-5 text-3xl font-bold leading-tight tracking-tight sm:p-7 md:text-4xl">
              PR and Long-Term Career Pathway <span className="text-primary-button">in {country}</span>
            </h2>
          </header>
          <div className="min-w-0 p-5 sm:p-7 lg:p-8">
            <p className="mb-5 max-w-prose leading-relaxed text-[#455e70]">
              Plan ahead for your future after graduation. Immigration and residence options depend on your circumstances and current government requirements. Explore the stages below and confirm the latest guidance with the relevant authorities.
            </p>
            <ol className="divide-y divide-[#d4e5e0] border-y border-[#d4e5e0]">
              {steps.map(([title, description], index) => {
                const expanded = active === index;
                const panelId = `${id}-stage-${index}`;
                return (
                  <li key={title} className={expanded ? "bg-[#eff8f5]" : undefined}>
                    <h3>
                      <button type="button" aria-expanded={expanded} aria-controls={panelId}
                        onClick={() => setActive(expanded ? null : index)}
                        className="flex min-h-14 w-full cursor-pointer items-center gap-3 px-3 py-3 text-left font-bold hover:bg-[#f2f8f6] focus-visible:-outline-offset-2 sm:px-4">
                        <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full border border-[#bbd8d0] bg-white text-sm tabular-nums text-primary-button">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="flex-1">{title}</span>
                        {expanded ? <FiMinus aria-hidden className="text-icon-accent" /> : <FiPlus aria-hidden className="text-icon-accent" />}
                      </button>
                    </h3>
                    <p id={panelId} hidden={!expanded} className="pb-4 pl-14 pr-4 text-sm leading-relaxed text-[#455e70] sm:pl-[3.75rem]">
                      {description}
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </ContainerWrapper>
    </section>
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
    <section id="study-guide-student-life" aria-labelledby="study-guide-student-life-heading" className="scroll-mt-36 bg-[#f3f8f7] py-8 text-[#102941] md:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <header className="max-w-2xl">
          <p className="flex items-center gap-3 type-eyebrow text-primary-button">
            <span aria-hidden className="h-px w-8 bg-current" />
            Everyday
          </p>
          <h2 id="study-guide-student-life-heading" className="mt-3 type-section-title">
            Student life <span className="text-primary-button">in {country}</span>
          </h2>
        </header>
        <ol className="mt-8 grid gap-px overflow-hidden rounded-[1.5rem] bg-[#d5ebe6] sm:grid-cols-2 lg:grid-cols-4">
          {items.map(([itemTitle, text], index) => (
            <li key={itemTitle} className="flex h-full flex-col bg-[#f7fbfa] p-5 sm:p-6">
              <span className="text-sm font-bold tracking-[0.14em] text-primary-button">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-[1.25rem] font-bold leading-snug">{itemTitle}</h3>
              <p className="mt-2 text-base leading-relaxed text-[#455e70]">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function GuidePhotoTopics({
  id,
  title,
  accent,
  description,
  photo,
  items,
  titleId,
  className = "scroll-mt-36 bg-white py-9 text-[#102941] md:py-14",
  framed = false,
  ruled = true,
}: {
  id: string;
  title: string;
  accent: string;
  description?: string;
  photo: { src: string; alt: string };
  items: [string, string][];
  titleId?: string;
  className?: string;
  framed?: boolean;
  ruled?: boolean;
}) {
  const headingId = titleId ?? `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={className}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 id={headingId} className={ruled ? "border-b-2 border-[#1b494c] pb-6 type-section-title" : "type-section-title"}>
          {title} <span className="text-primary-button">{accent}</span>
        </h2>
        {description && <p className="type-section-copy mt-4 max-w-prose text-[#455e70]">{description}</p>}
        <div className={`mt-6 grid items-stretch gap-6 ${framed ? "lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-8" : "lg:grid-cols-[2fr_3fr] lg:gap-10"}`}>
          <div className={`relative overflow-hidden rounded-3xl ${framed ? "min-h-72 lg:min-h-full" : "aspect-[2/1] lg:aspect-auto"}`}>
            <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1280px) 480px, (min-width: 1024px) 40vw, 100vw" className="object-cover transition duration-700 ease-out hover:scale-[1.04]" />
          </div>
          <div className="grid content-start gap-x-8 sm:grid-cols-2">
            {items.map(([itemTitle, text]) => (
              <article key={itemTitle} className="h-full border-t border-[#c9deda] py-5">
                <h3 className="text-[1.3125rem] font-bold leading-snug text-[#102941]">{itemTitle}</h3>
                <p className="mt-1.5 text-base leading-relaxed text-[#455e70]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function GuideRelatedBlogs({ country, searchTerm }: { country: string; searchTerm?: string }) {
  const [expanded, setExpanded] = useState(false);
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
        <div className="mt-6 grid items-start gap-6 md:grid-cols-2">
          <Link href={posts[0].slugUrl} className="group block overflow-hidden rounded-2xl border border-[#cddedb] bg-[#eff7f5]">
            {posts[0].image && (
              <div className="relative aspect-[2/1]">
                <Image src={posts[0].image} alt="" fill unoptimized sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              </div>
            )}
            <div className="p-5 md:p-6">
              {posts[0].date && <time className="text-sm text-slate-600">{posts[0].date}</time>}
              <h3 className="mt-2 text-2xl font-bold group-hover:underline">{posts[0].title}</h3>
              <p className="mt-2 text-slate-600">{excerptFrom(posts[0].description, 22)}</p>
            </div>
          </Link>
          {posts.length > 1 && (
            <div>
              <ul className="divide-y divide-[#d3e3df] border-y border-[#d3e3df]">
                {posts.slice(1, expanded ? undefined : 4).map((post, index) => (
                  <li key={`${post.slugUrl}-${index}`}>
                    <Link href={post.slugUrl} className="group flex items-center gap-4 py-4">
                      {post.image && <Image src={post.image} alt="" width={112} height={84} unoptimized className="aspect-[4/3] w-20 shrink-0 rounded-lg object-cover sm:w-28" />}
                      <div className="min-w-0 flex-1">
                        {post.date && <time className="text-sm text-slate-600">{post.date}</time>}
                        <h3 className="mt-1 font-bold leading-snug group-hover:underline">{post.title}</h3>
                      </div>
                      <MdArrowForward aria-hidden className="shrink-0 text-icon-accent" />
                    </Link>
                  </li>
                ))}
              </ul>
              {posts.length > 4 && (
                <button type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)} className="mt-3 rounded-lg py-2 font-semibold text-primary-button underline">
                  {expanded ? "Show fewer articles" : "Show more articles"}
                </button>
              )}
            </div>
          )}
        </div>
      ) : (
        <p role="status">
          {loading ? "Loading articles…" : "No related articles available yet."}{" "}
          {!loading && <Link href="/blogs">Explore all blogs</Link>}
        </p>
      )}
    </>
  );
}
