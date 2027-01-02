"use client";

import FAQSection from "@/components/FAQSection";
import RelatedBlogsAbroad from "@/components/mbbs/abroadCountries/RelatedBlogsAbroad";
import WhyChooseTaksheelaAbroad from "@/components/mbbs/abroadCountries/WhyChooseTaksheelaAbroad";
import { GuideTestimonials } from "@/components/study-abroad/country/guide/GuideMoreSections";
import { getAbroadFullPageCopy } from "@/constants/abroad/abroadFullPageRegistry";
import { universityDetailSample } from "@/constants/university/detailContent";
import type { UniversityDetail } from "./UniversityDetailPage";
import StudentLifeSection from "./StudentLifeSection";

export default function MbbsUniversityMoreSections({
  university,
}: {
  university: UniversityDetail;
}) {
  const copy = getAbroadFullPageCopy(university.country.toLowerCase());

  return (
    <>
      <StudentLifeSection name={university.name} image={university.image} />

      <GuideTestimonials id="student-testimonials" />

      {copy && <WhyChooseTaksheelaAbroad content={copy.whyTaksheela} />}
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
