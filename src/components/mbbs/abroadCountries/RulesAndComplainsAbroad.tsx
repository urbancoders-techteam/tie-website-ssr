"use client";

import { useState } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import ContainerWrapper from "@/components/ContainerWrapper";
import type { AbroadRegulatoryFrameworkContent } from "@/constants/abroad/russiaAbroadConstent";

export default function RulesAndComplainsAbroad({ content }: { content: AbroadRegulatoryFrameworkContent }) {
  const [start, setStart] = useState(0);
  const last = Math.max(0, content.rules.length - 3);
  return <section className="bg-white py-14 md:py-20" aria-labelledby="regulatory-framework-heading"><ContainerWrapper><div className="mx-auto max-w-7xl">
    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#00999e]">{content.eyebrow}</p><h2 id="regulatory-framework-heading" className="mt-3 text-3xl font-bold text-[#102941] md:text-4xl">{content.titlePrimary} <span className="text-[#00999e]">{content.titleAccent}</span></h2><div className="mt-5 h-1 w-14 rounded bg-[#00999e]"/><p className="mt-5 max-w-5xl leading-relaxed text-[#52657a]">{content.subtitle}</p>
    <article className="mt-8 rounded-2xl border-l-[6px] border-[#00ae9d] bg-[#eaf8f4] p-6 shadow-sm md:p-8"><h3 className="text-2xl font-bold text-[#102941]">What is the NMC Gazette?</h3><p className="mt-4 leading-relaxed text-[#52657a]">The National Medical Commission publishes regulations relevant to Indian students pursuing medical qualifications abroad. Review the applicable official guidance and your chosen programme’s details before applying.</p></article>
    <div id="nmc-compliance" className="mt-12 flex flex-wrap items-center justify-between gap-4"><h3 className="text-2xl font-bold text-[#102941] md:text-3xl">NMC <span className="text-[#00999e]">Compliance</span></h3>{content.rules.length > 3 && <div className="flex gap-2"><button type="button" aria-label="Previous NMC rules" disabled={start === 0} onClick={() => setStart(Math.max(0, start - 1))} className="rounded-lg border border-[#00999e] p-3 text-[#008b90] disabled:opacity-30"><FiArrowLeft/></button><button type="button" aria-label="Next NMC rules" disabled={start >= last} onClick={() => setStart(Math.min(last, start + 1))} className="rounded-lg border border-[#00999e] p-3 text-[#008b90] disabled:opacity-30"><FiArrowRight/></button></div>}</div>
    <div aria-live="polite" className="mt-6 grid gap-4 md:grid-cols-3">{content.rules.slice(start, start + 3).map((rule, index) => <article key={`${rule.title}-${index}`} className="rounded-2xl border border-[#cfe5e4] bg-[#f7fbfb] p-6 shadow-sm"><span aria-hidden className="text-2xl">{rule.icon}</span><h4 className="mt-4 text-lg font-bold text-[#102941]">{rule.title}</h4><p className="mt-3 text-sm leading-relaxed text-[#52657a] sm:text-base">{rule.description}</p></article>)}</div>
    <div className="mt-8 rounded-2xl border-l-[6px] border-[#dda933] bg-[#fff9e9] p-6"><h3 className="text-xl font-bold text-[#8d681c]">Official information</h3><p className="mt-2 text-sm leading-relaxed text-[#52657a]">Check the latest requirements with the relevant authorities and your university.</p><div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">{content.officialLinks.map(link => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-[#007f83] underline underline-offset-4">{link.label} ↗</a>)}</div></div>
  </div></ContainerWrapper></section>;
}
