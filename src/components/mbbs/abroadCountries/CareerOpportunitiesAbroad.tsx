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
      title={content.titlePrimary}
      accent={content.titleAccent}
      description={content.intro}
      photo={realStudentsJourneysContent.gallery[3]}
      items={content.items.map(
        (item) => [item.title, item.description] as [string, string],
      )}
    />
  );
}
