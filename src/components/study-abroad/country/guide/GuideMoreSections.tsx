"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MdArrowBack,
  MdArrowForward,
  MdFormatQuote,
} from "react-icons/md";
import ContainerWrapper from "@/components/ContainerWrapper";
import { baseUrl } from "@/utils/config";
import {
  normalizeWebTestimonial,
  initialFromName,
  type TestimonialViewModel,
  type TestimonialWebRaw,
} from "@/utils/testimonialWeb";
import type { CountryGuideData } from "./types";
import Intake from "../Intake";
import { useRelatedBlogs } from "@/hooks/useRelatedBlogs";
import { excerptFrom } from "@/lib/blog/map";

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
  intro,
  note,
}: {
  data: CountryGuideData;
  country: string;
  intro?: string;
  note?: string;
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
            {intro ?? "Compare study periods and application windows, then confirm deadlines for your chosen programme."}
          </p>
        </header>
        <Intake data={data.intake} />
        <p className="mt-4 text-base leading-relaxed text-[#455e70]">
          {note ?? "Start preparing your documents early so you have time to review your university options."}
        </p>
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
