"use client";

import { useKeepActiveTabVisible } from "@/hooks/useKeepActiveTabVisible";

import { useEffect, useRef, useState } from "react";
import { useStickyChromeOffset } from "@/hooks/useStickyChromeOffset";
import type { UniversityDetail } from "./UniversityDetailPage";
import StudyAbroadOverview from "@/components/study-abroad/StudyAbroadOverview";

const tabs = [
  ["Overview", "overview"], ["Rankings", "rankings"], ["Courses & Fees", "courses"], ["Admissions", "admission"],
  ["Scholarships", "scholarships"], ["Career Outcomes", "roi"],
  ["Campus", "campus-locator"], ["FAQs", "faq"], ["Other Universities", "other-universities"], ["Blogs", "blogs"],
] as const;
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
    <StudyAbroadOverview
      id="overview"
      label="University overview"
      title={university.name}
      destination={university.country}
      destinationHref="#campus-locator"
      image={university.image}
      primaryLink={{ href: "#courses", label: "Explore courses" }}
      secondaryLink={{ href: "#admission", label: "Admission requirements" }}
    >
      <p>Start with the subject you want to study, then check the entry requirements and funding options for your programme. Fees and deadlines can vary by course and campus.</p>
    </StudyAbroadOverview>
  </>;
}
