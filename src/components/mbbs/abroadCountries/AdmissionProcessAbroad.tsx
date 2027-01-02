import AdmissionJourney from "@/components/study-abroad/AdmissionJourney";
import type { AbroadCountry } from "./AbroadHeroSection";
import {
  abroadDefaultAdmissionProcessContent,
  type AbroadAdmissionProcessContent,
} from "@/constants/abroad/russiaAbroadConstent";

export default function AdmissionProcessAbroad({
  country,
  process,
  destination,
}: {
  country: AbroadCountry;
  process?: AbroadAdmissionProcessContent;
  /** Boarding-pass destination; defaults to "MBBS in {country}". */
  destination?: string;
}) {
  const content = process ?? abroadDefaultAdmissionProcessContent;
  const fill = (text: string) => text.replace(/\{country\}/g, country.title);

  return (
    <AdmissionJourney
      id="admission-process-abroad"
      eyebrow={fill(content.eyebrow)}
      title={
        <>
          {content.titleLead}
          {country.title}{" "}
          {content.titleAccent && (
            <span className="text-primary-button">{content.titleAccent}</span>
          )}
          {content.titleTrail}
        </>
      }
      intro={fill(content.subtitle)}
      steps={content.steps.map((step) => ({
        title: step.title,
        description: step.description,
      }))}
      destination={destination ?? `MBBS in ${country.title}`}
    />
  );
}
