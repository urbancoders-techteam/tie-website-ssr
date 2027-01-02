import type { StudyUniversityContent } from "./types";

const HERO =
  "Find a historic research institution in Italy, offering English-taught degree programmes across various academic fields and financial assistance for qualifying international students.";

export const UNIVERSITY_OF_BOLOGNA: StudyUniversityContent = {
  name: "University of Bologna",
  slug: "university-of-bologna",
  countrySlug: "Italy",
  meta: {
    title:
      "University of Bologna: Study in Italy in 2027 | University Profile for Indian Students",
    description: HERO,
  },
  hero: {
    eyebrow: "Study in Italy in 2027 | University profile for Indian students",
    description: HERO,
    ctaLabel: "Book a Free Consultation with Taksheela",
  },
  overview: {
    label: "University of Bologna Overview",
    links: [
      { label: "University history" },
      { label: "Institutional figures" },
    ],
    paragraphs: [
      "The University of Bologna, whose official name is Alma Mater Studiorum – Università di Bologna (UNIBO), was established in 1088. Its rich academic background and extensive research activities make it an attractive choice for those interested in studying in Europe.",
      "Degrees available to Indian students include business, economics, engineering, computing, medicine, life sciences, law, humanities, and more. Certain degrees are taught completely in English, whereas others need knowledge of Italian.",
      "The university is spread over five campuses in the Emilia-Romagna region, offering specialised teaching and research infrastructure along with various student support services. Official figures indicate 97,235 students, including 11,302 international students, with 31 departments, 24 libraries, and 16 museums.",
    ],
    facts: {
      title: "University at a glance",
      caption: "University of Bologna key facts",
      columns: ["Particulars", "Details"],
      rows: [
        ["Official name", "Alma Mater Studiorum – Università di Bologna"],
        ["Country", "Italy"],
        ["Institution type", "Public research university"],
        ["Founded", "1088 (traditional founding date)"],
        ["Main address", "Via Zamboni 33, 40126 Bologna, Italy"],
        ["Campuses", "Bologna, Cesena, Forlì, Ravenna, Rimini"],
        [
          "Teaching languages",
          "Italian and English, depending on the programme",
        ],
        ["Official website", "www.unibo.it"],
      ],
    },
  },
  rankings: {
    title: "University of Bologna Rankings",
    intro:
      "The university is ranked 123rd globally and 3rd in Italy in the QS World University Rankings 2027. It is ranked 111th in the Times Higher Education World University Rankings 2027, which places it first in the country.",
    items: [
      {
        system: "QS World University Rankings 2027",
        global: "123",
        national: "3",
      },
      {
        system: "THE World University Rankings 2027",
        global: "111",
        national: "1",
      },
    ],
    links: [
      { label: "Official QS results" },
      { label: "Official THE results" },
    ],
  },
  courses: {
    title: "Top Courses at the University of Bologna",
    intro:
      "Below are programmes featured in the 2026/27 catalogue. They are examples of the English-taught offering; applicants need to verify the requirements of their selected programme in the 2027/28 call.",
    bachelorTitle: "Bachelor’s and single-cycle degrees, taught in English",
    masterTitle: "Master’s degrees (second cycle), taught in English",
    bachelor: [
      {
        name: "Business and Economics",
        duration: "36 months",
        detail: "Bologna",
      },
      {
        name: "Economics and Finance",
        duration: "36 months",
        detail: "Bologna",
      },
      { name: "International Studies", duration: "36 months", detail: "Forlì" },
      { name: "Genomics", duration: "36 months", detail: "Bologna" },
      {
        name: "Medicine and Surgery (single-cycle)",
        duration: "72 months",
        detail: "Bologna",
      },
    ],
    master: [
      {
        name: "Artificial Intelligence",
        duration: "24 months",
        detail: "Bologna",
      },
      {
        name: "International Management",
        duration: "24 months",
        detail: "Bologna",
      },
      { name: "Aerospace Engineering", duration: "24 months", detail: "Forlì" },
    ],
    fees: {
      title: "Tuition fees per year",
      intro:
        "Fees at Unibo are computed from a flat rate and a variable component that varies by programme. The minimum annual fee in 2026/27 for qualifying students is €157.04. Those not entitled to any concession pay the published maximum for the relevant programme.",
      table: {
        caption: "University of Bologna 2026/27 fee categories",
        columns: ["2026/27 fee category", "First/single cycle", "Second cycle"],
        rows: [
          ["Minimum with qualifying full exemption", "€157.04", "€157.04"],
          [
            "Candidates from listed eligible non-EU, non-OECD countries (first year / credit eligibility criteria satisfied)",
            "€1,157.04",
            "€1,357.04",
          ],
          [
            "Candidates from listed especially needy/poor developing countries (first year / credit eligibility criteria satisfied)",
            "€657.04",
            "€757.04",
          ],
        ],
        note: "The reduced fixed-fee routes require an eligible nationality, family income/assets outside Italy and adherence to the university guidelines. Indian applicants need to check the list of eligible nationalities before selecting a fee category. Fees for 2027/28 are not shown here. The fixed-fee scheme is not a general scholarship or programme-specific fee.",
      },
      links: [
        { label: "Official fee schedule" },
        { label: "Reduced fixed-fee rules" },
      ],
      cta: "Explore your preferred programme with Taksheela.",
    },
  },
  admission: {
    title: "University of Bologna Admission Process",
    intro:
      "Each programme has its own admission requirements. Applicants should follow the university’s application call instead of assuming that a single test or score works for all programmes.",
    steps: [
      {
        title: "Counselling with an expert",
        description:
          "Share your academic profile, preferred courses, medium of instruction, budget, preferred intake, and scholarship eligibility.",
      },
      {
        title: "Prepare documentation",
        description:
          "Gather all relevant documents, including certificates, transcripts, passport, language proficiency proof, and additional academic test documents. Verify the recognition criteria for Indian qualifications.",
      },
      {
        title: "Submit the application",
        description:
          "Sign up on Studenti Online and apply as per the call for your degree programme. Submit the documents within the stipulated time and pay the application fee, if applicable.",
      },
      {
        title: "Complete the assessment",
        description:
          "Pass the necessary test or submit test results, take part in the interview/academic evaluation, and verify your ranking or eligibility status. English-medium Medicine and Surgery has additional eligibility criteria.",
      },
      {
        title: "Pre-enrolment and student visa",
        description:
          "Eligible non-EU candidates living outside Italy must complete university pre-enrolment and obtain validation from the university, then get an Italian national (type D) student visa to enter Italy for studies.",
      },
      {
        title: "Travel and enrolment",
        description:
          "Plan your insurance, lodging, and journey. Pay the required fees and complete university enrolment. Apply for the study residence permit within the given period after reaching Italy.",
      },
    ],
    documentsTitle: "Common documents for Indian applicants",
    documents: [
      {
        title: "Academic & identity documents",
        items: [
          "A valid passport along with Class X/XII certificates and mark sheets (for undergraduate studies)",
          "Recognised bachelor’s degree and transcripts/courses taken (for postgraduate studies)",
          "Proof of English or Italian proficiency as per the university guidelines",
        ],
      },
      {
        title: "Supporting & visa documents",
        items: [
          "Test scores, CV, motivation letter, or any other document as required",
          "Translation, legalisation, and CIMEA evaluation report or Declaration of Value, if required",
          "Documentation for visa finances, accommodation, and health insurance",
        ],
      },
    ],
    documentsNote:
      "According to Unibo’s 2026 admission advice, the minimum financial means for the 2026 study visa is €10,179.85. For 2027, check the corresponding amount and the evidence required with the Italian consulate responsible for your place of residence. This is separate from tuition fees and does not apply to everyone.",
  },
  scholarships: {
    title: "Scholarships at the University of Bologna",
    intro:
      "Students can explore university, regional and national financial assistance. Scholarship applications may have to be made separately from the degree application.",
    items: [
      {
        name: "ER.GO regional study grants",
        detail:
          "Financial support or accommodation and meals, depending on the programme; financial and merit-based requirements apply.",
      },
      {
        name: "Unibo fee exemptions",
        detail:
          "Exemptions depending on family financial conditions, merit or special cases; follow the annual fees policy.",
      },
      {
        name: "International Talents @Unibo (historical)",
        detail:
          "The 2025/26 programme provided 30 scholarships of €6,500 gross per year with tuition waivers for two years, subject to GRE scores and financial condition. A 2027/28 programme has been announced but is not confirmed.",
      },
      {
        name: "MAECI Italian Government Scholarships",
        detail:
          "For international applicants who meet the criteria at selected study levels; verify nationality, course, language and annual call criteria.",
      },
      {
        name: "University awards and mobility funding",
        detail:
          "Specific study scholarships, mobility grants, and collaborative projects; individual calls define eligibility.",
      },
    ],
    tasksTitle: "Requirements and preparation",
    tasks: [
      "Apply for each scholarship before the deadline set by the institution.",
      "Arrange your academic, identity and financial documents where necessary.",
      "If you are applying from abroad and need to declare your family’s income and property, follow ER.GO’s regulations.",
      "Verify renewal and funding conditions, and whether tuition fees and room and board are covered.",
    ],
    note: "Scholarship eligibility and values are not guaranteed for 2027/28. Clarify whether scholarships can be combined before applying.",
  },
  careers: {
    title: "Return on Investment (ROI)",
    intro:
      "Bologna’s public-university fee policy may help qualifying students control their tuition costs. The actual ROI depends on tuition, accommodation, course choice, scholarships, languages spoken, internships, and graduate job opportunities.",
    stats: [
      {
        value: "82.7%",
        label: "Second-cycle graduates (2024 cohort) employed after one year",
      },
      {
        value: "77.8%",
        label:
          "First-cycle graduates not in further study, employed after one year",
      },
    ],
    outcomesTitle: "Graduate outcomes",
    outcomesIntro:
      "According to Unibo’s June 2026 report based on AlmaLaurea data, 82.7% of second-cycle graduates from the 2024 cohort were employed one year after graduating. For first-cycle graduates not enrolled in further study, the employment rate was 77.8%. These are survey results, not an employment promise or an Indian placement rate.",
    roles: [
      {
        field: "Finance & Investment",
        role: "Junior Financial Controller",
        salary: "€30,000–€45,000",
      },
      {
        field: "Technology & Software",
        role: "Junior Developer",
        salary: "€33,000–€38,000",
      },
      {
        field: "Artificial Intelligence",
        role: "AI Engineer",
        salary: "€43,000–€48,000",
      },
      {
        field: "Business & Management",
        role: "Business Analyst",
        salary: "€29,000–€34,000",
      },
      {
        field: "Engineering",
        role: "Mechanical Design Engineer",
        salary: "€32,000–€38,000",
      },
      {
        field: "Healthcare & Life Sciences",
        role: "Clinical Research Associate",
        salary: "€37,000–€42,000",
      },
    ],
    rolesNote:
      "These annual gross base salary brackets are 2026 market benchmarks, not University of Bologna graduate salaries. The Hays figures apply to Bologna roles with 2–5 years’ experience, while the finance figures represent junior roles in Italy. Salaries depend on experience, company, language abilities, and qualifications. Bonuses are not included.",
    budgetIntro:
      "The Unibo website gives an average room rent of €400 per month including utilities, €60 per week for supermarket food, and €4.50–€6 for meals at university canteens. This budget uses these figures as a reference, with additional estimates for other costs.",
    budget: {
      title: "Indicative student living budget",
      caption: "University of Bologna illustrative monthly student budget",
      columns: ["Expense", "Illustrative monthly budget"],
      highlight: 1,
      rows: [
        ["Single room in shared accommodation", "€400"],
        ["Utilities", "€80"],
        ["Groceries", "€260"],
        ["Transport", "€30"],
        ["Phone, study, and personal expenses", "€130"],
        ["Total", "€900"],
      ],
    },
    budgetSummary:
      "A monthly cost of living of €900 totals €10,800 a year, excluding tuition, visa, airfare, insurance, and deposits. For instance, an eligible candidate paying the €1,157.04 annual fixed fee would budget €11,957.04 for tuition and living costs alone.",
  },
  campus: {
    intro:
      "Unibo’s multi-campus structure covers five Italian cities. Choose housing based on where your course is taught, since not all programmes are in Bologna.",
    mapQuery: "Via Zamboni 33, 40126 Bologna, Italy",
    locations: [
      {
        name: "Bologna",
        detail:
          "Main university city; historic academic buildings and numerous student services.",
      },
      {
        name: "Cesena",
        detail:
          "A smaller campus setting; check teaching locations and commuting options.",
      },
      {
        name: "Forlì",
        detail:
          "Home to courses including international studies and aerospace engineering.",
      },
      {
        name: "Ravenna",
        detail: "Campus in a historic city; plan housing and public transport.",
      },
      {
        name: "Rimini",
        detail:
          "Coastal campus with study options including economics and tourism-related fields.",
      },
    ],
    facilitiesTitle: "Facilities and infrastructure",
    facilities:
      "Unibo has 24 libraries and 16 museums. Specialised laboratories, educational facilities, and research areas are available to students depending on their campus and programme. Accommodation details and student benefits are available through ER.GO and university services, but accommodation is not guaranteed.",
  },
  faqs: [
    {
      question: "Is the University of Bologna a public university?",
      answer:
        "Yes. It is a public research university in Italy, officially Alma Mater Studiorum – Università di Bologna.",
    },
    {
      question: "What is its QS ranking in 2027?",
      answer:
        "It is ranked 123rd globally and 3rd in Italy in the QS World University Rankings 2027.",
    },
    {
      question: "Can Indian students apply after Class XII?",
      answer:
        "Yes, if their qualification fulfils the academic entry requirements of the programme. Some programmes may require an additional examination.",
    },
    {
      question: "Does Unibo offer English-taught degrees?",
      answer:
        "Yes. Examples include Business and Economics, Genomics, Artificial Intelligence, and International Management.",
    },
    {
      question: "Is IELTS compulsory?",
      answer:
        "Not necessarily. Each course has different English-language requirements, while Italian-taught courses need Italian language skills.",
    },
    {
      question: "What are the tuition fees?",
      answer:
        "The minimum qualifying annual fee for 2026/27 is €157.04; other fees vary by course and reduced-fee eligibility. Verify the 2027/28 schedule.",
    },
    {
      question: "Can Indian students receive scholarships?",
      answer:
        "Eligible candidates should look into ER.GO, university scholarships, MAECI, and other grants. Grants are competitive or criteria-based.",
    },
    {
      question: "When does the 2027 intake begin?",
      answer:
        "Many courses start in autumn, but applications may open many months earlier, so verify the 2027/28 admission cycle.",
    },
    {
      question: "Can I study Medicine in English at Bologna?",
      answer:
        "The 2026/27 prospectus lists a six-year English-taught Medicine and Surgery programme with restricted national admission. Consider the next admission period and the recognition of medical qualifications in India before applying.",
    },
    {
      question: "Does a degree guarantee a job in Italy?",
      answer:
        "No. Jobs depend on skills, language, labour market conditions, professional recognition, and applicable immigration laws.",
    },
  ],
  closing: {
    heading: "Start your University of Bologna",
    accent: "journey",
    description:
      "Research your academic options and make sure you know the admission requirements and costs.",
    ctaLabel: "Book a Free Consultation with Taksheela",
    note: "DM “BOLOGNA” to get started.",
  },
};
