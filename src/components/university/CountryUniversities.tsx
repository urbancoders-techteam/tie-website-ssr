"use client";

import { useId, useState, type ReactNode } from "react";
import Link from "next/link";
import { FiCalendar, FiMapPin, FiCreditCard } from "react-icons/fi";
import { FaChevronRight } from "react-icons/fa";
import ContainerWrapper from "@/components/ContainerWrapper";
import ModalTrigger from "@/components/ModalTrigger";
import UniversityImage from "./UniversityImage";

export type CountryUniversity = {
  id: string;
  name: string;
  abbreviation?: string;
  imageSrc?: string;
  established?: string;
  locationLine?: string;
  fees?: { label: string; value: string };
  description: string[];
  detailHref?: string;
  enquiry?: boolean;
};

type Props = {
  id: string;
  eyebrow: string;
  titlePrimary: string;
  titleAccent: string;
  intro: string;
  universities: CountryUniversity[];
  empty?: ReactNode;
  children?: ReactNode;
};

const actionClass =
  "mt-4 inline-flex max-w-full items-center gap-3 rounded-full bg-primary-button px-6 py-3 text-left font-semibold text-white transition hover:bg-primary-button-hover [overflow-wrap:anywhere]";

export default function CountryUniversities({
  id,
  eyebrow,
  titlePrimary,
  titleAccent,
  intro,
  universities,
  empty,
  children,
}: Props) {
  const titleId = id + "-title";
  const panelId = useId();
  const [selectedId, setSelectedId] = useState(universities[0]?.id);
  const selected =
    universities.find((item) => item.id === selectedId) ?? universities[0];
  const facts = [
    { label: "Founded", icon: FiCalendar, value: selected?.established },
    { label: "City", icon: FiMapPin, value: selected?.locationLine },
    ...(selected?.fees ? [{ ...selected.fees, icon: FiCreditCard }] : []),
  ].filter(({ value }) => value != null && String(value).trim() !== "");

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className="relative scroll-mt-36 bg-white py-10 md:py-14"
    >
      <ContainerWrapper>
        <div className="mx-auto max-w-7xl">
          <p className="flex items-center gap-3 type-eyebrow text-primary-button">
            <span aria-hidden className="h-px w-8 bg-current" />
            {eyebrow}
          </p>
          <h2 id={titleId} className="mt-3 type-section-title text-[#102941]">
            {titlePrimary}{" "}
            <span className="text-primary-button">{titleAccent}</span>
          </h2>
          <p className="type-section-copy mt-3 max-w-5xl text-[#455e70]">
            {intro}
          </p>
          {selected ? (
            <div className="mt-9 grid items-stretch gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12">
              <label className="block min-w-0 text-sm font-semibold text-[#294653] md:hidden">
                Choose a university
                <select
                  className="mt-2 block min-h-12 w-full rounded-lg border border-[#91b8b1] bg-white px-3 text-base text-[#102941]"
                  value={selected.id}
                  onChange={(event) => setSelectedId(event.target.value)}
                  aria-controls={panelId}
                >
                  {universities.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </label>
              <div
                role="tablist"
                aria-label="Choose a university"
                aria-orientation="vertical"
                className="hidden overflow-y-auto rounded-xl border border-[#dce8eb] bg-[#f7faf9] md:block max-lg:max-h-80 lg:h-0 lg:min-h-full"
              >
                {universities.map((university, index) => (
                  <button
                    key={university.id}
                    id={`${panelId}-${index}`}
                    type="button"
                    role="tab"
                    aria-selected={university.id === selected.id}
                    aria-controls={panelId}
                    tabIndex={university.id === selected.id ? 0 : -1}
                    onClick={() => setSelectedId(university.id)}
                    onKeyDown={(event) => {
                      if (
                        !["ArrowDown", "ArrowUp", "Home", "End"].includes(
                          event.key,
                        )
                      )
                        return;
                      event.preventDefault();
                      const next =
                        event.key === "Home"
                          ? 0
                          : event.key === "End"
                            ? universities.length - 1
                            : (index +
                                (event.key === "ArrowDown" ? 1 : -1) +
                                universities.length) %
                              universities.length;
                      setSelectedId(universities[next].id);
                      document.getElementById(`${panelId}-${next}`)?.focus();
                    }}
                    className={`flex w-full cursor-pointer focus-visible:-outline-offset-4 items-center gap-3 border-b border-[#dce8eb] px-4 py-2.5 text-left transition last:border-b-0 ${university.id === selected.id ? "bg-[#007f83] text-white" : "text-[#203c4c] hover:bg-[#e6f4f2]"}`}
                  >
                    <span
                      aria-hidden
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${university.id === selected.id ? "bg-white/20 text-white" : "bg-white text-icon-accent"}`}
                    >
                      {university.abbreviation?.slice(0, 4) ||
                        university.name
                          .split(/\s+/)
                          .filter((word) => /^[A-Z]/.test(word))
                          .map((word) => word[0])
                          .join("")
                          .slice(0, 4) ||
                        "UNI"}
                    </span>
                    <span className="min-w-0 flex-1 [overflow-wrap:anywhere] text-base font-semibold leading-snug">
                      {university.name}
                    </span>
                    <FaChevronRight className="shrink-0 text-xs" aria-hidden />
                  </button>
                ))}
              </div>
              <article
                id={panelId}
                role="tabpanel"
                aria-labelledby={panelId + "-name"}
                aria-live="polite"
                className="min-w-0 overflow-hidden rounded-2xl border border-[#dce8eb] bg-white shadow-sm [overflow-wrap:anywhere]"
              >
                <div className="relative isolate flex min-h-32 items-end bg-[#102941] p-4 sm:min-h-40 sm:p-5">
                  <UniversityImage
                    src={selected.imageSrc ?? ""}
                    sizes="(max-width: 1024px) 100vw, 55vw"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-[#071d30]/95 via-[#071d30]/50 to-transparent"
                  />
                  <h3
                    id={panelId + "-name"}
                    className="relative max-w-[32ch] text-xl font-bold leading-tight text-white sm:text-2xl"
                  >
                    {selected.name}
                  </h3>
                </div>
                {facts.length > 0 && (
                  <dl className="divide-y divide-[#d4e6e4] border-b border-[#d4e6e4] bg-[#f2f9f8] px-4 py-1 sm:flex sm:divide-x sm:divide-y-0 sm:px-5 sm:py-3">
                    {facts.map(({ label, value, icon: Icon }) => (
                      <div
                        key={label}
                        className="flex min-w-0 justify-between gap-3 py-2 sm:block sm:grow sm:px-4 sm:py-0 sm:first:pl-0 sm:last:pr-0"
                      >
                        <dt className="flex shrink-0 items-center gap-1.5 text-sm font-medium text-[#455e70]">
                          <Icon
                            aria-hidden
                            className="shrink-0 text-icon-accent"
                          />
                          {label}
                        </dt>
                        <dd className="text-right text-sm font-bold leading-snug text-[#102941] sm:mt-1 sm:text-left sm:text-[15px]">
                          {value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
                <div className="p-4 sm:p-5">
                  <div className="space-y-2 text-base leading-relaxed text-[#455e70]">
                    {selected.description.map((paragraph, i) => (
                      <p key={i}>{paragraph}</p>
                    ))}
                  </div>
                  {selected.detailHref ? (
                    <Link href={selected.detailHref} className={actionClass}>
                      Check University Details{" "}
                      <FaChevronRight aria-hidden className="text-xs" />
                    </Link>
                  ) : selected.enquiry ? (
                    <ModalTrigger
                      variant="custom"
                      className={actionClass}
                      aria-label={`Enquire About ${selected.name}`}
                    >
                      Enquire About {selected.name}{" "}
                      <FaChevronRight
                        aria-hidden
                        className="shrink-0 text-xs"
                      />
                    </ModalTrigger>
                  ) : null}
                </div>
              </article>
            </div>
          ) : (
            (empty ?? (
              <p className="mt-8 text-[#52657a]">
                University details will be available soon.
              </p>
            ))
          )}
          {children}
        </div>
      </ContainerWrapper>
    </section>
  );
}
