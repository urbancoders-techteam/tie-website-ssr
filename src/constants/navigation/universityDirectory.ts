import { universityGroups } from "./university";
import { mapJsonData } from "@/constants/map";
import { getAbroadFullPageCopy } from "@/constants/abroad/abroadFullPageRegistry";
import { getStudyUniversityProfiles } from "@/constants/study-abroad/universityProfiles";

export const universitySlug = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function getUniversityDirectory(
  groupIndex: number,
  countrySlug: string,
) {
  if (groupIndex === 0) {
    return (
      getAbroadFullPageCopy(countrySlug.toLowerCase())?.topUniversities
        .universities ?? []
    ).map((item) => ({ name: item.name, slug: item.id, image: item.imageSrc }));
  }
  const country = mapJsonData.find(
    (item) =>
      item.pathname.toLowerCase().replace(/[^a-z0-9]/g, "") ===
      countrySlug.toLowerCase().replace(/[^a-z0-9]/g, ""),
  );
  const profiles = getStudyUniversityProfiles(countrySlug);
  // A content profile with the same slug supplies the display name.
  const listed: { name: string; slug: string; image?: string }[] = (
    country?.universties?.content ?? []
  ).map((item: { title: string; Image?: string }) => {
    const slug = universitySlug(item.title);
    return {
      name:
        profiles.find((profile) => profile.slug === slug)?.name ?? item.title,
      slug,
      image: item.Image,
    };
  });
  const added = profiles
    .filter((profile) => !listed.some((item) => item.slug === profile.slug))
    .map((profile) => ({
      name: profile.name,
      slug: profile.slug,
      image: profile.image,
    }));
  return [...listed, ...added];
}

export { universityGroups };
