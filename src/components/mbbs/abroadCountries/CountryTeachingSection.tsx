"use client";

import Image from "next/image";
import ContainerWrapper from "@/components/ContainerWrapper";
import ModalTrigger from "@/components/ModalTrigger";
import { useStickyChromeOffset } from "@/hooks/useStickyChromeOffset";
import type { AbroadFullPageCopy } from "@/constants/abroad/abroadFullPageRegistry";

export default function CountryTeachingSection({
  content,
  syllabus,
}: {
  content: AbroadFullPageCopy["teaching"];
  syllabus: AbroadFullPageCopy["syllabus"];
}) {
  const offset = useStickyChromeOffset();
  const years = syllabus.years;
  const groups = Array.from({ length: Math.ceil(years.length / 2) }, (_, i) =>
    years.slice(i * 2, i * 2 + 2),
  );
  return (
    <section
      id="teaching-methodology"
      aria-labelledby="teaching-methodology-heading"
      className="scroll-mt-36 bg-white py-10 md:py-14"
    >
      <ContainerWrapper>
        <div className="mx-auto max-w-7xl">
          <p className="flex items-center gap-3 type-eyebrow text-primary-button">
            <span aria-hidden className="h-px w-8 bg-current" />
            {content.eyebrow}
          </p>
          <h2
            id="teaching-methodology-heading"
            className="mt-3 type-section-title text-[#102941]"
          >
            {content.titlePrimary}{" "}
            <span className="text-primary-button">{content.titleAccent}</span>
          </h2>
          {content.intro && (
            <p className="type-section-copy mt-3 max-w-5xl text-[#455e70]">
              {content.intro}
            </p>
          )}
          <div className="mt-8 grid items-start gap-8 lg:grid-cols-2 lg:gap-14">
            <div className="space-y-4">
              {content.items.map((item, index) => (
                <article
                  key={`${item.title}-${index}`}
                  style={{ top: offset + 56 + index * 12 }}
                  className="rounded-2xl border border-[#d7e8e7] bg-white p-6 sm:p-8 lg:sticky"
                >
                  <h3 className="text-[1.3125rem] font-bold leading-snug text-primary-button">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-base leading-relaxed text-[#455e70]">
                    {item.description}
                  </p>
                  <ModalTrigger
                    variant="custom"
                    className="mt-6 inline-flex min-h-11 items-center rounded-full bg-primary-button px-6 py-2.5 font-semibold text-white hover:bg-primary-button-hover"
                  >
                    Enquire Now <span aria-hidden>→</span>
                  </ModalTrigger>
                </article>
              ))}
            </div>
            <div
              style={{ top: offset + 72 }}
              className="relative h-72 overflow-hidden rounded-2xl bg-[#e8f5f3] shadow-lg sm:h-96 lg:sticky lg:h-[440px]"
            >
              <Image
                src="/images/whatismbbs.png"
                alt="Medical student"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
          </div>
          {groups.length > 0 && (
            <div className="mt-10 grid gap-6 rounded-2xl border border-[#a9deda] bg-[#f5fbfa] p-6 sm:p-8 md:grid-cols-3">
              {groups.map((group, i) => (
                <div
                  key={i}
                  className="md:border-r md:border-[#cce6e4] md:pr-5 last:border-0"
                >
                  <p className="inline-block rounded-full bg-primary-button px-3 py-1 text-base font-bold text-white">
                    {group.map((y) => y.yearLabel).join(" – ")}
                  </p>
                  {group.map((year, index) => (
                    <div key={`${year.yearLabel}-${index}`} className="mt-3">
                      <h3 className="text-[1.3125rem] font-bold leading-snug text-[#102941]">{year.title}</h3>
                      <p className="mt-1.5 text-base leading-relaxed text-[#455e70]">
                        {year.description}
                      </p>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>
      </ContainerWrapper>
    </section>
  );
}
