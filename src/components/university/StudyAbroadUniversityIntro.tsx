"use client";

import { useKeepActiveTabVisible } from "@/hooks/useKeepActiveTabVisible";

import { useEffect, useRef, useState } from "react";
import { FiMapPin, FiArrowRight } from "react-icons/fi";
import { useStickyChromeOffset } from "@/hooks/useStickyChromeOffset";
import type { UniversityDetail } from "./UniversityDetailPage";
import StudyAbroadCourses from "./StudyAbroadCourses";
import UniversityImage from "./UniversityImage";

const tabs = [
  ["Overview", "overview"], ["Courses & Fees", "courses"], ["Admissions", "admission"],
  ["Scholarships", "scholarships"], ["Career Outcomes", "roi"], ["Rankings", "rankings"],
  ["Campus", "campus-locator"], ["FAQs", "faq"], ["Other Universities", "other-universities"], ["Blogs", "blogs"],
] as const;
const wrap = "mx-auto max-w-7xl px-4 sm:px-6";
export default function StudyAbroadUniversityIntro({ university }: { university: UniversityDetail }) {
  const [active, setActive] = useState<string>("overview");
  const nav = useRef<HTMLElement>(null);
  useKeepActiveTabVisible(nav, active);
  const offset = useStickyChromeOffset();
  useEffect(() => {
    const update = () => {
      let next: string = tabs[0][1];
      for (const [, id] of tabs) {
        const target = document.getElementById(id);
        if (target && target.getBoundingClientRect().top <= offset + (nav.current?.offsetHeight ?? 0) + 50) next = id;
      }
      setActive(next);
    };
    update(); window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [offset]);
  return <>
    <nav ref={nav} aria-label="University page sections" style={{ top: offset }} className="sticky z-50 border-b border-[#1c555d] bg-[#102c3b] shadow-[0_5px_16px_rgba(15,39,68,0.14)]"><div className="mx-auto flex max-w-7xl items-stretch overflow-x-auto px-4 [scrollbar-width:none] sm:px-6 [&::-webkit-scrollbar]:hidden">{tabs.map(([label, id]) => <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} onClick={event => { const target = document.getElementById(id); if (!target) return; event.preventDefault(); window.history.replaceState(null, "", `#${id}`); window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset - (nav.current?.offsetHeight ?? 0) - 8, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); setActive(id); }} className="group relative flex shrink-0 min-h-[48px] items-center whitespace-nowrap px-4 py-2 text-sm font-semibold text-slate-200 before:absolute before:bottom-2 before:left-0 before:top-2 before:w-px before:bg-white/20 first:before:hidden hover:bg-white/5 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#73e4df] sm:px-5 sm:text-base" >{label}<span aria-hidden className={`absolute inset-x-4 bottom-0 h-[3px] rounded-t-full bg-[#57d8ce] ${active === id ? "opacity-100" : "opacity-0 group-hover:opacity-50"}`} /></a>)}</div></nav>
    <section id="overview" aria-labelledby="overview-title" className="scroll-mt-36 bg-[#f3f8f7] py-8 md:py-12">
      <div className={wrap}>
        <div className="grid overflow-hidden rounded-3xl border border-[#cddfdb] bg-white md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div className="relative isolate flex min-h-40 items-end bg-[#113a47] p-6 md:min-h-64 md:p-8">
            <UniversityImage src={university.image} sizes="(min-width: 768px) 33vw, 100vw" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#071f31] via-[#102f42]/30 to-transparent" />
            <a href="#campus-locator" className="relative flex items-center gap-3 rounded text-white hover:underline">
              <FiMapPin aria-hidden className="text-2xl text-[#88e4da]" />
              <span><span className="block text-xs tracking-wide text-[#ccede8]">Study destination</span><strong className="text-xl">{university.country}</strong></span>
            </a>
          </div>
          <div className="min-w-0 p-6 sm:p-9 lg:px-12">
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#006e72]"><span aria-hidden className="h-px w-8 bg-current" />University overview</p>
            <h2 id="overview-title" className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#102941] lg:text-4xl">{university.name}</h2>
            <p className="mt-4 max-w-prose leading-relaxed text-[#455e70]">Start with the subject you want to study, then check the entry requirements and funding options for your programme. Fees and deadlines can vary by course and campus.</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-[#daebe7] pt-5">
              <a href="#courses" className="inline-flex items-center gap-3 rounded-full bg-[#006e73] px-5 py-2.5 font-semibold text-white hover:bg-[#07565c]">Explore courses <FiArrowRight aria-hidden /></a>
              <a href="#admission" className="font-semibold text-[#006e73] underline decoration-[#8acdc5] underline-offset-4 hover:decoration-current">Admission requirements</a>
            </div>
          </div>
        </div>
      </div>
    </section>
    <StudyAbroadCourses universityName={university.name} />
  </>;
}
