import type { StudyUniversityContent } from "./types";

const HERO =
  "Consider public university education in southern Italy with courses in medicine, biological sciences, computer science, humanities, and agricultural studies.";

export const UNIVERSITY_OF_BARI: StudyUniversityContent = {
  name: "University of Bari Aldo Moro",
  slug: "university-of-bari-aldo-moro",
  countrySlug: "Italy",
  meta: {
    title:
      "University of Bari Aldo Moro: Study in Italy in 2027 | University Profile for Indian Students",
    description: HERO,
  },
  hero: {
    eyebrow: "Study in Italy in 2027 | University profile for Indian students",
    description: HERO,
    ctaLabel: "Book a Free Consultation with Taksheela",
  },
  overview: {
    label: "University of Bari Aldo Moro Overview",
    links: [
      { label: "University overview" },
      { label: "International student guide" },
    ],
    paragraphs: [
      "The University of Bari “Aldo Moro” (Università degli Studi di Bari “Aldo Moro”, abbreviated as UniBa) was officially established in 1925 and takes its name from the Italian politician and professor Aldo Moro. The institution has grown into a multidisciplinary public university of the Apulia region.",
      "Indian students can study English-taught courses in medicine, earth sciences, computing, and various other science disciplines, along with Italian-taught courses in humanities, law, economics and other subjects.",
      "UniBa’s international guide for 2026/27 features over 120 undergraduate courses. The University of Bari teaches in Bari, Brindisi, and Taranto, with an international network of research and administration.",
    ],
    facts: {
      title: "University at a glance",
      caption: "University of Bari Aldo Moro key facts",
      columns: ["Particulars", "Details"],
      rows: [
        [
          "Official name",
          "Università degli Studi di Bari Aldo Moro (University of Bari Aldo Moro)",
        ],
        ["Country", "Italy"],
        ["Institution type", "Public research university"],
        ["Founded", "1925"],
        ["Main address", "Piazza Umberto I, 1, 70121 Bari, Italy"],
        ["Teaching locations", "Bari, Brindisi and Taranto"],
        ["Teaching languages", "Italian and English, depending on programme"],
        ["Official website", "www.uniba.it"],
      ],
    },
  },
  rankings: {
    title: "University of Bari Aldo Moro Rankings",
    intro:
      "The QS World University Rankings 2027 place UniBa in the 741–750 band worldwide and 23rd in Italy. Times Higher Education ranks UniBa in the 651–700 band worldwide in 2027.",
    items: [
      {
        system: "QS World University Rankings 2027",
        global: "741–750",
        national: "23",
      },
      {
        system: "THE World University Rankings 2027",
        global: "651–700",
        national: "=36",
      },
    ],
  },
  courses: {
    title: "Top Courses at the University of Bari Aldo Moro",
    intro:
      "Degrees from the official programme pages and the 2026/27 guide are provided below. Check availability, teaching language, and entry requirements for 2027/28.",
    bachelorTitle: "Bachelor’s and single-cycle degrees",
    masterTitle: "Master’s degrees (second cycle), taught in English",
    bachelor: [
      {
        name: "Earth System and Global Changes",
        duration: "36 months",
        detail: "English",
      },
      { name: "Biological Sciences", duration: "36 months", detail: "Italian" },
      {
        name: "Computer Science (Informatica)",
        duration: "36 months",
        detail: "Italian",
      },
      {
        name: "Medical and Pharmaceutical Biotechnology",
        duration: "36 months",
        detail: "Italian",
      },
      {
        name: "Literature (Lettere)",
        duration: "36 months",
        detail: "Italian",
      },
      {
        name: "Medicine and Surgery (single-cycle)",
        duration: "72 months",
        detail: "English",
      },
    ],
    master: [
      { name: "Computer Science", duration: "24 months", detail: "Computing" },
      {
        name: "Innovation Development in Agri-Food Systems (IDEAS)",
        duration: "24 months",
        detail: "Agri-food innovation",
      },
      {
        name: "Materials Science and Technology",
        duration: "24 months",
        detail: "Materials science",
      },
      {
        name: "Decision Science",
        duration: "24 months",
        detail: "Cognitive / data science",
      },
      { name: "Physics", duration: "24 months", detail: "Physical sciences" },
    ],
    fees: {
      title: "Tuition fees per year",
      intro:
        "According to the 2026/27 fees policy, India belongs to Group B. The flat charge applies where the family lives in India and its income and property are outside Italy.",
      table: {
        caption: "University of Bari Aldo Moro 2026/27 fee components",
        columns: ["2026/27 fee component", "Published amount"],
        rows: [
          ["Annual university contribution (Group B)", "€500"],
          ["Stamp duty", "€16"],
          ["Regional tax (according to applicable assessment)", "€146–€195"],
          ["Indicative annual total, before exemptions", "€662–€711"],
          ["DreamApply qualification screening (per course)", "€30 (one-off)"],
        ],
        note: "Without ISEE, the highest regional tax rate applies. Students with income/assets in Italy face other criteria. Verify 2027/28 ISEE rates and exemptions.",
      },
    },
  },
  admission: {
    title: "University of Bari Aldo Moro Admission Process",
    intro:
      "Application periods and entry procedures differ from one course to another. At the time of writing, the 2027/28 application deadline was not confirmed. Please refer to DreamApply and the course information.",
    steps: [
      {
        title: "Counselling with an expert",
        description:
          "Discuss programme selection, entry requirements, language of instruction, tuition fees, and funding options.",
      },
      {
        title: "Prepare documentation",
        description:
          "Applicants to bachelor’s and single-cycle programmes normally require an accepted school-leaving certificate after 12 years of schooling. Applicants to master’s programmes normally require an accepted first-cycle degree and relevant coursework.",
      },
      {
        title: "Submit the application",
        description:
          "Applications for evaluation of a foreign qualification can be submitted at apply.uniba.it (DreamApply). The 2026/27 application fee is €30 per course selected, non-refundable.",
      },
      {
        title: "Complete the assessment",
        description:
          "Meet the subject-specific academic and language criteria, and pass an entry test/interview if necessary. The English-medium Medicine and Surgery programme has few places and its own entry notice.",
      },
      {
        title: "Pre-enrolment and student visa",
        description:
          "Admissible non-EU candidates complete the Universitaly pre-enrolment procedure and follow the regulations of the responsible Italian diplomatic mission. Admission does not imply a visa will be issued.",
      },
      {
        title: "Travel and enrolment",
        description:
          "Once the visa is issued, arrange accommodation, insurance, and travel. Complete qualification verification, enrolment, and payment via the Esse3 portal.",
      },
    ],
    documentsTitle: "Common documents for Indian applicants",
    documents: [
      {
        title: "Academic & identity documents",
        items: [
          "Passport and recognised school-leaving certificates and marksheets",
          "Bachelor’s degree certificate and transcripts (for postgraduate studies)",
          "Language proficiency documentation as stipulated by the selected programme",
        ],
      },
      {
        title: "Supporting documents",
        items: [
          "CV, motivation letter and references/assessment results when needed",
          "Official translation and legalisation papers when required",
        ],
      },
    ],
  },
  scholarships: {
    title: "Scholarships at the University of Bari Aldo Moro",
    intro:
      "Indian applicants can explore funding from the university, the region, and the Italian Government.",
    items: [
      {
        name: "UniBa International Scholarships (2026/27)",
        detail:
          "The university has awarded scholarships to 40 international degree students each year. Selection and awarding follow the annual announcement; 2027/28 funding is not yet confirmed.",
      },
      {
        name: "ADISU Puglia scholarships",
        detail:
          "Grants based on family income and merit, with meals and accommodation, subject to eligibility and availability.",
      },
      {
        name: "University fee exemptions",
        detail:
          "Exemptions/reductions according to the student contribution regulations.",
      },
      {
        name: "MAECI Italian Government scholarships",
        detail:
          "National funding for eligible international students at certain levels of study; refer to the annual India-specific announcement.",
      },
    ],
    tasksTitle: "Requirements and preparation",
    tasks: [
      "Check scholarship announcements and housing applications every year, and submit separate applications where necessary.",
      "Gather your academic transcripts along with proof of family income/assets to establish financial eligibility.",
      "Study the requirements for academic credits, award combinations, and renewals.",
    ],
    note: "Terms, amounts, and deadlines for 2027/28 scholarships will be announced officially.",
  },
  careers: {
    title: "Return on Investment (ROI)",
    intro:
      "This public university combines moderate fees with a coastal city location and access to clinical sciences, science, computing, and humanities fields. Professional prospects vary with the course of study, language ability, financial means, and work experience.",
    outcomesTitle: "Graduate outcomes and career opportunities",
    outcomesIntro:
      "UniBa’s Career Management Service provides career counselling, employer meetings, and internship assistance. Below are Italian labour market annual salary ranges for selected occupations with less than five years’ experience, not UniBa graduates’ salaries.",
    roles: [
      {
        field: "Healthcare & Life Sciences",
        role: "Clinical Research Associate",
        salary: "€40,000–€50,000",
      },
      {
        field: "Biotechnology & Pharmaceuticals",
        role: "Quality Control Specialist",
        salary: "€28,000–€35,000",
      },
      {
        field: "Technology & Software",
        role: "Software Developer",
        salary: "€35,000–€50,000",
      },
      {
        field: "Data & Analytics",
        role: "Data Analyst",
        salary: "€30,000–€35,000",
      },
      {
        field: "Business & Finance",
        role: "Junior Financial Controller",
        salary: "€30,000–€45,000",
      },
      {
        field: "Communications & Events",
        role: "Communication and Event Specialist",
        salary: "€30,000–€35,000",
      },
    ],
    rolesNote:
      "These are gross figures, before tax and excluding bonuses. Entry-level salaries might be lower. Some healthcare jobs are regulated and require specific qualifications.",
    budgetIntro:
      "The Politecnico di Bari’s international FAQs cite monthly living costs in the city of €600–€800, including accommodation, food, transport, and recreation.",
    budget: {
      title: "Indicative student living and study budget",
      caption:
        "University of Bari Aldo Moro illustrative annual student budget",
      columns: ["Expense", "Lower annual estimate", "Upper annual estimate"],
      rows: [
        ["Living expenses (12 months)", "€7,200", "€9,600"],
        ["University fees (eligible Group B)", "€662", "€711"],
        ["Combined annual estimate", "€7,862", "€10,311"],
      ],
    },
    budgetSummary:
      "Costs listed do not account for scholarships and exclude application fees, travel, visa, residence permit, insurance, and deposits. Actual costs may differ.",
  },
  campus: {
    intro: "Choose accommodation based on your confirmed programme location.",
    mapQuery: "Piazza Umberto I, 1, 70121 Bari, Italy",
    locations: [
      {
        name: "Bari – Palazzo Ateneo",
        detail:
          "Main headquarters and the International Students Office at Piazza Umberto I.",
      },
      {
        name: "Bari – Ernesto Quagliariello campus",
        detail:
          "Scientific teaching and research facilities, including physical sciences and computing.",
      },
      {
        name: "Bari – medical teaching facilities",
        detail:
          "Medical and clinical teaching locations, including the Policlinico area.",
      },
      {
        name: "Brindisi and Taranto",
        detail:
          "Regional teaching locations; verify course-specific availability before arranging housing.",
      },
    ],
    facilitiesTitle: "Facilities and infrastructure",
    facilities:
      "Students can use libraries, laboratories, study centres, the international student buddy system, and career services. ADISU accommodation depends on availability.",
    links: [
      { label: "University locations" },
      { label: "International student guide" },
      { label: "ADISU Puglia" },
    ],
  },
  faqs: [
    {
      question: "Is the University of Bari Aldo Moro a public university?",
      answer: "Yes. It is a state institution officially founded in 1925.",
    },
    {
      question: "What is UniBa’s QS ranking in 2027?",
      answer:
        "It is placed in the 741–750 band worldwide and 23rd in Italy in the QS World University Rankings 2027.",
    },
    {
      question: "Can Indian students apply after Class XII?",
      answer:
        "Yes, provided their secondary education is accepted, generally after 12 years of schooling, and other specific requirements are met.",
    },
    {
      question: "Does UniBa offer English-taught courses?",
      answer:
        "Yes. Examples include Earth System and Global Changes, Medicine and Surgery, and master’s programmes in Computer Science, Physics, and Decision Science.",
    },
    {
      question: "What are the master’s admission requirements?",
      answer:
        "A recognised relevant bachelor’s degree, subject preparation, language proof and any course-specific tests.",
    },
    {
      question: "What are the tuition fees for Indian students?",
      answer:
        "Eligible Group B students pay €500 plus stamp duty and regional tax, approximately €662–€711 per year under the 2026/27 regulations. Confirm the 2027/28 fees.",
    },
    {
      question: "Can Indian students apply for scholarships?",
      answer:
        "Eligible students can look into UniBa International scholarships, ADISU Puglia and MAECI.",
    },
    {
      question: "When is the 2027 application deadline?",
      answer:
        "Each programme has its own deadline. Refer to DreamApply and the current course brochure for 2027/28 deadlines; there is no uniform deadline at this time.",
    },
    {
      question: "Can Indian students study medicine in English at UniBa?",
      answer:
        "Yes. Medicine and Surgery is a restricted-access, six-year degree programme taught in English.",
    },
    {
      question: "Does a degree from UniBa guarantee employment?",
      answer:
        "No. Career prospects depend on many factors, such as qualifications, experience, language skills, the right to work in Italy and professional recognition.",
    },
  ],
  closing: {
    heading: "Start your University of Bari Aldo Moro",
    accent: "journey",
    description:
      "Explore course choices, admission eligibility, costs and funding options with Taksheela.",
    ctaLabel: "Book a Free Consultation with Taksheela",
    note: "DM “BARI” to get started.",
  },
};
