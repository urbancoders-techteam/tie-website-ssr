"use client";

import { FiArrowRight } from "react-icons/fi";
import ContainerWrapper from "@/components/ContainerWrapper";
import ModalTrigger from "@/components/ModalTrigger";
import type { AbroadCountry } from "./AbroadHeroSection";
import {
  abroadDefaultQuickFactsContent,
  type AbroadQuickFactItem,
  type AbroadQuickFactsSectionContent,
} from "@/constants/abroad/russiaAbroadConstent";

export type { AbroadQuickFactItem };

const enquiryClass =
  "inline-flex min-h-11 w-fit shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-primary-button px-5 py-2.5 font-semibold text-white transition hover:bg-primary-button-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-button";

export default function QuickFactsAbroad({
  country,
  facts,
  section,
}: {
  country: AbroadCountry;
  facts?: AbroadQuickFactItem[];
  section?: AbroadQuickFactsSectionContent;
}) {
  const items = facts?.length ? facts : abroadDefaultQuickFactsContent;
  const featuredCount = items.length >= 6 ? 3 : 0;
  const featured = items.slice(0, featuredCount);
  const rest = items.slice(featuredCount);

  return (
    <section
      id="quick-facts-abroad"
      aria-labelledby="quick-facts-abroad-title"
      className="scroll-mt-36 bg-[#f3f8f7] py-8 text-[#102941] md:py-10"
    >
      <ContainerWrapper>
        <div className="motion-rise overflow-hidden rounded-[1.75rem] bg-white shadow-[0_18px_50px_rgba(16,41,65,0.06)] ring-1 ring-[#d5ebe6]">
          <div className="h-1 bg-primary-button" />
          <div className="grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
            <div className="flex flex-col px-6 py-7 sm:px-8 sm:py-8">
              {section?.eyebrow && (
                <p className="flex items-center gap-3 type-eyebrow text-primary-button">
                  <span aria-hidden className="h-px w-8 bg-current" />
                  {section.eyebrow}
                </p>
              )}
              <h2 id="quick-facts-abroad-title" className="mt-3 type-section-title">
                {section?.titleLead ?? `MBBS in ${country.title} —`}{" "}
                <span className="text-primary-button">
                  {section?.titleAccent ?? "Quick Facts"}
                </span>
              </h2>
              <p className="type-section-copy mt-3 max-w-xl text-[#455e70]">
                {section?.subtitle ??
                  `Explore key information about studying MBBS in ${country.title}.`}
              </p>
              <div className="mt-6 lg:mt-auto lg:pt-8">
                <ModalTrigger variant="custom" className={enquiryClass}>
                  Talk to our Counsellor <FiArrowRight aria-hidden />
                </ModalTrigger>
              </div>
            </div>

            {featured.length > 0 && (
              <div className="flex flex-col border-t border-[#e6f1ee] bg-[#f6fbfa] lg:border-t-0 lg:border-l">
                {featured.map((fact) => (
                  <article
                    key={fact.label}
                    className="flex flex-1 flex-col justify-center border-b border-[#e6f1ee] px-6 py-5 last:border-b-0 sm:px-7"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-sm font-semibold text-primary-button">
                        {fact.label}
                      </h3>
                      <span aria-hidden className="text-xl leading-none">
                        {fact.icon}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[1.35rem] font-bold leading-snug tracking-tight text-pretty text-[#102941]">
                      {fact.value}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>

          {rest.length > 0 && (
            <dl className="grid border-t border-[#e6f1ee] sm:grid-cols-2">
              {rest.map((fact) => (
                <div
                  key={fact.label}
                  className="border-b border-[#e6f1ee] px-6 py-4 transition-colors duration-200 last:border-b-0 hover:bg-[#f6fbfa] sm:px-7 sm:py-5 sm:odd:border-r sm:[&:nth-last-child(-n+2)]:border-b-0"
                >
                  <dt className="flex items-center gap-2.5 text-[0.9375rem] font-semibold text-[#102941]">
                    <span
                      aria-hidden
                      className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#f3faf8] text-lg"
                    >
                      {fact.icon}
                    </span>
                    {fact.label}
                  </dt>
                  <dd className="mt-1.5 pl-[2.625rem] text-base leading-relaxed text-[#455e70]">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </ContainerWrapper>
    </section>
  );
}
