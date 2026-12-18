"use client";

import { useState } from "react";
import Image from "next/image";
import { FiArrowRight, FiChevronDown, FiChevronRight, FiChevronUp } from "react-icons/fi";
import ContainerWrapper from "@/components/ContainerWrapper";
import ModalTrigger from "@/components/ModalTrigger";
import type { AbroadConsiderBeforeContent } from "@/constants/abroad/russiaAbroadConstent";

export default function ConsiderBeforeAbroad({
  content,
}: {
  content: AbroadConsiderBeforeContent;
}) {
  const items = content.points?.length
    ? content.points.map((point) => ({ ...point, icon: "✦" }))
    : [
        ...content.advantages.map((description, index) => ({
          title: `${content.advantagesTitle} ${index + 1}`,
          description,
          icon: "✦",
        })),
        ...content.challenges.map((description, index) => ({
          title: `${content.challengesTitle} ${index + 1}`,
          description,
          icon: "◎",
        })),
      ];
  const [activeIndex, setActiveIndex] = useState(0);
  const active = items[activeIndex] ?? items[0];
  const halfway = Math.ceil(items.length / 2);

  const renderCards = (start: number, end: number) => (
    <div className="grid gap-3 md:grid-cols-3">
      {items.slice(start, end).map((item, offset) => {
        const index = start + offset;
        const selected = index === activeIndex;
        return (
          <button
            key={`${item.title}-${index}`}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-pressed={selected}
            className={`flex min-h-20 items-center gap-3 rounded-xl border p-4 text-left font-semibold transition ${
              selected
                ? "border-primary-button bg-primary-button text-white"
                : "border-[#dce8eb] bg-white text-[#263f50] hover:bg-[#eef8f7]"
            }`}
          >
            <span
              aria-hidden
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-xl ${
                selected ? "bg-white/20" : "bg-[#e5f5f2] text-icon-accent"
              }`}
            >
              {item.icon}
            </span>
            <span className="flex-1">{item.title}</span>
            {selected ? (
              index < halfway ? (
                <FiChevronDown aria-hidden />
              ) : (
                <FiChevronUp aria-hidden />
              )
            ) : (
              <FiChevronRight aria-hidden />
            )}
          </button>
        );
      })}
    </div>
  );

  return (
    <section
      aria-labelledby="consider-before-heading"
      className="scroll-mt-36 bg-white py-10 md:py-14"
    >
      <ContainerWrapper>
        <div className="mx-auto max-w-7xl">
          <header>
            <p className="flex items-center gap-3 type-eyebrow text-primary-button">
              <span aria-hidden className="h-px w-8 bg-current" />
              {content.eyebrow}
            </p>
            <h2
              id="consider-before-heading"
              className="mt-3 type-section-title text-[#102941]"
            >
              {content.title}
            </h2>
            <p className="type-section-copy mt-3 text-[#455e70]">{content.subtitle}</p>
          </header>

          {active && (
            <>
              <div className="mt-8">{renderCards(0, halfway)}</div>
              <article
                aria-live="polite"
                className="my-5 grid items-center gap-6 overflow-hidden rounded-2xl border border-[#c8dcd6] bg-[#103541] p-5 text-white sm:p-7 md:grid-cols-[220px_1fr]"
              >
                <div className="relative h-44 overflow-hidden rounded-xl">
                  <Image
                    src="/images/whatismbbs.png"
                    alt=""
                    fill
                    sizes="220px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-[1.3125rem] font-bold leading-snug">{active.title}</h3>
                  <p className="mt-1.5 text-base leading-relaxed text-white/90">
                    {active.description}
                  </p>
                </div>
              </article>
              {renderCards(halfway, items.length)}
            </>
          )}

          <div className="mt-8">
            <ModalTrigger
              variant="custom"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary-button px-6 py-2.5 font-bold text-white hover:bg-primary-button-hover"
            >
              Start Your MBBS Journey <FiArrowRight aria-hidden />
            </ModalTrigger>
          </div>
        </div>
      </ContainerWrapper>
    </section>
  );
}
