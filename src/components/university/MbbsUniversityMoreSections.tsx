"use client";

import FAQSection from "@/components/FAQSection";
import ContainerWrapper from "@/components/ContainerWrapper";
import RelatedBlogsAbroad from "@/components/mbbs/abroadCountries/RelatedBlogsAbroad";
import CareerOpportunitiesAbroad from "@/components/mbbs/abroadCountries/CareerOpportunitiesAbroad";
import WhyChooseTaksheelaAbroad from "@/components/mbbs/abroadCountries/WhyChooseTaksheelaAbroad";
import { GuideTestimonials } from "@/components/study-abroad/country/guide/GuideMoreSections";
import { getAbroadFullPageCopy } from "@/constants/abroad/abroadFullPageRegistry";
import { universityDetailSample } from "@/constants/university/detailContent";
import type { UniversityDetail } from "./UniversityDetailPage";

const heading = "type-section-title text-[#102941]";
const sectionPad = "scroll-mt-36 py-8 md:py-10";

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

export default function MbbsUniversityMoreSections({
  university,
}: {
  university: UniversityDetail;
}) {
  const copy = getAbroadFullPageCopy(university.country.toLowerCase());

  return (
    <>
      <section id="student-life" className={`${sectionPad} bg-[#f3f8f7]`}>
        <ContainerWrapper>
          <header className="max-w-3xl">
            <h2 className={heading}>
              Student Life at <span className="text-primary-button">{university.name}</span>
            </h2>
            <p className="type-section-copy mt-3 text-[#455e70]">
              Discover the campus experience, study resources and community available to international students.
            </p>
          </header>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {studentLife.map((item, index) => (
              <article key={item.title} className="flex h-full flex-col rounded-3xl bg-white p-5 ring-1 ring-[#d5ebe6] sm:p-6">
                <p className="text-sm font-bold tracking-[0.14em] text-primary-button">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 text-[1.3125rem] font-bold leading-snug text-[#102941]">{item.title}</h3>
                <ul className="mt-3 space-y-2 text-base text-[#455e70]">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span aria-hidden className="text-primary-button">•</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </ContainerWrapper>
      </section>

      <GuideTestimonials id="student-testimonials" />

      <section id="university-climate" className={`${sectionPad} bg-white`}>
        <ContainerWrapper>
          <header className="max-w-3xl">
            <h2 className={heading}>
              Weather at a <span className="text-primary-button">Glance</span>
            </h2>
            <p className="type-section-copy mt-3 text-[#455e70]">
              Prepare for seasonal changes and check the local forecast before
              travelling to {university.country}.
            </p>
          </header>
          <div className="mt-8 grid items-stretch gap-4 md:grid-cols-2">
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
                className={`flex h-full flex-col rounded-3xl border p-6 sm:p-7 ${item.style}`}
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
        </ContainerWrapper>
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
