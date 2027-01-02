import type { GuideTableData } from "@/components/study-abroad/country/guide/types";

/**
 * Text content for one study-abroad university page. The page's section order
 * and tabs are fixed by the template (Overview, Rankings, Courses, Admissions,
 * Scholarships, Career Outcomes, Campus, FAQs, Other Universities, Blogs);
 * every field only fills text into that template. Missing fields fall back to
 * the template's generic copy.
 */
export type StudyUniversityContent = {
  name: string;
  /** Directory slug, e.g. "university-of-verona". */
  slug: string;
  /** Country slug as used in /study-abroad/country/<slug>. */
  countrySlug: string;
  image?: string;
  meta?: { title: string; description: string };
  hero?: {
    /** Subtitle line shown in the banner pill. */
    eyebrow?: string;
    description: string;
    ctaLabel?: string;
  };

  overview?: {
    label?: string;
    paragraphs: readonly string[];
    links?: readonly UniversityLink[];
    facts?: GuideTableData;
  };
  rankings?: {
    title?: string;
    intro?: string;
    items: readonly {
      system: string;
      global: string;
      national: string;
      nationalLabel?: string;
    }[];
    note?: string;
    /** Named official ranking pages shown under the ranking cards. */
    links?: readonly UniversityLink[];
  };
  courses?: {
    title?: string;
    intro?: string;
    bachelorTitle?: string;
    masterTitle?: string;
    /** Extra line shown under the active level's programme list heading. */
    bachelorNote?: string;
    masterNote?: string;
    bachelor: readonly { name: string; duration: string; detail: string }[];
    master: readonly { name: string; duration: string; detail: string }[];
    /** Named official course pages shown under the programme cards. */
    links?: readonly UniversityLink[];
    fees?: {
      title: string;
      intro?: string;
      table: GuideTableData;
      /** Closing call-to-action line, rendered as a consultation button. */
      /** Named official pages shown under the fee table. */
      links?: readonly UniversityLink[];
      cta?: string;
    };
  };
  admission?: {
    title?: string;
    intro?: string;
    steps: readonly { title: string; description: string }[];
    documents?: readonly { title: string; items: readonly string[] }[];
    documentsTitle?: string;
    /** Extra guidance shown under the document checklist. */
    documentsNote?: string;
  };
  scholarships?: {
    title?: string;
    intro?: string;
    tasksTitle?: string;
    items: readonly { name: string; detail: string }[];
    tasks?: readonly string[];
    /** Closing line under the checklist. */
    note?: string;
  };
  careers?: {
    title?: string;
    intro?: string;
    outcomesTitle?: string;
    stats?: readonly { value: string; label: string }[];
    outcomesIntro?: string;
    roles: readonly { field: string; role: string; salary: string }[];
    rolesNote?: string;
    budget?: GuideTableData;
    budgetIntro?: string;
    /** Paragraph shown after the budget table. */
    budgetSummary?: string;
  };
  campus?: {
    intro?: string;
    mapQuery?: string;
    locations: readonly { name: string; detail: string }[];
    facilities?: string;
    facilitiesTitle?: string;
    links?: readonly UniversityLink[];
  };
  faqs?: readonly { question: string; answer: string }[];
  closing?: {
    heading?: string;
    accent?: string;
    description: string;
    ctaLabel?: string;
    /** Extra call-to-action line, e.g. a social DM keyword. */
    note?: string;
  };
};

/** A named page; `href` stays empty until the URL is supplied. */
export type UniversityLink = { label: string; href?: string };
