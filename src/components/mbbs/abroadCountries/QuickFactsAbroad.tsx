"use client";

import { useState } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import ContainerWrapper from "@/components/ContainerWrapper";
import ModalTrigger from "@/components/ModalTrigger";
import type { AbroadCountry } from "./AbroadHeroSection";
import { abroadDefaultQuickFactsContent, type AbroadQuickFactItem, type AbroadQuickFactsSectionContent } from "@/constants/abroad/russiaAbroadConstent";

export type { AbroadQuickFactItem };
export default function QuickFactsAbroad({ country, facts, section }: { country: AbroadCountry; facts?: AbroadQuickFactItem[]; section?: AbroadQuickFactsSectionContent }) {
  const items = facts?.length ? facts : abroadDefaultQuickFactsContent;
  const [page, setPage] = useState(0);
  const pages = Math.ceil(items.length / 4);
  const currentPage = Math.min(page, Math.max(0, pages - 1));
  return <section id="quick-facts-abroad" className="bg-gradient-to-br from-[#0b263c] via-[#10465a] to-[#008f91] py-14 md:py-20">
    <ContainerWrapper><div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
      <div className="text-white"><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8ce3d9]">{section?.eyebrow ?? "At a glance"}</p>
        <h2 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">{section?.titleLead ?? `MBBS in ${country.title} —`} <span className="text-[#8ce3d9]">{section?.titleAccent ?? "Quick Facts"}</span></h2>
        <div className="mt-5 h-1 w-14 rounded bg-[#70d8ce]"/><p className="mt-5 max-w-lg leading-relaxed text-white/85">{section?.subtitle ?? `Explore key information about studying MBBS in ${country.title}.`}</p>
        <ModalTrigger variant="custom" className="mt-7 rounded-lg bg-white px-6 py-3 font-semibold text-[#007d80] transition hover:bg-[#e5f8f5]">Talk to our Counsellor <span aria-hidden>→</span></ModalTrigger>
      </div>
      <div><div className="grid grid-cols-2 gap-3 sm:gap-4" aria-live="polite">{items.slice(currentPage * 4, currentPage * 4 + 4).map((fact, i) => <article key={`${fact.label}-${i}`} className="min-h-[150px] rounded-xl bg-white p-4 shadow-sm sm:min-h-[170px] sm:p-6"><div className="flex items-center gap-3"><span aria-hidden className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#def5f2] text-xl">{fact.icon}</span><h3 className="text-base font-bold leading-snug text-[#007f83] sm:text-lg">{fact.label}</h3></div><p className="mt-4 text-sm leading-relaxed text-[#34475a] sm:text-base">{fact.value}</p></article>)}</div>
      {pages > 1 && <div className="mt-5 flex justify-center gap-3"><button type="button" aria-label="Previous quick facts" disabled={currentPage === 0} onClick={() => setPage(currentPage - 1)} className="rounded-lg border border-white/60 p-3 text-white disabled:opacity-35"><FiArrowLeft /></button><button type="button" aria-label="Next quick facts" disabled={currentPage === pages - 1} onClick={() => setPage(currentPage + 1)} className="rounded-lg border border-white/60 p-3 text-white disabled:opacity-35"><FiArrowRight /></button></div>}</div>
    </div></ContainerWrapper></section>;
}
