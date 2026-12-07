"use client";

import { useState } from "react";
import { FiArrowLeft, FiArrowRight, FiFileText } from "react-icons/fi";
import ContainerWrapper from "@/components/ContainerWrapper";
import ModalTrigger from "@/components/ModalTrigger";
import type { AbroadCountry } from "./AbroadHeroSection";
import { abroadDefaultAdmissionProcessContent, type AbroadAdmissionProcessContent } from "@/constants/abroad/russiaAbroadConstent";

export default function AdmissionProcessAbroad({ country, process }: { country: AbroadCountry; process?: AbroadAdmissionProcessContent }) {
 const content = process ?? abroadDefaultAdmissionProcessContent;
 const steps = content.steps;
 const [index, setIndex] = useState(0);
 const start = Math.min(index, Math.max(0, steps.length - 3));
 return <section id="admission-process-abroad" className="relative isolate overflow-hidden bg-[#0b263c] py-14 text-white md:py-20">
  <div aria-hidden className="absolute inset-0 -z-10 bg-[url('/images/study-abroad-bg.png')] bg-cover bg-center"/><div aria-hidden className="absolute inset-0 -z-10 bg-[#081c2c]/80"/>
  <ContainerWrapper><div className="mx-auto max-w-7xl"><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8ce3d9]">{content.eyebrow.replace(/\{country\}/g, country.title)}</p><h2 className="mt-3 text-3xl font-bold leading-tight md:text-4xl">{content.titleLead}{country.title} <span className="text-[#8ce3d9]">{content.titleAccent}</span>{content.titleTrail}</h2><p className="mt-5 max-w-5xl leading-relaxed text-white/80">{content.subtitle.replace(/\{country\}/g, country.title)}</p>
  {steps.length > 3 && <div className="mt-6 flex justify-end gap-2"><button type="button" aria-label="Previous admission steps" disabled={start === 0} onClick={() => setIndex(start - 1)} className="rounded-lg border border-white/50 p-3 disabled:opacity-35"><FiArrowLeft/></button><button type="button" aria-label="Next admission steps" disabled={start >= steps.length - 3} onClick={() => setIndex(start + 1)} className="rounded-lg border border-white/50 p-3 disabled:opacity-35"><FiArrowRight/></button></div>}
  <div className="mt-8 grid gap-5 md:grid-cols-3" aria-live="polite">{steps.slice(start, start + 3).map((step, i) => <div key={`${step.title}-${start+i}`} className="relative border-t border-white/40 pt-6"><span aria-hidden className="absolute -top-2 left-0 h-4 w-4 rounded-full border-2 border-white bg-[#00aaa7]"/><p className="mb-3 text-sm font-semibold text-[#8ce3d9]">Step {start + i + 1}</p><article className="flex h-[calc(100%-2rem)] gap-4 rounded-xl border border-white/20 bg-[#0c2535]/65 p-5 backdrop-blur-sm"><span aria-hidden className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/10 text-xl text-[#8ce3d9]"><FiFileText/></span><div><h3 className="text-lg font-bold">{step.title}</h3><p className="mt-3 text-sm leading-relaxed text-white/80">{step.description}</p></div></article></div>)}</div>
  <div className="mt-10 text-center"><ModalTrigger variant="custom" className="rounded-lg bg-[#00999e] px-7 py-3 font-bold text-white transition hover:bg-[#00aeb1]">Start Your Admission Process <span aria-hidden>→</span></ModalTrigger></div>
  </div></ContainerWrapper></section>;
}
