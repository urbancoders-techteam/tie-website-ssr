import ConsultationBanner from "@/components/ConsultationBanner";
import type { AbroadFullPageCopy } from "@/constants/abroad/abroadFullPageRegistry";

type CtaContent = AbroadFullPageCopy["ctaBanner"];

export default function AbroadMbbsCtaBanner({
  content,
  sectionSlug,
  redirectPath,
}: {
  content: CtaContent;
  /** Country slug for a stable section anchor, e.g. `georgia` → `id="mbbs-abroad-cta-georgia"`. */
  sectionSlug?: string;
  redirectPath?: string;
}) {
  const sectionId = sectionSlug
    ? `mbbs-abroad-cta-${sectionSlug}`
    : "mbbs-abroad-cta";

  return (
    <ConsultationBanner
      id={sectionId}
      heading={content.heading ?? "Ready to Begin Your MBBS in"}
      accent={content.heading ? "your journey?" : `${content.countryLabel} Journey?`}
      description={content.subtitle}
      primaryLabel={content.primaryCtaLabel}
      secondaryLabel={`Call ${content.phoneDisplay}`}
      secondaryHref={`tel:${content.phoneTel.replace(/\s/g, "")}`}
      redirectPath={redirectPath}
    />
  );
}
