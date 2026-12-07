"use client";

import { useRef, useState } from "react";
import { FiArrowLeft, FiArrowRight, FiPlay } from "react-icons/fi";
import ContainerWrapper from "@/components/ContainerWrapper";
import type { AbroadFullPageCopy } from "@/constants/abroad/abroadFullPageRegistry";

type ShortVideo = { id: string; title: string };
// Add actual YouTube video IDs here for each country when the Shorts are available.
const shortsByCountry: Record<string, ShortVideo[]> = {};

function ShortCard({ video }: { video: ShortVideo }) {
 const [playing, setPlaying] = useState(false);
 return <article className="relative aspect-[9/16] w-[70vw] max-w-[260px] shrink-0 snap-start overflow-hidden rounded-2xl bg-[#102c3b] sm:w-[230px] lg:w-[calc((100%-3rem)/4)] lg:max-w-none">
  {playing ? <iframe title={video.title} src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.id)}?autoplay=1&playsinline=1`} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen className="h-full w-full border-0" /> : <button type="button" onClick={() => setPlaying(true)} aria-label={`Play ${video.title}`} className="group relative flex h-full w-full items-center justify-center overflow-hidden text-left text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#70ded5]">
   {/* YouTube provides the thumbnail for each actual video ID. */}
   {/* eslint-disable-next-line @next/next/no-img-element */}<img src={`https://i.ytimg.com/vi/${encodeURIComponent(video.id)}/hqdefault.jpg`} alt="" className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-105"/>
   <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#071b26] via-[#071b26]/15 to-[#071b26]/20"/><span aria-hidden className="relative flex h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-black/25"><FiPlay className="ml-1 h-6 w-6"/></span><span className="absolute inset-x-0 bottom-0 p-5 text-lg font-bold">{video.title}</span>
  </button>}
 </article>;
}

export default function OurStoriesAbroad({ content, sectionSlug }: { content: AbroadFullPageCopy["stories"]; sectionSlug?: string }) {
 const scroll = useRef<HTMLDivElement>(null);
 const videos = (shortsByCountry[sectionSlug ?? ""] ?? []).filter(video => /^[A-Za-z0-9_-]{11}$/.test(video.id));
 const move = (direction: number) => scroll.current?.scrollBy({ left: direction * (scroll.current.clientWidth * 0.75), behavior: "smooth" });
 return <section id={sectionSlug ? `our-stories-${sectionSlug}` : "our-stories-abroad"} aria-labelledby="our-stories-heading" className="bg-[#f5f9f8] py-14 md:py-20"><ContainerWrapper><div className="mx-auto max-w-7xl"><div className="flex flex-wrap items-end justify-between gap-5"><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#00999e]">{content.eyebrow}</p><h2 id="our-stories-heading" className="mt-3 text-3xl font-bold text-[#102941] md:text-4xl">{content.titlePrimary} <span className="text-[#00999e]">{content.titleAccent}</span></h2></div>{videos.length > 1 && <div className="flex gap-2"><button type="button" aria-label="Previous videos" onClick={() => move(-1)} className="rounded-lg border border-[#00999e] p-3 text-[#008b90]"><FiArrowLeft/></button><button type="button" aria-label="Next videos" onClick={() => move(1)} className="rounded-lg border border-[#00999e] p-3 text-[#008b90]"><FiArrowRight/></button></div>}</div>
 {videos.length > 0 ? <div ref={scroll} role="region" aria-label="Student video testimonials" tabIndex={0} className="mt-8 flex snap-x gap-4 overflow-x-auto pb-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00999e]">{videos.map(video => <ShortCard key={video.id} video={video}/>)}</div> : <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">{Array.from({length: 4}, (_, i) => <div key={i} className="flex aspect-[9/16] flex-col items-center justify-center rounded-2xl border border-[#d4e8e6] bg-gradient-to-br from-[#eaf6f4] to-[#d9eeeb] text-[#56817f]"><span aria-hidden className="flex h-14 w-14 items-center justify-center rounded-full border border-[#86bcb6]"><FiPlay className="ml-1 h-6 w-6"/></span><p className="mt-4 text-sm font-semibold">Video coming soon</p></div>)}</div>}
 </div></ContainerWrapper></section>;
}
