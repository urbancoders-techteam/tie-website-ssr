"use client";

import { useState } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import ContainerWrapper from "@/components/ContainerWrapper";
import type { AbroadRegulatoryFrameworkContent } from "@/constants/abroad/russiaAbroadConstent";

export default function RulesAndComplainsAbroad({
  content,
}: {
  content: AbroadRegulatoryFrameworkContent;
}) {
  const [start, setStart] = useState(0);
  const last = Math.max(0, content.rules.length - 3);

  return (
    <section
      className="scroll-mt-36 bg-white py-10 md:py-14"
      aria-labelledby="regulatory-framework-heading"
    >
      <ContainerWrapper>
        <div className="mx-auto max-w-7xl">
          <header className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-button">
              {content.eyebrow}
            </p>
            <h2
              id="regulatory-framework-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-[#102941] md:text-4xl"
            >
              {content.titlePrimary}{" "}
              <span className="text-primary-button">{content.titleAccent}</span>
            </h2>
            <p className="mt-3 leading-relaxed text-[#455e70]">{content.subtitle}</p>
          </header>

          <article className="mt-8 rounded-2xl border-l-[6px] border-primary-button bg-[#eaf8f4] p-6 md:p-8">
            <h3 className="text-2xl font-bold text-[#102941]">
              What is the NMC Gazette?
            </h3>
            <p className="mt-4 leading-relaxed text-[#455e70]">
              The National Medical Commission publishes regulations relevant to
              Indian students pursuing medical qualifications abroad. Review the
              applicable official guidance and your chosen programme’s details
              before applying.
            </p>
          </article>

          <div
            id="nmc-compliance"
            className="mt-12 flex flex-wrap items-end justify-between gap-4"
          >
            <h3 className="text-2xl font-bold text-[#102941] md:text-3xl">
              NMC <span className="text-primary-button">Compliance</span>
            </h3>
            {content.rules.length > 3 && (
              <div className="flex gap-2">
                <button
                  type="button"
                  aria-label="Previous NMC rules"
                  disabled={start === 0}
                  onClick={() => setStart(Math.max(0, start - 1))}
                  className="grid size-11 place-items-center rounded-full border border-[#bbd8d0] bg-white text-icon-accent hover:bg-[#e4f4ef] disabled:opacity-30"
                >
                  <FiArrowLeft />
                </button>
                <button
                  type="button"
                  aria-label="Next NMC rules"
                  disabled={start >= last}
                  onClick={() => setStart(Math.min(last, start + 1))}
                  className="grid size-11 place-items-center rounded-full border border-[#bbd8d0] bg-white text-icon-accent hover:bg-[#e4f4ef] disabled:opacity-30"
                >
                  <FiArrowRight />
                </button>
              </div>
            )}
          </div>

          <div aria-live="polite" className="mt-6 grid gap-4 md:grid-cols-3">
            {content.rules.slice(start, start + 3).map((rule, index) => (
              <article
                key={`${rule.title}-${index}`}
                className="rounded-2xl border border-[#cfe5e4] bg-[#f7fbfb] p-6"
              >
                <span aria-hidden className="text-2xl">
                  {rule.icon}
                </span>
                <h4 className="mt-4 text-lg font-bold text-[#102941]">
                  {rule.title}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-[#455e70] sm:text-base">
                  {rule.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border-l-[6px] border-[#dda933] bg-[#fff9e9] p-6">
            <h3 className="text-xl font-bold text-[#8d681c]">
              Official information
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#455e70]">
              Check the latest requirements with the relevant authorities and
              your university.
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              {content.officialLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-primary-button underline underline-offset-4 hover:text-primary-button-hover"
                >
                  {link.label} ↗
                </a>
              ))}
            </div>
          </div>
        </div>
      </ContainerWrapper>
    </section>
  );
}
