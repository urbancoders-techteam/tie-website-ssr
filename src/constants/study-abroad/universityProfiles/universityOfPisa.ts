import type { StudyUniversityContent } from "./types";

/** Replaces the existing "The University of Pisa" directory entry (same slug). */
export const UNIVERSITY_OF_PISA: StudyUniversityContent = {
  name: "University of Pisa",
  slug: "the-university-of-pisa",
  countrySlug: "Italy",
  meta: {
    title:
      "University of Pisa: Study in Italy in 2027 | University Profile for Indian Students",
    description:
      "Discover a historical public research university located in Tuscany, known for its excellence in scientific research, engineering, computer sciences, and interdisciplinary studies.",
  },
  hero: {
    eyebrow: "Study in Italy in 2027 | University profile for Indian students",
    description:
      "Discover a historical public research university located in Tuscany, known for its excellence in scientific research, engineering, computer sciences, and interdisciplinary studies.",
    ctaLabel: "Book a Free Consultation with Taksheela",
  },
  overview: {
    label: "University of Pisa Overview",
    links: [
      { label: "Official university website", href: "https://www.unipi.it" },
      { label: "University history" },
      { label: "University departments" },
    ],
    paragraphs: [
      "Formally established in 1343, the University of Pisa (Università di Pisa or UniPi) is one of Italy's historic public research institutions. Its scholarly history is tied to Galileo Galilei and the Palazzo della Sapienza, which was its historic campus.",
      "Indian students may enrol in programmes in engineering, computer science, mathematics, natural sciences, economics, agricultural sciences, medicine and humanities. The university provides many master’s programmes in English, in addition to Italian and selected English or bilingual undergraduate programmes.",
      "Pisa is a university town with teaching and research facilities scattered throughout its neighbourhoods, and not a contained campus. Some selected programmes are offered in Carrara.",
    ],
    facts: {
      title: "University at a glance",
      caption: "University of Pisa key facts",
      columns: ["Particulars", "Details"],
      rows: [
        ["Official name", "Università di Pisa (University of Pisa)"],
        ["Country", "Italy"],
        ["Institution type", "Public research university"],
        ["Founded", "1343"],
        [
          "Main address",
          "Palazzo Alla Giornata, Lungarno Pacinotti 43, Pisa, Italy",
        ],
        [
          "Teaching locations",
          "Distributed sites in Pisa and selected locations in Tuscany",
        ],
        ["Teaching languages", "Italian and English, depending on programme"],
        ["Official website", "www.unipi.it"],
      ],
    },
  },
  rankings: {
    title: "University of Pisa Rankings",
    intro:
      "The University of Pisa stands at 341st position globally and seventh position nationally in the QS World University Rankings 2027. In the Times Higher Education World University Rankings 2027, the university stands in the 401–450 band globally and joint 17th position nationally.",
    items: [
      {
        system: "QS World University Rankings 2027",
        global: "341",
        national: "7",
      },
      {
        system: "THE World University Rankings 2027",
        global: "401–450",
        national: "=17",
      },
    ],
  },
  courses: {
    title: "Top Courses at the University of Pisa",
    intro:
      "UniPi provides three-year bachelor’s degrees and two-year master’s degrees in different academic disciplines. Below is an excerpt of the degrees that are offered. Please consult the 2027/28 admission call and teaching language before applying.",
    bachelorTitle: "Bachelor’s degrees",
    masterTitle: "Master’s degrees (second cycle)",
    bachelorNote:
      'There are few English-taught undergraduate programmes; Italian-taught programmes presuppose having proper Italian language skills. The programme "Digital Technologies Engineering" is bilingual.',
    bachelor: [
      {
        name: "Management for Business and Economics",
        duration: "36 months",
        detail: "English | Pisa",
      },
      {
        name: "Digital Technologies Engineering",
        duration: "36 months",
        detail: "English / Italian | Carrara",
      },
      {
        name: "Computer Science",
        duration: "36 months",
        detail: "Italian | Pisa",
      },
      {
        name: "Computer Engineering",
        duration: "36 months",
        detail: "Italian | Pisa",
      },
      {
        name: "Mechanical Engineering",
        duration: "36 months",
        detail: "Italian | Pisa",
      },
    ],
    master: [
      {
        name: "Artificial Intelligence and Data Engineering",
        duration: "24 months",
        detail: "Pisa",
      },
      { name: "Computer Engineering", duration: "24 months", detail: "Pisa" },
      { name: "Computer Science", duration: "24 months", detail: "Pisa" },
      { name: "Cybersecurity", duration: "24 months", detail: "Pisa" },
      {
        name: "Data Science and Business Informatics",
        duration: "24 months",
        detail: "Pisa",
      },
    ],
    fees: {
      title: "Tuition fees per year",
      intro:
        "India belongs to the group of lower-middle-income countries for 2026/27. The country-based flat rate applies to eligible students whose incomes and assets are not located in Italy. The figures below represent the annual total for the first year.",
      table: {
        caption: "University of Pisa 2026/27 first-year fees",
        columns: ["2026/27 fee category", "Tuition", "Annual total"],
        highlight: 2,
        rows: [
          ["Eligible India flat-rate category", "€580", "€736"],
          ["Standard maximum contribution", "€2,900", "€3,056"],
        ],
        note: "An ISEEU Parificato evaluation on income basis or a scholarship can help cut down costs even more. Ensure your eligibility and the 2027/28 rates.",
      },
      links: [
        { label: "Official tuition reduction rules" },
        { label: "Country fee table 2026/27" },
      ],
      cta: "Explore your preferred programme with Taksheela.",
    },
  },
  admission: {
    title: "University of Pisa Admission Process",
    intro:
      "For 2027/28, the deadline for applicants outside the EU is 1 February 2027 for certain master’s programmes that are taught in English, such as AI and Data Engineering, Computer Engineering, Computer Science, Cybersecurity, and Data Science & Business Informatics.",
    steps: [
      {
        title: "Counselling with an expert",
        description:
          "Check your study programme, prior educational qualifications, language of instruction, funding and admission methods.",
      },
      {
        title: "Prepare documentation",
        description:
          "Applicants for a bachelor’s degree will have an acceptable school-leaving qualification with 12 years of education completed. Applicants for master’s degrees should possess a bachelor’s degree and knowledge in specific subjects of the programme.",
      },
      {
        title: "Submit the application",
        description:
          "Apply through the relevant portal at UniPi. The application fee for the Computer Engineering and AI and Data Engineering programmes in the 2027/28 academic year is €30 for each application. Two master’s applications are allowed from this portal.",
      },
      {
        title: "Complete the assessment",
        description:
          "Satisfy the academic and language requirements for the chosen programme, including entrance exams, interviews and academic evaluations. Bachelor’s programme applicants who receive Italian-language instruction usually require Italian language at B2 level or its equivalent.",
      },
      {
        title: "Pre-enrolment and student visa",
        description:
          "Once admitted, the eligible applicant proceeds with the Universitaly pre-enrolment and then follows the visa procedure of the competent Italian diplomatic representation. Admission does not constitute visa approval.",
      },
      {
        title: "Travel and enrolment",
        description:
          "With the visa approved, arrange your accommodation, travel, and insurance. Enrol in the university and obtain the relevant permits.",
      },
    ],
    documentsTitle: "Common documents for Indian applicants",
    documents: [
      {
        title: "Academic & identity documents",
        items: [
          "Valid passport along with Class X/XII marksheets/certificates (undergraduate level)",
          "Recognition of bachelor’s degree with transcripts (for master’s level studies)",
          "Language proof for English or Italian according to degree",
        ],
      },
      {
        title: "Supporting documents",
        items: [
          "Curriculum vitae, motivational letter and evidence of admission test/interview if required",
          "Translation/legalisation/recognition of qualification papers if needed",
        ],
      },
    ],
  },
  scholarships: {
    title: "Scholarships at the University of Pisa",
    intro:
      "Indian students may investigate regional, national, and programme-based financial aid opportunities. Criteria for awards, deadlines, and renewals differ.",
    items: [
      {
        name: "DSU Toscana regional scholarship",
        detail:
          "Financial aid based on income and merit: tuition waivers, meals, a cash scholarship, and, for eligible non-resident students, accommodation or a rent allowance.",
      },
      {
        name: "Invest Your Talent in Italy",
        detail:
          "Some master’s programmes, including AI, computer engineering, and data science, have applied for in 2026/27. India is an eligible country; confirm the 2027/28 call.",
      },
      {
        name: "Programme merit awards",
        detail:
          "Some selected courses, including Space Engineering, have a merit scholarship for the top-performing student in year one, depending on enrolment and credit hours. Confirm course requirements.",
      },
      {
        name: "UniPi international merit scholarship (historical)",
        detail:
          "The available 2024/25 application provides €6,500 gross financial aid and a first-year tuition waiver. A new university-wide call for 2027/28 is not confirmed yet.",
      },
      {
        name: "MAECI Italian Government scholarships",
        detail:
          "Nation-funded for eligible international applicants; confirm the annual call for India and eligible study levels.",
      },
    ],
    tasksTitle: "Requirements and preparation",
    tasks: [
      "Check the deadline for application and scholarship; the deadline for 2026/27 DSU was 7 September 2026.",
      "Gather academic transcripts and documentation for family earnings and assets.",
      "Be aware of criteria for award renewal, academic credits, and funding compatibility.",
    ],
    note: "The qualification and availability of scholarships for 2027/28 will depend on the respective calls. Historical merit scholarships may not be available for new students.",
  },
  careers: {
    title: "Return on Investment (ROI)",
    intro:
      "Career prospects can be improved through reduced fee arrangements, the research atmosphere, and strong science and engineering programmes at the University of Pisa. The academic worth of education is determined by educational expenses, qualifications, skills, internships, scholarships, and labour market trends.",
    stats: [
      {
        value: "84.4%",
        label: "Master’s and single-cycle graduates employed after one year",
      },
      {
        value: "94.8%",
        label: "Master’s and single-cycle graduates employed within five years",
      },
    ],
    outcomesTitle: "Graduate outcomes and career opportunities",
    outcomesIntro:
      "According to UniPi’s June 2026 report from AlmaLaurea, the one-year employment rate for two-year master’s and single-cycle graduates is 84.4%, which increases to 94.8% within five years. The salaries provided below are those of the Italian market in 2026 for jobs requiring less than five years of experience.",
    roles: [
      {
        field: "Software & Technology",
        role: "Software Developer",
        salary: "€35,000–€50,000",
      },
      {
        field: "Artificial Intelligence",
        role: "Machine Learning Engineer",
        salary: "€35,000–€55,000",
      },
      {
        field: "Data & Analytics",
        role: "Data Scientist",
        salary: "€35,000–€45,000",
      },
      {
        field: "Cybersecurity",
        role: "Cyber & Network Security Engineer",
        salary: "€35,000–€45,000",
      },
      {
        field: "Engineering & Research",
        role: "R&D Engineer",
        salary: "€35,000–€45,000",
      },
      {
        field: "Industrial Engineering",
        role: "Project Engineer",
        salary: "€45,000–€55,000",
      },
    ],
    rolesNote:
      "Gross ranges exclude taxes and bonuses. Fresh graduate salaries might be lower. Employment and income are not guaranteed.",
    budgetIntro:
      "UniPi’s cost of living information gives an estimated amount of €400–€450 per month for a room with utilities, €300 for food and €100 for other housing costs. The following is based on the higher room cost estimate and extra costs.",
    budget: {
      caption: "University of Pisa illustrative monthly student budget",
      columns: ["Expense", "Illustrative monthly budget"],
      highlight: 1,
      rows: [
        ["Single room in shared flat, including utilities", "€450"],
        ["Groceries and meals", "€300"],
        ["Other housing expenses", "€100"],
        ["Transport, phone and personal expenses", "€100"],
        ["Total", "€950"],
      ],
    },
    budgetSummary:
      "With €950 monthly expenditure, the yearly cost is €11,400. The Indian rate for the first year of the 2026/27 academic session is €736. The total cost works out to €12,136 after adding it to the above figure.",
  },
  campus: {
    intro:
      "UniPi employs distributed teaching centres in Pisa and other chosen spots throughout Tuscany. Arrange accommodation according to where you actually study.",
    mapQuery: "Lungarno Pacinotti 43, Pisa, Italy",
    locations: [
      {
        name: "Historic city centre",
        detail:
          "Palazzo della Sapienza, which houses university administration and various faculties of Humanities and Science.",
      },
      {
        name: "Largo Bruno Pontecorvo",
        detail: "Departments of Computer Science, Physics, and Mathematics.",
      },
      {
        name: "Largo Lucio Lazzarino / Via Caruso",
        detail: "Engineering departments and teaching and research facilities.",
      },
      {
        name: "Carrara",
        detail:
          "The Department of Digital Technologies Engineering is housed in Villa Fabbricotti.",
      },
    ],
    facilitiesTitle: "Facilities and infrastructure",
    facilities:
      "Students have access to university libraries, study spaces and specialist research laboratories, alongside career and international student services. Housing is generally in private shared flats or DSU residences, subject to availability; UniPi is not a single residential campus.",
  },
  faqs: [
    {
      question: "Is the University of Pisa a public university?",
      answer:
        "Yes. The University of Pisa is a public research university officially founded in 1343.",
    },
    {
      question: "What is the University of Pisa’s QS ranking in 2027?",
      answer:
        "It ranks 341st worldwide and seventh in Italy in the QS World University Rankings 2027.",
    },
    {
      question: "Can Indian students apply after Class XII?",
      answer:
        "Yes, if their school qualification meets recognition requirements, normally after at least 12 years of schooling, and they satisfy programme-specific entry criteria.",
    },
    {
      question: "Does UniPi offer English-taught degrees?",
      answer:
        "Yes. Examples include Management for Business and Economics, Computer Engineering, Computer Science, and Artificial Intelligence and Data Engineering. Some degrees are Italian or bilingual.",
    },
    {
      question: "What are the master’s admission requirements?",
      answer:
        "Applicants need a recognised, relevant bachelor’s degree, appropriate academic preparation, and the required language proficiency.",
    },
    {
      question: "What is the annual tuition fee for Indian students?",
      answer:
        "The eligible India flat-rate tuition for 2026/27 is €580; adding regional tax and stamp duty gives €736 in the first year. Verify 2027/28 charges and eligibility.",
    },
    {
      question: "Can Indian students receive scholarships?",
      answer:
        "Eligible students can explore DSU Toscana, Invest Your Talent in Italy, programme merit awards and MAECI. Check the applicable academic-year calls.",
    },
    {
      question: "When is the 2027 master’s application deadline?",
      answer:
        "For several English-taught degrees, including Computer Engineering, Computer Science, and AI and Data Engineering, the non-EU 2027/28 deadline is 1 February 2027. Other programmes differ.",
    },
    {
      question: "Is IELTS compulsory at UniPi?",
      answer:
        "Not universally. IELTS, TOEFL, and other accepted English certificates or alternatives depend on the programme. Italian-taught courses require Italian proficiency.",
    },
    {
      question: "Does a UniPi degree guarantee a job in Italy?",
      answer:
        "No. Job opportunities are determined by preparation, experience, language, professional recognition, authorisation to work, and demand in the labour market.",
    },
  ],
  closing: {
    heading: "Start your University of Pisa",
    accent: "journey",
    description:
      "Learn more about different programmes, eligibility, scholarships, and fees at Taksheela.",
    ctaLabel: "Book a Free Consultation with Taksheela",
    note: "DM “PISA” to get started.",
  },
};
