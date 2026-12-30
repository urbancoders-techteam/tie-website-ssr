import type { StudyUniversityContent } from "./types";

const HERO =
  "Study at one of the most renowned public research universities in Italy’s capital, with English-taught programmes, renowned research and affordable tuition for qualifying students.";

export const SAPIENZA_UNIVERSITY_OF_ROME: StudyUniversityContent = {
  name: "Sapienza University of Rome",
  slug: "university-of-rome-la-sapienza",
  countrySlug: "Italy",
  meta: {
    title:
      "Sapienza University of Rome: Study in Italy in 2027 | University Profile for Indian Students",
    description: HERO,
  },
  hero: {
    eyebrow: "Study in Italy in 2027 | University profile for Indian students",
    description: HERO,
    ctaLabel: "Book a Free Consultation with Taksheela",
  },
  overview: {
    label: "Sapienza University of Rome Overview",
    links: [{ label: "University profile" }, { label: "University history" }],
    paragraphs: [
      "Sapienza University of Rome (Sapienza Università di Roma) was established in 1303, making it Rome’s oldest university. Its wide range of disciplines includes liberal arts, social sciences, engineering, medicine, natural sciences, economics, and technology.",
      "For Indian students, Sapienza offers the opportunity to study in English in specific fields and to experience Rome academically, culturally, and professionally. The university has an active research community and international academic collaborations.",
      "Sapienza’s official institutional profile shows 125,332 students enrolled in 2022/23, including more than 11,000 international students. Its main campus is in Rome, with other campuses in Latina and Rieti.",
    ],
    facts: {
      title: "University at a glance",
      caption: "Sapienza University of Rome key facts",
      columns: ["Particulars", "Details"],
      rows: [
        ["Official name", "Sapienza Università di Roma"],
        ["Country", "Italy"],
        ["Institution type", "Public research university"],
        ["Founded", "1303"],
        ["Main address", "Piazzale Aldo Moro 5, 00185 Rome, Italy"],
        ["Campuses", "Rome, Latina, and Rieti"],
        [
          "Teaching languages",
          "Italian and English, depending on the programme",
        ],
        ["Official website", "www.uniroma1.it"],
      ],
    },
  },
  rankings: {
    title: "Sapienza University of Rome Rankings",
    intro:
      "Sapienza is ranked 111th worldwide and second in Italy in the QS World University Rankings 2027, and 147th worldwide and joint second in Italy in the Times Higher Education World University Rankings 2027.",
    items: [
      {
        system: "QS World University Rankings 2027",
        global: "111",
        national: "2",
      },
      {
        system: "THE World University Rankings 2027",
        global: "147",
        national: "=2",
      },
    ],
    note: "Sapienza is ranked first in the world for Classics and Ancient History.",
    links: [
      { label: "Official QS results" },
      { label: "Official THE results" },
      { label: "Subject rankings" },
    ],
  },
  courses: {
    title: "Top Courses at Sapienza University of Rome",
    intro:
      "These popular programmes are taken from Sapienza’s English-language pre-selection guide for 2027/28. Medicine and Surgery is included separately from the 2026/27 catalogue and has its own admissions process. Please verify the programme call for applications.",
    bachelorTitle: "Bachelor’s and single-cycle degrees, taught in English",
    masterTitle: "Master’s degrees (second cycle), taught in English",
    bachelor: [
      {
        name: "Applied Computer Science and Artificial Intelligence",
        duration: "36 months",
        detail: "Rome",
      },
      {
        name: "Business Administration and Management (English pathway)",
        duration: "36 months",
        detail: "Rome",
      },
      {
        name: "Economics and Finance (English pathway)",
        duration: "36 months",
        detail: "Rome",
      },
      {
        name: "Sustainable Building Engineering",
        duration: "36 months",
        detail: "Rieti",
      },
      {
        name: "Medicine and Surgery (single-cycle; 2026/27 reference)",
        duration: "72 months",
        detail: "Rome",
      },
    ],
    master: [
      {
        name: "Artificial Intelligence and Robotics",
        duration: "24 months",
        detail: "Rome",
      },
      { name: "Business Management", duration: "24 months", detail: "Rome" },
      {
        name: "Aeronautical Engineering",
        duration: "24 months",
        detail: "Rome",
      },
      { name: "Computer Science", duration: "24 months", detail: "Rome" },
    ],
    links: [
      { label: "2027/28 pre-selection guide" },
      { label: "Degree catalogue" },
      { label: "Medicine admission reference" },
    ],
    fees: {
      title: "Tuition fees per year",
      intro:
        "For students whose income is earned outside Italy and who fall under the fixed foreign-income fee regime, the 2026/27 regulations set three country bands. India falls in Band A. Regional tax and stamp duty are added each year.",
      table: {
        caption: "Sapienza University of Rome 2026/27 fixed-fee country bands",
        columns: [
          "2026/27 fee category",
          "Annual tuition",
          "With €156 charges",
        ],
        rows: [
          ["Band A (includes India)", "€300", "€456"],
          ["Band B", "€700", "€856"],
          ["Band C", "€1,500", "€1,656"],
        ],
        note: "Foreign-income-based fees apply under certain conditions and are not guaranteed for every applicant. Special programmes may be priced differently. Check the 2027/28 schedule and confirm your eligibility before planning; the 2027/28 pre-selection application costs €30 per programme.",
      },
      links: [
        { label: "Official tuition and benefits" },
        { label: "Country bands and rules" },
        { label: "Regional tax and stamp duty" },
      ],
      cta: "Explore your preferred programme with Taksheela.",
    },
  },
  admission: {
    title: "Sapienza University of Rome Admission Process",
    intro:
      "MoveIN 2027/28 pre-selection started on 15 December 2026. Non-EU visa applicants must apply by 30 April 2027, and pre-selected candidates must register at the university by 15 June 2027. Course-specific contact information may vary.",
    steps: [
      {
        title: "Counselling with an expert",
        description:
          "Check the call for individual courses and review your qualifications, subject preference, language skills, budget, and financing options.",
      },
      {
        title: "Prepare documentation",
        description:
          "Collect academic documents, passport, and language documents. Check how your Indian qualifications are recognised.",
      },
      {
        title: "Submit the application",
        description:
          "Apply for eligible courses through MoveIN (maximum of two courses per application; €30 per application). Register on the Infostud system.",
      },
      {
        title: "Complete the assessment",
        description:
          "Take all mandatory exams, portfolios, and interviews. Medicine has a separate admission procedure. Pre-acceptance does not mean admission to the university.",
      },
      {
        title: "Pre-enrolment and student visa",
        description:
          "All pre-accepted visa applicants must register on the university website by 15 June 2027. Follow the visa process of the Italian diplomatic mission.",
      },
      {
        title: "Travel and enrolment",
        description:
          "Once you have your visa, plan your journey and accommodation. Complete university enrolment and apply for the residence permit.",
      },
    ],
    documentsTitle: "Common documents for Indian applicants",
    documents: [
      {
        title: "Academic & identity documents",
        items: [
          "Passport, Class X/XII mark sheets/certificates (minimum of 12 years of schooling)",
          "Relevant bachelor’s degree (3+ years) and mark sheets for master’s",
          "Proof of English/Italian proficiency (B2 minimum, depending on course requirements)",
        ],
      },
      {
        title: "Supporting & visa documents",
        items: [
          "CV, statement of purpose, tests, and references as per the programme, following authentication rules",
          "Translations, apostille/legalisation, and Declaration of Value/CIMEA if needed",
          "Financial proof for the visa, proof of accommodation, and health insurance",
        ],
      },
    ],
  },
  scholarships: {
    title: "Scholarships at Sapienza University of Rome",
    intro:
      "International students can look for regional, university and national grants. Each grant has its own application process; university admission does not automatically qualify you for a grant.",
    items: [
      {
        name: "Lazio DiSCo regional study grants",
        detail:
          "Student scholarships, housing and reduced meal costs. Eligibility and deadlines are announced for each year.",
      },
      {
        name: "Sapienza tuition exemptions and reductions",
        detail:
          "Exemptions or discounts according to the fee structure and eligibility criteria. The fixed-fee category has different eligibility requirements.",
      },
      {
        name: "Rieti campus scholarships",
        detail:
          "Partial funding for students on Rieti programmes, including international students; check the relevant call.",
      },
      {
        name: "MAECI Italian Government Scholarships",
        detail:
          "Financial support for eligible international candidates, especially for master’s and doctoral programmes. Check the next country list and call.",
      },
      {
        name: "University mobility and thesis grants",
        detail:
          "Partial funding for selected enrolled students who study, train or carry out research abroad.",
      },
    ],
    tasksTitle: "Requirements and preparation",
    tasks: [
      "Review the scholarship application guidelines and the relevant deadline.",
      "Collect your academic records, identification documents, and proof of family finances.",
      "If your family’s financial information is from abroad, prepare the documents and translations/legalisations required by the organisation.",
      "Find out the requirements for renewing the scholarship and your housing options.",
    ],
    note: "Reconfirm 2027/28 scholarship values and dates. Grants are conditional, not guaranteed.",
  },
  careers: {
    title: "Return on Investment (ROI)",
    intro:
      "Sapienza’s public-university fee policy can help qualifying Indian students control their education costs. A degree can lead to career opportunities in technology, engineering, finance, healthcare, and research. The value of studying in Rome depends on cost, credentials, abilities, internships, and employment.",
    stats: [
      { value: "21,984", label: "Sapienza graduates in 2025 (AlmaLaurea)" },
    ],
    outcomesTitle: "Graduate outcomes and career opportunities",
    outcomesIntro:
      "According to AlmaLaurea, Sapienza had 21,984 graduates in 2025. The university supports graduate careers through JobTeaser job openings and TSP internships. These salary ranges are 2026 Rome market salaries for roles requiring 2–5 years of experience, not graduate salary ranges.",
    roles: [
      {
        field: "Finance & Audit (energy)",
        role: "Internal Auditor",
        salary: "€32,000–€38,000",
      },
      {
        field: "Technology & Software",
        role: "Junior Developer",
        salary: "€36,000–€41,000",
      },
      {
        field: "Artificial Intelligence",
        role: "AI Engineer",
        salary: "€45,000–€50,000",
      },
      {
        field: "Business & Management",
        role: "Business Analyst",
        salary: "€31,000–€36,000",
      },
      {
        field: "Engineering",
        role: "Mechanical Design Engineer",
        salary: "€32,000–€38,000",
      },
      {
        field: "Healthcare & Life Sciences",
        role: "Clinical Research Associate",
        salary: "€40,000–€45,000",
      },
    ],
    rolesNote:
      "The figures are before tax and exclude bonuses. Salaries may be lower, and job opportunities depend on various factors.",
    budgetIntro:
      "Sapienza-affiliated residences list single rooms in shared accommodation at €500–€750 per month, depending on location and provider. Below is an example budget, with rent including all utilities.",
    budget: {
      title: "Indicative student living budget",
      caption:
        "Sapienza University of Rome illustrative monthly student budget",
      columns: ["Expense", "Illustrative monthly budget"],
      highlight: 1,
      rows: [
        ["Single room including utilities", "€650"],
        ["Groceries and meals", "€250"],
        ["Public transport", "€35"],
        ["Phone, study, and personal expenses", "€165"],
        ["Total", "€1,100"],
      ],
    },
    budgetSummary:
      "Living costs of €1,100 per month amount to €13,200 per year. Including the €456 annual fees for an eligible Band A student, the estimated total is €13,656 per year.",
  },
  campus: {
    intro:
      "Sapienza’s central campus is in San Lorenzo, Rome, with other campuses elsewhere in the Lazio region. Choose accommodation based on where your programme is taught.",
    mapQuery: "Piazzale Aldo Moro 5, 00185 Rome, Italy",
    locations: [
      {
        name: "Città Universitaria",
        detail:
          "Main campus, Piazzale Aldo Moro 5, Rome: teaching, administration, libraries, and museums.",
      },
      {
        name: "Castro Laurenziano",
        detail: "Additional university campus near the main campus.",
      },
      {
        name: "Policlinico Umberto I / Sant’Andrea",
        detail:
          "University hospitals for medical teaching and clinical research.",
      },
      {
        name: "Latina and Rieti",
        detail:
          "Teaching and research at regional campuses; the Rieti campus specialises in sustainable building engineering.",
      },
    ],
    facilitiesTitle: "Facilities and infrastructure",
    facilities:
      "Students have access to university libraries, reading rooms, research labs, orientation and tutoring support, disability services, museums, sports facilities, and cultural activities. University hospitals provide clinical training, depending on the faculty/programme. University and DiSCo housing depend on availability.",
    links: [
      { label: "Campus locations and maps" },
      { label: "Sapienza in Latina and Rieti" },
      { label: "Facilities and student services" },
    ],
  },
  faqs: [
    {
      question: "Is Sapienza University of Rome a public university?",
      answer:
        "Yes. Sapienza is a public research university in Italy, established in 1303.",
    },
    {
      question: "What is Sapienza’s QS ranking in 2027?",
      answer:
        "Sapienza is ranked 111th globally and 2nd in Italy in the QS World University Rankings 2027.",
    },
    {
      question: "Can Indian students apply after Class XII?",
      answer:
        "Yes, provided their school qualifications meet the university’s recognition criteria.",
    },
    {
      question: "Does Sapienza offer English-taught degrees?",
      answer:
        "Yes. Examples include Applied Computer Science and Artificial Intelligence, Economics and Finance (English pathway), Artificial Intelligence and Robotics, and Aeronautical Engineering.",
    },
    {
      question: "Is IELTS compulsory for Sapienza?",
      answer:
        "Not for all programmes. English-taught programmes generally require B2-level English; accepted certificates and exemptions depend on the programme.",
    },
    {
      question: "What are the tuition fees for Indian students?",
      answer:
        "Under the 2026/27 foreign-income regime, India is in Band A: €300 tuition plus standard charges of €156, unless exempt. Verify eligibility and the 2027/28 fee regime.",
    },
    {
      question: "Can Indian students receive scholarships?",
      answer:
        "Eligible candidates can apply for Lazio DiSCo, MAECI, and selected university scholarships. Verify calls and deadlines every year.",
    },
    {
      question: "When is the 2027 intake application deadline?",
      answer:
        "For 2027/28, visa applicants applying via MoveIN should apply by 30 April 2027. Pre-selected candidates must register at the university by 15 June 2027.",
    },
    {
      question: "Can I study Medicine in English at Sapienza?",
      answer:
        "The 2026/27 catalogue offers a six-year English-taught Medicine and Surgery programme. Review the 2027/28 admission process and the recognition of the medical qualification in India.",
    },
    {
      question: "Does a Sapienza degree guarantee employment in Italy?",
      answer:
        "No. Career guidance and internships can help your job search, but employability and salary depend on qualifications, experience, language skills, market demand, and immigration laws.",
    },
  ],
  closing: {
    heading: "Start your Sapienza University of Rome",
    accent: "journey",
    description:
      "Discover your study options, learn about the admission process, and plan a budget for tuition, scholarships, and living expenses.",
    ctaLabel: "Book a Free Consultation with Taksheela",
    note: "DM “SAPIENZA” to get started.",
  },
};
