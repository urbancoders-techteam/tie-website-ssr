import { FiAward, FiBookOpen, FiGlobe, FiHome } from "react-icons/fi";
import type { IconType } from "react-icons";
import ModalTrigger from "@/components/ModalTrigger";
import ScholarshipSection from "@/components/study-abroad/ScholarshipSection";
import type { AbroadFullPageCopy } from "@/constants/abroad/abroadFullPageRegistry";
import type { AbroadScholarshipIconKey } from "@/constants/abroad/russiaAbroadConstent";

const iconByKey: Record<AbroadScholarshipIconKey, IconType> = {
  building: FiHome,
  graduation: FiAward,
  books: FiBookOpen,
  globe: FiGlobe,
};

export default function ScholarshipsAbroad({
  content,
  sectionSlug,
}: {
  content: AbroadFullPageCopy["scholarships"];
  sectionSlug?: string;
}) {
  const requirements = content.cards.flatMap((card) => card.bullets).slice(0, 8);

  return (
    <ScholarshipSection
      id={sectionSlug ? `scholarships-${sectionSlug}` : "scholarships-abroad"}
      titleId="scholarships-heading"
      context={content.eyebrow}
      title={content.title}
      intro={
        <>
          <p className="type-section-copy mt-4 max-w-prose text-[#455e70]">{content.subtitle}</p>
          <ModalTrigger
            variant="custom"
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary-button px-5 py-2.5 font-semibold text-white hover:bg-primary-button-hover"
          >
            Discuss Scholarship Options
          </ModalTrigger>
        </>
      }
      sources={content.cards.map((card) => ({
        title: card.title,
        detail: card.description,
        icon: iconByKey[card.iconKey] ?? FiAward,
      }))}
      requirements={
        requirements.length
          ? requirements
          : [
              "Check funding offered and documents required by the provider.",
              "Confirm eligibility windows before you apply.",
              "Discuss your shortlist with a counsellor.",
            ]
      }
    />
  );
}
