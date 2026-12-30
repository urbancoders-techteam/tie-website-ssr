import type { StudyUniversityContent } from "./types";

export const UNIVERSITY_OF_PAVIA: StudyUniversityContent = {
  name: "University of Pavia",
  slug: "university-of-pavia",
  countrySlug: "Italy",
  meta: {
    title:
      "University of Pavia: Study in Italy in 2027 | University Profile for Indian Students",
    description:
      "Discover a historic public research university in Lombardy, renowned for its faculties of medicine, life sciences, engineering, humanities, and unique college-like student body.",
  },
  hero: {
    eyebrow: "Study in Italy in 2027 | University profile for Indian students",
    description:
      "Discover a historic public research university in Lombardy, renowned for its faculties of medicine, life sciences, engineering, humanities, and unique college-like student body.",
    ctaLabel: "Book a Free Consultation with Taksheela",
  },
  overview: {
    label: "University of Pavia Overview",
    links: [{ label: "University history" }, { label: "Campus overview" }],
    paragraphs: [
      "The University of Pavia (also known as Università degli Studi di Pavia or UniPv) started its academic career from a school that was founded in 825. The Studium Generale of the university was founded in 1361. The university’s scientific legacy features Alessandro Volta, a physicist who was once a rector.",
      "Indian students have the option to study medicine, biotechnology, neuroscience, artificial intelligence, engineering, economics, humanities, and social sciences. Some programmes are conducted completely in English, while some need Italian language skills.",
      "Pavia is a university town that comprises historical university buildings, a scientific area and student colleges. There is also another campus located in Cremona, where students are taught musicology and cultural heritage at UniPv.",
    ],
    facts: {
      title: "University at a glance",
      caption: "University of Pavia key facts",
      columns: ["Particulars", "Details"],
      rows: [
        [
          "Official name",
          "Università degli Studi di Pavia (University of Pavia)",
        ],
        ["Country", "Italy"],
        ["Institution type", "Public research university"],
        ["Founded", "1361 (Studium Generale)"],
        ["Main address", "Corso Strada Nuova 65, 27100 Pavia, Italy"],
        [
          "Teaching locations",
          "Pavia and Cremona, with selected joint programmes",
        ],
        ["Teaching languages", "Italian and English, depending on programme"],
        ["Official website", "www.unipv.it"],
      ],
    },
  },
  rankings: {
    title: "University of Pavia Rankings",
    intro:
      "UniPv is ranked joint 395th globally and tenth in Italy according to the QS World University Rankings 2027. According to the Times Higher Education World University Rankings 2027, UniPv is ranked in the 401–450 global bracket and joint 17th nationally.",
    items: [
      {
        system: "QS World University Rankings 2027",
        global: "=395",
        national: "10",
      },
      {
        system: "THE World University Rankings 2027",
        global: "401–450",
        national: "=17",
      },
    ],
  },
  courses: {
    title: "Top Courses at the University of Pavia",
    intro:
      "UniPv provides three-year bachelor’s degrees, two-year master’s degrees and other long-duration single-cycle degrees. The selected courses that we have at the moment are listed below.",
    bachelorTitle: "Bachelor’s and single-cycle degrees",
    masterTitle: "Master’s degrees (second cycle)",
    bachelorNote:
      "The Artificial Intelligence course is being run together with the University of Milan and Milan-Bicocca. The entry requirement for the Harvey Medicine and Surgery programme is different from the others.",
    bachelor: [
      {
        name: "Artificial Intelligence (joint degree)",
        duration: "36 months",
        detail: "English",
      },
      {
        name: "Social Sciences for Global Challenges",
        duration: "36 months",
        detail: "English",
      },
      { name: "Biological Sciences", duration: "36 months", detail: "Italian" },
      {
        name: "Musicology (Cremona)",
        duration: "36 months",
        detail: "Italian",
      },
      {
        name: "Medicine and Surgery – Harvey (single-cycle)",
        duration: "72 months",
        detail: "English",
      },
    ],
    master: [
      {
        name: "Molecular Biology and Genetics",
        duration: "24 months",
        detail: "Life sciences",
      },
      { name: "Neurobiology", duration: "24 months", detail: "Neuroscience" },
      {
        name: "Psychology, Neuroscience and Human Sciences",
        duration: "24 months",
        detail: "Psychology",
      },
      {
        name: "Civil Engineering for Mitigation of Risk from Natural Hazards",
        duration: "24 months",
        detail: "Engineering",
      },
      {
        name: "World Politics and International Relations",
        duration: "24 months",
        detail: "Social sciences",
      },
      {
        name: "Industrial Nanobiotechnology for Pharmaceuticals",
        duration: "24 months",
        detail: "Pharmaceutical science",
      },
    ],
    fees: {
      title: "Tuition fees per year",
      intro:
        "Students from non-EU countries have access to the flat-rate system by nationality without the need for any financial papers. According to the rules for 2026/27, India belongs to Bracket 1.",
      table: {
        caption: "University of Pavia 2026/27 flat-rate fees by bracket",
        columns: ["2026/27 flat-rate category", "Humanities", "Science"],
        rows: [
          ["India (Bracket 1)", "€390", "€390"],
          ["Bracket 2", "€1,020", "€1,520"],
          ["Bracket 3", "€3,550", "€4,550"],
        ],
        note: "These figures are published annual amounts and include mandatory levies. Income assessment, exemptions or additional levies may apply. Check the 2027/28 schedule.",
      },
    },
  },
  admission: {
    title: "University of Pavia Admission Process",
    intro:
      "The period during which applications can be made to degree programmes offering open entry is from 12 to 18 November 2026, with further periods from 12 to 20 January 2027, 12 to 22 March and 6 to 12 June 2027 (subject to available spaces for non-EU candidates).",
    steps: [
      {
        title: "Counselling with an expert",
        description:
          "Select your course, language of instruction, entry requirements, financing and appropriate intake date.",
      },
      {
        title: "Prepare documentation",
        description:
          "For the bachelor's course, you must have a recognised leaving certificate after 12 years of schooling. For the master's course, you will need a recognised bachelor’s degree after three years of study.",
      },
      {
        title: "Submit the application",
        description:
          "Admissions for unrestricted programmes with foreign degrees should be made through apply.unipv.eu. The application fee is €35 as per the published announcement.",
      },
      {
        title: "Complete the assessment",
        description:
          "Comply with the entry requirements for the selected course, including any necessary language requirements, admission interview and/or admission test. Note that the Harvey English-taught Medicine course had the IMAT national admission test in 2026/27.",
      },
      {
        title: "Pre-enrolment and student visa",
        description:
          "Non-EU students who require a visa and are eligible to apply for admission should complete pre-enrolment through Universitaly and apply at the appropriate Italian diplomatic post. Admission does not mean that a visa will be approved.",
      },
      {
        title: "Travel and enrolment",
        description:
          "With the visa approved, arrange accommodation, insurance and travel, enrolment, and the residence permit application.",
      },
    ],
    documentsTitle: "Common documents for Indian applicants",
    documents: [
      {
        title: "Academic & identity documents",
        items: [
          "Valid passport and Class X/XII certificate & marksheet (bachelor’s)",
          "Recognised bachelor’s degree certificate & transcript (master’s)",
          "Language proficiency certificates, if applicable",
        ],
      },
      {
        title: "Supporting documents",
        items: [
          "CV, motivational letter, reference letters/test results (where applicable)",
          "Translation and legalisation, where applicable, including qualification recognition documents",
        ],
      },
    ],
  },
  scholarships: {
    title: "Scholarships at the University of Pavia",
    intro:
      "Students from India have the opportunity to seek financial assistance from the regions, universities, and the government.",
    items: [
      {
        name: "EDiSU Pavia regional scholarship",
        detail:
          "Requirements and merit-based funding. An eligible applicant is entitled to a tuition waiver, scholarship/grant, accommodation/rent assistance and one meal per day.",
      },
      {
        name: "Subject-specific scholarships",
        detail:
          "Listed in the prospectus for 2026 is funding for some selected disciplines of study. Please check the individual discipline call for applications.",
      },
      {
        name: "MAECI Italian Government scholarships",
        detail:
          "National funding for eligible international applicants studying at certain levels of study. Please check the India-specific yearly call.",
      },
      {
        name: "Tuition exemptions and fee relief",
        detail:
          "Eligible applicants are entitled to complete or partial exemption under the university’s rules and regulations. Please check conditions.",
      },
    ],
    tasksTitle: "Requirements and preparation",
    tasks: [
      "EDiSU normally releases its application deadlines between June and July, so look out for the upcoming ones.",
      "Ensure that you have academic records and verified financial and asset statements.",
      "Synthesise information on academic credit requirements, renewal and combination with other awards.",
    ],
    note: "The scholarships and exemptions for 2027/28 will depend on the appropriate calls and availability of funding.",
  },
  careers: {
    title: "Return on Investment (ROI)",
    intro:
      "The University of Pavia combines affordable tuition for foreign students with studies in medicine, life sciences, technology, and many other fields. Career prospects will depend on such factors as skills, experience, qualifications, funding, language abilities, and many others.",
    stats: [
      {
        value: "83.5%",
        label: "Second-cycle graduates employed in their first year",
      },
      {
        value: "95.3%",
        label: "Second-cycle graduates employed in their fifth year",
      },
    ],
    outcomesTitle: "Graduate outcomes and career opportunities",
    outcomesIntro:
      "The 2026 AlmaLaurea results show that the employment rate is 83.5% for second-cycle graduates in their first year, and 95.3% in their fifth year. This salary range is for the 2026 Italian labour market for positions where the experience is less than five years.",
    roles: [
      {
        field: "Clinical Research",
        role: "Clinical Research Associate",
        salary: "€40,000–€50,000",
      },
      {
        field: "Pharmaceutical Sciences",
        role: "Regulatory Affairs Specialist",
        salary: "€35,000–€45,000",
      },
      {
        field: "Healthcare & Life Sciences",
        role: "Medical Advisor",
        salary: "€50,000–€60,000",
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
        field: "Engineering & Research",
        role: "R&D Engineer",
        salary: "€35,000–€45,000",
      },
    ],
    rolesNote:
      "Gross salary is a pre-tax figure that does not include bonuses. The starting salary could be less; professional careers demand relevant qualifications.",
    budgetIntro:
      "The following table illustrates the university's estimates for the monthly cost of living in Pavia from its 2026 international prospectus.",
    budget: {
      title: "Indicative student living budget",
      caption: "University of Pavia illustrative monthly student budget",
      columns: ["Expense", "Illustrative monthly budget"],
      highlight: 1,
      rows: [
        ["Accommodation", "€400"],
        ["Food", "€250"],
        ["Entertainment and leisure", "€150"],
        ["Utilities", "€100"],
        ["Internet and phone", "€30"],
        ["Total", "€930"],
      ],
    },
    budgetSummary:
      "A monthly expenditure of €930 results in €11,160 of yearly living expenses. Including the published India Bracket 1 flat rate of €390 brings the estimated cost to €11,550 per year, excluding travel, visa, insurance and deposit costs.",
  },
  campus: {
    intro:
      "UniPv is a city campus, spread around Pavia, with another site in Cremona. Choose your accommodation based on your teaching venues.",
    mapQuery: "Corso Strada Nuova 65, 27100 Pavia, Italy",
    locations: [
      {
        name: "Historic city centre",
        detail:
          "Corso Strada Nuova, San Tommaso and Piazza Botta; humanities, law, economics and social sciences.",
      },
      {
        name: "Polo Cravino (La Nave)",
        detail:
          "Scientific and technological departments, laboratories and STEM facilities.",
      },
      {
        name: "Medical and hospital area",
        detail:
          "Medicine and clinical teaching, including hospital-based training.",
      },
      {
        name: "Cremona campus",
        detail: "Musicology and Cultural Heritage department.",
      },
    ],
    facilitiesTitle: "Facilities and infrastructure",
    facilities:
      "Students have access to university libraries, study facilities, specialised research laboratories, and a system of colleges. Availability at EDiSU depends on qualification and availability.",
    links: [
      { label: "University campus locator" },
      { label: "Student housing guide" },
    ],
  },
  faqs: [
    {
      question: "Is the University of Pavia a public university?",
      answer:
        "Yes. It is a public research university, with its Studium Generale dating back to 1361.",
    },
    {
      question: "What is the University of Pavia’s QS ranking in 2027?",
      answer:
        "The institution holds the joint 395th position globally and 10th in Italy according to the QS World University Rankings 2027.",
    },
    {
      question: "Can Indian students apply after Class XII?",
      answer:
        "Yes, provided their qualification is recognised, they have completed at least 12 years of education, and they meet specific programme requirements.",
    },
    {
      question: "Does UniPv offer English-taught degrees?",
      answer:
        "Yes. For example, Artificial Intelligence, Social Sciences for Global Challenges, Harvey Medicine and Surgery, Molecular Biology and Genetics, and Neurobiology.",
    },
    {
      question: "What are the master’s admission requirements?",
      answer:
        "Applicants should have an appropriate recognised bachelor's degree and should meet the programme-specific admission criteria and language requirements.",
    },
    {
      question: "What are the annual tuition fees for Indian students?",
      answer:
        "The published flat rate for 2026/27 for India (Bracket 1) is €390 for both humanities and science programmes. Check the corresponding rate for 2027/28.",
    },
    {
      question: "Can Indian students receive scholarships?",
      answer:
        "Eligible applicants could consider EDiSU Pavia, programme-specific services, tuition waivers, and funding through MAECI.",
    },
    {
      question: "When is the 2027 application deadline?",
      answer:
        "The next free-access application period is 12–20 January 2027. Conditional application periods for non-EU candidates outside the country are in March and June. Restricted courses have their own deadlines.",
    },
    {
      question: "Can I study Medicine in English at Pavia?",
      answer:
        "Yes. The Harvey programme is a six-year English-language degree programme. Please see the national admission call for 2027/28 and Indian professional recognition requirements.",
    },
    {
      question: "Does a UniPv degree guarantee employment?",
      answer:
        "No. Employment depends on qualifications, experience, language skills, professional recognition, work permit and labour market demand.",
    },
  ],
  closing: {
    heading: "Start your University of Pavia",
    accent: "journey",
    description:
      "Discover the different programmes, admission requirements, scholarships, and costs of studying with Taksheela.",
    ctaLabel: "Book a Free Consultation with Taksheela",
    note: "DM “PAVIA” to get started.",
  },
};
