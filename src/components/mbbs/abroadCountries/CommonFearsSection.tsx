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

function FearList({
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
    <article className={`rounded-2xl border ${styles.border} ${styles.bg} p-6 sm:p-7`}>
      <p className={`text-xs font-bold uppercase tracking-[0.16em] ${styles.label}`}>
        {title}
      </p>
      <ul className="mt-5 divide-y divide-[#d9e6e2]">
        {items.map((item) => (
          <li key={item.title} className="flex items-start gap-3 py-4 first:pt-0 last:pb-0">
            <span aria-hidden className="mt-0.5 shrink-0 text-xl leading-none">
              {item.icon}
            </span>
            <div className="min-w-0">
              <h3 className="text-lg font-bold leading-snug text-[#102941]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-[#455e70]">
                {item.description}
              </p>
            </div>
          </li>
        ))}
      </ul>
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
      className="scroll-mt-36 bg-[#f7fbfa] py-10 md:py-14"
    >
      <ContainerWrapper>
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-button">
            {interpolateCountryTitle(section.eyebrow, title)}
          </p>
          <h2
            id="common-fears-title"
            className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#102941] md:text-4xl"
          >
            {section.titleLead}
            {title}
            {section.titleMiddle}
            <span className="text-primary-button">{section.titleAccent}</span>
            {section.titleTrail}
          </h2>
          <p className="mt-3 leading-relaxed text-[#455e70]">
            {interpolateCountryTitle(section.subtitle, title)}
          </p>
        </header>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <FearList title={content.painTitle} items={content.painPoints} tone="concern" />
          <FearList
            title={content.solutionTitle}
            items={content.solutions}
            tone="solution"
          />
        </div>
      </ContainerWrapper>
    </section>
  );
}
