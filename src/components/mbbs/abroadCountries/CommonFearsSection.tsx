"use client";

import ContainerWrapper from "@/components/ContainerWrapper";
import type { AbroadCountry } from "@/components/mbbs/abroadCountries/AbroadHeroSection";
import {
  abroadDefaultFearsContent,
  abroadDefaultFearsSectionContent,
  type AbroadFearsContent,
  type AbroadFearsItem,
} from "@/constants/abroad/russiaAbroadConstent";

interface CommonFearsSectionProps {
  country: AbroadCountry;
  /** Full section copy from `*AbroadConstent`. Defaults to `abroadDefaultFearsContent`. */
  fears?: AbroadFearsContent;
}

function interpolateCountryTitle(text: string, countryTitle: string) {
  return text.replace(/\{country\}/g, countryTitle);
}

function FearColumn({
  title,
  items,
  tone,
}: {
  title: string;
  items: AbroadFearsItem[];
  tone: "concern" | "solution";
}) {
  const styles =
    tone === "concern"
      ? {
          border: "border-[#e8d2d6]",
          bg: "bg-[#fff8f8]",
          label: "text-[#b44b5a]",
        }
      : {
          border: "border-[#c7e1dc]",
          bg: "bg-[#f3faf7]",
          label: "text-primary-button",
        };

  return (
    <article
      className={`rounded-2xl border ${styles.border} ${styles.bg} lg:row-span-full lg:grid lg:grid-rows-subgrid`}
    >
      <p
        className={`flex items-center gap-3 px-6 pb-5 pt-6 type-eyebrow sm:px-7 sm:pt-7 ${styles.label}`}
      >
        <span aria-hidden className="h-px w-8 bg-current" />
        {title}
      </p>
      {items.map((item, index) => (
        <div
          key={item.title}
          className={`mx-6 border-t border-[#d9e6e2] py-4 sm:mx-7 ${
            index === items.length - 1 ? "pb-6 sm:pb-7" : ""
          }`}
        >
          <div className="flex items-start gap-3">
            <span aria-hidden className="mt-0.5 shrink-0 text-xl leading-none">
              {item.icon}
            </span>
            <div className="min-w-0">
              <h3 className="text-[1.3125rem] font-bold leading-snug text-[#102941]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-base leading-relaxed text-[#455e70]">
                {item.description}
              </p>
            </div>
          </div>
        </div>
      ))}
    </article>
  );
}

export default function CommonFearsSection({
  country,
  fears,
}: CommonFearsSectionProps) {
  const content = fears ?? abroadDefaultFearsContent;
  const section = content.section ?? abroadDefaultFearsSectionContent;
  const { title } = country;

  return (
    <section
      id="common-fears-abroad"
      aria-labelledby="common-fears-title"
      className="scroll-mt-36 bg-[#f7fbfa] pt-10 pb-4 md:pt-14 md:pb-4"
    >
      <ContainerWrapper>
        <header>
          <p className="flex items-center gap-3 type-eyebrow text-primary-button">
            <span aria-hidden className="h-px w-8 bg-current" />
            {interpolateCountryTitle(section.eyebrow, title)}
          </p>
          <h2
            id="common-fears-title"
            className="mt-3 type-section-title text-[#102941]"
          >
            {section.titleLead}
            {title}
            {section.titleMiddle}
            <span className="text-primary-button">{section.titleAccent}</span>
            {section.titleTrail}
          </h2>
          <p className="type-section-copy mt-4 max-w-prose text-[#455e70]">
            {interpolateCountryTitle(section.subtitle, title)}
          </p>
        </header>

        <div
          className="mt-8 grid gap-6 lg:grid-cols-2 lg:gap-x-6 lg:gap-y-0 lg:[grid-template-rows:auto_repeat(var(--fear-count),auto)]"
          style={{ "--fear-count": Math.max(content.painPoints.length, content.solutions.length) } as React.CSSProperties}
        >
          <FearColumn title={content.painTitle} items={content.painPoints} tone="concern" />
          <FearColumn
            title={content.solutionTitle}
            items={content.solutions}
            tone="solution"
          />
        </div>
      </ContainerWrapper>
    </section>
  );
}
