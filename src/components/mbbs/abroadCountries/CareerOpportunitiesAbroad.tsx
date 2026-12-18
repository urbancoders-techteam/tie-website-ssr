import { GuidePhotoTopics } from "@/components/study-abroad/country/guide/GuideMoreSections";
import { realStudentsJourneysContent } from "@/constants/study_abroad/realStudentsJourneys";
import type { AbroadFullPageCopy } from "@/constants/abroad/abroadFullPageRegistry";

export default function CareerOpportunitiesAbroad({
  content,
}: {
  content: AbroadFullPageCopy["career"];
}) {
  return (
    <GuidePhotoTopics
      id="career-opportunities-abroad"
      titleId="career-opportunities-heading"
      className="scroll-mt-36 bg-white pt-4 pb-10 text-[#102941] md:pb-14"
      title={content.titlePrimary}
      accent={content.titleAccent}
      description={content.intro}
      framed
      photo={realStudentsJourneysContent.gallery[3]}
      items={content.items.map(
        (item) => [item.title, item.description] as [string, string],
      )}
    />
  );
}
