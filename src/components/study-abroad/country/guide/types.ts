import { FiBookOpen, FiFolder, FiUser } from "react-icons/fi";
import type { StaticImageData } from "next/image";

export type CountryGuideData = {
  pathname: string;
  info?: { title: string; image: string; content: string };
  whyStudy?: Record<string, string>;
  universties?: {
    heading: string;
    content?: { title: string; Image?: string }[];
  };
  places?: { title: string; data?: { city: string; img: string | StaticImageData }[] };
  popular?: { Image: string; title: string; items: string[] }[];
  intake?: { title: string; listitem: string[] }[];
  cost?: { title: string; cost: string; image: string | StaticImageData }[];
  post?: { Field: string; Salary: string | number }[];
  visa?: { image: string | StaticImageData; data: string[] };
  recruiter?: { title: string[]; Image?: string }[];
  faq?: { title: string; Desc: string }[];
};

export type GuideUniversity = {
  _id: string;
  universitySortName: string;
  image?: string;
  detailHref?: string;
  founded?: string;
  city?: string;
  fees?: string;
};

// Only destinations using the general country layout belong here.
export const countryBasics: Record<
  string,
  { name: string; capitalLabel?: string; capital: string; currency: string }
> = {
  usa: {
    name: "USA",
    capital: "Washington, D.C.",
    currency: "US Dollar (USD)",
  },
  canada: {
    name: "Canada",
    capital: "Ottawa",
    currency: "Canadian Dollar (CAD)",
  },
  australia: {
    name: "Australia",
    capital: "Canberra",
    currency: "Australian Dollar (AUD)",
  },
  ireland: { name: "Ireland", capital: "Dublin", currency: "Euro (EUR)" },
  singapore: {
    name: "Singapore",
    capitalLabel: "City-State",
    capital: "Singapore",
    currency: "Singapore Dollar (SGD)",
  },
  italy: { name: "Italy", capital: "Rome", currency: "Euro (EUR)" },
  france: { name: "France", capital: "Paris", currency: "Euro (EUR)" },
  dubai: {
    name: "Dubai",
    capitalLabel: "Country",
    capital: "United Arab Emirates",
    currency: "UAE Dirham (AED)",
  },
  "new-zealand": {
    name: "New Zealand",
    capital: "Wellington",
    currency: "New Zealand Dollar (NZD)",
  },
};

export const admissionSteps = [
  {
    title: "Research and Shortlist",
    description:
      "Compare courses, teaching approaches, locations and university requirements to find a programme that fits your goals.",
  },
  {
    title: "Check Entry Requirements",
    description:
      "Review academic and language requirements. Prepare any standardised tests required by your selected programme.",
  },
  {
    title: "Prepare Application Documents",
    description:
      "Gather your transcripts, references, statement of purpose and CV. Check whether your programme requires a portfolio.",
  },
  {
    title: "Submit Your Application",
    description:
      "Apply through the university or its designated application portal. Keep track of documents, fees and deadlines.",
  },
  {
    title: "Review and Accept Your Offer",
    description:
      "Read the offer conditions, plan your funding and complete the university’s acceptance requirements.",
  },
  {
    title: "Prepare for Your Arrival",
    description:
      "Arrange your visa application, accommodation and travel after confirming the requirements for your destination.",
  },
];

export const applicationDocumentGroups = [
  {
    title: "Identity",
    icon: FiUser,
    documents: [
      "Valid passport",
      "Passport-size photo",
      "Proof of address (if required)",
    ],
  },
  {
    title: "Academic records",
    icon: FiBookOpen,
    documents: [
      "Academic transcripts",
      "Language test results (if required)",
      "References or recommendation letters",
    ],
  },
  {
    title: "Supporting documents",
    icon: FiFolder,
    documents: [
      "Statement of Purpose (SOP)",
      "CV / Resume",
      "Portfolio (where required)",
    ],
  },
];

export function reasonDescription(title: string, country: string) {
  const topic = title.toLowerCase();
  if (/research|innovation/.test(topic))
    return `Explore research projects, practical learning and opportunities to develop your ideas while studying in ${country}.`;
  if (/career|employ|industry|economy|business/.test(topic))
    return "Compare industry connections, placements and career services when choosing your programme. Work opportunities depend on your course and applicable requirements.";
  if (/cultur|divers|community|friendly|welcoming/.test(topic))
    return `Get to know the communities and cultures of ${country}, meet fellow students and discover life beyond the classroom.`;
  if (/landscape|beautiful|location|connect|hub/.test(topic))
    return `Explore the cities and surroundings of ${country}. Consider transport, accommodation and access to campus when planning where to study.`;
  if (/life|safe|environment|campus|food|culinary|gastronom/.test(topic))
    return "Look at campus facilities, student societies, accommodation and support services to find an environment where you can feel at home.";
  if (/art|heritage|histor|fashion/.test(topic))
    return `Discover the cultural and creative life of ${country} alongside your studies, with opportunities to explore local history and traditions.`;
  return `Explore courses and institutions in ${country}, comparing teaching, academic support and programme requirements with your study goals.`;
}

/* ------------------------------------------------------------------ */
/* Country-specific content that replaces the generic guide copy.     */
/* ------------------------------------------------------------------ */

export type GuideCell = string | readonly string[];

export type GuideTableData = {
  title?: string;
  caption: string;
  columns: readonly string[];
  rows: readonly (readonly GuideCell[])[];
  /** Column index to highlight (e.g. the destination column). */
  highlight?: number;
  note?: string;
};

export type GuideSectionKey =
  | "overview"
  | "glance"
  | "why-study"
  | "universities"
  | "courses"
  | "cost"
  | "scholarships"
  | "intakes"
  | "admission"
  | "documents"
  | "visa"
  | "student-city-life"
  | "opportunities"
  | "career"
  | "pathways"
  | "testimonials"
  | "destinations"
  | "why-us"
  | "blogs"
  | "faqs";

/**
 * Country copy for the general guide. Only the text changes: the page keeps
 * its fixed section order (see DEFAULT_ORDER in CountryGuide), whatever order
 * the source document uses.
 */
export type CountryGuideContent = {
  hero: { title: string; description: string };
  overview: { title: string; paragraphs: readonly string[] };
  glance?: { title: string; intro: string; table: GuideTableData };
  whyStudy?: {
    intro: string;
    reasons: readonly { title: string; description: string }[];
  };
  universities?: {
    intro: string;
    /** Description for a university whose name matches `match` (regex, case-insensitive). */
    descriptions: readonly { match: string; text: string }[];
    extra?: {
      title: string;
      intro: string;
      tables: readonly GuideTableData[];
      callout?: { title: string; paragraphs: readonly string[] };
    };
  };
  admission?: {
    intro: string;
    steps: readonly { title: string; description: string }[];
    eligibility?: readonly { title: string; items: readonly string[] }[];
    eligibilityNote?: string;
  };
  documents?: {
    description: string;
    groups: readonly {
      title: string;
      icon: "identity" | "academic" | "application" | "finance";
      documents: readonly string[];
    }[];
  };
  courses?: { title: string; intro: string; items: readonly string[]; note?: string };
  scholarships?: {
    title: string;
    description: string;
    items: readonly { name: string; detail: string }[];
    tasks: readonly string[];
  };
  intakes?: {
    intro: string;
    rows: readonly { title: string; listitem: readonly string[] }[];
    note: string;
  };
  destinations?: {
    title: string;
    intro: string;
    items: readonly {
      slug: string;
      name: string;
      code: string;
      href: string;
      facts?: readonly { kind: string; label: string; value: string }[];
    }[];
  };
  cost?: {
    title: string;
    intro: string;
    currency: string;
    items: readonly { title: string; cost: string }[];
    note: string;
    tables: readonly GuideTableData[];
  };
  visa?: {
    intro: string;
    steps: readonly string[];
    documents: readonly string[];
    note: string;
  };
  opportunities?: {
    title: string;
    intro: string;
    topics: readonly { title: string; summary: string; tip: string }[];
  };
  career?: {
    title: string;
    intro: string;
    steps: readonly string[];
    transition: { title: string; paragraphs: readonly string[] };
  };
  pathways?: {
    title: string;
    intro: string;
    stages: readonly (readonly [string, string, string])[];
  };
  studentLife?: {
    intro: string;
    topics: readonly { title: string; description: string }[];
  };
  whyUs?: {
    title: string;
    description: string;
    services: readonly { title: string; description: string }[];
  };
  resources?: {
    title: string;
    intro: string;
    links: readonly { title: string; href: string }[];
  };
  faq?: readonly { question: string; answer: string }[];
};
