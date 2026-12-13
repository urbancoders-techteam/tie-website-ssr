import { GuideTestimonials } from "@/components/study-abroad/country/guide/GuideMoreSections";
import type { AbroadFullPageCopy } from "@/constants/abroad/abroadFullPageRegistry";

/** Reuses the shared Study Abroad testimonials UI. `content` is kept for page wiring compatibility. */
export default function OurStoriesAbroad({
  content: _content,
  sectionSlug,
}: {
  content: AbroadFullPageCopy["stories"];
  sectionSlug?: string;
}) {
  void _content;
  return (
    <GuideTestimonials
      id={sectionSlug ? `our-stories-${sectionSlug}` : "our-stories-abroad"}
      titleId="our-stories-heading"
    />
  );
}
