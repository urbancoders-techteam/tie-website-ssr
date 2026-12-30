import type { StudyUniversityContent } from "./types";

export const UNIVERSITY_OF_GENOA: StudyUniversityContent = {
  name: "University of Genoa",
  slug: "university-of-genoa",
  countrySlug: "Italy",
  meta: {
    title:
      "University of Genoa: Study in Italy in 2027 | University Profile for Indian Students",
    description:
      "Discover an old state university along the coast of Liguria, Italy, known for its prowess in naval engineering, maritime industries, robotics, and scientific research.",
  },
  hero: {
    eyebrow: "Study in Italy in 2027 | University profile for Indian students",
    description:
      "Discover an old state university along the coast of Liguria, Italy, known for its prowess in naval engineering, maritime industries, robotics, and scientific research.",
    ctaLabel: "Book a Free Consultation with Taksheela",
  },
  overview: {
    label: "University of Genoa Overview",
    links: [
      { label: "University overview and figures" },
      { label: "Why study at UniGe" },
    ],
    paragraphs: [
      "The University of Genoa (Università degli Studi di Genova, or UniGe), which was established in 1481, blends academic excellence through the ages with modern research and teaching in engineering, sciences, medicine, economics, law, and humanities.",
      "The maritime history of Genoa makes for a unique environment for students who are keen on learning about shipbuilding, transportation, logistics, and marine engineering. Computing, robotics, yacht design, and other courses in English make suitable programmes for Indian students.",
      "UniGe reports approximately 36,000 students, including more than 3,000 international students, across five schools, 22 departments and 15 libraries. Beyond Genoa, it has campuses in Imperia, Savona and La Spezia.",
    ],
    facts: {
      title: "University at a glance",
      caption: "University of Genoa key facts",
      columns: ["Particulars", "Details"],
      rows: [
        [
          "Official name",
          "Università degli Studi di Genova (University of Genoa)",
        ],
        ["Country", "Italy"],
        ["Institution type", "Public research university"],
        ["Founded", "1481"],
        ["Main address", "Via Balbi 5, 16126 Genoa, Italy"],
        ["Teaching locations", "Genoa, Imperia, Savona and La Spezia"],
        ["Teaching languages", "Italian and English, depending on programme"],
        ["Official website", "www.unige.it"],
      ],
    },
  },
  rankings: {
    title: "University of Genoa Rankings",
    intro:
      "UniGe is ranked 502nd among the world’s universities and 16th in Italy according to the QS World University Rankings 2027, which represents an improvement of 28 positions over 2026. THE ranks it in the 401–450 band globally and 17th nationally in 2027.",
    items: [
      {
        system: "QS World University Rankings 2027",
        global: "=502",
        national: "16",
      },
      {
        system: "THE World University Rankings 2027",
        global: "401–450",
        national: "=17",
      },
    ],
  },
  courses: {
    title: "Top Courses at the University of Genoa",
    intro:
      "The following degrees have been chosen from the official catalogues for 2026/27 and 2027/28 admissions. Verify the new intake and course call.",
    bachelorTitle: "Bachelor’s degrees",
    masterTitle: "Master’s degrees (second cycle), taught in English",
    bachelorNote:
      "Important: The Maritime Science and Technology course taught in English is on hold for 2027/28, as per UniGe.",
    bachelor: [
      {
        name: "Computer Engineering (Imperia)",
        duration: "36 months",
        detail: "English",
      },
      {
        name: "Naval Architecture and Marine Engineering",
        duration: "36 months",
        detail: "Italian",
      },
      {
        name: "Mechanical Engineering",
        duration: "36 months",
        detail: "Italian",
      },
      { name: "Biological Sciences", duration: "36 months", detail: "Italian" },
      {
        name: "Business Administration",
        duration: "36 months",
        detail: "Italian",
      },
    ],
    master: [
      {
        name: "Robotics Engineering",
        duration: "24 months",
        detail: "Engineering",
      },
      {
        name: "Computer Engineering",
        duration: "24 months",
        detail: "Computing",
      },
      { name: "Computer Science", duration: "24 months", detail: "Computing" },
      {
        name: "Yacht Design (La Spezia)",
        duration: "24 months",
        detail: "Naval engineering",
      },
      {
        name: "Safe Transport and Logistics Engineering",
        duration: "24 months",
        detail: "Transport",
      },
      {
        name: "Internet and Multimedia Engineering",
        duration: "24 months",
        detail: "ICT",
      },
    ],
    fees: {
      title: "Tuition fees per year",
      intro:
        "Tuition fees depend on the degree contribution band, enrolment type, and financial assessment (ISEE-U). Indian students must use the international tuition fee process.",
      table: {
        caption: "University of Genoa 2026/27 fee components",
        columns: ["2026/27 fee component", "Published amount"],
        rows: [
          ["University contribution (course-page range)", "€0–€3,000 per year"],
          ["First instalment: stamp duty + minimum regional tax", "€136"],
          ["Eligible ALISEO scholarship recipient", "€16 stamp duty per year"],
        ],
        note: "The regional tax may rise after assessment; check the amount due and fee schedule for 2027/28. The range of €0 to €3,000 on the course page is not an absolute rate for India.",
      },
    },
  },
  admission: {
    title: "University of Genoa Admission Process",
    intro:
      "Applications for visa applicants from abroad with foreign qualifications opened on 14 December 2026. Payment deadline: 26 March 2027. Submission deadline: 31 March 2027. The Spring Session concerns residents only, not those coming from abroad.",
    steps: [
      {
        title: "Counselling with an expert",
        description:
          "Discuss your selected degree, location, language, study budget, admission requirements, and possible sources of funding.",
      },
      {
        title: "Prepare documentation",
        description:
          "Applicants for bachelor’s degrees normally need a recognised secondary school certificate for 12 years of education. For master’s degrees, applicants must have a recognised degree of at least three years’ duration in a related field.",
      },
      {
        title: "Submit the application",
        description:
          "Pay the €30 pre-evaluation fee using UniGeShop and make up to two applications via UniGeApply. The selection result deadline for visa applicants is 28 May 2027.",
      },
      {
        title: "Complete the assessment",
        description:
          "Satisfy the language, academic and test criteria specific to your programme. For visa applicants, master’s programmes have minimum CGPA requirements, for instance 70% for Robotics Engineering and 75% for Computer Engineering; Yacht Design requires a bachelor’s degree in engineering and an interview.",
      },
      {
        title: "Pre-enrolment and student visa",
        description:
          "Upon receiving a positive pre-evaluation, complete the enrolment process and Universitaly pre-enrolment, then apply for the visa at the relevant Italian diplomatic mission. University admission is not equivalent to visa issuance.",
      },
      {
        title: "Travel and enrolment",
        description:
          "After your visa is issued, make the necessary arrangements for housing, insurance, travel, and more, so you can finalise the required procedures at the university.",
      },
    ],
    documentsTitle: "Common documents for Indian applicants",
    documents: [
      {
        title: "Academic & identity documents",
        items: [
          "Passport, secondary school transcript (for undergraduate)",
          "A recognised bachelor’s degree and transcripts (for master’s)",
          "Evidence of English or Italian proficiency (depending on the course)",
        ],
      },
      {
        title: "Supporting documents",
        items: [
          "Your CV and motivation letter, syllabus, letters of reference/test scores when required",
          "Translations, qualification recognition documents and legalisation as applicable",
        ],
      },
    ],
  },
  scholarships: {
    title: "Scholarships at the University of Genoa",
    intro:
      "Indian students may consider regional, university, European, and governmental assistance. Every funding programme has its own set of rules and deadlines.",
    items: [
      {
        name: "ALISEO Liguria study grant",
        detail:
          "Funding and financial aid, including cash, catering, accommodation, and fee waivers, available competitively depending on the eligibility of the candidates.",
      },
      {
        name: "UniGe fee waivers and incentives",
        detail:
          "Fees are reduced for certain qualifying cases, financial need or merit.",
      },
      {
        name: "Erasmus Mundus scholarships",
        detail:
          "Competitive funding for participating joint master’s degree programmes, subject to the consortium’s application rules.",
      },
      {
        name: "MAECI Italian Government scholarships",
        detail:
          "Funding for certain eligible foreign students at particular levels of study. See the call for India every year.",
      },
      {
        name: "UniGe scholarships and awards",
        detail:
          "Scholarships, grants and other research opportunities provided by the university or partners. See individual announcements.",
      },
    ],
    tasksTitle: "Requirements and preparation",
    tasks: [
      "Monitor ALISEO’s yearly announcement, typically made in June, including the housing assignment process.",
      "Gather documentation regarding the family’s financial status and any assets owned, including translation and authentication where necessary.",
      "Check the rules concerning scholarship credits, renewals, and combination of awards prior to application.",
    ],
    note: "Scholarships offered for 2027/28 will be subject to published notices and funding.",
  },
  careers: {
    title: "Return on Investment (ROI)",
    intro:
      "The University of Genoa combines a public-university tuition structure with specialised education in the marine sector, engineering and technology. The regional industrial environment and the university’s career counselling could assist in identifying potential job prospects, although results will vary based on the circumstances.",
    stats: [
      {
        value: "85.9%",
        label: "UniGe graduates employed within a year of graduating",
      },
      {
        value: "96%",
        label: "UniGe graduates employed five years after graduating",
      },
    ],
    outcomesTitle: "Graduate outcomes and career opportunities",
    outcomesIntro:
      "An article dated July 2026 about the AlmaLaurea study mentioned that 85.9% of UniGe graduates were employed within a year of graduating and 96% were employed five years after graduating. The table below shows the salary range of Italian jobs with less than five years of experience.",
    roles: [
      {
        field: "Marine & Industrial Engineering",
        role: "Mechanical Design Engineer",
        salary: "€35,000–€45,000",
      },
      {
        field: "Electrical Engineering",
        role: "Electrical Design Engineer",
        salary: "€38,000–€50,000",
      },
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
        field: "Technology & Software",
        role: "Software Developer",
        salary: "€35,000–€50,000",
      },
      {
        field: "Artificial Intelligence",
        role: "Machine Learning Engineer",
        salary: "€35,000–€55,000",
      },
    ],
    rolesNote:
      "Gross figures are provided, exclusive of taxes. Bonus is not included. Salaries for entry-level positions might be slightly lower. Employment and professional certification are not assured.",
    budgetIntro:
      "According to UniGe, single room rent is approximately €300–€350, whereas for double rooms the rent per head is €250–€300. Other expenses listed below are indicative estimates.",
    budget: {
      title: "Indicative student living budget",
      caption: "University of Genoa illustrative monthly student budget",
      columns: ["Expense", "Illustrative monthly budget"],
      highlight: 1,
      rows: [
        ["Single room in shared accommodation", "€350"],
        ["Food and groceries", "€250"],
        ["Utilities", "€80"],
        ["Local transport", "€40"],
        ["Phone, study and personal expenses", "€80"],
        ["Total", "€800"],
      ],
    },
    budgetSummary:
      "At €800 a month, yearly living costs are approximately €9,600. For instance, a student who pays a university contribution of €1,500 plus €136 in charges would require €11,236 to cover costs for one year.",
  },
  campus: {
    intro:
      "UniGe has various academic centres in Genoa and three more centres in the coastal cities of Liguria. Be certain about your teaching location before booking accommodation.",
    mapQuery: "Via Balbi 5, 16126 Genoa, Italy",
    locations: [
      {
        name: "Genoa",
        detail:
          "Central university main campus at Via Balbi; various faculties, including engineering and sciences.",
      },
      {
        name: "Imperia",
        detail:
          "University seafront campus with library facilities; English-taught Computer Engineering undergraduate degree.",
      },
      {
        name: "Savona",
        detail: "Campus with sports, accommodation, and education facilities.",
      },
      {
        name: "La Spezia",
        detail:
          "University campus for teaching Yacht Design and other specialised courses.",
      },
    ],
    facilitiesTitle: "Facilities and infrastructure",
    facilities:
      "Libraries, laboratories, tutorial rooms, sports facilities and career counselling are available for students. Accommodation services can be obtained through the Welcome Office; however, accommodation is not assured.",
    links: [{ label: "Locations and facilities" }, { label: "Accommodation" }],
  },
  faqs: [
    {
      question: "Is the University of Genoa a public university?",
      answer: "Yes. UniGe is a state university that was founded in 1481.",
    },
    {
      question: "What is the University of Genoa’s QS ranking in 2027?",
      answer:
        "UniGe ranks 502nd in the world and 16th in Italy according to the QS World University Rankings 2027.",
    },
    {
      question: "Can Indian students apply after Class XII?",
      answer:
        "Yes, provided their secondary qualification is recognised, usually after completing 12 years of education, and they fulfil the programme’s requirements.",
    },
    {
      question: "Does UniGe offer English-taught courses?",
      answer:
        "Yes. Some programmes include Computer Engineering for the bachelor’s degree and Robotics Engineering, Computer Science and Yacht Design for the master’s degree.",
    },
    {
      question: "What are the master’s admission requirements?",
      answer:
        "Applicants need an appropriate bachelor’s degree and must meet specific CGPA, language and assessment criteria.",
    },
    {
      question: "What are the tuition fees for Indian students?",
      answer:
        "Selected course pages for 2026/27 show figures ranging from €0–€3,000 annually, with the actual contribution calculated individually, plus stamp duty and regional tax. Confirm tuition costs for 2027/28.",
    },
    {
      question: "Can Indian students apply for scholarships?",
      answer:
        "Yes. Eligible students can consider ALISEO, UniGe scholarships, Erasmus Mundus and MAECI scholarships based on annual criteria.",
    },
    {
      question: "When is the 2027 application deadline?",
      answer:
        "For new visa applicants, payment must be made on or before 26 March 2027 and applications submitted on or before 31 March 2027.",
    },
    {
      question: "Can students study maritime subjects at UniGe?",
      answer:
        "Yes. Examples include Naval Architecture & Marine Engineering and Yacht Design. The Maritime Science & Technology bachelor’s is not offered in 2027/28.",
    },
    {
      question: "Does a UniGe degree guarantee a job?",
      answer:
        "No. Career prospects depend on skills, experience, language, right to work, recognition and labour market demands.",
    },
  ],
  closing: {
    heading: "Start your University of Genoa",
    accent: "journey",
    description:
      "Consider programme options, eligibility, fees and scholarship opportunities at Taksheela.",
    ctaLabel: "Book a Free Consultation with Taksheela",
    note: "DM “GENOA” to get started.",
  },
};
