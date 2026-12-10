"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import ModalTrigger from "@/components/ModalTrigger";
import GuideCarousel from "@/components/study-abroad/country/guide/GuideCarousel";

export type DirectoryUniversity = { name: string; slug: string; image?: string };
function UniversityCard({ item, countrySlug }: { item: DirectoryUniversity; countrySlug: string }) {
  const [imageError, setImageError] = useState(false);
  return <article className="flex self-stretch flex-col overflow-hidden rounded-xl border border-[#dfe9e7] bg-white shadow-[0_12px_30px_rgba(15,45,55,.05)]">
    <div className="relative h-52 overflow-hidden bg-[#e6f4f1]">{item.image && !imageError ? <Image src={item.image} alt={`${item.name} campus`} fill sizes="(max-width: 600px) 90vw, 33vw" className="object-cover" onError={() => setImageError(true)} /> : <div className="grid h-full place-items-center text-lg font-semibold text-[#007f83]">{item.name}</div>}</div>
    <div className="flex flex-1 flex-col p-6"><div className="flex min-h-14 items-center gap-4"><span aria-hidden className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-[#d9e9e7] bg-[#f2faf8] font-bold text-[#00868c]">{item.name.slice(0,1)}</span><h3 className="text-xl font-bold text-[#20343d]">{item.name}</h3></div>
      <dl className="mb-6 mt-6 grid grid-cols-3 gap-2 border-t border-[#e4eceb] pt-5">{["Founded", "Rank", "Acceptance"].map(label => <div key={label} className="rounded-lg bg-[#f5f9f8] p-3"><dt className="text-xs font-semibold text-[#526a6d]">{label}</dt><dd className="mt-2 text-sm font-semibold text-[#24474b]">—</dd></div>)}</dl>
      <Link href={`/universities/study-abroad/${encodeURIComponent(countrySlug)}/${encodeURIComponent(item.slug)}`} className="mt-auto block rounded-lg border border-[#a7d5d0] px-4 py-3 text-center font-semibold text-[#007f83] transition hover:bg-[#00868c] hover:text-white">View University</Link>
    </div>
  </article>;
}
export default function OtherStudyUniversities({ country, countrySlug, universities }: { country: string; countrySlug: string; universities: DirectoryUniversity[] }) {
  return <section id="other-universities" className="scroll-mt-36 bg-[#f7fafa] pt-8 pb-2 md:pt-12 md:pb-2"><div className="mx-auto max-w-7xl px-4 sm:px-6"><h2 className="text-3xl font-bold tracking-tight text-[#102941] md:text-[40px]">Explore Other <span className="text-[#00898e]">Universities</span></h2><div className="mt-6 h-1 w-20 rounded-full bg-[#00999e]"/><p className="mt-7 max-w-5xl text-base leading-relaxed text-[#52657a] md:text-lg">Explore other universities in {country} and compare your study options.</p><div className="relative">{universities.length ? <GuideCarousel label="other universities">{universities.map(item => <UniversityCard key={item.slug} item={item} countrySlug={countrySlug}/>)}</GuideCarousel> : <p className="mt-8 text-[#52657a]">Other universities are not available in this directory yet.</p>}<div className={`mt-3 text-center ${universities.length ? "sm:absolute sm:bottom-0 sm:left-1/2 sm:mt-0 sm:-translate-x-1/2" : ""}`}><ModalTrigger variant="custom" text="Start Your Journey" className="inline-flex rounded-lg bg-[#00868c] px-7 py-3 font-semibold text-white hover:bg-[#006f74]" /></div></div></div></section>;
}
