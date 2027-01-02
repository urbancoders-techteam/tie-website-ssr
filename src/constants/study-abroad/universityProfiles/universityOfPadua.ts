import type { StudyUniversityContent } from "./types";

/** Replaces the existing "University of Padua" directory entry (same slug). */
export const UNIVERSITY_OF_PADUA: StudyUniversityContent = {
  name: "University of Padua",
  slug: "university-of-padua",
  countrySlug: "Italy",
  meta: {
    title:
      "University of Padua: Study in Italy in 2027 | University Profile for Indian Students",
    description:
      "Find out about an Italian university of research with international orientation, providing studies in science, engineering, psychology, medicine, economics, and humanities.",
  },
  hero: {
    eyebrow: "Study in Italy in 2027 | University profile for Indian students",
    description:
      "Find out about an Italian university of research with international orientation, providing studies in science, engineering, psychology, medicine, economics, and humanities.",
    ctaLabel: "Book a Free Consultation with Taksheela",
  },
  overview: {
    label: "University of Padua Overview",
    links: [
      { label: "Official university website", href: "https://www.unipd.it" },
      { label: "University profile" },
      { label: "Multi-site campus" },
    ],
    paragraphs: [
      "The University of Padua (Unipd), founded in 1222, is a public university in Italy, located in the Veneto region. Its traditions include Galileo Galilei and the botanical garden, which is a UNESCO World Heritage Site.",
      "Indian students will have opportunities to pursue programmes that combine various disciplines. According to the institution’s figures, there are 64 English-taught degrees on offer for the year 2026/27. Other Italian-taught programmes will be available as well.",
      "Padua has long been known as a university city, combined with modern laboratories. Teaching also happens in other places such as Legnaro, Venice, Vicenza, Rovigo, and Treviso.",
    ],
    facts: {
      title: "University at a glance",
      caption: "University of Padua key facts",
      columns: ["Particulars", "Details"],
      rows: [
        [
          "Official name",
          "Università degli Studi di Padova (University of Padua)",
        ],
        ["Country", "Italy"],
        ["Institution type", "Public research university"],
        ["Founded", "1222"],
        ["Main address", "Via 8 Febbraio 2, 35122 Padua, Italy"],
        [
          "Teaching locations",
          "Padua, Legnaro, Venice, Vicenza, Rovigo, Treviso and others",
        ],
        ["Teaching languages", "Italian and English, depending on programme"],
        ["Official website", "www.unipd.it"],
      ],
    },
  },
  rankings: {
    title: "University of Padua Rankings",
    intro:
      "The University of Padua is the 204th best university in the world and fourth-best in Italy according to the QS World University Rankings 2027. According to the THE World University Rankings 2027, the university is the joint 224th best university in the world and the fifth best in Italy.",
    items: [
      {
        system: "QS World University Rankings 2027",
        global: "204",
        national: "4",
      },
      {
        system: "THE World University Rankings 2027",
        global: "=224",
        national: "5",
      },
    ],
  },
  courses: {
    title: "Top Courses at the University of Padua",
    intro:
      "Bachelor’s degrees take three years, master’s degrees two years and single-cycle degrees longer at Unipd. The following are some of the programmes on offer in its English catalogue.",
    bachelorTitle: "Bachelor’s and single-cycle degrees",
    masterTitle: "Master’s degrees (second cycle)",
    bachelor: [
      {
        name: "Information Engineering",
        duration: "36 months",
        detail: "Padua",
      },
      { name: "Psychological Science", duration: "36 months", detail: "Padua" },
      { name: "Animal Care", duration: "36 months", detail: "Legnaro" },
      {
        name: "Biology of Human and Environmental Health",
        duration: "36 months",
        detail: "Padua / Bologna",
      },
      {
        name: "Medicine and Surgery (single-cycle)",
        duration: "72 months",
        detail: "Venice",
      },
    ],
    master: [
      { name: "Computer Engineering", duration: "24 months", detail: "Padua" },
      { name: "Data Science", duration: "24 months", detail: "Padua*" },
      { name: "Applied Economics", duration: "24 months", detail: "Padua" },
      {
        name: "Pharmaceutical Biotechnologies",
        duration: "24 months",
        detail: "Padua",
      },
    ],
    fees: {
      title: "Tuition fees per year",
      intro:
        "Unipd provides the following fixed contribution bands for those who are not EU residents and have households residing outside of Italy. The amounts include the €192 regional tax and €16 stamp duty.",
      table: {
        caption: "University of Padua 2026/27 fixed contribution bands",
        columns: ["2026/27 fee category", "Contribution", "Annual total"],
        highlight: 2,
        rows: [
          ["Group A – humanities", "€2,790", "€2,998"],
          ["Group B – science / primary teacher education", "€2,990", "€3,198"],
        ],
        note: "Individuals who are eligible due to their country of origin or a fee waiver may pay less. Certain dual degrees are subject to different regulations. Find out the exact fee category and amount for 2027/28 for your programme before applying.",
      },
      cta: "Explore your preferred programme with Taksheela.",
    },
  },
  admission: {
    title: "University of Padua Admission Process",
    intro:
      "The second open admission period for 2027/28 takes place from 1 December 2026 to 1 March 2027. The first restricted admission period for candidates outside the EU takes place from 7 January to 7 March 2027. Medicine and Surgery has its own admission procedure. Always refer to the programme call.",
    steps: [
      {
        title: "Counselling with an expert",
        description:
          "Check your programme choice, academic credentials, language requirements, finance and the desired intake.",
      },
      {
        title: "Prepare documentation",
        description:
          "Requirements for undergraduate education include a recognised school qualification after 12 years of education. Those applying for master's programmes have to provide a recognised relevant bachelor’s degree and meet course prerequisites.",
      },
      {
        title: "Submit the application",
        description:
          "Submit your applications via the university website. The standard non-refundable application fee is €60, and the applicant can apply for 2 courses. Some routes using the CEnT-S test charge an additional €55 CISIA fee.",
      },
      {
        title: "Complete the assessment",
        description:
          "Meet the academic and linguistic requirements specific to the course of study. Take an admission test, interview or another evaluation if necessary and check your admission result.",
      },
      {
        title: "Pre-enrolment and student visa",
        description:
          "International applicants from outside the EU admitted into the programme undertake a pre-enrolment process as well as a study visa application in accordance with procedures set by the respective Italian diplomatic mission. Admission does not guarantee a visa.",
      },
      {
        title: "Travel and enrolment",
        description:
          "Once you receive a visa, prepare for accommodation, travel and insurance. Carry out your enrolment process and residence permit procedures.",
      },
    ],
    documentsTitle: "Common documents for Indian applicants",
    documents: [
      {
        title: "Academic & identity documents",
        items: [
          "Valid passport and Class X/XII marks and certificates (undergraduate level)",
          "Recognised bachelor’s degree and transcript (master’s level)",
          "Evidence of English/Italian language qualifications as per the degree programme requirement",
        ],
      },
      {
        title: "Supporting documents",
        items: [
          "Most recent CV, letter of motivation and admission test score etc., wherever applicable",
          "Translations/legalisation of the qualifications and other documents wherever required",
        ],
      },
    ],
  },
  scholarships: {
    title: "Scholarships at the University of Padua",
    intro:
      "Students from other countries may apply for merit-based, need-based, and government scholarships. The requirements for each programme vary.",
    items: [
      {
        name: "Padua International Excellence Scholarship",
        detail:
          "Gross €8,000 per annum, plus tuition waiver, usually up to two years for master’s, or three for undergraduate/single-cycle. Stamp duty and local tax apply.",
      },
      {
        name: "International tuition fee waivers",
        detail:
          "Tuition waiver based on academic merit for selected applicants to eligible English programmes; annual calls determine the number of awards.",
      },
      {
        name: "Veneto regional scholarships",
        detail:
          "Income/merit aid for eligible students. Financial evidence, including ISEE/ISEE parificato if applicable, is essential.",
      },
      {
        name: "MAECI Italian Government scholarships",
        detail:
          "Financial assistance from the government to eligible foreign candidates, particularly for postgraduate studies; verify the yearly call for India.",
      },
      {
        name: "Departmental scholarships",
        detail:
          "Specific merit-based scholarships for selected courses; verify individual calls and conditions for renewal.",
      },
    ],
    tasksTitle: "Requirements and preparation",
    tasks: [
      "Timely application in accordance with the applicable deadline.",
      "Suitable candidates studying English-medium will automatically be considered for the Excellence programme; application deadlines for the first batch are normally preferred.",
      "Conform academic transcript and genuine proof of family income for financial assistance.",
      "Duration of the award, credit requirements, renewal and award combination should be confirmed.",
    ],
    note: "The award values and availability in 2027/28 have to be confirmed in the applicable application deadline; scholarships are not assured.",
  },
  careers: {
    title: "Return on Investment (ROI)",
    intro:
      "Padua University’s public-university cost structure, academic offerings, and research facilities can foster career growth in the long run. The educational experience is dependent upon tuition cost, cost of living, scholarship opportunities, internship options, languages spoken, and employment potential.",
    stats: [
      {
        value: "84.2%",
        label: "Second-cycle graduates employed one year after graduation",
      },
      {
        value: "94.9%",
        label: "Second-cycle graduates employed five years after graduation",
      },
    ],
    outcomesTitle: "Graduate outcomes and career opportunities",
    outcomesIntro:
      "The employment rate of Unipd’s second-cycle graduates one year after graduation is 84.2%, while after five years it is 94.9%, according to the June 2026 AlmaLaurea report. The following are the market salary ranges for 2026 for jobs that typically require less than five years of experience.",
    roles: [
      {
        field: "Finance & Accounting",
        role: "Junior Financial Controller",
        salary: "€30,000–€45,000",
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
        field: "Engineering & Research",
        role: "R&D Engineer",
        salary: "€35,000–€45,000",
      },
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
    ],
    rolesNote:
      "Gross salary ranges do not include taxes and bonuses. The starting salary may be less; employment is not assured.",
    budgetIntro:
      "Unipd calculates that the rental cost for one room ranges from €300–€600 monthly, with utility bills and food costs amounting to about €60 weekly. Below is an example budget for Padova.",
    budget: {
      title: "Indicative student living budget",
      caption: "University of Padua illustrative monthly student budget",
      columns: ["Expense", "Illustrative monthly budget"],
      highlight: 1,
      rows: [
        ["Single room in shared accommodation", "€450"],
        ["Utilities", "€80"],
        ["Groceries", "€260"],
        ["Public transport", "€30"],
        ["Phone, study and personal expenses", "€130"],
        ["Total", "€950"],
      ],
    },
    budgetSummary:
      "Living expenses of €950 per month total €11,400 annually. Adding the 2026/27 Group B annual fee of €3,198 brings the budget to €14,598.",
  },
  campus: {
    intro:
      "The university's teaching facilities and research centres are spread throughout Padua and other surrounding cities. Select your accommodation based on the actual teaching location.",
    mapQuery: "Via 8 Febbraio 2, 35122 Padua, Italy",
    locations: [
      {
        name: "Padua",
        detail:
          "Main university city; historic Palazzo Bo, teaching facilities, libraries and labs.",
      },
      {
        name: "Legnaro (Agripolis)",
        detail:
          "Teaching of agriculture, animal science, and veterinary medicine; Animal Care facilities located here.",
      },
      {
        name: "Venice",
        detail: "Medicine and Surgery in English is taught at this site.",
      },
      {
        name: "Vicenza, Rovigo and Treviso",
        detail: "Other sites for degree courses; verify course location.",
      },
    ],
    facilitiesTitle: "Facilities and infrastructure",
    facilities:
      "Students have access to the university libraries, study rooms, specialised laboratories, museums, and career services. The Botanical Garden also represents the scientific tradition of the university. Student housing is subject to availability.",
  },
  faqs: [
    {
      question: "Is the University of Padua a public university?",
      answer:
        "Yes. The University of Padua is a state research university established in 1222.",
    },
    {
      question: "What is the University of Padua’s QS ranking in 2027?",
      answer:
        "The university is ranked 204th globally and fourth in Italy in the QS World University Rankings 2027.",
    },
    {
      question: "Can Indian students apply after Class XII?",
      answer:
        "Yes, if they have the required school qualifications, including at least 12 years of education, and meet the degree-specific entry requirements.",
    },
    {
      question: "Does Padua offer English-taught programmes?",
      answer:
        "Yes. Some examples are Information Engineering, Psychological Science, Computer Engineering and Data Science. Confirm programme availability and language for your admission year.",
    },
    {
      question: "What are the master’s eligibility requirements?",
      answer:
        "Applicants must have a relevant recognised bachelor's degree, adequate academic background and other programme-specific entry requirements, including language.",
    },
    {
      question: "What are the annual tuition fees?",
      answer:
        "The 2026/27 non-EU household-abroad average rates are €2,998 for Group A and €3,198 for Group B. Other fees may be applicable. Refer to the 2027/28 rate card.",
    },
    {
      question: "Can Indian students receive scholarships?",
      answer:
        "Yes, you can explore Padua Excellence grants, tuition fee waivers, Veneto scholarships and MAECI scholarships. Each has its own eligibility conditions.",
    },
    {
      question: "When are the 2027 applications due?",
      answer:
        "The deadline for the second open admission is 1 March 2027 and the deadline for the first restricted admission for non-EU students is 7 March 2027. Medicine has its own separate deadlines.",
    },
    {
      question: "Is IELTS compulsory?",
      answer:
        "Not necessarily. Each English-language programme has its own language prerequisites. Find out what your desired programme requires.",
    },
    {
      question: "Does a Padua degree guarantee a job in Italy?",
      answer:
        "Not at all. It depends on qualifications, experience, language skills, authorisation to work, professional recognition and demand in the job market.",
    },
  ],
  closing: {
    heading: "Start your University of Padua",
    accent: "journey",
    description:
      "Investigate programme choices, requirements, scholarships and tuition fees at Taksheela.",
    ctaLabel: "Book a Free Consultation with Taksheela",
    note: "DM “PADUA” to get started.",
  },
};
