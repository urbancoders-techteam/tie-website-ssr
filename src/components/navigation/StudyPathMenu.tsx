"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FiArrowRight, FiBookOpen, FiChevronDown, FiGlobe, FiSearch } from "react-icons/fi";
import { getUniversityDirectory, universityGroups } from "@/constants/navigation/universityDirectory";

export default function StudyPathMenu({ groupIndex, mobile = false, onNavigate }: { groupIndex: 0 | 1; mobile?: boolean; onNavigate?: () => void }) {
  const group = universityGroups[groupIndex];
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const [countryQuery, setCountryQuery] = useState("");
  const [universityQuery, setUniversityQuery] = useState("");
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const pageIndex = group.countries.findIndex((item) => {
    const path = pathname.toLowerCase();
    const href = item.href.toLowerCase();
    const slug = item.slug.toLowerCase();
    const universitiesPath = `/universities/${groupIndex === 0 ? "mbbs" : "study-abroad"}/${slug}`;
    return path === href || path.startsWith(`${href}/`) || path === universitiesPath || path.startsWith(`${universitiesPath}/`);
  });
  const chosen = hovered ?? pageIndex;
  const country = group.countries[chosen >= 0 ? chosen : 0];
  const isChosen = (index: number) => chosen === index;
  const countries = group.countries.map((item, index) => ({ item, index })).filter(({ item }) => item.name.toLowerCase().includes(countryQuery.trim().toLowerCase()));
  const universities = getUniversityDirectory(groupIndex, country.slug).filter(item => item.name.toLowerCase().includes(universityQuery.trim().toLowerCase()));
  const previewCountry = (index: number) => {
    setHovered((current) => {
      if (current !== index) setUniversityQuery("");
      return index;
    });
  };
  const shut = () => { setOpen(false); setHovered(null); };
  const active = groupIndex === 0
    ? pathname === "/mbbs" || pathname.startsWith("/mbbs/abroad") || pathname.startsWith("/universities/mbbs/")
    : pathname === "/study-abroad" || pathname.startsWith("/study-abroad/country/") || pathname.startsWith("/universities/study-abroad/");
  const close = () => { shut(); onNavigate?.(); };

  useEffect(() => {
    const dismiss = (event: PointerEvent) => { if (!root.current?.contains(event.target as Node)) shut(); };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, []);

  return (
    <div ref={root} className={mobile ? "py-2" : "relative"}
      onMouseEnter={() => { if (!mobile) setOpen(true); }}
      onMouseLeave={() => { if (!mobile) shut(); }}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) shut(); }}
      onKeyDown={event => { if (event.key === "Escape") { shut(); trigger.current?.focus(); } }}>
      <button ref={trigger} type="button" aria-expanded={open} onClick={() => { if (open) setHovered(null); setOpen(!open); }}
        className={`flex items-center gap-1 whitespace-nowrap border-b-[3px] pb-1 font-medium ${mobile ? "text-base" : "text-sm xl:text-[15px]"} ${active ? "border-[#00999E] text-[#00999E]" : "border-transparent text-black hover:text-[#00999E]"}`}>
        {group.label}<FiChevronDown aria-hidden className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className={mobile ? "mt-3" : "absolute left-[calc(50%+200px)] top-full z-50 w-[660px] max-w-[90vw] -translate-x-1/2 pt-4"}>
        <div className="overflow-hidden rounded-[20px] border border-[#d1e8e7] bg-white shadow-[0_24px_70px_-20px_rgba(8,38,54,0.42)]">
          <div className="relative overflow-hidden bg-gradient-to-r from-[#0b2939] via-[#103d48] to-[#007c80] px-5 py-4 text-white sm:px-6">
            <div aria-hidden className="pointer-events-none absolute -right-5 -top-12 h-36 w-36 rounded-full border border-white/10 shadow-[0_0_0_22px_rgba(255,255,255,0.035),0_0_0_45px_rgba(255,255,255,0.025)]" />
            <div className="relative flex items-center gap-3">
              <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-xl">{group.icon}</span>
              <div><p className="text-[10px] font-bold uppercase tracking-[0.19em] text-[#78e0d7]">Your next chapter starts here</p><p className="mt-0.5 text-base font-bold">Explore {group.label}</p></div>
            </div>
          </div>
          <div className={mobile ? "" : "grid grid-cols-[240px_minmax(0,1fr)]"}>
          <div className={`bg-[#f2f9f9] p-4 ${mobile ? "border-b" : "border-r"} border-[#dbe9eb]`}>
            <div className="mb-3 flex items-center gap-2 text-[#007f83]"><FiGlobe aria-hidden /><h2 className="text-[10px] font-bold uppercase tracking-[0.16em]">Choose a destination</h2><span className="ml-auto rounded-full bg-[#dcefed] px-2 py-0.5 text-[10px] font-bold">{group.countries.length}</span></div>
            <div className="relative mb-3"><FiSearch aria-hidden className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6a9999]" /><input type="search" aria-label={`Search ${group.label} countries`} placeholder="Search country…" value={countryQuery} onChange={event => setCountryQuery(event.target.value)} className="w-full rounded-xl border border-[#d5e8e7] bg-white py-2.5 pl-9 pr-3 text-sm text-[#24434e] outline-none placeholder:text-slate-400 focus:border-[#00999E] focus:ring-2 focus:ring-[#00999E]/20" /></div>
            <ul className="max-h-[240px] space-y-1 overflow-y-auto pr-1">
              {countries.map(({ item, index }) => <li key={item.slug} onMouseEnter={() => { if (!mobile) previewCountry(index); }} onFocus={() => previewCountry(index)} className={`flex items-center rounded-xl transition duration-200 ${isChosen(index) ? "bg-[#103d48] text-white shadow-[0_4px_12px_rgba(15,61,72,0.16)]" : "text-[#34505c] hover:bg-white"}`}>
                <Link href={item.href} onClick={close} className="flex min-w-0 flex-1 items-center gap-2 px-3 py-2.5 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00999E]"><span aria-hidden className="text-lg">{item.flag}</span><span>{item.name}</span></Link>
                <button type="button" aria-label={`Show universities in ${item.name}`} aria-pressed={isChosen(index)} onClick={() => previewCountry(index)} className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00999E] ${isChosen(index) ? "text-[#78e0d7] hover:bg-white/10" : "text-[#659596] hover:bg-[#e4f7f6]"}`}><FiArrowRight aria-hidden /></button>
              </li>)}
              {countries.length === 0 && <li className="px-3 py-4 text-sm text-slate-500">No countries found.</li>}
            </ul>
            <Link href={group.href} onClick={close} className="group mt-4 flex items-center justify-between gap-2 rounded-xl bg-[#00999E] px-3 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#007c80]">Explore {group.label}<FiArrowRight aria-hidden className="transition-transform group-hover:translate-x-1" /></Link>
          </div>
          <div className="min-w-0 p-4 sm:p-5">
            <div className="mb-4 flex items-center gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e4f7f6] text-icon-accent"><FiBookOpen aria-hidden className="h-5 w-5" /></span><div><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#00999E]">Find your university</p><h2 className="mt-0.5 text-base font-bold text-[#102c3b]">{chosen >= 0 ? `Universities in ${country.name}` : "Choose a destination"}</h2></div></div>
            {chosen < 0 ? <p className="py-6 text-sm leading-relaxed text-[#5d7380]">Hover a country to see its universities.</p> : <>
            <div className="relative mb-3"><FiSearch aria-hidden className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6a9999]" /><input type="search" aria-label={`Search universities in ${country.name}`} placeholder="Search university…" value={universityQuery} onChange={event => setUniversityQuery(event.target.value)} className="w-full rounded-xl border border-[#d5e8e7] bg-[#f8fbfb] py-2.5 pl-9 pr-3 text-sm text-[#24434e] outline-none placeholder:text-slate-400 focus:border-[#00999E] focus:ring-2 focus:ring-[#00999E]/20" /></div>
            <ul className="max-h-[280px] space-y-2 overflow-y-auto pr-1">{universities.map((item, index) => <li key={item.slug}><Link href={`/universities/${groupIndex === 0 ? "mbbs" : "study-abroad"}/${country.slug.toLowerCase()}/${item.slug}`} onClick={close} className="group flex min-h-[50px] items-center gap-3 rounded-xl border border-[#e5eeee] bg-[#fbfdfd] px-3 py-2 text-sm font-semibold text-[#24434e] transition hover:border-[#8ed5d2] hover:bg-[#eaf8f7] hover:text-[#007f83] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00999E]"><span aria-hidden className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#e8f5f4] text-[10px] font-bold text-[#008e90]">{String(index + 1).padStart(2, "0")}</span><span className="min-w-0 flex-1">{item.name}</span><FiArrowRight aria-hidden className="h-4 w-4 shrink-0 text-[#8ca8aa] transition group-hover:translate-x-1 group-hover:text-icon-accent" /></Link></li>)}{universities.length === 0 && <li className="py-4 text-sm text-slate-500">{universityQuery.trim() ? "No universities found." : "No universities listed yet. Explore the country page for more information."}</li>}</ul>
            </>}
          </div>
          </div>
        </div>
      </div>}
    </div>
  );
}
