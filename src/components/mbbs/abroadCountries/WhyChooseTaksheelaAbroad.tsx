"use client";

import { useRef } from "react";
import Slider from "react-slick";
import ContainerWrapper from "@/components/ContainerWrapper";
import type { AbroadFullPageCopy } from "@/constants/abroad/abroadFullPageRegistry";

export default function WhyChooseTaksheelaAbroad({ content, sectionSlug }: { content: AbroadFullPageCopy["whyTaksheela"]; sectionSlug?: string }) {
  const slider = useRef<Slider>(null);
  return <section id={sectionSlug ? `why-taksheela-${sectionSlug}` : "why-taksheela-abroad"} aria-labelledby="why-taksheela-heading" className="bg-[#f5faf9] py-8 md:py-10">
    <ContainerWrapper><div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
      <div>
        <h2 id="why-taksheela-heading" className="text-3xl font-bold leading-tight text-[#102941] md:text-4xl">{content.titlePrimary} <span className="text-[#00999e]">{content.titleAccent}</span></h2>
        <div className="mt-5 h-1 w-14 rounded bg-[#00999e]" />
        <p className="mt-5 leading-relaxed text-[#52657a]">{content.subtitle}</p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a href="tel:+919831241212" className="inline-block rounded-lg bg-[#00999e] px-6 py-3 font-semibold text-white hover:bg-[#007f83]">Call our Counsellor</a>
          {content.items.length > 1 && <div className="ml-auto flex gap-3"><button type="button" onClick={() => slider.current?.slickPrev()} aria-label="Previous reasons" className="rounded-lg border border-[#00999e] px-4 py-2 text-[#007f83] hover:bg-[#e5f5f3]">←</button><button type="button" onClick={() => slider.current?.slickNext()} aria-label="Next reasons" className="rounded-lg border border-[#00999e] px-4 py-2 text-[#007f83] hover:bg-[#e5f5f3]">→</button></div>}
        </div>
      </div>
      <div className="min-w-0">
        <Slider ref={slider} dots={false} arrows={false} infinite={content.items.length > 2} slidesToShow={2} slidesToScroll={1} responsive={[{ breakpoint: 640, settings: { slidesToShow: 1 } }]} className="[&_.slick-slide]:px-2 [&_.slick-track]:!flex [&_.slick-slide]:!h-auto [&_.slick-slide>div]:h-full">
          {content.items.map((item, index) => <div key={`${item.title}-${index}`} className="h-full"><article className="h-full min-h-[220px] rounded-2xl border border-[#cbe5e3] bg-white p-6 shadow-sm"><h3 className="text-xl font-bold text-[#102941]">{item.title}</h3><p className="mt-4 leading-relaxed text-[#52657a]">{item.description}</p></article></div>)}
        </Slider>
      </div>
    </div></ContainerWrapper>
  </section>;
}
