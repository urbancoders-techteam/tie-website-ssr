import type { StudyUniversityContent } from "./types";

/** Replaces the existing "University of Milan" directory entry (same slug). */
export const UNIVERSITY_OF_MILAN: StudyUniversityContent = {
  name: "University of Milan",
  slug: "university-of-milan",
  countrySlug: "Italy",
  meta: {
    title:
      "University of Milan: Study in Italy in 2027 | University Profile for Indian Students",
    description:
      "Visit a famous public research university in Milan that combines good education in medicine and science with liberal arts, economics, and social sciences.",
  },
  hero: {
    eyebrow: "Study in Italy in 2027 | University profile for Indian students",
    description:
      "Visit a famous public research university in Milan that combines good education in medicine and science with liberal arts, economics, and social sciences.",
    ctaLabel: "Book a Free Consultation with Taksheela",
  },
  overview: {
    label: "University of Milan Overview",
    links: [
      { label: "Official university website", href: "https://www.unimi.it" },
      { label: "University history and city centre" },
    ],
    paragraphs: [
      "The University of Milan (Università degli Studi di Milano), known as La Statale or UniMi, founded in 1924, is a state university located in Lombardy, Italy. It operates from the historic Ca’ Granda building in the heart of Milan.",
      "Indian students can select from a wide array of programmes ranging from medicine, biotechnology, natural sciences, computing sciences, economics, law, and the humanities. Some degrees are offered in English, whereas others require Italian language knowledge.",
      "The university's teaching and research facilities span the entire city and neighbouring towns. The academic atmosphere exposes students to one of Europe’s main centres of business, research, health, and culture.",
    ],
    facts: {
      title: "University at a glance",
      caption: "University of Milan key facts",
      columns: ["Particulars", "Details"],
      rows: [
        [
          "Official name",
          "Università degli Studi di Milano (University of Milan)",
        ],
        ["Country", "Italy"],
        ["Institution type", "Public research university"],
        ["Founded", "1924"],
        ["Main address", "Via Festa del Perdono 7, 20122 Milan, Italy"],
        [
          "Teaching locations",
          "Milan, Sesto San Giovanni, Lodi, Edolo and others",
        ],
        ["Teaching languages", "Italian and English, depending on programme"],
        ["Official website", "www.unimi.it"],
      ],
    },
  },
  rankings: {
    title: "University of Milan Rankings",
    intro:
      "The University of Milan occupies the 270th position in the world and sixth in Italy according to the QS World University Rankings 2027. In the Times Higher Education World University Rankings 2027, it occupies the 351–375 band in the world and joint 11th in Italy.",
    items: [
      {
        system: "QS World University Rankings 2027",
        global: "270",
        national: "6",
      },
      {
        system: "THE World University Rankings 2027",
        global: "351–375",
        national: "=11",
      },
    ],
  },
  courses: {
    title: "Top Courses at the University of Milan",
    intro:
      "UniMi provides 3-year bachelor’s programmes, 2-year master's degrees, and single-cycle programmes. The following examples are from its officially published list of courses. Check the following for each programme: year of intake, venue of teaching, call for admissions, and language of instruction.",
    bachelorTitle: "Bachelor’s and single-cycle degrees",
    masterTitle: "Master’s degrees (second cycle)",
    bachelor: [
      {
        name: "Economics: Behavior, Data and Policy",
        duration: "36 months",
        detail: "Milan",
      },
      {
        name: "International Politics, Law and Economics",
        duration: "36 months",
        detail: "Milan",
      },
      {
        name: "Ancient Civilizations for the Contemporary World",
        duration: "36 months",
        detail: "Milan / Venice",
      },
      {
        name: "Artificial Intelligence (joint degree)",
        duration: "36 months",
        detail: "Milan / Pavia",
      },
      {
        name: "International Medical School (single-cycle)",
        duration: "72 months",
        detail: "Milan",
      },
    ],
    master: [
      {
        name: "Data Science for Economics and Health",
        duration: "24 months",
        detail: "Milan",
      },
      {
        name: "Medical Biotechnology and Molecular Medicine",
        duration: "24 months",
        detail: "Milan",
      },
      {
        name: "Global Politics and Society",
        duration: "24 months",
        detail: "Milan",
      },
      {
        name: "Biotechnology for the Bioeconomy",
        duration: "24 months",
        detail: "Milan",
      },
    ],
    fees: {
      title: "Tuition fees per year",
      intro:
        "According to the 2026/27 regulations, India is in country Group A. For international students from a family whose income and capital are located in another country, the second instalment remains fixed according to the programme. The following are the annual amounts.",
      table: {
        caption: "University of Milan 2026/27 fees for India (Group A)",
        columns: [
          "2026/27 fee category (India, Group A)",
          "Second instalment",
          "Annual total",
        ],
        highlight: 2,
        rows: [
          ["Tuition area A", "€200", "€346"],
          ["Tuition area B", "€256", "€402"],
        ],
        note: "Other fee schedules may apply for joint degree programmes, students whose families have income/assets in Italy, or other fee categories. Check the programme fee area and the 2027/28 timetable.",
      },
      cta: "Explore your preferred programme with Taksheela.",
    },
  },
  admission: {
    title: "University of Milan Admission Process",
    intro:
      "Open-access master’s application periods for the 2026/27 academic year started from 22 January 2026, while undergraduate and restricted-degree applications opened from March. The dates of visa applications were even sooner (e.g., visa applications for some master’s degrees started from 30 April 2026). Find out the 2027/28 application periods; English-taught medical programmes have a special application process.",
    steps: [
      {
        title: "Counselling with an expert",
        description:
          "Consider the programme, qualifications, language criteria, budget and scholarships available.",
      },
      {
        title: "Prepare documentation",
        description:
          "For the undergraduate course, a recognised school leaving qualification requires completion of at least 12 years of education. The master’s programme demands a recognised bachelor’s qualification and the necessary academic background.",
      },
      {
        title: "Submit the application",
        description:
          "Apply for the programme through the UniMi portal by submitting an admission application. Pay the requisite fees as per the programme.",
      },
      {
        title: "Complete the assessment",
        description:
          "TOLC or other exam for undergraduates, or graduate academic evaluation, interviews and/or admission exams as needed for the selected degree course. Different rules apply for Medicine admissions.",
      },
      {
        title: "Pre-enrolment and student visa",
        description:
          "International non-EU students living abroad complete the pre-enrolment procedure on Universitaly and apply to the appropriate Italian consulate. The admission decision does not ensure visa approval.",
      },
      {
        title: "Travel and enrolment",
        description:
          "Make arrangements regarding accommodation, insurance and travel once the visa is approved.",
      },
    ],
    documentsTitle: "Common documents for Indian applicants",
    documents: [
      {
        title: "Academic & identity documents",
        items: [
          "Valid passport and Class X/XII certificates and mark sheets (undergraduates)",
          "Bachelor's degree with transcript (master’s)",
          "Specific programme requirements in English or Italian language",
        ],
      },
      {
        title: "Supporting documents",
        items: [
          "Scores of admission test and CV/letter of motivation (or any other document) as required",
          "Translations, legalisation, and qualification documents as required",
        ],
      },
    ],
  },
  scholarships: {
    title: "Scholarships at the University of Milan",
    intro:
      "Financial aid is available to Indian students at university, regional, and national levels. Some require an application in addition to proof of family finances, assets, and academic standing.",
    items: [
      {
        name: "Lombardy regional scholarships (DSU)",
        detail:
          "Need- and merit-based support on an annual basis, consisting of monetary aid and university catering services for eligible students.",
      },
      {
        name: "University scholarships",
        detail:
          "In the 2026/27 year, 1,055 scholarships of €1,800 each are available to eligible students earning more than the DSU threshold. See the 2027/28 application call.",
      },
      {
        name: "Tuition fee exemptions",
        detail:
          "Total or partial waivers available for eligible students under relevant university regulations. Regional or university scholarship holders can also be eligible for a second-instalment waiver.",
      },
      {
        name: "MAECI Italian Government scholarships",
        detail:
          "Nationally funded awards for eligible international students, particularly postgraduate/research students; see the annual India call.",
      },
      {
        name: "Other university grants",
        detail:
          "Awards based on individual programmes and opportunities for student collaboration/mobility.",
      },
    ],
    tasksTitle: "Requirements and preparation",
    tasks: [
      "Submit in time for scholarship deadline periods; the 2026/27 scholarship application period for regional and university awards was from 10 July to 30 September 2026.",
      "Prepare academic certificates and proof of family income and foreign assets.",
      "Review merit criteria, compatibility with benefits, and accommodation requirements.",
    ],
    note: "Important: UniMi’s Excellence Scholarship page notes that there will be no more Excellence Scholarships starting from 2026/27.",
  },
  careers: {
    title: "Return on Investment (ROI)",
    intro:
      "UniMi's public-university fees and the healthcare, technology, research, and commercial businesses located in Milan could help in career development. The value of education depends on the programme, cost of living, grants, experience, and market factors.",
    stats: [
      {
        value: "84.7%",
        label: "Second-cycle graduates employed one year after graduating",
      },
      {
        value: "86.4%",
        label: "Single-cycle graduates employed one year after graduating",
      },
    ],
    outcomesTitle: "Graduate outcomes and career opportunities",
    outcomesIntro:
      "UniMi’s June 2026 AlmaLaurea report shows that 84.7% of second-cycle graduates are employed one year after graduating (84.1% for two-year master’s and 86.4% for single-cycle studies). The gross salaries mentioned below are estimated on the Italian job market for positions with less than five years of experience.",
    roles: [
      {
        field: "Healthcare & Life Sciences",
        role: "Clinical Research Associate",
        salary: "€40,000–€50,000",
      },
      {
        field: "Pharmaceuticals",
        role: "Regulatory Affairs Specialist",
        salary: "€35,000–€45,000",
      },
      {
        field: "Data & Analytics",
        role: "Data Scientist",
        salary: "€35,000–€45,000",
      },
      {
        field: "Technology & Software",
        role: "Software Developer",
        salary: "€35,000–€50,000",
      },
      {
        field: "Medical Affairs",
        role: "Medical Advisor",
        salary: "€50,000–€60,000",
      },
      {
        field: "Finance & Accounting",
        role: "Financial Controller",
        salary: "€40,000–€50,000",
      },
    ],
    rolesNote:
      "Gross salaries are before tax and exclude bonuses; salaries for fresh graduates could be lower. Professional certifications are necessary for clinical career options. There is no assurance of employment and salary.",
    budgetIntro:
      "The Politecnico di Milano's cost guidelines for Milan estimate accommodation at €400–€700 and food at €150–€200 per month. The following budgeting exercise assumes the higher range figures and additional costs.",
    budget: {
      title: "Indicative student living budget",
      caption: "University of Milan illustrative monthly student budget",
      columns: ["Expense", "Illustrative monthly budget"],
      highlight: 1,
      rows: [
        ["Accommodation", "€700"],
        ["Groceries and meals", "€200"],
        ["Public transport", "€30"],
        ["Phone, utilities and personal expenses", "€170"],
        ["Study costs and contingency", "€100"],
        ["Total", "€1,200"],
      ],
    },
    budgetSummary:
      "Yearly expenses at €1,200 per month add up to €14,400. Combined with UniMi’s Group A, Area B fee for 2026/27 of €402, the total becomes €14,802.",
  },
  campus: {
    intro:
      "The University of Milan has several teaching centres in Milan as well as in other towns surrounding Milan. The choice of accommodation must be aligned to the exact teaching centre.",
    mapQuery: "Via Festa del Perdono 7, 20122 Milan, Italy",
    locations: [
      {
        name: "City centre – Ca’ Granda",
        detail:
          "Historic headquarters; law, humanities, medicine, administrative offices and libraries.",
      },
      {
        name: "Città Studi",
        detail:
          "Historic science campus with research and teaching facilities.",
      },
      {
        name: "Lodi / Sesto San Giovanni",
        detail:
          "Veterinary Medicine in Lodi; language mediation and intercultural communication in Sesto San Giovanni.",
      },
      { name: "Edolo", detail: "School of Mountain Science and Policy." },
    ],
    facilitiesTitle: "Facilities and infrastructure",
    facilities:
      "UniMi offers students libraries, laboratories, clinical teaching centres, career counselling, university accommodation on an availability basis, and more. UniMi’s multi-site development includes a new science campus in MIND (Milan Innovation District).",
    links: [
      { label: "Multi-campus university" },
      { label: "University locations" },
    ],
  },
  faqs: [
    {
      question: "Is the University of Milan a public university?",
      answer: "Yes, it is a public research university established in 1924.",
    },
    {
      question: "What is the University of Milan’s QS ranking in 2027?",
      answer:
        "It is ranked 270th globally and sixth in Italy in the QS World University Rankings 2027.",
    },
    {
      question: "Can Indian students apply after Class XII?",
      answer:
        "Yes, conditional on recognition of the school certificate and the usual 12 years of education requirement.",
    },
    {
      question: "Does the University of Milan offer English-taught degrees?",
      answer:
        "Yes. For example, International Politics, Law and Economics, Data Science for Economics and Health and International Medical School.",
    },
    {
      question: "What are the master’s admission requirements?",
      answer:
        "Candidates should have an accredited relevant bachelor's degree, appropriate background in the field, language proof, and assessment if needed.",
    },
    {
      question: "How much are the annual tuition fees for Indian students?",
      answer:
        "For 2026/27, applicants from India with household income and assets outside Italy belong to country Group A and pay €346 for tuition area A and €402 for tuition area B. Take into account your 2027/28 fee and programme category.",
    },
    {
      question: "Can Indian students receive scholarships?",
      answer:
        "Candidates can apply for Lombardy DSU, university grants, exemptions, and MAECI. Eligibility and calls differ for each one; since 2026/27, the Excellence grant has been closed.",
    },
    {
      question: "When does the 2027 application process begin?",
      answer:
        "The 2026/27 call for open master's studies took place in January, while calls for undergraduate and limited-place programmes started in March. Check the published dates for 2027/28, especially for non-EU visa candidates.",
    },
    {
      question: "Is IELTS compulsory at the University of Milan?",
      answer:
        "Not always. Language requirements, university exams, and exemptions differ from one degree programme to another.",
    },
    {
      question: "Does a UniMi degree guarantee a job in Italy?",
      answer:
        "No. It is based on academic preparation, work experience, language proficiency, professional accreditation, work permit, and labour market demand.",
    },
  ],
  closing: {
    heading: "Start your University of Milan",
    accent: "journey",
    description:
      "Find information about programme options, eligibility criteria, financing, and cost of studies at Taksheela.",
    ctaLabel: "Book a Free Consultation with Taksheela",
    note: "DM “MILAN” to get started.",
  },
};
