import type { CountryGuideContent } from "@/components/study-abroad/country/guide/types";
import { ITALY_GUIDE } from "./italyGuide";

const GUIDES: Record<string, CountryGuideContent> = {
  italy: ITALY_GUIDE,
};

/** Country-specific copy for the general study-abroad country guide, if any. */
export function getCountryGuideContent(slug: string | undefined) {
  return slug ? GUIDES[slug.toLowerCase()] : undefined;
}
