"use client";

import { useKeepActiveTabVisible } from "@/hooks/useKeepActiveTabVisible";

import { useEffect, useRef, useState } from "react";
import { useStickyChromeOffset } from "@/hooks/useStickyChromeOffset";

const tabs = [
  ["Overview", "overview-abroad"], ["Quick Facts", "quick-facts-abroad"],
  ["Why Choose", "why-choose-mbbs-abroad"], ["Eligibility", "eligibility-criteria-abroad"],
  ["Admission", "admission-process-abroad"], ["Documents Required", "documents-required-abroad"], ["Universities", "top-universities"],
  ["Things to Consider", "consider-before-heading"], ["NMC Gazette", "regulatory-framework-heading"],
  ["NMC Compliance", "nmc-compliance"], ["Cost", "cost-breakdown-heading"], ["Intake", "intake-period-heading"],
  ["Teaching Methodology", "teaching-methodology"], ["Syllabus", "mbbs-syllabus-heading"], ["Comparison", "complete-comparison-heading"], ["Testimonials", "our-stories-heading"], ["Destinations", "other-destinations-heading"], ["Blogs", "related-blogs-heading"], ["Hostel Accommodation", "accommodation-climate-heading"], ["Climate", "climate-conditions-heading"], ["At a Glance", "key-facts-heading"], ["Scholarships", "scholarships-heading"], ["Education Loan", "education-loan-heading"], ["Career Opportunities", "career-opportunities-heading"], ["Why Taksheela", "why-taksheela-heading"], ["FAQs", "abroad-faq-section"],
] as const;

export default function AbroadSectionNav() {
  const offset = useStickyChromeOffset();
  const nav = useRef<HTMLElement>(null);
  const [active, setActive] = useState<string>(tabs[0][1]);
  useKeepActiveTabVisible(nav, active);
  useEffect(() => {
    const update = () => {
      const threshold = offset + (nav.current?.offsetHeight ?? 0) + 50;
      let current: string = tabs[0][1];
      for (const [, id] of tabs) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= threshold) current = id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [offset]);
  return <nav ref={nav} aria-label="MBBS country page sections" style={{ top: offset }} className="sticky z-50 border-b border-[#1c555d] bg-[#102c3b] shadow-[0_5px_16px_rgba(15,39,68,0.14)]">
    <div className="mx-auto flex max-w-7xl items-stretch overflow-x-auto px-4 [scrollbar-width:none] sm:px-6 [&::-webkit-scrollbar]:hidden">
      {tabs.map(([label, id]) => <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} onClick={event => {
        const target = document.getElementById(id);
        if (!target) return;
        event.preventDefault();
        window.history.replaceState(null, "", `#${id}`);
        window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset - (nav.current?.offsetHeight ?? 0) - 8, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
        setActive(id);
      }} className={`group relative flex shrink-0 items-center justify-center whitespace-nowrap min-h-[48px] px-4 py-2 text-sm font-semibold before:absolute before:bottom-2 before:left-0 before:top-2 before:w-px before:bg-white/20 first:before:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#73e4df] sm:px-5 sm:text-base ${active === id ? "text-white" : "text-slate-200 hover:bg-white/5 hover:text-white"}`}>
        {label}<span aria-hidden className={`absolute inset-x-4 bottom-0 h-[3px] rounded-t-full bg-[#57d8ce] ${active === id ? "opacity-100" : "opacity-0 group-hover:opacity-50"}`} />
      </a>)}
    </div>
  </nav>;
}
