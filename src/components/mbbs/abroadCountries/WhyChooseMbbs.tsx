import { MdArrowForward } from "react-icons/md";
import ContainerWrapper from "@/components/ContainerWrapper";
import ModalTrigger from "@/components/ModalTrigger";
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
      className="scroll-mt-36 bg-white py-10 md:py-14"
    >
      <ContainerWrapper>
        <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-14">
          <header>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-button">
              {eyebrow}
            </p>
            <h2
              id="why-choose-mbbs-title"
              className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#102941] md:text-4xl"
            >
              {section.titleLead}
              <span className="text-primary-button">{country.title}</span>{" "}
              {section.titleTrail}
            </h2>
            <p className="mt-3 max-w-prose leading-relaxed text-[#455e70]">{subtitle}</p>
            <ModalTrigger
              variant="custom"
              aria-label={`Enquire about MBBS in ${country.title}`}
              className="mt-3 inline-flex min-h-11 items-center gap-2 font-bold text-primary-button underline underline-offset-4 hover:text-primary-button-hover"
            >
              Enquire Now <MdArrowForward aria-hidden className="text-icon-accent" />
            </ModalTrigger>
          </header>
          {reasons.length > 0 && (
            <ul className="grid gap-x-8 sm:grid-cols-2">
              {reasons.map((reason) => (
                <li
                  key={reason.title}
                  className="border-t border-[#b9d7cf] py-4 sm:py-5"
                >
                  <h3 className="flex items-start gap-2 text-lg font-bold leading-snug text-[#102941]">
                    {reason.icon && (
                      <span aria-hidden className="mt-0.5 shrink-0 text-base">
                        {reason.icon}
                      </span>
                    )}
                    <span>{reason.title}</span>
                  </h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#455e70]">
                    {reason.description}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </ContainerWrapper>
    </section>
  );
}
