"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Slider from "react-slick";
import { baseUrl } from "@/utils/config";
import { initialFromName, normalizeWebTestimonial, type TestimonialViewModel, type TestimonialWebRaw } from "@/utils/testimonialWeb";

export default function OverviewTestimonials() {
  const [reviews, setReviews] = useState<TestimonialViewModel[]>([]);
  const [loading, setLoading] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(media.matches);
    updateMotion();
    media.addEventListener("change", updateMotion);
    fetch(`${baseUrl}testimonial/web`, { method: "POST", signal: controller.signal })
      .then(response => { if (!response.ok) throw new Error("Reviews unavailable"); return response.json(); })
      .then(result => { if (result?.success && Array.isArray(result.data)) setReviews(result.data.map((item: TestimonialWebRaw) => normalizeWebTestimonial(item)).filter((item: TestimonialViewModel) => item.paragraph.trim()).slice(0, 5)); })
      .catch(() => {})
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => { controller.abort(); media.removeEventListener("change", updateMotion); };
  }, []);
  if (!reviews.length) return <div role="status" className="rounded-2xl border border-[#cbe9e9] bg-[#f2faf9] p-7 text-slate-600">{loading ? "Loading student stories…" : "Student stories are currently unavailable."}</div>;
  return <div className="mx-auto w-full max-w-md" aria-label="Student testimonials">
    <Slider dots={reviews.length > 1} arrows={false} infinite={reviews.length > 1} slidesToShow={1} slidesToScroll={1} autoplay={reviews.length > 1 && !reducedMotion} autoplaySpeed={5000} speed={500} pauseOnHover pauseOnFocus adaptiveHeight={false}>
      {reviews.map(review => <div key={review.id} className="px-1 pb-3 pt-1">
        <article className="flex min-h-[340px] flex-col rounded-2xl border-2 border-[#00999E]/70 bg-gradient-to-b from-white to-[#f0f9f8] p-6 shadow-[0_18px_35px_-18px_rgba(15,39,68,0.3)] sm:p-7">
          <div className="flex items-center gap-4">
            {review.studentImage ? <Image width={64} height={64} unoptimized src={review.studentImage} alt="" className="h-16 w-16 shrink-0 rounded-full object-cover" /> : <span aria-hidden className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#d5f2ef] text-2xl font-bold text-[#007c80]">{initialFromName(review.studentName)}</span>}
            <div><h3 className="text-lg font-bold text-[#007c80]">{review.studentName}</h3>{review.course && <p className="mt-1 text-sm text-slate-500">{review.course}</p>}<p aria-label={`${review.rating} out of 5 stars`} className="mt-1 tracking-wider text-[#00a88f]">{"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}</p></div>
          </div>
          <p className="mt-6 flex-1 whitespace-pre-line text-sm leading-relaxed text-slate-700">{review.paragraph}</p>
          {review.university && <p className="mt-6 border-t border-[#d6e9e9] pt-4 font-bold text-[#007c80]">{review.university}</p>}
        </article>
      </div>)}
    </Slider>
  </div>;
}
