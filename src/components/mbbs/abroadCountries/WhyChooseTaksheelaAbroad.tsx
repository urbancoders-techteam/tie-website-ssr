import WhyChooseUsSection from "@/components/study-abroad/country/guide/WhyChooseUsSection";
import type { AbroadFullPageCopy } from "@/constants/abroad/abroadFullPageRegistry";

export default function WhyChooseTaksheelaAbroad({
  content,
  sectionSlug,
}: {
  content: AbroadFullPageCopy["whyTaksheela"];
  sectionSlug?: string;
}) {
  return (
    <WhyChooseUsSection
      id={sectionSlug ? `why-taksheela-${sectionSlug}` : "why-taksheela-abroad"}
      titleId="why-taksheela-heading"
      country=""
      title={
        <>
          {content.titlePrimary}{" "}
          <span className="text-primary-button">{content.titleAccent}</span>
        </>
      }
      description={content.subtitle}
      ctaLabel="Talk to Our Counsellors"
      services={content.items.map((item) => ({
        title: item.title,
        description: item.description,
        icon: (
          <span aria-hidden className="text-lg leading-none">
            {item.icon}
          </span>
        ),
      }))}
    />
  );
}
