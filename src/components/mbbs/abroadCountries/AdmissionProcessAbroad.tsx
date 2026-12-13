import AdmissionSection from "@/components/study-abroad/AdmissionSection";
import type { AbroadCountry } from "./AbroadHeroSection";
import {
  abroadDefaultAdmissionProcessContent,
  type AbroadAdmissionProcessContent,
} from "@/constants/abroad/russiaAbroadConstent";

export default function AdmissionProcessAbroad({
  country,
  process,
}: {
  country: AbroadCountry;
  process?: AbroadAdmissionProcessContent;
}) {
  const content = process ?? abroadDefaultAdmissionProcessContent;
  const title = `${content.titleLead}${country.title} ${content.titleAccent}${content.titleTrail}`.trim();

  return (
    <AdmissionSection
      id="admission-process-abroad"
      context={content.eyebrow.replace(/\{country\}/g, country.title)}
      title={title}
      intro={content.subtitle.replace(/\{country\}/g, country.title)}
      steps={content.steps.map((step) => ({
        title: step.title,
        description: step.description,
      }))}
    />
  );
}
