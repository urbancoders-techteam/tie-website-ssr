"use client";

import { useKeepActiveTabVisible } from "@/hooks/useKeepActiveTabVisible";

import { useEffect, useRef, useState } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { useStickyChromeOffset } from "@/hooks/useStickyChromeOffset";
import OverviewTestimonials from "@/components/mbbs/abroadCountries/OverviewTestimonials";
import EligibilityCriteraAbroad from "@/components/mbbs/abroadCountries/EligibilityCriteraAbroad";
import AdmissionProcessAbroad from "@/components/mbbs/abroadCountries/AdmissionProcessAbroad";
import DocumentsRequiredAbroad from "@/components/mbbs/abroadCountries/DocumentsRequiredAbroad";
import IntakePeriodAbroad from "@/components/mbbs/abroadCountries/IntakePeriodAbroad";
import MbbsSylabusAbroad from "@/components/mbbs/abroadCountries/MbbsSylabusAbroad";
import TopTenUniversityAbroad from "@/components/mbbs/abroadCountries/TopTenUniversityAbroad";
import ModalTrigger from "@/components/ModalTrigger";
import UniversityImage from "./UniversityImage";
import MbbsUniversityMoreSections from "./MbbsUniversityMoreSections";
import { universityDetailSample as sample } from "@/constants/university/detailContent";
import { getAbroadFullPageCopy } from "@/constants/abroad/abroadFullPageRegistry";
import type { UniversityDetail } from "./UniversityDetailPage";

const tabs = [["Overview", "overview"], ["Quick Facts", "quick-facts"], ["Why Choose", "why-choose"], ["Recognition", "recognition"], ["NMC Compliance", "compliance"], ["University Fees", "fees"], ["Eligibility Criteria", "eligibility-criteria-abroad"], ["Admission Process", "admission-process-abroad"], ["Documents Required", "documents-required-abroad"], ["MBBS Intakes", "intake-period-heading"], ["Syllabus", "mbbs-syllabus-heading"], ["Universities", "top-universities"], ["City Glance", "city-glance"], ["Hostel", "hostel"], ["Student Life", "student-life"], ["Testimonials", "student-testimonials"], ["Climate", "university-climate"], ["Career Opportunities", "career-opportunities-abroad"], ["Why Choose Us", "why-taksheela-abroad"], ["Blogs", "related-blogs"], ["FAQs", "university-faq"]] as const;
const wrap = "mx-auto max-w-7xl px-5 sm:px-6";
const title = "text-3xl font-bold leading-tight text-[#102941] md:text-4xl";

export default function MbbsUniversitySections({ university }: { university: UniversityDetail }) {
  const offset = useStickyChromeOffset();
  const complianceRef = useRef<HTMLDivElement>(null);
  const scrollCompliance = (direction: number) => {
    const container = complianceRef.current;
    const card = container?.querySelector<HTMLElement>("article");
    if (container && card) container.scrollBy({ left: direction * (card.offsetWidth + 16), behavior: "smooth" });
  };
  const [active, setActive] = useState<string>("overview");
  const navRef = useRef<HTMLElement>(null);
  useKeepActiveTabVisible(navRef, active);
  const [feeYear, setFeeYear] = useState<"first" | "sixth">("first");
  useEffect(() => {
    const update = () => {
      const sections = tabs.map(([, id]) => document.getElementById(id)).filter((element): element is HTMLElement => Boolean(element));
      const current = sections.filter(element => element.getBoundingClientRect().top <= offset + 100).pop();
      if (current) setActive(current.id);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [offset]);
  const copy = getAbroadFullPageCopy(university.country.toLowerCase());
  const country = { title: university.country, path: university.countryHref };
  return <>
    <nav ref={navRef} aria-label="University page sections" style={{ top: offset }} className="sticky z-50 border-b border-[#1c555d] bg-[#102c3b] shadow-md"><div className={`${wrap} flex overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`}>{tabs.filter(([, id]) => copy || !["intake-period-heading", "mbbs-syllabus-heading", "top-universities", "career-opportunities-abroad", "why-taksheela-abroad"].includes(id)).map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setActive(id)} aria-current={active === id ? "location" : undefined} className={`relative flex min-h-[48px] shrink-0 items-center whitespace-nowrap px-4 py-2 text-sm font-semibold sm:px-5 sm:text-base ${active === id ? "text-white after:absolute after:inset-x-3 after:bottom-0 after:h-1 after:rounded-t after:bg-[#57d8ce]" : "text-slate-200 hover:text-white"}`}>{label}</a>)}</div></nav>
    <section id="overview" className="scroll-mt-40 bg-white py-14 md:py-20"><div className={`${wrap} grid items-start gap-10 lg:grid-cols-[2fr_1fr]`}><div><h2 className={title}>Overview of <span className="text-[#00999e]">{university.name}</span></h2><div className="mt-5 h-1 w-14 rounded bg-[#00999e]" />{sample.overview.map(p => <p key={p} className="mt-5 leading-relaxed text-slate-600">{p}</p>)}</div><OverviewTestimonials /></div></section>
    <section id="quick-facts" className="scroll-mt-40 bg-gradient-to-br from-[#0b263c] to-[#008f91] py-14 text-white md:py-20"><div className={`${wrap} grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]`}><div><h2 className="text-3xl font-bold md:text-4xl">{university.name} <span className="text-teal-200">Quick Facts</span></h2><p className="mt-5 text-white/85">Explore key information and discuss your study options with our counsellors.</p><ModalTrigger variant="custom" className="mt-7 rounded-lg bg-white px-6 py-3 font-semibold text-[#007c80]">Talk to an Expert →</ModalTrigger></div><div className="grid grid-cols-2 gap-4">{sample.facts.map(f => <article key={f.label} className="rounded-xl bg-white p-6 text-slate-800"><span className="text-2xl">{f.icon}</span><h3 className="mt-3 font-bold text-[#007f83]">{f.label}</h3><p className="mt-2 text-sm">{f.value}</p></article>)}</div></div></section>
    <section id="why-choose" className="scroll-mt-40 py-14 md:py-20"><div className={wrap}><h2 className={title}>Why Choose <span className="text-[#00999e]">{university.name}</span></h2><p className="mt-5 text-slate-600">Explore the learning environment and support available to international students.</p><div className="mt-8 grid gap-8 lg:grid-cols-2"><div className="relative min-h-[320px] overflow-hidden rounded-2xl bg-[#102941]"><UniversityImage src={university.image} sizes="(max-width: 1024px) 100vw, 50vw" /></div><div className="max-h-[420px] space-y-4 overflow-y-auto rounded-2xl bg-[#edf8f7] p-5">{sample.reasons.map(r => <article key={r.title} className="rounded-xl border border-slate-200 bg-white p-6"><h3 className="text-xl font-bold text-[#102941]">{r.title}</h3><p className="mt-3 text-slate-600">{r.text}</p></article>)}</div></div></div></section>
    <section id="recognition" className="scroll-mt-40 bg-gradient-to-r from-[#091f35] to-[#07585c] py-14 text-white md:py-20"><div className={wrap}><h2 className="text-3xl font-bold md:text-4xl">Recognition &amp; Accreditation</h2><div className="mt-5 h-1 w-14 rounded bg-teal-200" /><p className="mt-5 max-w-4xl text-white/80">Explore the recognition and accreditation details relevant to {university.name}. Our counsellors can help you check the latest information for your programme.</p><div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">{["University accreditation", "Medical school directory", "National authorities", "International pathways"].map(item => <div key={item} className="flex min-h-28 items-center justify-center rounded-xl bg-white p-5 text-center font-bold text-[#12666a] shadow-sm">{item}</div>)}</div></div></section>
    <section id="compliance" className="scroll-mt-40 py-14 md:py-20"><div className={wrap}>
      <div className="flex flex-wrap items-center justify-between gap-4"><h2 className={title}>NMC Compliance for <span className="text-[#00999e]">{university.name}</span></h2><div className="flex gap-3"><button type="button" aria-label="Previous compliance requirements" onClick={() => scrollCompliance(-1)} className="rounded-lg border border-[#00999e] p-3 text-[#008b90] transition hover:bg-[#e8f8f6]"><FiArrowLeft size={20} /></button><button type="button" aria-label="Next compliance requirements" onClick={() => scrollCompliance(1)} className="rounded-lg border border-[#00999e] p-3 text-[#008b90] transition hover:bg-[#e8f8f6]"><FiArrowRight size={20} /></button></div></div>
      <p className="mt-5 max-w-6xl leading-relaxed text-slate-600">Review the applicable requirements for your chosen programme and future registration with our counsellors.</p>
      <div ref={complianceRef} role="region" aria-label="NMC compliance requirements" tabIndex={0} className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 [scrollbar-width:thin]">{[{title:"Course duration",text:"Check the programme duration and clinical training requirements."},{title:"Medium of instruction",text:"Confirm the language of instruction for your chosen programme."},{title:"Mandatory subjects",text:"Review the required subjects and curriculum before applying."},{title:"Validity of the degree",text:"Check the qualification and registration requirements for your intended destination."},{title:"Clinical internship",text:"Review the internship and practical training requirements for your programme."}].map(item => <article key={item.title} className="flex min-h-[210px] w-[85%] shrink-0 snap-start flex-col rounded-2xl border border-[#cbe9e9] bg-[#f6fbfa] p-6 sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)]"><h3 className="text-center text-xl font-bold text-[#102941]">{item.title}</h3><p className="mt-5 leading-relaxed text-slate-600">{item.text}</p></article>)}</div>
      <div className="mt-8 rounded-xl border-l-4 border-[#d9a432] bg-[#fff8e9] p-6"><h3 className="text-xl font-bold text-[#9b6b0c]">Our Commitment</h3><p className="mt-2 text-slate-600">Our team can help you find current information and understand the requirements for your study plans.</p></div>
    </div></section>
    <section id="fees" className="scroll-mt-40 bg-gradient-to-br from-[#081e32] to-[#07565b] py-14 text-white md:py-20"><div className={`${wrap} grid gap-10 lg:grid-cols-[0.8fr_1.2fr]`}><div><h2 className="text-3xl font-bold md:text-4xl">{university.name} Fees</h2><p className="mt-5 leading-relaxed text-white/80">Plan your studies with a breakdown of tuition and living expenses. Contact our team for the latest university-specific figures.</p><ModalTrigger variant="custom" className="mt-6 rounded-lg bg-white px-6 py-3 font-semibold text-[#007c80]">Get a Cost Breakdown →</ModalTrigger></div><div><div className="flex gap-3" aria-label="Select fee year">{([["first", "1st Year"], ["sixth", "6th Year"]] as const).map(([value,label]) => <button key={value} type="button" onClick={() => setFeeYear(value)} aria-pressed={feeYear === value} className={`rounded-lg border border-white/50 px-5 py-3 font-bold ${feeYear === value ? "bg-white text-[#007c80]" : "text-white hover:bg-white/10"}`}>{label}</button>)}</div><div className="mt-5 space-y-3">{["Tuition fee", "Hostel fee", "Food and living", "Other expenses"].map(item => <div key={item} className="flex flex-wrap justify-between gap-2 rounded-xl bg-white px-5 py-4 text-slate-800"><span className="font-semibold">{item}</span><span className="text-slate-500">Details available on request</span></div>)}</div><p className="mt-5 rounded-xl bg-white/10 p-4 text-sm text-white/80">Fees vary by university and academic year. Please contact our team for the current {feeYear === "first" ? "first" : "sixth"}-year breakdown.</p></div></div></section>
    <EligibilityCriteraAbroad country={country} />
    <AdmissionProcessAbroad country={country} />
    <DocumentsRequiredAbroad country={country} />
    {copy && <><IntakePeriodAbroad content={copy.intake} showPlanningNote={false} /><MbbsSylabusAbroad content={copy.syllabus} showCurriculumHighlights /><TopTenUniversityAbroad content={copy.topUniversities} /></>}
    <MbbsUniversityMoreSections university={university} />
  </>;
}
