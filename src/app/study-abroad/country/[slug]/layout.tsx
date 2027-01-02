import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  studyAbroadCountryMetaDescriptions,
  studyAbroadCountryMetaTitles,
} from "@/constants/metaDescriptions";
import { getPreferredCountrySlug } from "@/lib/study-abroad/preferredCountrySlug";
import { SITE_ORIGIN } from "@/lib/sitemap/siteOrigin";
import EngagementPopup from "@/components/EngagementPopup";
import PageAchievement from "@/components/PageAchievement";

type Props = {
  children: ReactNode;
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const slugKey = slug.toLowerCase();
  const preferredSlug = getPreferredCountrySlug(slug) ?? slug;
  const title = studyAbroadCountryMetaTitles[slugKey];
  const description = studyAbroadCountryMetaDescriptions[slugKey];

  return {
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    alternates: {
      canonical: `${SITE_ORIGIN}/study-abroad/country/${preferredSlug}`,
    },
  };
}

function countryName(slug: string) {
  if (slug.length <= 3) return slug.toUpperCase();
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default async function StudyAbroadCountrySlugLayout({
  children,
  params,
}: Props) {
  const { slug } = await params;
  return (
    <>
      {children}
      <EngagementPopup
        variant="study-country"
        destination={countryName(slug)}
        hideOnPathIncludes="/university/"
      />
      <PageAchievement
        variant="study-country"
        destination={countryName(slug)}
        hideOnPathIncludes="/university/"
      />
    </>
  );
}
