import type { StudyUniversityContent } from "./types";

const HERO =
  "Discover Sicily's oldest university, a public university providing education in engineering, medicine, physics, computer science, and sustainable technologies.";

export const UNIVERSITY_OF_CATANIA: StudyUniversityContent = {
  name: "University of Catania",
  slug: "university-of-catania",
  countrySlug: "Italy",
  meta: {
    title:
      "University of Catania: Study in Italy in 2027 | University Profile for Indian Students",
    description: HERO,
  },
  hero: {
    eyebrow: "Study in Italy in 2027 | University profile for Indian students",
    description: HERO,
    ctaLabel: "Book a Free Consultation with Taksheela",
  },
  overview: {
    label: "University of Catania Overview",
    links: [
      { label: "University history" },
      { label: "Cittadella campus" },
      { label: "Official QS profile" },
    ],
    paragraphs: [
      "The University of Catania, founded in 1434 and locally known as Università degli Studi di Catania or UniCT, is the oldest university in Sicily. It boasts centuries of educational and research traditions, as well as more recent development in engineering, healthcare, sciences, legal studies, economics, and humanities.",
      "Catania is situated along the east coast of Sicily, offering you a chance to study in an academic environment close to both the Mediterranean Sea and Mount Etna. The university’s technical and scientific campuses offer laboratories and a university hospital.",
      "The QS profile lists over 28,000 students, including more than 1,300 international students. Indian candidates can consider English-medium master’s programmes and the six-year Medicine and Surgery programme.",
    ],
    facts: {
      title: "University at a glance",
      caption: "University of Catania key facts",
      columns: ["Particulars", "Details"],
      rows: [
        [
          "Official name",
          "Università degli Studi di Catania (University of Catania)",
        ],
        ["Country", "Italy"],
        ["Institution type", "Public research university"],
        ["Founded", "1434"],
        ["Main address", "Piazza Università 2, 95131 Catania, Italy"],
        ["Teaching locations", "Catania and selected sites in Sicily"],
        ["Teaching languages", "Italian and English, depending on programme"],
        ["Official website", "www.unict.it"],
      ],
    },
  },
  rankings: {
    title: "University of Catania Rankings",
    intro:
      "UniCT ranks in the 851–900 band globally in the QS World University Rankings 2027 and 29th in the QS Italian ranking 2027. Times Higher Education puts UniCT in the 551–600 world ranking band and joint 28th nationally.",
    items: [
      {
        system: "QS World University Rankings 2027",
        global: "851–900",
        national: "29",
      },
      {
        system: "THE World University Rankings 2027",
        global: "551–600",
        national: "=28",
      },
    ],
  },
  courses: {
    title: "Top Courses at the University of Catania",
    intro:
      "Some degrees are listed below using the official course and admissions data for 2026/27. Check the availability, language and admission requirements for 2027/28.",
    bachelorTitle: "Bachelor’s and single-cycle degrees",
    masterTitle: "Master’s degrees (second cycle), taught in English",
    bachelor: [
      {
        name: "Computer Engineering",
        duration: "36 months",
        detail: "Italian",
      },
      {
        name: "Industrial Engineering",
        duration: "36 months",
        detail: "Italian",
      },
      { name: "Biological Sciences", duration: "36 months", detail: "Italian" },
      { name: "Physics", duration: "36 months", detail: "Italian" },
      { name: "Computer Science", duration: "36 months", detail: "Italian" },
      {
        name: "Medicine and Surgery (single-cycle)",
        duration: "72 months",
        detail: "English",
      },
    ],
    master: [
      { name: "Physics", duration: "24 months", detail: "Science" },
      {
        name: "Chemical Engineering for Industrial Sustainability",
        duration: "24 months",
        detail: "Engineering",
      },
      {
        name: "Automation Engineering and Control of Complex Systems",
        duration: "24 months",
        detail: "Engineering",
      },
      {
        name: "Electrical Engineering for Sustainable Green Energy Transition",
        duration: "24 months",
        detail: "Energy",
      },
      {
        name: "Electronic Engineering",
        duration: "24 months",
        detail: "Engineering",
      },
      {
        name: "Data Science",
        duration: "24 months",
        detail: "Data / computing",
      },
    ],
    fees: {
      title: "Tuition fees per year",
      intro:
        "The official call for international master’s degrees taught in English for 2026/27 states the fee for non-EU nationals living outside the EU as follows:",
      table: {
        caption: "University of Catania 2026/27 international master’s fees",
        columns: ["2026/27 fee component", "Published amount"],
        rows: [
          ["Annual university contribution", "€150"],
          ["Regional right-to-study tax + stamp duty", "€156"],
          ["Total annual university fees", "€306"],
        ],
        note: "The official FAQ for international degrees also states the amount of €306. Check the exact fee for your selected degree for 2027/28.",
      },
    },
  },
  admission: {
    title: "University of Catania Admission Process",
    intro:
      "Applications for the English-taught master’s degrees are expected to open between 2 February 2027 12:00 CET and 12 March 2027 23:59 CET. The full call is expected in February; these dates are preliminary.",
    steps: [
      {
        title: "Counselling with an expert",
        description:
          "Discuss programme choice, eligibility criteria, language of instruction and financial planning.",
      },
      {
        title: "Prepare documentation",
        description:
          "Bachelor’s and single-cycle programmes typically require a valid school-leaving certificate after at least 12 years of education. Master’s programmes require a valid degree in a relevant field; final-year applicants should graduate by 31 July 2027.",
      },
      {
        title: "Submit the application",
        description:
          "Apply for the English-language master’s course on the UniCT Student Portal within the expected period. Refer to the separate admissions brochure for undergraduate courses and Medicine.",
      },
      {
        title: "Complete the assessment",
        description:
          "Satisfy the subject and academic requirements. English-taught master’s students must hold a valid B2 English certificate (IELTS 5.5 or equivalent); a medium-of-instruction letter alone will not be accepted. Italian-taught courses usually require B2 Italian. Medicine follows a separate national admissions process.",
      },
      {
        title: "Pre-enrolment and student visa",
        description:
          "Following admission, complete the relevant document formalities and pre-enrolment on Universitaly. Apply for the Italian study visa; university admission does not automatically mean you will receive a visa.",
      },
      {
        title: "Travel and final enrolment",
        description:
          "Once you have received the visa, arrange accommodation, insurance and travel; after arrival, complete the document formalities and fee payment.",
      },
    ],
    documentsTitle: "Common documents for Indian applicants",
    documents: [
      {
        title: "Academic & identity documents",
        items: [
          "Passport, Class X and XII marksheets and certificates (for undergraduate admission)",
          "Recognised bachelor’s degree and transcript (for master’s admission)",
          "Recognised language proficiency certificate and test results, if needed",
        ],
      },
      {
        title: "Supporting documents",
        items: [
          "Good standing letter, résumé or any other documents as required",
          "Translation, legalisation and CIMEA documentation, if necessary",
        ],
      },
    ],
  },
  scholarships: {
    title: "Scholarships at the University of Catania",
    intro:
      "Indian students who are eligible may apply for scholarships from university, regional and government funding.",
    items: [
      {
        name: "UniCT international master’s scholarships",
        detail:
          "Gross annual salary for two years, 2026/27, for the first five candidates in each list, amounting to €2,000 per year regarding renewal requirements.",
      },
      {
        name: "ERSU Catania scholarships",
        detail:
          "Income- and merit-based scholarships with possible exemption of tuition fee, meal, and accommodation costs.",
      },
      {
        name: "Tuition relief for UniCT award holders",
        detail:
          "Under the 2026/27 call, qualified applicants have defined contributions exempted from tax.",
      },
      {
        name: "MAECI Italian Government scholarships",
        detail:
          "Funding for qualified international students at the designated levels of education; see India-specific call.",
      },
    ],
    tasksTitle: "Requirements and preparation",
    tasks: [
      "Evaluate whether you qualify for the scholarships based on your merits or income level.",
      "Collect all necessary documentation along with translation services.",
      "Take note of the ERSU call that usually comes out in early July.",
    ],
    note: "The amounts, deadlines, and availability of the 2027/28 scholarships still depend on the call.",
  },
  careers: {
    title: "Return on Investment (ROI)",
    intro:
      "UniCT offers affordable international fees along with the chance to study engineering, medicine, sciences and digital technologies. Career prospects will be determined by qualifications, skills, language proficiency, experience and the state of the labour market.",
    stats: [
      {
        value: "74.1%",
        label: "Two-year master’s graduates employed after one year",
      },
      {
        value: "79.1%",
        label: "Single-cycle graduates employed after one year",
      },
    ],
    outcomesTitle: "Graduate outcomes and career opportunities",
    outcomesIntro:
      "In the university’s AlmaLaurea 2026 report, one-year employment rates are 74.1% for two-year master’s graduates and 79.1% for single-cycle graduates surveyed. These salary ranges are Italian job market examples for less than five years’ experience, not averages for UniCT graduates.",
    roles: [
      {
        field: "Industrial Automation",
        role: "PLC Programmer",
        salary: "€38,000–€50,000",
      },
      {
        field: "Engineering & Research",
        role: "R&D Engineer",
        salary: "€35,000–€45,000",
      },
      {
        field: "Healthcare & Medicine",
        role: "Clinical Research Associate",
        salary: "€40,000–€50,000",
      },
      {
        field: "Life Sciences",
        role: "Quality Control Specialist",
        salary: "€28,000–€35,000",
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
    ],
    rolesNote:
      "Gross figures do not include bonuses and are before taxes. Entry-level salaries might be lower. Regulated healthcare professions require appropriate qualifications.",
    budgetIntro:
      "The UniCT brochure mentions room rent of €200–€350 per month, plus €25–€50 for utilities. The budget below also includes food, transport and books.",
    budget: {
      title: "Indicative student living and study budget",
      caption: "University of Catania illustrative annual student budget",
      columns: ["Expense", "Lower annual estimate", "Upper annual estimate"],
      rows: [
        ["Living expenses (12 months)", "€6,000", "€9,600"],
        ["University fees (2026/27 reference)", "€306", "€306"],
        ["Combined annual estimate", "€6,306", "€9,906"],
      ],
    },
    budgetSummary:
      "Estimated costs do not include travel, visa, insurance, residence permit and deposits; actual costs and fees in 2027/28 might be different.",
  },
  campus: {
    intro:
      "Select accommodation near the confirmed location of your programme.",
    mapQuery: "Piazza Università 2, 95131 Catania, Italy",
    locations: [
      {
        name: "Palazzo Centrale – Piazza Università",
        detail: "Historic headquarters of the university.",
      },
      {
        name: "Cittadella Universitaria – Via Santa Sofia",
        detail:
          "Technical and scientific departments, laboratories and sports facilities.",
      },
      {
        name: "Policlinico – Cittadella",
        detail: "University hospital and clinical teaching facilities.",
      },
      {
        name: "Monastero dei Benedettini – Piazza Dante",
        detail: "Humanities teaching in a historic monastic complex.",
      },
    ],
    facilitiesTitle: "Facilities and infrastructure",
    facilities:
      "UniCT provides libraries, engineering laboratories, university sports facilities and services for international students. ERSU accommodation and dining halls are provided subject to availability.",
    links: [
      { label: "Cittadella campus" },
      { label: "Monastero" },
      { label: "ERSU residences" },
    ],
  },
  faqs: [
    {
      question: "Is the University of Catania a public university?",
      answer:
        "Yes. Established in 1434, UniCT is a public university and Sicily’s oldest university.",
    },
    {
      question: "What is the University of Catania’s QS ranking in 2027?",
      answer:
        "The university is in the 851–900 band globally and 29th in the QS Italian ranking.",
    },
    {
      question: "Can Indian students apply after Class XII?",
      answer:
        "Yes, if the qualification is recognised, usually after 12 years of education, and the programme’s entry requirements are met.",
    },
    {
      question: "Does UniCT offer English-taught programmes?",
      answer:
        "Yes. The university’s website lists ten English-taught master’s programmes and one English-taught Medicine and Surgery programme.",
    },
    {
      question: "What are the English requirements for master’s admission?",
      answer:
        "The provisional 2027/28 guidance requires a recognised B2-level certificate, such as IELTS 5.5.",
    },
    {
      question: "What are tuition fees for Indian students?",
      answer:
        "The international call for 2026/27 charges €306 per year for non-EU students living outside the EU.",
    },
    {
      question: "Can Indian students apply for scholarships?",
      answer:
        "Yes. Eligible candidates can consider University of Catania scholarships, regional ERSU scholarships and Italian Government funding.",
    },
    {
      question: "When is the 2027 master’s application deadline?",
      answer:
        "The estimated window is 2 February to 12 March 2027, pending the official call in early February.",
    },
    {
      question: "Can I study medicine in English at Catania?",
      answer:
        "Yes. The six-year single-cycle Medicine and Surgery programme is taught in English and has separate restricted access. Check the professional recognition criteria for the course.",
    },
    {
      question: "Does a UniCT degree guarantee employment?",
      answer:
        "No. Employment depends on qualifications, experience, language skills, permission to work in Italy and employer demand.",
    },
  ],
  closing: {
    heading: "Start your University of Catania",
    accent: "journey",
    description:
      "Discover programmes, admission requirements, fees, and scholarships at Taksheela.",
    ctaLabel: "Book a Free Consultation with Taksheela",
    note: "DM “CATANIA” to get started.",
  },
};
