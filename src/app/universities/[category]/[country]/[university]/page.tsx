import { notFound } from "next/navigation";
import { getUniversityDirectory, universityGroups } from "@/constants/navigation/universityDirectory";
import UniversityDetailPage from "@/components/university/UniversityDetailPage";
import EngagementPopup from "@/components/EngagementPopup";
import PageAchievement from "@/components/PageAchievement";

export default async function UniversityPlaceholder({ params }: { params: Promise<{ category: string; country: string; university: string }> }) {
  const { category, country, university } = await params;
  const groupIndex = category === "mbbs" ? 0 : category === "study-abroad" ? 1 : -1;
  if (groupIndex < 0) notFound();
  const countryData = universityGroups[groupIndex].countries.find(item => item.slug.toLowerCase() === country.toLowerCase());
  const item = getUniversityDirectory(groupIndex, country).find(entry => entry.slug === university);
  if (!countryData || !item) notFound();
  return (
    <>
      <UniversityDetailPage university={{ name: item.name, country: countryData.name, countryHref: countryData.href, category: universityGroups[groupIndex].label, image: item.image || "/images/universityViewBanner.png", ...(groupIndex === 1 ? { countrySlug: country, otherUniversities: getUniversityDirectory(groupIndex, country).filter(entry => entry.slug !== item.slug) } : {}) }} />
      <EngagementPopup variant={groupIndex === 0 ? "mbbs-university" : "study-university"} destination={item.name} />
      <PageAchievement variant={groupIndex === 0 ? "mbbs-university" : "study-university"} destination={item.name} />
    </>
  );
}
