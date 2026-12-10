"use client";

import { useKeepActiveTabVisible } from "@/hooks/useKeepActiveTabVisible";

import { useEffect, useRef, useState } from "react";
import { FiGlobe, FiCalendar, FiMapPin, FiAward, FiArrowRight, FiClock, FiCreditCard } from "react-icons/fi";
import { useStickyChromeOffset } from "@/hooks/useStickyChromeOffset";
import type { UniversityDetail } from "./UniversityDetailPage";
import { MdSchool } from "react-icons/md";
import ModalTrigger from "@/components/ModalTrigger";
import { universityDetailSample } from "@/constants/university/detailContent";

const tabs = [["Overview", "overview"], ["Rankings", "rankings"], ["Courses", "courses"], ["Admission", "admission"], ["Return on Investment", "roi"], ["Scholarships", "scholarships"], ["Other Universities", "other-universities"], ["Campus Locator", "campus-locator"], ["Blogs", "blogs"], ["FAQ", "faq"]] as const;
const wrap = "mx-auto max-w-7xl px-4 sm:px-6";
export default function StudyAbroadUniversityIntro({ university }: { university: UniversityDetail }) {
  const [expanded, setExpanded] = useState(false);
  const [courseLevel, setCourseLevel] = useState<"Bachelors" | "Masters">("Bachelors");
  const [coursePage, setCoursePage] = useState(0);
  const courseAreas = ["Business & Management", "Engineering & Technology", "Computer Science & IT", "Health & Life Sciences", "Arts & Humanities", "Social Sciences"];
  const visibleCourses = courseAreas.slice(coursePage * 4, coursePage * 4 + 4);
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
    <section id="overview" className="scroll-mt-36 bg-white py-8 md:py-12">
      <div className={`${wrap} grid items-start gap-12 lg:grid-cols-[1.5fr_.9fr] lg:gap-20`}>
        <div className="min-w-0">
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#102941] md:text-[40px]">{university.name} <span className="text-[#00898e]">Overview</span></h2>
          <div className="mt-6 h-1 w-16 rounded-full bg-[#00999e]" />
          <div className="mt-8 max-w-3xl space-y-4 text-base leading-[1.8] text-[#52657a] md:text-lg">
            <p>{universityDetailSample.overview[0]}</p>
            <div id="university-overview-more" hidden={!expanded}><p>{universityDetailSample.overview[1]}</p></div>
          </div>
          <button type="button" aria-expanded={expanded} aria-controls="university-overview-more" onClick={() => setExpanded(!expanded)} className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-lg bg-[#00868c] px-6 py-3 font-semibold text-white shadow-[0_8px_18px_rgba(0,134,140,.18)] transition hover:bg-[#006f74] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00868c]">{expanded ? "Show Less" : "Show More"}<FiArrowRight aria-hidden /></button>
        </div>
        <aside aria-label={`${university.name} information`} className="relative isolate overflow-hidden rounded-[20px] border-2 border-[#3ba59e] bg-gradient-to-br from-[#061c2b] via-[#092d40] to-[#0b4a55] px-7 py-9 text-white shadow-[0_20px_45px_rgba(8,40,52,.18)] sm:px-10 sm:py-10">
          <div aria-hidden className="pointer-events-none absolute -left-20 -top-24 h-48 w-48 rounded-full border-[38px] border-[#5bd5c2]/10" />
          <div aria-hidden className="pointer-events-none absolute -bottom-32 -right-24 h-72 w-72 rounded-full border-[55px] border-[#5bd5c2]/10" />
          <div className="relative">
            <div className="mx-auto grid h-20 w-20 place-items-center rounded-2xl bg-[#e7f7f4] text-3xl font-bold text-[#007f83] shadow-lg" aria-hidden>{university.name.slice(0,1)}</div>
            <h3 className="mt-6 text-center text-2xl font-bold leading-tight sm:text-3xl">{university.name}</h3>
            <dl className="mt-8 space-y-5 border-t border-white/25 pt-7">
              {[["Country", university.country, FiGlobe], ["Founded", "Not available", FiCalendar], ["Address", "Not available", FiMapPin]].map(([label, value, Icon]) => { const Symbol = Icon as typeof FiGlobe; return <div key={label as string} className="flex items-center gap-4"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#e4f9f6] to-[#8fdfd4] text-xl text-[#075761]"><Symbol aria-hidden /></span><div className="grid min-w-0 flex-1 grid-cols-[90px_1fr] items-center gap-3 sm:grid-cols-[100px_1fr]"><dt className="font-semibold text-white">{label as string}</dt><dd className="border-l border-white/30 pl-4 text-[#e3f5f2]">{value as string}</dd></div></div>; })}
            </dl>
          </div>
        </aside>
      </div>
    </section>
    <section id="rankings" className="scroll-mt-36 bg-gradient-to-br from-[#061927] via-[#082f40] to-[#0b4b56] py-8 text-white md:py-12">
      <div className={`${wrap} grid items-center gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16`}>
        <div>
          <h2 className="max-w-lg text-3xl font-bold leading-tight tracking-tight text-[#bce8dc] md:text-[40px]">{university.name}<br />Rankings</h2>
          <div className="mt-6 h-1 w-20 rounded-full bg-[#8bd7c7]" />
          <p className="mt-7 max-w-xl text-base leading-[1.8] text-[#e5f0f0] md:text-lg">Compare recognised university rankings when researching your options. Rankings vary by provider, subject and year. Check the university and ranking providers for current information.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {["World University Rankings", "Subject Rankings"].map(label => <article key={label} className="flex min-h-36 items-center gap-5 rounded-xl border border-[#bde3de] bg-white p-6 text-[#173741] shadow-[0_12px_28px_rgba(0,0,0,.12)]">
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#008e91] to-[#075062] text-3xl text-white"><FiAward aria-hidden /></span>
            <div><h3 className="text-lg font-bold leading-tight">{label}</h3><p className="mt-2 text-sm text-[#586f73]">Details not available yet</p></div>
          </article>)}
        </div>
      </div>
    </section>
    <section id="courses" className="scroll-mt-36 bg-white py-8 md:py-12">
      <div className={wrap}>
        <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#102941] md:text-[40px]">Top Courses at <span className="text-[#00898e]">{university.name}</span></h2>
        <div className="mt-4 h-1 w-20 rounded-full bg-[#00999e]" />
        <p className="mt-5 max-w-5xl text-base leading-relaxed text-[#52657a] md:text-lg">Explore undergraduate and postgraduate study options. Course availability, duration and fees depend on the programme and university.</p>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4"><div className="flex flex-wrap gap-3" role="group" aria-label="Choose course level">{(["Bachelors", "Masters"] as const).map(level => <button key={level} type="button" aria-pressed={courseLevel === level} onClick={() => { setCourseLevel(level); setCoursePage(0); }} className={`min-w-32 rounded-lg border px-6 py-3 font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00999e] ${courseLevel === level ? "border-[#00868c] bg-[#00868c] text-white shadow-md" : "border-[#9cbeb9] bg-white text-[#20464b] hover:bg-[#edf8f6]"}`}>{level === "Bachelors" ? "Bachelor’s" : "Master’s"}</button>)}</div><div className="flex gap-3"><button type="button" disabled={coursePage === 0} onClick={() => setCoursePage(coursePage - 1)} className="rounded-lg border border-[#a5d4d1] px-5 py-3 font-semibold text-[#00868c] disabled:cursor-not-allowed disabled:opacity-40">← Previous</button><button type="button" disabled={(coursePage + 1) * 4 >= courseAreas.length} onClick={() => setCoursePage(coursePage + 1)} className="rounded-lg border border-[#a5d4d1] px-5 py-3 font-semibold text-[#00868c] disabled:cursor-not-allowed disabled:opacity-40">Next →</button></div></div>
        <p className="mt-5 text-sm leading-relaxed text-[#52657a]">Explore common subject areas. Confirm whether {university.name} offers your chosen programme and check its current requirements.</p>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-4" aria-live="polite">
          {visibleCourses.map(area => <article key={`${courseLevel}-${area}`} className="flex min-h-[370px] flex-col rounded-2xl border border-[#dce7e5] bg-white p-6 shadow-[0_12px_28px_rgba(15,45,55,.05)] transition hover:border-[#00999e] hover:shadow-[0_16px_32px_rgba(0,110,110,.12)]">
            <span className="grid h-14 w-14 place-items-center rounded-xl bg-gradient-to-br from-[#e6f8f4] to-[#a4ded5] text-3xl text-[#00868c]"><MdSchool aria-hidden /></span>
            <h3 className="mt-5 text-xl font-bold leading-snug text-[#20343d]">{area}</h3>
            <p className="mt-2 text-sm text-[#718085]">{courseLevel === "Bachelors" ? "Undergraduate" : "Postgraduate"} study area</p>
            <div className="mt-auto grid grid-cols-2 gap-3 border-y border-[#e2e9e8] py-5"><div><span className="inline-flex items-center gap-1 rounded-full border border-[#dfe8e6] bg-[#f8faf9] px-2 py-1 text-xs text-[#53656b]"><FiClock aria-hidden /> Duration</span><strong className="mt-2 block text-sm text-[#304a50]">Confirm with university</strong></div><div><span className="inline-flex items-center gap-1 rounded-full border border-[#dfe8e6] bg-[#f8faf9] px-2 py-1 text-xs text-[#53656b]"><FiCreditCard aria-hidden /> Fee / Year</span><strong className="mt-2 block text-sm text-[#304a50]">Confirm with university</strong></div></div>
            <ModalTrigger variant="custom" text="Enquire Now" className="mt-6 w-full rounded-lg bg-[#00868c] px-5 py-3 text-center font-semibold text-white transition hover:bg-[#006f74]" />
          </article>)}
        </div>

      </div>
    </section>
  </>;
}
