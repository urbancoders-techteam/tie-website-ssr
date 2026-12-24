"use client";

import StudyReasons from "@/components/StudyReasons";
import React from "react";
import { sectionShell } from "./countrySectionUi";

export type WhyStudyCardIcon =
  "graduation" | "bolt" | "flight" | "globe" | "briefcase" | "science";

export type WhyStudyCard = {
  icon: WhyStudyCardIcon;
  title: string;
  description: string;
  featured?: boolean;
};

export type WhyStudyKeyFact = {
  badge: string;
  label: string;
  text: string;
  highlightPhrases?: string[];
};

export type WhyStudyCta = {
  heading: string;
  subtext: string;
  buttonText: string;
};

export type WhyStudyProps = {
  id?: string;
  title: string;
  intro: string[];
  cards: WhyStudyCard[];
  keyFact: WhyStudyKeyFact;
  cta: WhyStudyCta;
  className?: string;
};

function highlightText(text: string, phrases: string[]) {
  if (!phrases.length) return text;

  let nodes: React.ReactNode[] = [text];
  phrases.forEach((phrase) => {
    nodes = nodes.flatMap((node, i) => {
      if (typeof node !== "string") return [node];
      const parts = node.split(phrase);
      if (parts.length === 1) return [node];
      const out: React.ReactNode[] = [];
      parts.forEach((part, idx) => {
        if (part) out.push(part);
        if (idx < parts.length - 1) {
          out.push(
            <strong
              key={`${phrase}-${i}-${idx}`}
              className="font-bold text-[#007f83]"
            >
              {phrase}
            </strong>,
          );
        }
      });
      return out;
    });
  });
  return nodes;
}

export default function WhyStudy({
  id = "country-why-study",
  title,
  intro,
  cards,
  keyFact,
  cta,
  className = "",
}: WhyStudyProps) {
  if (!cards.length) return null;

  const headingId = `${id}-heading`;
  const [lead, destination, trail] = title.split(/(?<= in )(.+?)(?= for |\?)/);

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={sectionShell(className)}
    >
      <StudyReasons
        headingId={headingId}
        eyebrow="Why this destination"
        heading={
          <>
            {lead}
            <span className="text-primary-button">{destination}</span>
            {trail}
          </>
        }
        subtitle={intro[0]}
        reasons={cards}
        enquiryLabel={cta.buttonText}
        buttonText={cta.buttonText.replace(/\s*→$/, "")}
      />
      {intro.slice(1).map((paragraph) => (
        <p key={paragraph} className="mt-4 text-base text-[#455e70]">
          {paragraph}
        </p>
      ))}
      <div className="mt-5 flex overflow-hidden rounded-xl border border-[#cbecef] bg-[#f0fafb] lg:mt-[0.85rem]">
        <div className="w-[5px] shrink-0 bg-[#00999e]" aria-hidden />
        <p className="px-[1.15rem] py-4 text-[0.9375rem] leading-[1.7] text-slate-600 lg:px-[0.85rem] lg:py-3 lg:text-[0.8125rem] lg:leading-snug">
          <span className="mr-1.5 inline-flex items-center justify-center rounded bg-[#00999e] px-1.5 py-0.5 align-middle text-[0.7rem] font-extrabold text-white">
            {keyFact.badge}
          </span>
          <strong className="font-bold text-[#00999e]">{keyFact.label}</strong>{" "}
          {highlightText(keyFact.text, keyFact.highlightPhrases ?? [])}
        </p>
      </div>

      <div className="relative mt-6 overflow-hidden rounded-[1.25rem] bg-gradient-to-br from-[#0a4d52] via-[#0d6b6f] to-[#00999e] px-6 py-7 after:pointer-events-none after:absolute after:right-[-3rem] after:top-1/2 after:h-56 after:w-56 after:-translate-y-1/2 after:rounded-full after:bg-white/[0.08] lg:mt-4 lg:px-4 lg:py-[1.15rem]">
        <div className="relative z-[1] max-w-xl">
          <h3 className="text-[clamp(1.1rem,2vw,1.35rem)] font-extrabold leading-snug text-white lg:text-[1.0625rem]">
            {cta.heading}
          </h3>
          <p className="mt-2 text-[0.9375rem] leading-relaxed text-white/90 lg:mt-[0.35rem] lg:text-[0.8125rem]">
            {cta.subtext}
          </p>
        </div>
      </div>
    </section>
  );
}
