import type { StudyUniversityContent } from "./types";

const HERO =
  "Explore Italy’s best technical university in Milan, through engineering, architecture, design, research, and industrial cooperation.";

export const POLITECNICO_DI_MILANO: StudyUniversityContent = {
  name: "Politecnico di Milano",
  slug: "politecnico-di-milano",
  countrySlug: "Italy",
  meta: {
    title:
      "Politecnico di Milano: Study in Italy in 2027 | University Profile for Indian Students",
    description: HERO,
  },
  hero: {
    eyebrow: "Study in Italy in 2027 | University profile for Indian students",
    description: HERO,
    ctaLabel: "Book a Free Consultation with Taksheela",
  },
  overview: {
    label: "Politecnico di Milano Overview",
    links: [
      { label: "Official university website" },
      { label: "University figures" },
      { label: "Campus network" },
    ],
    paragraphs: [
      "Founded in 1863, Politecnico di Milano (Polimi) is a public university specialising in science, technology, architecture, and design. Its education integrates technical knowledge with research, design, and interdisciplinary innovation.",
      "Indian students can choose from several English-taught undergraduate and postgraduate courses in engineering, computing, the built environment, and design. Milan’s industrial, creative, and technological environment supports professional development.",
      "As of March 2026, the university had 49,395 registered students, of whom 9,940 were international students. It operates two campuses in Milan and four other campuses in Italy, plus one in Xi’an, China.",
    ],
    facts: {
      title: "University at a glance",
      caption: "Politecnico di Milano key facts",
      columns: ["Particulars", "Details"],
      rows: [
        ["Official name", "Politecnico di Milano"],
        ["Country", "Italy"],
        ["Institution type", "Public technical and research university"],
        ["Founded", "1863"],
        ["Main address", "Piazza Leonardo da Vinci 32, 20133 Milan, Italy"],
        [
          "Campuses in Italy",
          "Milano Leonardo, Milano Bovisa, Cremona, Lecco, Mantova, and Piacenza",
        ],
        ["Teaching languages", "Italian and English, depending on programme"],
        ["Official website", "www.polimi.it"],
      ],
    },
  },
  rankings: {
    title: "Politecnico di Milano Rankings",
    intro:
      "Politecnico di Milano is ranked 87th in the world and first in Italy in the QS World University Rankings 2027. In the THE World University Rankings 2027, it is joint 157th in the world and fourth in Italy.",
    items: [
      {
        system: "QS World University Rankings 2027",
        global: "87",
        national: "1",
      },
      {
        system: "THE World University Rankings 2027",
        global: "=157",
        national: "4",
      },
    ],
    note: "In the QS 2026 Subject Rankings, the university stood sixth in the world for Design and seventh for Architecture.",
    links: [
      { label: "Official QS results" },
      { label: "THE Italy rankings 2027" },
      { label: "QS subject rankings" },
    ],
  },
  courses: {
    title: "Top Courses at Politecnico di Milano",
    intro:
      "Politecnico di Milano offers three-year Laurea (undergraduate) and two-year Laurea Magistrale (graduate) programmes. The courses below are presented on its official programme pages; verify the 2027/28 programme, campus, language of instruction, and available places before applying.",
    bachelorTitle: "Bachelor’s degrees, taught in English",
    masterTitle: "Master’s degrees (second cycle), taught in English",
    bachelor: [
      {
        name: "Engineering Science",
        duration: "36 months",
        detail: "Milano Leonardo/Bovisa",
      },
      {
        name: "Civil Engineering (English option)",
        duration: "36 months",
        detail: "Milano Leonardo",
      },
      {
        name: "Architectural Design (English option)",
        duration: "36 months",
        detail: "Milan / Piacenza / Mantova*",
      },
      { name: "Interaction Design", duration: "36 months", detail: "Lecco" },
      { name: "Process Engineering", duration: "36 months", detail: "Cremona" },
      {
        name: "Industrial Engineering",
        duration: "36 months",
        detail: "Piacenza",
      },
    ],
    master: [
      {
        name: "Computer Science and Engineering",
        duration: "24 months",
        detail: "Milano Leonardo",
      },
      {
        name: "Mechanical Engineering",
        duration: "24 months",
        detail: "Bovisa / Lecco / Piacenza",
      },
      {
        name: "Architecture (English option)",
        duration: "24 months",
        detail: "Milano Leonardo",
      },
      {
        name: "Design & Engineering",
        duration: "24 months",
        detail: "Milano Bovisa",
      },
    ],
    fees: {
      title: "Tuition fees per year",
      intro:
        "For a standard academic year of 46–74 ECTS, Politecnico di Milano publishes the following total annual tuition fees for 2026/27:",
      table: {
        caption: "Politecnico di Milano 2026/27 annual fees",
        columns: ["2026/27 fee category", "Annual fee"],
        rows: [
          [
            "Qualifying low-income fee exemption (ISEE up to €22,000)",
            "€157.04",
          ],
          [
            "Standard maximum (full study plan; typical reserved non-EU MSc applicant without scholarship)",
            "€3,943.04",
          ],
        ],
        note: "Non-EU master’s students with reserved status and qualifications from outside Europe pay the maximum fee unless they receive a scholarship. Other students’ fees vary by eligibility. Check the exact 2027/28 fees before applying.",
      },
      cta: "Explore your preferred programme with Taksheela.",
    },
  },
  admission: {
    title: "Politecnico di Milano Admission Process",
    intro:
      "Applications for September 2027 MSc programmes in Architecture and Design must be submitted by 28 January 2027. The second call for Engineering runs from 12 January 2027 to 25 February 2027; the deadline is 28 January 2027.",
    steps: [
      {
        title: "Counselling with an expert",
        description:
          "Check the programme you wish to pursue, along with qualifications, language, and financial aid opportunities.",
      },
      {
        title: "Prepare documentation",
        description:
          "Collect all academic and language credentials. For an MSc, Polimi requires applicants from India to hold a four-year bachelor’s degree with a 70/100 GPA, among other criteria.",
      },
      {
        title: "Submit the application",
        description:
          "Register through Polimi Online Services. For an MSc, you can apply to two programmes per semester. The early-bird application fee was €50; the standard fee was €150.",
      },
      {
        title: "Complete the assessment",
        description:
          "Undergraduates sit the relevant engineering, architecture, or design admission test. Master’s applicants are evaluated academically; a portfolio may be required for architecture or design.",
      },
      {
        title: "Pre-enrolment and student visa",
        description:
          "Once admitted, complete the required university pre-enrolment and obtain your study visa through the procedure of the relevant Italian diplomatic mission.",
      },
      {
        title: "Travel and enrolment",
        description:
          "After getting the visa, find accommodation, organise your trip, and obtain insurance. Then enrol in your studies.",
      },
    ],
    documentsTitle: "Common documents for Indian applicants",
    documents: [
      {
        title: "Academic & identity documents",
        items: [
          "Passport and Class X/XII mark sheets/certificates (for bachelor’s candidates)",
          "Certified copies of bachelor’s degrees and transcripts (for MSc candidates)",
          "English/Italian proficiency proof depending on the programme; an IELTS score of 6 can be submitted for the MSc",
        ],
      },
      {
        title: "Supporting documents",
        items: [
          "CV, personal statement, portfolio, etc.",
          "Qualification validation, translation/legalisation, and visa documentation as required",
        ],
      },
    ],
  },
  scholarships: {
    title: "Scholarships at Politecnico di Milano",
    intro:
      "Indian students can access university, regional, and national scholarships. Requirements and deadlines vary, and scholarship applications are separate from admission applications.",
    items: [
      {
        name: "DSU financial aid",
        detail:
          "Annual financial aid based on income or merit; bachelor’s and master’s students can apply.",
      },
      {
        name: "International MSc merit scholarships 2027/28",
        detail:
          "Tuition-free awards; some grants also provide up to €10,000 gross per year. €170 non-refundable administrative fee.",
      },
      {
        name: "Bachelor’s programme scholarships",
        detail:
          "Selected grants for international students in Process Engineering (Cremona) or Industrial Engineering (Piacenza). Check specific calls.",
      },
      {
        name: "Invest Your Talent in Italy",
        detail:
          "Selected grants for September-intake master’s candidates from countries such as India. Check eligible programmes and yearly calls.",
      },
      {
        name: "MAECI Italian Government scholarships",
        detail:
          "Selected national grants for international master’s or doctoral students; check the next call.",
      },
    ],
    tasksTitle: "Requirements and preparation",
    tasks: [
      "Apply before the deadline of each funding opportunity.",
      "Provide academic, financial and portfolio documents when required.",
      "The merit call for 2027/28 MSc programmes ran from 1 October to 1 December 2026 and was open only to qualifying early-bird applicants.",
      "For the same merit call, submit a qualifying English certificate by 4 March 2027; verify the scholarship form deadline separately.",
    ],
    note: "DSU, government, and other scholarships depend on their 2027/28 calls; funding cannot be guaranteed.",
  },
  careers: {
    title: "Return on Investment (ROI)",
    intro:
      "Polimi’s specialisations can connect students with Italy’s tech, manufacturing, architecture, and design industries. The value of the degree depends on course fees, Milan living costs, scholarships, technical skills, internships, and job opportunities.",
    stats: [
      { value: "99%", label: "2024 MSc graduates employed within a year" },
      { value: "94%", label: "Working in areas related to their studies" },
    ],
    outcomesTitle: "Graduate outcomes and career opportunities",
    outcomesIntro:
      "According to Polimi, 99% of its 2024 MSc graduates in Italy were employed within a year of graduation, with 94% working in areas related to their studies. Below are gross salary ranges in the 2026 Milan market; Hays positions typically represent 2–5 years’ experience.",
    roles: [
      {
        field: "Mechanical engineering (life sciences)",
        role: "Mechanical Design Engineer",
        salary: "€34,000–€40,000",
      },
      {
        field: "Software & Technology",
        role: "Junior Developer",
        salary: "€33,000–€38,000",
      },
      {
        field: "Artificial Intelligence",
        role: "AI Engineer",
        salary: "€46,000–€51,000",
      },
      {
        field: "Digital & Interaction Design",
        role: "UX/UI Designer",
        salary: "€33,000–€38,000",
      },
      {
        field: "Industrial processes (life sciences)",
        role: "Process Engineer",
        salary: "€56,000–€60,000",
      },
      {
        field: "Architecture & Built Environment",
        role: "BIM Specialist MEP*",
        salary: "€45,000–€60,000",
      },
    ],
    budgetIntro:
      "Polimi’s housing advice suggests €400–€700 per month for housing and €150–€200 for food. This Milan budget uses the higher end of those figures.",
    budget: {
      title: "Indicative student living budget",
      caption: "Politecnico di Milano illustrative monthly student budget",
      columns: ["Expense", "Illustrative monthly budget"],
      highlight: 1,
      rows: [
        ["Accommodation", "€700"],
        ["Groceries and meals", "€200"],
        ["Public transport", "€30"],
        ["Phone, utilities, and personal expenses", "€170"],
        ["Study costs and contingency", "€100"],
        ["Total", "€1,200"],
      ],
    },
    budgetSummary:
      "At €1,200 per month, annual living expenses total €14,400. With the 2026/27 maximum annual fee of €3,943.04, the indicative tuition and living cost is €18,343.04.",
  },
  campus: {
    intro:
      "Polimi has two campuses in Milan and four other territorial campuses in Italy. Choose housing based on the actual campus of your course.",
    mapQuery: "Piazza Leonardo da Vinci 32, 20133 Milan, Italy",
    locations: [
      {
        name: "Milano Leonardo",
        detail:
          "Main historic campus: engineering and architecture, libraries and study facilities.",
      },
      {
        name: "Milano Bovisa",
        detail: "Engineering and design, research labs and design workshops.",
      },
      {
        name: "Cremona / Piacenza",
        detail:
          "Process Engineering in Cremona; Industrial Engineering in Piacenza.",
      },
      {
        name: "Lecco / Mantova",
        detail:
          "Lecco offers interaction design and engineering; Mantova offers architecture programmes.",
      },
    ],
    facilitiesTitle: "Facilities and infrastructure",
    facilities:
      "Polimi offers libraries, study spaces, departmental research labs, design labs and a career service. Bovisa has advanced engineering labs such as a wind tunnel. The Career Service helps with internships and assessment. Student residences depend on availability.",
    links: [
      { label: "Campus maps" },
      { label: "University facilities" },
      { label: "Career Service" },
    ],
  },
  faqs: [
    {
      question: "Is Politecnico di Milano a public university?",
      answer:
        "Yes. Politecnico di Milano is a public technical university in Italy, founded in 1863.",
    },
    {
      question: "What is Politecnico di Milano’s QS ranking in 2027?",
      answer:
        "It ranks 87th in the world and first in Italy in the QS World University Rankings 2027.",
    },
    {
      question: "Can Indian students apply after Class XII?",
      answer:
        "Yes, if they meet the school qualification, language and entrance test requirements.",
    },
    {
      question: "Does Polimi offer English-taught programmes?",
      answer:
        "Yes. Examples include Engineering Science, Interaction Design, Computer Science and Engineering, and Design & Engineering. Check the language of instruction for each course.",
    },
    {
      question:
        "What are the MSc eligibility requirements for Indian students?",
      answer:
        "The official minimum for India is a four-year bachelor’s degree with a 70/100 GPA, plus programme-specific academic and language requirements.",
    },
    {
      question: "What are the annual tuition fees?",
      answer:
        "The 2026/27 maximum is €3,943.04 for a standard study plan. Eligible candidates may get reductions or scholarships; however, non-EU MSc students pay the maximum without a qualifying scholarship. Check 2027/28 fees.",
    },
    {
      question: "Can Indian students receive scholarships?",
      answer:
        "Yes, but eligible students must apply separately for DSU, Polimi Merit Scholarships, Invest Your Talent in Italy, and MAECI. Each scheme has its own criteria and deadlines.",
    },
    {
      question: "When is the September 2027 MSc application deadline?",
      answer:
        "The Architecture & Design general call closes on 28 January 2027, and the second Engineering call ends on 25 February 2027. Bachelor’s applications and other areas have different application periods.",
    },
    {
      question: "Is IELTS compulsory for Polimi admission?",
      answer:
        "Not necessarily. Polimi accepts several English certificates and qualifying exemptions. IELTS 6 is one published MSc option for 2027/28.",
    },
    {
      question: "Does a Polimi degree guarantee a job in Italy?",
      answer:
        "No. Career outcomes depend on qualifications, experience, language, labour market demand, work authorisation, and professional recognition.",
    },
  ],
  closing: {
    heading: "Start your Politecnico di Milano",
    accent: "journey",
    description:
      "Explore your programme options, eligibility, scholarships, and study costs with Taksheela.",
    ctaLabel: "Book a Free Consultation with Taksheela",
    note: "DM “POLIMI” to get started.",
  },
};
