"use client";

import { useRef, useState } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import FAQSection from "@/components/FAQSection";
import RelatedBlogsAbroad from "@/components/mbbs/abroadCountries/RelatedBlogsAbroad";
import CareerOpportunitiesAbroad from "@/components/mbbs/abroadCountries/CareerOpportunitiesAbroad";
import WhyChooseTaksheelaAbroad from "@/components/mbbs/abroadCountries/WhyChooseTaksheelaAbroad";
import OverviewTestimonials from "@/components/mbbs/abroadCountries/OverviewTestimonials";
import { getAbroadFullPageCopy } from "@/constants/abroad/abroadFullPageRegistry";
import { universityDetailSample } from "@/constants/university/detailContent";
import UniversityImage from "./UniversityImage";
import type { UniversityDetail } from "./UniversityDetailPage";

const wrap = "mx-auto max-w-7xl px-5 sm:px-6";
const heading = "text-3xl font-bold leading-tight text-[#102941] md:text-4xl";
const section = "scroll-mt-40 py-14 md:py-20";
const accommodation = [
  { title: "Location & Amenities", text: "Explore accommodation options, facilities and travel arrangements with our counsellors before making your plans." },
  { title: "Food & Kitchen", text: "Ask about kitchen access, meal options and nearby shops when choosing your accommodation." },
  { title: "Safety & Security", text: "Check the security arrangements and support available at your chosen accommodation." },
];
const studentLife = [
  { title: "Accommodation and Campus Life", points: ["Explore housing options", "Discover campus facilities", "Connect with fellow students"] },
  { title: "Academic & Study Resources", points: ["Explore libraries and study spaces", "Learn about practical training", "Discover academic support"] },
  { title: "Community & Activities", points: ["Meet international students", "Explore student activities", "Experience local culture"] },
  { title: "Student Support", points: ["Get help with your arrival", "Discuss your study plans", "Explore available support"] },
];

export default function MbbsUniversityMoreSections({ university }: { university: UniversityDetail }) {
  const [hostelTab, setHostelTab] = useState(0);
  const lifeRef = useRef<HTMLDivElement>(null);
  const copy = getAbroadFullPageCopy(university.country.toLowerCase());
  const scrollLife = (direction: number) => {
    const el = lifeRef.current;
    const card = el?.querySelector<HTMLElement>("article");
    if (el && card) el.scrollBy({ left: direction * (card.offsetWidth + 16), behavior: "smooth" });
  };
  return <>
    <section id="city-glance" className={`${section} bg-gradient-to-br from-[#092137] to-[#07585c] text-white`}><div className={`${wrap} grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]`}><div><h2 className="text-3xl font-bold md:text-4xl">City at a <span className="text-teal-200">Glance</span></h2><div className="mt-5 h-1 w-14 rounded bg-teal-200"/><p className="mt-5 leading-relaxed text-white/80">Get to know the location of {university.name} and plan your journey to {university.country}.</p></div><div className="grid grid-cols-2 gap-4">{[["City", "Ask our counsellors"], ["Country", university.country], ["Connectivity", "Details on request"], ["Local life", "Details on request"], ["Attractions", "Details on request"], ["Time zone", "Details on request"]].map(([label,value]) => <article key={label} className="rounded-xl bg-white p-5 text-center"><h3 className="text-lg font-bold text-[#008d91]">{label}</h3><p className="mt-2 text-sm text-slate-600">{value}</p></article>)}</div></div></section>
    <section id="hostel" className={`${section} bg-white`}><div className={wrap}><h2 className={heading}>Hostel &amp; Accommodation at <span className="text-[#00999e]">{university.name}</span></h2><div className="mt-5 h-1 w-14 rounded bg-[#00999e]"/><p className="mt-5 text-slate-600">Explore accommodation options and the facilities to consider when planning your stay.</p><div className="mt-8 grid gap-4 lg:grid-cols-[1fr_1.5fr_1.5fr]"><div className="flex flex-col gap-3 rounded-2xl bg-[#f0f7f6] p-5" role="tablist" aria-label="Accommodation information">{accommodation.map((item,i) => <button key={item.title} type="button" role="tab" aria-selected={hostelTab === i} onClick={() => setHostelTab(i)} className={`rounded-lg px-4 py-4 text-left font-semibold transition ${hostelTab === i ? "bg-[#00999e] text-white" : "border border-teal-100 bg-white text-[#102941] hover:bg-teal-50"}`}>{item.title}</button>)}</div><div className="relative min-h-[280px] overflow-hidden rounded-2xl bg-[#102941]"><UniversityImage src={university.image} sizes="(max-width: 1024px) 100vw, 33vw" /></div><div role="tabpanel" className="flex min-h-[240px] items-center rounded-2xl bg-[#0c2c40] p-8 text-lg leading-relaxed text-white">{accommodation[hostelTab].text}</div></div></div></section>
    <section id="student-life" className={`${section} bg-gradient-to-br from-[#092137] to-[#07585c] text-white`}><div className={`${wrap} grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]`}><div><h2 className="text-3xl font-bold md:text-4xl">Student Life at <span className="text-teal-200">{university.name}</span></h2><div className="mt-5 h-1 w-14 rounded bg-teal-200"/><p className="mt-5 leading-relaxed text-white/80">Discover the campus experience, study resources and community available to international students.</p></div><div className="min-w-0"><div ref={lifeRef} tabIndex={0} aria-label="Student life information" className="flex snap-x gap-4 overflow-x-auto pb-2 [scrollbar-width:thin]">{studentLife.map(item => <article key={item.title} className="min-h-[250px] w-[85%] shrink-0 snap-start rounded-2xl bg-white p-6 text-[#102941] sm:w-[calc((100%-1rem)/2)]"><h3 className="text-xl font-bold">{item.title}</h3><ul className="mt-5 space-y-3 text-slate-600">{item.points.map(p => <li key={p} className="flex gap-2"><span className="text-[#00999e]">•</span>{p}</li>)}</ul></article>)}</div><div className="mt-5 flex justify-center gap-3">{[[-1,"Previous student life cards"],[1,"Next student life cards"]].map(([direction,label]) => <button key={label} type="button" aria-label={String(label)} onClick={() => scrollLife(Number(direction))} className="rounded-lg border border-white/60 p-3 hover:bg-white/10">{direction === -1 ? <FiArrowLeft/> : <FiArrowRight/>}</button>)}</div></div></div></section>
    <section id="student-testimonials" className={`${section} bg-[#f4f9f8]`}><div className={wrap}><h2 className={heading}>Student <span className="text-[#00999e]">Testimonials</span></h2><p className="mt-5 text-slate-600">Hear from students who have shared their experiences with Taksheela.</p><div className="mt-8 max-w-xl"><OverviewTestimonials /></div></div></section>
    <section id="university-climate" className={`${section} bg-white`}><div className={wrap}><h2 className={heading}>Weather at a <span className="text-[#00999e]">Glance</span></h2><div className="mt-5 h-1 w-14 rounded bg-[#00999e]"/><p className="mt-5 text-slate-600">Prepare for seasonal changes and check the local forecast before travelling to {university.country}.</p><div className="mt-8 grid gap-5 md:grid-cols-2">{[["☀️", "Summer", "Explore the local climate and plan suitable clothing for warmer months.", "bg-[#fff5e6] border-[#ffdfb8]"], ["❄️", "Winter", "Check local winter conditions and prepare clothing suitable for your destination.", "bg-[#edf7fd] border-[#c9e5f3]"]].map(([icon,name,text,style]) => <article key={name} className={`rounded-2xl border p-8 ${style}`}><h3 className="text-2xl font-bold text-[#102941]">{icon} {name}</h3><p className="mt-5 leading-relaxed text-slate-600">{text}</p><p className="mt-5 rounded-xl bg-white p-4 text-slate-600">Our team can help you prepare for your arrival.</p></article>)}</div></div></section>
    {copy && <><CareerOpportunitiesAbroad content={copy.career}/><WhyChooseTaksheelaAbroad content={copy.whyTaksheela}/></>}
    <RelatedBlogsAbroad country={university.country}/>
    <div id="university-faq" className="scroll-mt-40"><FAQSection description={`Find answers to common questions about studying medicine at ${university.name}.`} items={universityDetailSample.faqs} /></div>
  </>;
}
