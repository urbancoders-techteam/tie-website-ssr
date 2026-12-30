import type { StudyUniversityContent } from "./types";

export const UNIVERSITY_OF_TRENTO: StudyUniversityContent = {
  name: "University of Trento",
  slug: "university-of-trento",
  countrySlug: "Italy",
  meta: {
    title:
      "University of Trento: Study in Italy in 2027 | University Profile for Indian Students",
    description:
      "Learn more about an academic-focused public university in northern Italy that excels in economics, ICT, multidisciplinary science, and international education.",
  },
  hero: {
    eyebrow: "Study in Italy in 2027 | University profile for Indian students",
    description:
      "Learn more about an academic-focused public university in northern Italy that excels in economics, ICT, multidisciplinary science, and international education.",
    ctaLabel: "Book a Free Consultation with Taksheela",
  },
  overview: {
    label: "University of Trento Overview",
    links: [{ label: "University history" }, { label: "University locations" }],
    paragraphs: [
      "The University of Trento (Università degli Studi di Trento, or UniTrento) was founded in 1962 as an institute for social sciences. It later developed into a university incorporating the fields of science, technology, economics, and law.",
      "Business, Economics, Computer Science, Artificial Intelligence, Engineering, Law, Cognitive Sciences and many more such research-oriented subjects are open to Indian students. The university provides English as well as Italian programmes for bachelor's and master's degrees.",
      "The teaching and research institutions are spread out in the heart of Trento city, on the eastern slope of the city and in Rovereto as well. The university's location in the region of Trentino-Alto Adige makes it unique in its own way.",
    ],
    facts: {
      title: "University at a glance",
      caption: "University of Trento key facts",
      columns: ["Particulars", "Details"],
      rows: [
        [
          "Official name",
          "Università degli Studi di Trento (University of Trento)",
        ],
        ["Country", "Italy"],
        ["Institution type", "Public research university"],
        ["Founded", "1962"],
        ["Main address", "Via Calepina 14, 38122 Trento, Italy"],
        [
          "Teaching locations",
          "Trento city centre, hillside sites and Rovereto",
        ],
        ["Teaching languages", "Italian and English, depending on programme"],
        ["Official website", "www.unitn.it"],
      ],
    },
  },
  rankings: {
    title: "University of Trento Rankings",
    intro:
      "UniTrento is ranked 438th in the world and 14th in Italy in the QS World University Rankings 2027. The Times Higher Education World University Rankings 2027 sees the university rank 351–375 globally and tied 11th nationally.",
    items: [
      {
        system: "QS World University Rankings 2027",
        global: "438",
        national: "14",
      },
      {
        system: "THE World University Rankings 2027",
        global: "351–375",
        national: "=11",
      },
    ],
  },
  courses: {
    title: "Top Courses at the University of Trento",
    intro:
      "At UniTrento, there are three-year bachelor’s degrees and two-year master’s degrees. A few examples of existing programmes are listed below. Verify the admission for 2027/28 for your desired degree programme.",
    bachelorTitle: "Bachelor’s degrees",
    masterTitle: "Master’s degrees (second cycle)",
    bachelor: [
      {
        name: "Economics and Management",
        duration: "36 months",
        detail: "English / Italian",
      },
      {
        name: "Computer Science",
        duration: "36 months",
        detail: "English / Italian",
      },
      {
        name: "Computer, Communications and Electronic Engineering",
        duration: "36 months",
        detail: "English / Italian",
      },
      {
        name: "Comparative, European and International Legal Studies",
        duration: "36 months",
        detail: "English",
      },
    ],
    master: [
      {
        name: "Behavioural and Applied Economics",
        duration: "24 months",
        detail: "2026/27 fee group A",
      },
      {
        name: "Data Science",
        duration: "24 months",
        detail: "2026/27 fee group A",
      },
      {
        name: "International Management",
        duration: "24 months",
        detail: "2026/27 fee group B",
      },
      {
        name: "Computer Science",
        duration: "24 months",
        detail: "2026/27 fee group B",
      },
      {
        name: "Artificial Intelligence Systems",
        duration: "24 months",
        detail: "2026/27 fee group B",
      },
      {
        name: "Innovation Management",
        duration: "24 months",
        detail: "2026/27 fee group B",
      },
    ],
    fees: {
      title: "Tuition fees per year",
      intro:
        "The first-year fee for non-EU applicants who live outside Italy for the English-taught courses mentioned above in 2026/27 is subject to the admission mark. Subsequent year fees will depend on credit accumulation.",
      table: {
        caption:
          "University of Trento 2026/27 first-year fees by admission score",
        columns: [
          "Admission score",
          "English bachelor’s / MSc A",
          "MSc Group B",
        ],
        rows: [
          ["90 or above", "Exempt", "Exempt"],
          ["70–89", "€1,000", "€1,000"],
          ["60–69", "€2,000", "€3,000"],
          ["50–59", "€4,500", "€6,500"],
        ],
        note: "There may be additional costs. Insufficient credits might lead to higher subsequent-year fees up to €6,000 (Bachelor’s Group A) and €10,000 (Group B). Check 2027/28 rates.",
      },
      cta: "Explore your preferred programme with Taksheela.",
    },
  },
  admission: {
    title: "University of Trento Admission Process",
    intro:
      "Admissions come after programme-specific announcements. According to the Computer Science bachelor’s admissions for 2027/28 page, the dates will be updated soon. The different 28DIGITAL Master School admissions for the first round will close on 31 January 2027 and are open to non-EU citizens.",
    steps: [
      {
        title: "Counselling with an expert",
        description:
          "Select the appropriate programme, language of instruction, admission criteria and funding possibilities.",
      },
      {
        title: "Prepare documentation",
        description:
          "For a bachelor’s degree, you should have a recognised high-school diploma with a minimum of 12 years of education. For a master’s degree, you should have a relevant bachelor’s degree from a recognised institution.",
      },
      {
        title: "Submit the application",
        description:
          "Apply through the portal mentioned in the selection announcement for the respective course. Check out the fees, deadlines and necessary documents.",
      },
      {
        title: "Complete the assessment",
        description:
          "Meet the entry requirements of the selected degree, which include admission test requirements, academic performance and language skills. For instance, the advertised 2026/27 Computer Science master’s programme asks for a minimum English language level of B2; acceptable proof is given by the programme.",
      },
      {
        title: "Pre-enrolment and student visa",
        description:
          "Non-EU candidates eligible to study who require a visa will first need to undertake Universitaly pre-enrolment and then the visa process at the relevant Italian diplomatic mission.",
      },
      {
        title: "Travel and enrolment",
        description:
          "Once the visa is approved, it is necessary to organise accommodation, travel and insurance, enrol and apply for the required residence permit.",
      },
    ],
    documentsTitle: "Common documents for Indian applicants",
    documents: [
      {
        title: "Academic & identity documents",
        items: [
          "Valid passport, Class X/XII certificates and mark sheets (undergraduate level)",
          "A valid bachelor’s degree and transcripts (master’s level)",
          "Proof of proficiency in English/Italian language based on degree",
        ],
      },
      {
        title: "Supporting documents",
        items: [
          "CV, motivation letter and study plan/test scores, if applicable",
          "Translation, legalisation and recognition documents, if necessary",
        ],
      },
    ],
  },
  scholarships: {
    title: "Scholarships at the University of Trento",
    intro:
      "Indian students have the option to research competitive university scholarships and Italian government grants.",
    items: [
      {
        name: "UniTrento merit scholarship",
        detail:
          "Awards of €7,200 annually or €8,500 for female students undertaking STEM programmes in addition to the waiver of tuition fees. Fewer awards are conditional on admission ranking and the programme applied for; award renewal is contingent upon the accumulation of credits.",
      },
      {
        name: "Opera Universitaria scholarship",
        detail:
          "Need-based and merit-based perks, including scholarships; apply through the other announcement if you qualify.",
      },
      {
        name: "MAECI Italian Government scholarships",
        detail:
          "Eligible international candidates undertaking a certain level of studies receive financial support. Review the current India-focused call for applications.",
      },
      {
        name: "Merit-based tuition exemption",
        detail:
          "An entry score of 90 and above in the 2026/27 intake entitles candidates to a first-year tuition fee waiver for the named English-language programmes. Subsequent waivers are subject to credits.",
      },
    ],
    tasksTitle: "Requirements and preparation",
    tasks: [
      "University merit scholarships are granted via admissions ranking; please refer to the course call.",
      "For need-based scholarship applications, submit your financial documentation based on the criteria provided.",
      "Check conditions for reapplication, academic credits, and combination of scholarships.",
    ],
    note: "Amounts of funding and eligibility criteria for 2027/28 will depend on future calls.",
  },
  careers: {
    title: "Return on Investment (ROI)",
    intro:
      "Tuition based on merit, along with research prospects and specialisations in economics, ICT, and data science at the University of Trento, may help with career development. Results would depend on academic success, experience, finances, linguistic skills, and the labour market situation.",
    stats: [
      {
        value: "84.3%",
        label: "Employed one year after second-cycle graduation",
      },
      {
        value: "94.6%",
        label: "Employed five years after second-cycle graduation",
      },
    ],
    outcomesTitle: "Graduate outcomes and career opportunities",
    outcomesIntro:
      "According to the 2026 AlmaLaurea survey, the employment rate of UniTrento second-cycle degree holders is 84.3% one year after graduation and 94.6% five years after graduation. The following are example Italian salaries in 2026 for occupations that have less than five years of experience.",
    roles: [
      {
        field: "Finance & Accounting",
        role: "Financial Controller",
        salary: "€40,000–€50,000",
      },
      {
        field: "Technology & Software",
        role: "Software Developer",
        salary: "€35,000–€50,000",
      },
      {
        field: "Data & Analytics",
        role: "Data Scientist",
        salary: "€35,000–€45,000",
      },
      {
        field: "Artificial Intelligence",
        role: "Machine Learning Engineer",
        salary: "€35,000–€55,000",
      },
      {
        field: "Cybersecurity",
        role: "Cyber & Network Security Engineer",
        salary: "€35,000–€45,000",
      },
      {
        field: "Engineering & Innovation",
        role: "R&D Engineer",
        salary: "€35,000–€45,000",
      },
    ],
    rolesNote:
      "The gross salary does not take into account taxes. The fresh graduate salary may be less, and employment cannot be assured.",
    budgetIntro:
      "UniTrento states that the cost of living in student accommodation is between €190 and €390, in private housing between €300 and €700, and for meals between €150 and €200 per month. This particular example considers private accommodation.",
    budget: {
      title: "Indicative student living budget",
      caption: "University of Trento illustrative monthly student budget",
      columns: ["Expense", "Illustrative monthly budget"],
      highlight: 1,
      rows: [
        ["Private accommodation", "€450"],
        ["Groceries and meals", "€175"],
        ["Utilities and internet", "€90"],
        ["Transport (annual pass, rounded monthly)", "€6"],
        ["Phone, study and personal expenses", "€129"],
        ["Total", "€850"],
      ],
    },
    budgetSummary:
      "With living expenses at €850 per month, the annual cost would be €10,200. If you add €1,000 for tuition (70–89 admission score for 2026/27), then your cost estimate is €11,200. It mainly excludes travel, visa, insurance, deposits and other charges.",
  },
  campus: {
    intro:
      "The UniTrento teaching facilities are distributed in Trento and Rovereto. Base your accommodation on the real location of your course programme.",
    mapQuery: "Via Calepina 14, 38122 Trento, Italy",
    locations: [
      {
        name: "Trento city centre",
        detail:
          "Economics, law, social sciences and humanities; Via Inama and Via Verdi sites.",
      },
      {
        name: "Povo hillside",
        detail:
          "Computer science, information engineering and scientific facilities.",
      },
      {
        name: "Mesiano hillside",
        detail: "Engineering teaching and research facilities.",
      },
      {
        name: "Rovereto",
        detail: "Psychology, cognitive science and mind/brain research.",
      },
    ],
    facilitiesTitle: "Facilities and infrastructure",
    facilities:
      "There are libraries, study rooms, labs, and academic support services available for students. According to UniTrento, paid first-year accommodation is available only for enrolled non-EU degree students; confirm booking procedures.",
    links: [
      { label: "University locations" },
      { label: "Admission and accommodation" },
    ],
  },
  faqs: [
    {
      question: "Is the University of Trento a public university?",
      answer:
        "Yes. The Università degli Studi di Trento is a publicly owned research university established in 1962.",
    },
    {
      question: "What is the University of Trento’s QS ranking in 2027?",
      answer:
        "The institution is ranked 438th in the world and 14th in Italy in the 2027 QS World University Rankings.",
    },
    {
      question: "Can Indian students apply after Class XII?",
      answer:
        "Yes, provided that qualifications are recognised, having completed at least 12 years of education.",
    },
    {
      question: "Does UniTrento offer English-taught degrees?",
      answer:
        "Yes. Such disciplines include Computer Science, Economics and Management, Comparative, European and International Legal Studies, Data Science and Artificial Intelligence Systems.",
    },
    {
      question: "What are the master’s admission requirements?",
      answer:
        "Applicants require a recognised bachelor’s degree and fulfilment of academic and language requirements.",
    },
    {
      question: "What is the annual tuition fee for Indian students?",
      answer:
        "For international applicants not from the EU who live outside of Italy, the tuition for the English bachelor’s and Group A master’s programmes listed above in 2026/27 is €0–€4,500 for the first year, and €0–€6,500 for Group B master’s programmes. The admission test result will define the fee; subsequent fees will depend on the credits.",
    },
    {
      question: "Can Indian students receive scholarships?",
      answer:
        "Yes, eligible candidates can apply for scholarship opportunities provided by the university or Opera Universitaria/MAECI, subject to the relevant calls.",
    },
    {
      question: "When is the 2027 application deadline?",
      answer:
        "Deadlines differ depending on the study programme. The deadline for the 28DIGITAL Master School first application round will be 31 January 2027. For other programmes, please refer to the specific calls on the UniTrento website.",
    },
    {
      question: "Is IELTS compulsory at UniTrento?",
      answer:
        "No, this is not a universal requirement. The proof of English language proficiency depends on the programme.",
    },
    {
      question: "Does a UniTrento degree guarantee employment in Italy?",
      answer:
        "No. Employment is contingent upon skills, experience, linguistic competency, professional accreditation, employment authorisation, and labour market demand.",
    },
  ],
  closing: {
    heading: "Start your University of Trento",
    accent: "journey",
    description:
      "Consider your programme choices, admission requirements, scholarship availability, and tuition fees at Taksheela.",
    ctaLabel: "Book a Free Consultation with Taksheela",
    note: "DM “TRENTO” to get started.",
  },
};
