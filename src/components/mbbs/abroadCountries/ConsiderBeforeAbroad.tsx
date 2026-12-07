"use client";

import { useState } from "react";
import Image from "next/image";
import { FiChevronDown, FiChevronRight } from "react-icons/fi";
import ContainerWrapper from "@/components/ContainerWrapper";
import ModalTrigger from "@/components/ModalTrigger";
import type { AbroadConsiderBeforeContent } from "@/constants/abroad/russiaAbroadConstent";

export default function ConsiderBeforeAbroad({ content }: { content: AbroadConsiderBeforeContent }) {
  const items = [
    ...content.advantages.map((description, index) => ({ title: `${content.advantagesTitle} ${index + 1}`, description, icon: "✦" })),
    ...content.challenges.map((description, index) => ({ title: `${content.challengesTitle} ${index + 1}`, description, icon: "◎" })),
  ];
  const [activeIndex, setActiveIndex] = useState(0);
  const active = items[activeIndex] ?? items[0];
  const halfway = Math.ceil(items.length / 2);
  const renderCards = (start: number, end: number) => <div className="grid gap-3 md:grid-cols-3">{items.slice(start, end).map((item, offset) => {
    const index = start + offset;
    return <button key={`${item.title}-${index}`} type="button" onClick={() => setActiveIndex(index)} aria-pressed={index === activeIndex} className={`flex min-h-20 items-center gap-3 rounded-xl border p-4 text-left font-semibold transition ${index === activeIndex ? "border-[#008f91] bg-[#008f91] text-white" : "border-[#dce8eb] bg-white text-[#263f50] hover:bg-[#eef8f7]"}`}><span aria-hidden className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-xl ${index === activeIndex ? "bg-white/20" : "bg-[#e5f5f2] text-[#008f91]"}`}>{item.icon}</span><span className="flex-1">{item.title}</span>{index === activeIndex ? <FiChevronDown aria-hidden/> : <FiChevronRight aria-hidden/>}</button>;
  })}</div>;
  return <section aria-labelledby="consider-before-heading" className="bg-white py-14 md:py-20"><ContainerWrapper><div className="mx-auto max-w-7xl">
    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#00999e]">{content.eyebrow}</p><h2 id="consider-before-heading" className="mt-3 text-3xl font-bold leading-tight text-[#102941] md:text-4xl">{content.title}</h2><div className="mt-5 h-1 w-14 rounded bg-[#00999e]"/><p className="mt-5 max-w-5xl leading-relaxed text-[#52657a]">{content.subtitle}</p>
    {active && <><div className="mt-8">{renderCards(0, halfway)}</div>
    <article aria-live="polite" className="my-5 grid items-center gap-6 rounded-2xl bg-gradient-to-r from-[#0b2942] to-[#008f91] p-5 text-white sm:p-7 md:grid-cols-[220px_1fr]"><div className="relative h-44 overflow-hidden rounded-xl"><Image src="/images/whatismbbs.png" alt="" fill sizes="220px" className="object-cover"/></div><div><h3 className="text-xl font-bold sm:text-2xl">{active.title}</h3><p className="mt-3 leading-relaxed text-white/90">{active.description}</p></div></article>{renderCards(halfway, items.length)}</>}
    <div className="mt-8 text-center"><ModalTrigger variant="custom" className="rounded-lg bg-[#00999e] px-7 py-3 font-bold text-white hover:bg-[#007f83]">Start Your MBBS Journey <span aria-hidden>→</span></ModalTrigger></div>
  </div></ContainerWrapper></section>;
}
