"use client";

import { MdArrowForward } from "react-icons/md";
import ContainerWrapper from "@/components/ContainerWrapper";
import ModalTrigger from "@/components/ModalTrigger";
import type { AbroadCountry } from "./AbroadHeroSection";
import {
  abroadDefaultWhyChooseMbbsContent,
  abroadDefaultWhyChooseMbbsSectionContent,
  type AbroadWhyChooseMbbsContent,
  type AbroadWhyChooseMbbsItem,
} from "@/constants/abroad/russiaAbroadConstent";

export type { AbroadWhyChooseMbbsContent, AbroadWhyChooseMbbsItem };

function Reason({
  reason,
  first = false,
}: {
  reason: AbroadWhyChooseMbbsItem;
  first?: boolean;
}) {
  return (
    <div className={`flex h-full flex-col pb-4 sm:pb-5 ${first ? "pt-2" : "pt-4 sm:pt-5"}`}>
      <h3 className="flex min-h-[3.625rem] items-start gap-2 text-[1.3125rem] font-bold leading-snug text-[#102941]">
        {reason.icon && (
          <span aria-hidden className="mt-0.5 shrink-0 text-xl leading-none">
            {reason.icon}
          </span>
        )}
        <span>{reason.title}</span>
      </h3>
      <p className="mt-1.5 text-base leading-relaxed text-[#455e70]">
        {reason.description}
      </p>
    </div>
  );
}

function ReasonList({ reasons }: { reasons: AbroadWhyChooseMbbsItem[] }) {
  const canScroll = reasons.length > 2;

  return (
    <div className="relative flex flex-col overflow-hidden rounded-3xl border border-[#d5ebe6] bg-[#f6fbfa] px-5 pt-3 pb-5 shadow-[0_16px_40px_rgba(16,41,65,0.05)] sm:px-6 sm:pb-6 lg:h-0 lg:min-h-full">
      <div className="relative min-h-0 flex-1">
        <ul className="overflow-y-auto overscroll-contain pr-3 max-lg:max-h-72 lg:h-full [scrollbar-color:#8fd4cc_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#8fd4cc]">
          {Array.from({ length: Math.ceil(reasons.length / 2) }, (_, index) => {
            const left = reasons[index * 2];
            const right = reasons[index * 2 + 1];
            return (
              <li
                key={left.title}
                className="grid items-stretch border-t border-[#d3e6e1] first:border-t-0 sm:grid-cols-2 sm:gap-x-8"
              >
                <Reason reason={left} first={index === 0} />
                {right && (
                  <div className="h-full border-t border-[#d3e6e1] sm:border-t-0">
                    <Reason reason={right} first={index === 0} />
                  </div>
                )}
              </li>
            );
          })}
        </ul>
        {canScroll && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#f6fbfa] to-transparent"
          />
        )}
      </div>
    </div>
  );
}

export default function WhyChooseMbbs({
  country,
  content,
}: {
  country: AbroadCountry;
  content?: AbroadWhyChooseMbbsContent;
}) {
  const section = content?.section ?? abroadDefaultWhyChooseMbbsSectionContent;
  const reasons = content?.reasons?.length
    ? content.reasons
    : abroadDefaultWhyChooseMbbsContent;
  const eyebrow = section.eyebrow.replace(/\{country\}/g, country.title);
  const subtitle = section.subtitle.replace(/\{country\}/g, country.title);

  return (
    <section
      id="why-choose-mbbs-abroad"
      aria-labelledby="why-choose-mbbs-title"
      className="scroll-mt-36 bg-white py-[46px]"
    >
      <ContainerWrapper>
        <div className="grid items-stretch gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-14">
          <header className="flex flex-col lg:pb-[50px]">
            <p className="flex items-center gap-3 type-eyebrow text-primary-button">
              <span aria-hidden className="h-px w-8 bg-current" />
              {eyebrow}
            </p>
            <h2
              id="why-choose-mbbs-title"
              className="mt-3 type-section-title text-[#102941]"
            >
              {section.titleLead}
              <span className="text-primary-button">{country.title}</span>{" "}
              {section.titleTrail}
            </h2>
            <p className="type-section-copy mt-4 max-w-prose text-[#455e70]">{subtitle}</p>
            <ModalTrigger
              variant="custom"
              aria-label={`Enquire about MBBS in ${country.title}`}
              className="mt-6 inline-flex min-h-11 w-fit cursor-pointer items-center justify-center gap-2 self-start rounded-full bg-primary-button px-5 py-2.5 font-semibold text-white hover:bg-primary-button-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-button-hover"
            >
              Enquire Now <MdArrowForward aria-hidden />
            </ModalTrigger>
          </header>
          {reasons.length > 0 && <ReasonList reasons={reasons} />}
        </div>
      </ContainerWrapper>
    </section>
  );
}
