"use client";

import StudyReasons from "@/components/StudyReasons";
import ContainerWrapper from "@/components/ContainerWrapper";
import type { AbroadCountry } from "./AbroadHeroSection";
import {
  abroadDefaultWhyChooseMbbsContent,
  abroadDefaultWhyChooseMbbsSectionContent,
  type AbroadWhyChooseMbbsContent,
  type AbroadWhyChooseMbbsItem,
} from "@/constants/abroad/russiaAbroadConstent";

export type { AbroadWhyChooseMbbsContent, AbroadWhyChooseMbbsItem };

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
        <StudyReasons
          headingId="why-choose-mbbs-title"
          eyebrow={eyebrow}
          heading={
            <>
              {section.titleLead}
              <span className="text-primary-button">{country.title}</span>{" "}
              {section.titleTrail}
            </>
          }
          subtitle={subtitle}
          enquiryLabel={`Enquire about MBBS in ${country.title}`}
          reasons={reasons}
        />
      </ContainerWrapper>
    </section>
  );
}
