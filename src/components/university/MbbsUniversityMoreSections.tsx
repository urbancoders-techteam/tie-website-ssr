"use client";

import { useRef, useState } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import FAQSection from "@/components/FAQSection";
import GlanceSection from "@/components/GlanceSection";
import RelatedBlogsAbroad from "@/components/mbbs/abroadCountries/RelatedBlogsAbroad";
import CareerOpportunitiesAbroad from "@/components/mbbs/abroadCountries/CareerOpportunitiesAbroad";
import WhyChooseTaksheelaAbroad from "@/components/mbbs/abroadCountries/WhyChooseTaksheelaAbroad";
import { GuideTestimonials } from "@/components/study-abroad/country/guide/GuideMoreSections";
import { getAbroadFullPageCopy } from "@/constants/abroad/abroadFullPageRegistry";
import { universityDetailSample } from "@/constants/university/detailContent";
import UniversityImage from "./UniversityImage";
import type { UniversityDetail } from "./UniversityDetailPage";

const wrap = "mx-auto max-w-7xl px-4 sm:px-6";
const heading = "text-3xl font-bold leading-tight tracking-tight text-[#102941] md:text-4xl";
const sectionPad = "scroll-mt-36 py-10 md:py-14";

const accommodation = [
  {
    title: "Location & Amenities",
    text: "Explore accommodation options, facilities and travel arrangements with our counsellors before making your plans.",
  },
  {
    title: "Food & Kitchen",
    text: "Ask about kitchen access, meal options and nearby shops when choosing your accommodation.",
  },
  {
    title: "Safety & Security",
    text: "Check the security arrangements and support available at your chosen accommodation.",
  },
];

const studentLife = [
  {
    title: "Accommodation and Campus Life",
    points: ["Explore housing options", "Discover campus facilities", "Connect with fellow students"],
  },
  {
    title: "Academic & Study Resources",
    points: ["Explore libraries and study spaces", "Learn about practical training", "Discover academic support"],
  },
  {
    title: "Community & Activities",
    points: ["Meet international students", "Explore student activities", "Experience local culture"],
  },
  {
    title: "Student Support",
    points: ["Get help with your arrival", "Discuss your study plans", "Explore available support"],
  },
];

const cityFacts = [
  ["City", "Ask our counsellors"],
  ["Country", ""],
  ["Connectivity", "Details on request"],
  ["Local life", "Details on request"],
  ["Attractions", "Details on request"],
  ["Time zone", "Details on request"],
] as const;

export default function MbbsUniversityMoreSections({
  university,
}: {
  university: UniversityDetail;
}) {
  const [hostelTab, setHostelTab] = useState(0);
  const lifeRef = useRef<HTMLDivElement>(null);
  const copy = getAbroadFullPageCopy(university.country.toLowerCase());
  const scrollLife = (direction: number) => {
    const el = lifeRef.current;
    const card = el?.querySelector<HTMLElement>("article");
    if (el && card) {
      el.scrollBy({ left: direction * (card.offsetWidth + 16), behavior: "smooth" });
    }
  };

  return (
    <>
      <GlanceSection
        id="city-glance"
        titleId="city-glance-title"
        className="scroll-mt-36"
        title={
          <>
            City at a <span className="text-primary-button">Glance</span>
          </>
        }
        description={`Get to know the location of ${university.name} and plan your journey to ${university.country}.`}
        highlights={[
          {
            label: "Country",
            value: university.country,
            icon: <span aria-hidden className="text-lg">🌍</span>,
          },
          {
            label: "City",
            value: "Ask our counsellors",
            icon: <span aria-hidden className="text-lg">📍</span>,
          },
        ]}
        rows={cityFacts
          .filter(([label]) => label !== "Country" && label !== "City")
          .map(([label, value]) => ({
            parameter: label,
            details: value || university.country,
          }))}
        tableCaption={`${university.name} city glance`}
      />

      <section id="hostel" className={`${sectionPad} bg-white`}>
        <div className={wrap}>
          <header className="max-w-3xl">
            <h2 className={heading}>
              Hostel &amp; Accommodation at{" "}
              <span className="text-primary-button">{university.name}</span>
            </h2>
            <p className="mt-3 leading-relaxed text-[#455e70]">
              Explore accommodation options and the facilities to consider when
              planning your stay.
            </p>
          </header>
          <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_1.4fr_1.4fr]">
            <div
              className="flex flex-col gap-3 rounded-2xl border border-[#c7e1dc] bg-[#eff8f5] p-4"
              role="tablist"
              aria-label="Accommodation information"
            >
              {accommodation.map((item, index) => (
                <button
                  key={item.title}
                  type="button"
                  role="tab"
                  aria-selected={hostelTab === index}
                  onClick={() => setHostelTab(index)}
                  className={`rounded-full px-4 py-3 text-left font-semibold transition ${
                    hostelTab === index
                      ? "bg-primary-button text-white"
                      : "bg-white text-[#102941] hover:bg-[#e4f4ef]"
                  }`}
                >
                  {item.title}
                </button>
              ))}
            </div>
            <div className="relative min-h-[260px] overflow-hidden rounded-2xl bg-[#102941]">
              <UniversityImage
                src={university.image}
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
            </div>
            <div
              role="tabpanel"
              className="flex min-h-[240px] items-center rounded-2xl border border-[#cddedb] bg-[#f7fbfa] p-7 text-lg leading-relaxed text-[#455e70]"
            >
              {accommodation[hostelTab].text}
            </div>
          </div>
        </div>
      </section>

      <section id="student-life" className={`${sectionPad} bg-[#f2f7f5]`}>
        <div className={`${wrap} grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr]`}>
          <header>
            <h2 className={heading}>
              Student Life at{" "}
              <span className="text-primary-button">{university.name}</span>
            </h2>
            <p className="mt-3 leading-relaxed text-[#455e70]">
              Discover the campus experience, study resources and community
              available to international students.
            </p>
            <div className="mt-5 flex gap-2">
              <button
                type="button"
                aria-label="Previous student life cards"
                onClick={() => scrollLife(-1)}
                className="grid size-11 place-items-center rounded-full border border-[#bbd8d0] bg-white text-icon-accent hover:bg-[#e4f4ef]"
              >
                <FiArrowLeft />
              </button>
              <button
                type="button"
                aria-label="Next student life cards"
                onClick={() => scrollLife(1)}
                className="grid size-11 place-items-center rounded-full border border-[#bbd8d0] bg-white text-icon-accent hover:bg-[#e4f4ef]"
              >
                <FiArrowRight />
              </button>
            </div>
          </header>
          <div
            ref={lifeRef}
            tabIndex={0}
            aria-label="Student life information"
            className="flex snap-x gap-4 overflow-x-auto pb-2 [scrollbar-width:thin]"
          >
            {studentLife.map((item) => (
              <article
                key={item.title}
                className="min-h-[230px] w-[85%] shrink-0 snap-start rounded-2xl border border-[#cddedb] bg-white p-6 text-[#102941] sm:w-[calc((100%-1rem)/2)]"
              >
                <h3 className="text-xl font-bold">{item.title}</h3>
                <ul className="mt-5 space-y-3 text-[#455e70]">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span className="text-icon-accent">•</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <GuideTestimonials id="student-testimonials" />

      <section id="university-climate" className={`${sectionPad} bg-white`}>
        <div className={wrap}>
          <header className="max-w-3xl">
            <h2 className={heading}>
              Weather at a <span className="text-primary-button">Glance</span>
            </h2>
            <p className="mt-3 leading-relaxed text-[#455e70]">
              Prepare for seasonal changes and check the local forecast before
              travelling to {university.country}.
            </p>
          </header>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {[
              {
                icon: "☀️",
                name: "Summer",
                text: "Explore the local climate and plan suitable clothing for warmer months.",
                style: "border-[#ffdfb8] bg-[#fff8ef]",
              },
              {
                icon: "❄️",
                name: "Winter",
                text: "Check local winter conditions and prepare clothing suitable for your destination.",
                style: "border-[#c9e5f3] bg-[#f3f9fd]",
              },
            ].map((item) => (
              <article
                key={item.name}
                className={`rounded-2xl border p-7 ${item.style}`}
              >
                <h3 className="text-2xl font-bold text-[#102941]">
                  {item.icon} {item.name}
                </h3>
                <p className="mt-4 leading-relaxed text-[#455e70]">{item.text}</p>
                <p className="mt-5 rounded-xl border border-white/80 bg-white p-4 text-[#455e70]">
                  Our team can help you prepare for your arrival.
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {copy && (
        <>
          <CareerOpportunitiesAbroad content={copy.career} />
          <WhyChooseTaksheelaAbroad content={copy.whyTaksheela} />
        </>
      )}
      <RelatedBlogsAbroad country={university.country} />
      <div id="university-faq" className="scroll-mt-36">
        <FAQSection
          description={`Find answers to common questions about studying medicine at ${university.name}.`}
          items={universityDetailSample.faqs}
        />
      </div>
    </>
  );
}
