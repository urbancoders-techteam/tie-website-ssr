import type { StudyUniversityContent } from "./types";

export const UNIVERSITY_OF_SIENA: StudyUniversityContent = {
  name: "University of Siena",
  slug: "university-of-siena",
  countrySlug: "Italy",
  meta: {
    title:
      "University of Siena: Study in Italy in 2027 | University Profile for Indian Students",
    description:
      "Discover a historic public university in Tuscany, with opportunities for study in health sciences, economics, biotechnology, humanities and international affairs.",
  },
  hero: {
    eyebrow: "Study in Italy in 2027 | University profile for Indian students",
    description:
      "Discover a historic public university in Tuscany, with opportunities for study in health sciences, economics, biotechnology, humanities and international affairs.",
    ctaLabel: "Book a Free Consultation with Taksheela",
  },
  overview: {
    label: "University of Siena Overview",
    links: [
      { label: "University history and locations" },
      { label: "University homepage", href: "https://www.unisi.it" },
    ],
    paragraphs: [
      "Study at one of Tuscany's ancient public universities in health sciences, economics, biotechnology, humanities, and international affairs.",
      "Founded officially in 1240, the University of Siena (Università degli Studi di Siena, or Unisi) started from teaching in medicine, law, and grammar to become today a multi-disciplinary university providing education at undergraduate, postgraduate and doctoral levels.",
      "Students from India can enrol in courses in economics, management, dental sciences, biotechnology, engineering, and diplomacy taught in English, as well as in humanities and other specialisations offered in the Italian language.",
      "The university has branches in the centre of Siena as well as teaching and research centres, along with others in Arezzo and Grosseto. The university provides both city-based education as well as scientific and cultural research in southern Tuscany.",
    ],
    facts: {
      title: "University at a glance",
      caption: "University of Siena key facts",
      columns: ["Particulars", "Details"],
      rows: [
        [
          "Official name",
          "Università degli Studi di Siena (University of Siena)",
        ],
        ["Country", "Italy"],
        ["Institution type", "Public research university"],
        ["Founded", "1240 (first documented record)"],
        ["Main address", "Banchi di Sotto 55, 53100 Siena, Italy"],
        ["Teaching locations", "Siena, Arezzo and Grosseto"],
        ["Teaching languages", "Italian and English, depending on programme"],
        ["Official website", "www.unisi.it"],
      ],
    },
  },
  rankings: {
    title: "University of Siena Rankings",
    intro:
      "Unisi is ranked jointly at 572nd globally and 18th in Italy according to the 2027 QS World University Rankings. According to THE, the university is placed at 376th to 400th place globally and 14th jointly in 2027.",
    items: [
      {
        system: "QS World University Rankings 2027",
        global: "=572",
        national: "18",
      },
      {
        system: "THE World University Rankings 2027",
        global: "376–400",
        national: "=14",
      },
    ],
  },
  courses: {
    title: "Top Courses at the University of Siena",
    intro:
      "The selected programmes listed below are taken from the official 2026/27 catalogue. Verify their 2027/28 availability, language, and admission notice.",
    bachelorTitle: "Bachelor’s and single-cycle degrees",
    masterTitle: "Master’s degrees (second cycle)",
    bachelor: [
      {
        name: "Economics and Management",
        duration: "36 months",
        detail: "English",
      },
      {
        name: "Biotech Engineering for Health",
        duration: "36 months",
        detail: "English",
      },
      { name: "Biological Sciences", duration: "36 months", detail: "Italian" },
      {
        name: "History and Cultural Heritage",
        duration: "36 months",
        detail: "Italian",
      },
      {
        name: "Dentistry and Dental Prosthodontics (single-cycle)",
        duration: "72 months",
        detail: "English",
      },
    ],
    master: [
      { name: "Economics", duration: "24 months", detail: "Economics" },
      { name: "Finance", duration: "24 months", detail: "Finance" },
      {
        name: "International Accounting and Management",
        duration: "24 months",
        detail: "Business",
      },
      {
        name: "Medical Biotechnologies",
        duration: "24 months",
        detail: "Life sciences",
      },
      {
        name: "Public and Cultural Diplomacy",
        duration: "24 months",
        detail: "Humanities / policy",
      },
      {
        name: "Artificial Intelligence and Automation Engineering",
        duration: "24 months",
        detail: "Engineering",
      },
    ],
    fees: {
      title: "Tuition fees per year",
      intro:
        "Charges are determined by the type of course, financial position, and academic performance. Regarding foreign family earnings/investments, the institution applies a country-specific GDP (PPP) factor in line with its contribution policy.",
      table: {
        caption: "University of Siena published fee references",
        columns: ["Fee information", "Published reference"],
        highlight: 1,
        rows: [
          [
            "Minimum contribution for overseas-income calculation",
            "€500 (before charges)",
          ],
          [
            "Indicative annual fees in university living-cost guide",
            "€556–€2,626",
          ],
          ["Payment schedule (2026/27)", "Four instalments"],
        ],
        note: "The reference figure is not a guaranteed charge for India but a reference limit to be used for any programme, especially dentistry. Regional tax and stamp duty charges may apply. Determine the exact course fees.",
      },
    },
  },
  admission: {
    title: "University of Siena Admission Process",
    intro:
      "The deadline for applications from all countries outside the European Union who require a visa for the year 2027/28 is 5 May 2027. The Economics and Management programme has a different deadline ranging from 18 December 2026 to 5 April 2027.",
    steps: [
      {
        title: "Counselling with an expert",
        description:
          "Talk about programme preference, eligibility requirements, mode of instruction, budget, and scholarships available.",
      },
      {
        title: "Prepare documentation",
        description:
          "For Bachelor’s and single-cycle programmes, candidates require a recognised secondary-level certificate of study after 12 years of education. Master’s candidates require a recognised first-cycle degree in a relevant subject and related coursework.",
      },
      {
        title: "Submit the application",
        description:
          "Online application is done via apply.unisi.it (DreamApply). Three applications can be made in an academic year, each with a non-refundable application fee.",
      },
      {
        title: "Complete the assessment",
        description:
          "Satisfy academic, language, and test/interview entry criteria of the programme. The English-taught Dentistry programme has its own restricted-access admission notice; study the national and university policies for that intake.",
      },
      {
        title: "Pre-enrolment and student visa",
        description:
          "Eligible non-EU candidates go through the Universitaly pre-enrolment process and then submit their application via the Italian diplomatic authorities. Acceptance by the university doesn’t mean that the visa will be granted.",
      },
      {
        title: "Travel and enrolment",
        description:
          "Upon receiving the visa, make arrangements related to accommodation, insurance, and transportation. Finish the registration, qualification verification, payment of the first tuition fee, and the residence permit process.",
      },
    ],
    documentsTitle: "Common documents for Indian applicants",
    documents: [
      {
        title: "Academic & identity documents",
        items: [
          "Passports, leaving certificates, and mark sheets for undergraduate studies",
          "Recognised bachelor’s degree and transcripts for master’s studies",
          "Proper proof of English or Italian language skills as required by the programme",
        ],
      },
      {
        title: "Supporting documents",
        items: [
          "Curriculum vitae, motivation letter, references or admission test scores if required",
          "Translation/legalisation/qualification recognition documents if necessary",
        ],
      },
    ],
  },
  scholarships: {
    title: "Scholarships at the University of Siena",
    intro:
      "Indian students who qualify can look into university merit scholarships, regional welfare grants, and governmental scholarships. Applications are separate when applicable.",
    items: [
      {
        name: "DSU Toscana scholarship",
        detail:
          "Support based on income and merit, such as fee waiver, grant disbursement, food, and accommodation based on eligibility and availability.",
      },
      {
        name: "Siena International Excellence Scholarships (2026/27)",
        detail:
          "Five scholarship schemes targeting selected taught master's programmes in the English language: €6,000 gross per year, renewable for the second year, and fee waiver. Not yet confirmed for 2027/28.",
      },
      {
        name: "University fee reductions",
        detail:
          "Fee waiver and/or eligibility status reductions in line with student contribution rules; verify eligibility individually.",
      },
      {
        name: "MAECI Italian Government scholarships",
        detail:
          "Government funding for eligible international students enrolled at a qualifying level of study. Verify the India-specific annual call.",
      },
    ],
    tasksTitle: "Requirements and preparation",
    tasks: [
      "Observe the annual DSU Toscana call, usually available from July to September.",
      "Prepare your academic records and authentic proof of family income and assets.",
      "Look at whether there is an opportunity for award renewal and merit points.",
    ],
    note: "Availability and amount of the scholarship in 2027/28 will depend on calls published.",
  },
  careers: {
    title: "Return on Investment (ROI)",
    intro:
      "Siena offers public university education as well as studies in health science, economics, technology, and humanities. Fees and graduate incomes vary with the course, housing, financing, qualifications, linguistic abilities, and working experience.",
    stats: [
      { value: "80.2%", label: "Master’s graduates employed after one year" },
      { value: "95.8%", label: "Master’s graduates employed after five years" },
    ],
    outcomesTitle: "Graduate outcomes and career opportunities",
    outcomesIntro:
      "The October 2026 study by Unisi of AlmaLaurea data shows that 80.2% of graduates with master’s degrees have jobs after one year and 95.8% have jobs after five years. Below are estimates of Italian salaries for positions that have less than five years of experience.",
    roles: [
      {
        field: "Healthcare & Clinical Research",
        role: "Clinical Research Associate",
        salary: "€40,000–€50,000",
      },
      {
        field: "Pharmaceutical Sciences",
        role: "Quality Control Specialist",
        salary: "€28,000–€35,000",
      },
      {
        field: "Business & Finance",
        role: "Junior Financial Controller",
        salary: "€30,000–€45,000",
      },
      {
        field: "Data & Analytics",
        role: "Data Analyst",
        salary: "€30,000–€35,000",
      },
      {
        field: "Technology & Software",
        role: "Software Developer",
        salary: "€35,000–€50,000",
      },
      {
        field: "Communications & Events",
        role: "Communication and Event Specialist",
        salary: "€30,000–€35,000",
      },
    ],
    rolesNote:
      "Figures are gross, pre-tax, without any bonus. The real starting salary could be less as well, since healthcare professions have proper certification and accreditation requirements.",
    budgetIntro:
      "The Siena University guide for foreign applicants indicates the approximate annual cost of education as follows.",
    budget: {
      title: "Indicative student living and study budget",
      caption: "University of Siena indicative annual budget",
      columns: ["Expense", "Annual minimum", "Annual maximum"],
      rows: [
        ["Tuition fees (indicative)", "€556", "€2,626"],
        ["Accommodation", "€3,000", "€9,600"],
        ["Food", "€2,880", "€4,320"],
        ["Health insurance / medical", "€700", "€700"],
        ["Transport, leisure and personal care", "€2,400", "€4,320"],
        ["Residence permit", "€100", "€100"],
        ["Total per year", "€9,636", "€21,666"],
      ],
    },
    budgetSummary:
      "These amounts are equivalent to roughly €803 to €1,805 a month, including tuition, over an average of 12 months. Real amounts may vary.",
  },
  campus: {
    intro:
      "Unisi is located in Siena and elsewhere in southern Tuscany. Consider your accommodation based on where the programme is held.",
    mapQuery: "Banchi di Sotto 55, 53100 Siena, Italy",
    locations: [
      {
        name: "Historic centre, Siena",
        detail:
          "Rectorate at Banchi di Sotto; academic buildings, libraries and cultural sites.",
      },
      {
        name: "San Francesco, Siena",
        detail: "Economics, law and related academic activities.",
      },
      {
        name: "San Miniato and Le Scotte",
        detail:
          "Scientific and biomedical facilities and medical teaching areas.",
      },
      {
        name: "Arezzo and Grosseto",
        detail:
          "Regional teaching sites; Arezzo includes a cultural heritage and tourism programme.",
      },
    ],
    facilitiesTitle: "Facilities and infrastructure",
    facilities:
      "Students can benefit from using libraries, research labs, study areas, university museums, and career services. The provision of accommodation and dining at DSU is based on eligibility and availability.",
    links: [
      { label: "University locations" },
      { label: "Museums" },
      { label: "Careers and placement" },
    ],
  },
  faqs: [
    {
      question: "Is the University of Siena a public university?",
      answer:
        "Yes. It is a public university with a documented history dating to 1240.",
    },
    {
      question: "What is the University of Siena’s QS ranking in 2027?",
      answer:
        "It ranks joint 572nd globally and 18th in Italy in the QS World University Rankings 2027.",
    },
    {
      question: "Can Indian students apply after Class XII?",
      answer:
        "Yes, if the qualification is recognised, normally after at least 12 years of schooling, and programme entry criteria are met.",
    },
    {
      question: "Does Unisi offer English-taught programmes?",
      answer:
        "Yes. Examples include Economics and Management, Biotech Engineering for Health, Dentistry, Finance and Medical Biotechnologies.",
    },
    {
      question: "What are the master’s admission requirements?",
      answer:
        "A recognised relevant bachelor’s degree, adequate subject preparation and the programme-specific language or assessment requirements.",
    },
    {
      question: "What are the tuition fees for Indian students?",
      answer:
        "Fees vary by course and circumstances. The international contribution calculation has a €500 minimum before charges; use the official simulator for an individual estimate.",
    },
    {
      question: "Can Indian students receive scholarships?",
      answer:
        "Eligible students can apply for DSU Toscana, university merit awards and MAECI funding, subject to annual calls.",
    },
    {
      question: "When is the 2027 application deadline?",
      answer:
        "The general deadline for non-EU visa applicants is 5 May 2027. Economics and Management closes 5 April 2027 for that category; other exceptions follow their own calls.",
    },
    {
      question: "Can I study Dentistry in English at Siena?",
      answer:
        "Yes. Dentistry and Dental Prosthodontics is a six-year English-taught restricted-access degree. Confirm the current admissions notice and professional recognition requirements.",
    },
    {
      question: "Does a Siena degree guarantee employment?",
      answer:
        "No. Employment depends on qualifications, practical experience, language, work authorisation, professional recognition and labour-market demand.",
    },
  ],
  closing: {
    heading: "Start your University of Siena",
    accent: "journey",
    description:
      "Explore programme choices, eligibility, funding and study costs with Taksheela.",
    ctaLabel: "Book a Free Consultation with Taksheela",
    note: "DM “SIENA” to get started.",
  },
};
