import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getUniversityDirectory,
  universityGroups,
} from "@/constants/navigation/universityDirectory";
import { getStudyUniversityContent } from "@/constants/study-abroad/universityProfiles";
import UniversityDetailPage from "@/components/university/UniversityDetailPage";
import EngagementPopup from "@/components/EngagementPopup";
import PageAchievement from "@/components/PageAchievement";

type Params = Promise<{
  category: string;
  country: string;
  university: string;
}>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { category, country, university } = await params;
  if (category !== "study-abroad") return {};
  const meta = getStudyUniversityContent(country, university)?.meta;
  return meta ? { title: meta.title, description: meta.description } : {};
}

export default async function UniversityPlaceholder({
  params,
}: {
  params: Params;
}) {
  const { category, country, university } = await params;
  const groupIndex =
    category === "mbbs" ? 0 : category === "study-abroad" ? 1 : -1;
  if (groupIndex < 0) notFound();
  const countryData = universityGroups[groupIndex].countries.find(
    (item) => item.slug.toLowerCase() === country.toLowerCase(),
  );
  const item = getUniversityDirectory(groupIndex, country).find(
    (entry) => entry.slug === university,
  );
  if (!countryData || !item) notFound();
  const content =
    groupIndex === 1
      ? getStudyUniversityContent(country, item.slug)
      : undefined;
  return (
    <>
      <UniversityDetailPage
        university={{
          name: item.name,
          country: countryData.name,
          countryHref: countryData.href,
          category: universityGroups[groupIndex].label,
          image:
            content?.image || item.image || "/images/universityViewBanner.png",
          content,
          ...(groupIndex === 1
            ? {
                countrySlug: country,
                otherUniversities: getUniversityDirectory(
                  groupIndex,
                  country,
                ).filter((entry) => entry.slug !== item.slug),
              }
            : {}),
        }}
      />
      <EngagementPopup
        variant={groupIndex === 0 ? "mbbs-university" : "study-university"}
        destination={item.name}
      />
      <PageAchievement
        variant={groupIndex === 0 ? "mbbs-university" : "study-university"}
        destination={item.name}
      />
    </>
  );
}
