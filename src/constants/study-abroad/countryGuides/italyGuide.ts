import type { CountryGuideContent } from "@/components/study-abroad/country/guide/types";

/** Italy study-abroad country page content (2027 outline). */
export const ITALY_GUIDE: CountryGuideContent = {
  order: [
    "overview",
    "glance",
    "why-study",
    "universities",
    "admission",
    "documents",
    "courses",
    "scholarships",
    "testimonials",
    "intakes",
    "destinations",
    "cost",
    "visa",
    "opportunities",
    "career",
    "pathways",
    "student-city-life",
    "why-us",
    "resources",
    "faqs",
  ],
  labels: {
    overview: "Overview",
    glance: "Glance",
    "why-study": "Why Study",
    universities: "Universities",
    admission: "Admission",
    documents: "Documents",
    courses: "Top Courses",
    scholarships: "Scholarships",
    testimonials: "Testimonials",
    intakes: "Intake",
    destinations: "Destinations",
    cost: "Cost of Living",
    visa: "Student Visa",
    opportunities: "Opportunity",
    career: "Career",
    pathways: "PR Pathways",
    "student-city-life": "Student Life",
    "why-us": "Why Choose Us",
    resources: "Other Resources",
    faqs: "FAQs",
  },

  hero: {
    title:
      "Studying in Italy: Top Universities, Courses, Scholarships, Admission Process, Student Visa",
    description:
      "A complete guide for Indians and South Asians planning to study in Italy in 2027.",
  },

  overview: {
    title: "Studying in Italy: Overview",
    paragraphs: [
      "If your dream is to study in a reputed European university for a bachelor’s degree or postgraduate studies, then consider studying in Italy. A world-class learning environment and fully funded student scholarships make it a popular option for foreign students.",
      "Studying in Italy in 2027 is an excellent choice due to the low tuition fees and numerous scholarship opportunities available. The country boasts a rich academic tradition, with many highly regarded universities and an increasing number of programs taught in English for international students.",
      "Public universities generally have lower tuition than a lot of the other universities in Europe. Depending on the university and your family's income and eligibility, you may be entitled to a tuition reduction, or you may be able to apply for a regional scholarship such as the DSU, which can cover accommodation, food and other study-related costs.",
      "Beyond academics, studying in Italy offers the opportunity to experience a very different culture, to meet people from all over the world and to look at the possibilities of a career in engineering, business, design, technology and life sciences.",
    ],
  },

  glance: {
    title: "Study in Italy: Main Highlights and Quick Comparison at a Glance",
    intro:
      "Italy has the world's recognized education system coupled with relatively low tuition fees. That’s why it’s such an appealing option for Indians who don’t want to be a financial burden on their families. Here's a quick comparison of what the student can expect.",
    table: {
      caption: "Study in Italy: Quick Comparison and Overview",
      columns: ["Parameters", "Italy", "Other EU Universities"],
      highlight: 1,
      rows: [
        [
          "Public university tuition",
          "Approximately €900–€4,000/year, fully funded with a scholarship with income-based reductions",
          [
            "Germany: €0 tuition at most public universities with specific scholarships, along with semester fees",
            "France: €2,902/year (Bachelor's), €3,950/year (Master's)",
            "Netherlands: Approx. €9,000–€20,000/year (Bachelor's); €12,000–€30,000/year (Master's)",
          ],
        ],
        [
          "Private university tuition",
          "Approximately €6,000–€20,000+/year",
          [
            "Germany: €5,000–€20,000+ per year",
            "France: €6,000–€18,000+ per year",
          ],
        ],
        [
          "English-taught courses",
          "Available across several disciplines",
          "Widely available",
        ],
        [
          "Scholarships",
          "DSU Regional Scholarship, MAECI Government Scholarship, Invest Your Talent in Italy",
          [
            "Germany: DAAD Scholarships, Deutschlandstipendium",
            "France: France Excellence Eiffel, Charpak Scholarship, Shikhar Thales Scholarship",
            "Netherlands: NL Scholarship, Maastricht NL-High Potential Scholarship, TU Delft Justus & Louise van Effen Scholarship",
          ],
        ],
        [
          "Bachelor's duration",
          "Usually 3 years",
          ["Germany: Usually 3–3.5 years", "France: Usually 3 years"],
        ],
        ["Master's course", "Ideally 2 years", "2 years"],
        [
          "Monthly budget for living in Italy",
          "€700–€1,100/month on average",
          ["Germany: €900–€1,200", "France: €850–€1,200"],
        ],
        [
          "Job search permit duration",
          "More or less 12 months",
          ["Germany: Up to 18 months", "France: Up to 12 months"],
        ],
      ],
    },
  },

  whyStudy: {
    intro:
      "Studying in Italy has its own perks. Low fees, fully funded scholarships, affordable living costs, and top-tier tech and business courses at leading public universities attract hundreds of international students, including Indians, every year. Italy is one of the few EU countries that offers the right mix of quality of education, affordability, student experience, and future career prospects.",
    reasons: [
      {
        title: "Student Life",
        description:
          "Studying in Italy opens the door not just to the modern learning environment but also to the historic cities, the museums, the architecture, the food and the culture. University towns like Bologna and Padua are the top picks for students from India, Bangladesh, Nepal, and Sri Lanka, while Milan and Rome are more urban. Join university clubs, student associations and cultural activities, and travel across Europe during the breaks.",
      },
      {
        title: "Study in Globally Recognized Public and Private Universities",
        description:
          "Study at some of Europe’s oldest universities and tertiary institutes, internationally recognized for their teaching and research. The University of Bologna, Sapienza University of Rome and Politecnico di Milano are popular with international students, and many institutions have links with research organizations overseas for exchange schemes and joint projects.",
      },
      {
        title:
          "Study Tech, Science, Business, Fashion, and Grab Research Opportunities",
        description:
          "Italy has a strong presence in automotive manufacturing, engineering, fashion, design, architecture, finance and life sciences. Depending on your university and program, you may have access to research labs, practical projects, internships and industry partnerships that show how academic knowledge is applied in the real world.",
      },
    ],
  },

  universities: {
    intro:
      "Italy has a number of universities with well-established academic reputations and a broad range of courses for international students. In selecting your institution, you should take into account the course content, language requirements, tuition fees, location and the availability of scholarships.",
    descriptions: [
      {
        match: "politecnico",
        text: "A very popular option for students looking at engineering, architecture, design and the various tech-related courses.",
      },
      {
        match: "bologna",
        text: "One of Europe's oldest universities, with courses across the humanities, sciences, engineering, economics and so on.",
      },
      {
        match: "sapienza|rome",
        text: "A large public university with a very wide range of subjects on offer, including engineering, computer science, medicine, the natural sciences and the social sciences.",
      },
      {
        match: "padua|padova",
        text: "Founded in 1222, one of the oldest universities in the world, with a very strong academic and research tradition. Galileo Galilei both taught and did his work here, and it continues to draw students from all over the world.",
      },
      {
        match: "university of milan|studi di milano",
        text: "A major public research university founded in 1924, with just over 60,000 students. Known for its multidisciplinary approach, particularly in medicine, life sciences, scientific research and the humanities.",
      },
    ],
    extra: {
      title: "Top Italian Universities by Course",
      intro:
        "Approximate annual fees vary by university, degree level, and scholarship eligibility.",
      tables: [
        {
          caption: "Top Italian universities by course",
          columns: [
            "Course / Subject",
            "Top Italian Universities",
            "Approx Annual Fees",
          ],
          highlight: 2,
          rows: [
            [
              "Engineering",
              "Politecnico di Milano, University of Bologna, University of Padua",
              "€2,790–€3,943",
            ],
            [
              "Computer Science and Data Science",
              "Sapienza University of Rome, University of Bologna, University of Padua",
              "€300–€3,825",
            ],
            [
              "Business and Economics",
              "University of Bologna, University of Milan, Sapienza University of Rome",
              "€300–€3,060",
            ],
            [
              "Biotechnology and Life Sciences",
              "University of Padua, University of Milan, Sapienza University of Rome",
              "€300–€3,060",
            ],
            [
              "Architecture and Design",
              "Politecnico di Milano, University of Bologna",
              "€3,315–€3,943",
            ],
          ],
        },
      ],
      callout: {
        title: "Why Choose Italian Public Universities over Private Ones",
        paragraphs: [
          "Italian public universities offer popular courses, state-of-the-art academic infrastructure, and internship or research opportunities similar to those at private universities, like Bocconi University, LUISS Guido Carli, and Università Cattolica del Sacro Cuore. The only thing that can gatekeep private universities is the costlier tuition fees and admission requirements.",
          "For students from India, Bangladesh, Nepal, Bhutan and Sri Lanka, public universities can be a more sustainable route to higher education in Italy, with possible regional scholarships, tuition fee reductions, or even exemptions depending on their circumstances.",
        ],
      },
    },
  },

  admission: {
    intro:
      "Choosing the right course and meeting eligibility criteria are essential steps in applying to an Italian university. International students will also need to complete pre-enrolment via the Universitaly portal prior to applying for a student visa.",
    steps: [
      {
        title: "Choose a course and university",
        description:
          "Shortlist programs that match your academic background and career interests.",
      },
      {
        title: "Check the entry requirements",
        description:
          "Review academic qualifications, language requirements, deadlines, and any entrance tests.",
      },
      {
        title: "Prepare your application documents",
        description:
          "Gather the required documents, including transcripts, certificates, and other supporting materials.",
      },
      {
        title: "Submit the application",
        description:
          "Apply via the university's own website and pay the application fee where applicable.",
      },
      {
        title: "Complete pre-enrolment on Universitaly",
        description:
          "Follow the Universitaly process and the university's instructions for international applicants, where required.",
      },
      {
        title: "Receive your admission decision",
        description:
          "Check the offer conditions and complete any remaining enrolment requirements.",
      },
      {
        title: "Apply for your student visa",
        description:
          "Once you have your admission and pre-enrolment documents, you can go ahead and apply for your visa.",
      },
    ],
    eligibility: [
      {
        title: "For Bachelor's programs",
        items: [
          "Completion of 12 years of formal education or an equivalent qualification.",
          "Academic results that meet the university's course requirements.",
          "Required subject background where applicable.",
          "English or Italian language proficiency (depending on the programme).",
        ],
      },
      {
        title: "For Master's programs",
        items: [
          "A recognized bachelor's degree in a relevant or acceptable subject.",
          "Academic results that meet the university's criteria.",
          "Language proficiency, as required.",
        ],
      },
    ],
    eligibilityNote:
      "Some courses will have an entrance test, interview, portfolio, and/or other subject-specific requirements.",
  },

  documents: {
    description:
      "The documents you need will depend on the university, course, and your previous education. Most applicants should prepare the following.",
    groups: [
      {
        title: "Identity",
        icon: "identity",
        documents: ["Valid passport", "Updated CV or resume as required"],
      },
      {
        title: "Academic records",
        icon: "academic",
        documents: [
          "Class 10 and Class 12 certificates and mark sheets (Bachelor's applicants)",
          "Bachelor's degree certificate and transcripts (Master's applicants)",
          "English or Italian language proficiency certificate (as appropriate)",
        ],
      },
      {
        title: "Application documents",
        icon: "application",
        documents: [
          "Statement of Purpose or motivation letter (where required)",
          "Letters of recommendation (if required)",
          "Portfolio or entrance test documents for selected programs",
        ],
      },
      {
        title: "Financial & verification",
        icon: "finance",
        documents: [
          "Financial and family income documentation (where required for scholarships)",
          "Official translations or verification (e.g., legalization) if required by the university or authorities",
        ],
      },
    ],
  },

  courses: {
    title: "Top Courses to Study in Italy in 2027",
    intro:
      "Italy has programs in a whole range of subjects including technology, engineering, business, design, science and many more. The appropriate course for you will depend on your previous qualifications, your interests and the type of work you'd like to do after you've graduated.",
    items: [
      "Data Science & Analytics",
      "Artificial Intelligence & Machine Learning",
      "Computer Science & Information Technology",
      "Engineering",
      "Automotive Engineering",
      "Business Management & International Business",
      "Finance, Economics & Accounting",
      "Renewable Energy & Sustainability",
      "Biotechnology & Life Sciences",
      "Supply Chain & Logistics Management",
    ],
  },

  scholarships: {
    title: "Scholarships in Italy: What You Should Know Before Applying",
    description:
      "Scholarships can make studying in Italy more affordable, but each program has its own eligibility criteria, application process, and deadlines. Some are based on family income, while others consider academic performance, nationality, or the chosen course.",
    items: [
      {
        name: "DSU Regional Scholarship",
        detail:
          "Tuition exemption, accommodation and food allowance, or financial support · Depends on the student’s regional income, assets, and merit",
      },
      {
        name: "MAECI Government Scholarship",
        detail:
          "Financial support and research scholarships · Depends on country and academic choices",
      },
      {
        name: "Invest Your Talent in Italy",
        detail:
          "Scholarship support and internship opportunities for selected postgraduate programs · Students from eligible countries, including India",
      },
    ],
    tasks: [
      "Check each scholarship’s eligibility: family income, merit, nationality or course.",
      "Start gathering documents early — regional (DSU) scholarships need a detailed summary of family income and assets.",
      "Confirm each program’s application process and deadline.",
    ],
  },

  intakes: {
    intro:
      "The vast majority of Italian universities have their main intake in September or October. A number of universities and programs do also have a February/March intake.",
    rows: [
      {
        title: "Intake",
        listitem: ["September / October intake", "February / March intake"],
      },
      {
        title: "Programs",
        listitem: [
          "The main intake with the widest range of programs",
          "Available at a number of universities and for a number of courses",
        ],
      },
      {
        title: "Application deadlines",
        listitem: [
          "Vary by university; often earlier for international students",
          "Vary by university; often earlier for international students",
        ],
      },
    ],
    note: "Deadlines may be earlier for international students as they need time for pre-enrolment and visa processing. Always check the university's own calendar before you start planning your application.",
  },

  destinations: {
    title: "Explore Other Study Abroad Destinations",
    intro:
      "Not sure whether Italy is the right destination for you? Compare universities, courses, tuition fees, scholarships and admission requirements across other popular study destinations.",
    items: [
      {
        slug: "germany",
        name: "Germany",
        code: "DE",
        href: "/study-abroad/country/Germany",
        facts: [
          {
            kind: "tuition",
            label: "Public tuition",
            value: "€0 at most public universities + semester fees",
          },
          { kind: "living", label: "Monthly budget", value: "€900–€1,200" },
          {
            kind: "work",
            label: "Job search permit",
            value: "Up to 18 months",
          },
        ],
      },
      {
        slug: "france",
        name: "France",
        code: "FR",
        href: "/study-abroad/country/France",
        facts: [
          {
            kind: "tuition",
            label: "Public tuition",
            value: "€2,902/yr (Bachelor's) · €3,950/yr (Master's)",
          },
          { kind: "living", label: "Monthly budget", value: "€850–€1,200" },
          {
            kind: "work",
            label: "Job search permit",
            value: "Up to 12 months",
          },
        ],
      },
      {
        slug: "netherlands",
        name: "Netherlands",
        code: "NL",
        href: "/study-abroad/country",
        facts: [
          {
            kind: "tuition",
            label: "Tuition",
            value: "€9,000–€20,000/yr (Bachelor's)",
          },
        ],
      },
      {
        slug: "uk",
        name: "United Kingdom",
        code: "UK",
        href: "/study-abroad/country/UK",
      },
      {
        slug: "ireland",
        name: "Ireland",
        code: "IE",
        href: "/study-abroad/country/Ireland",
      },
      {
        slug: "australia",
        name: "Australia",
        code: "AU",
        href: "/study-abroad/country/Australia",
      },
      {
        slug: "canada",
        name: "Canada",
        code: "CA",
        href: "/study-abroad/country/Canada",
      },
    ],
  },

  cost: {
    title: "Cost of Studying in Italy in 2027: Public vs Private",
    intro:
      "The total cost of studying in Italy will vary enormously depending on the university, the course, the city and the accommodation. Public universities will generally have lower tuition fees; private universities can be considerably more expensive. Some public universities work on a means-tested basis, calculating tuition from family income, country of origin, course and other criteria — you may be eligible for a partial or full tuition exemption.",
    currency: "EUR",
    items: [
      { title: "Public university tuition", cost: "€900 – €4,000 / year" },
      { title: "Private university tuition", cost: "€6,000 – €20,000+ / year" },
      { title: "Monthly living budget", cost: "€700 – €1,100 / month" },
    ],
    note: "These figures are approximate. Confirm current fees with your university.",
    tables: [
      {
        title: "Average annual tuition fee estimates",
        caption:
          "Average annual tuition: public vs private universities in Italy",
        columns: ["Level", "Public Tuition Fees", "Avg. Private Tuition Fees"],
        highlight: 1,
        rows: [
          [
            "Bachelor’s",
            "Approximately €900–€4,000",
            "Approximately €6,000–€20,000+",
          ],
          [
            "Master’s",
            "Approximately €900–€4,000",
            "Approximately €6,500–€20,000+",
          ],
          ["PhD", "Varies by program", "Varies by program"],
        ],
      },
      {
        title: "Tuition fees at top universities in Italy",
        caption: "Tuition fees at top universities in Italy",
        columns: [
          "Rank in Italy (2027)",
          "University",
          "World Rank 2027",
          "Avg MSc Tuition (Int'l)",
        ],
        highlight: 3,
        rows: [
          [
            "#1",
            "University of Bologna",
            "#111",
            "Starts at approx. €1,357.04",
          ],
          [
            "#2",
            "Sapienza University of Rome",
            "#147",
            "Starts at approx. €300",
          ],
          ["#3", "Politecnico di Milano", "#157", "Up to €3,943.04"],
        ],
      },
      {
        title: "Bachelor’s and Master’s degree duration",
        caption: "Italian higher education: three-cycle structure",
        columns: ["Cycle", "Usual duration"],
        rows: [
          ["Bachelor's degree", "3 years (180 ECTS)"],
          ["Master's degree", "2 years (120 ECTS)"],
          ["PhD", "Usually 3 years"],
          ["Single-cycle degrees", "5–6 years, depending on the discipline"],
        ],
      },
    ],
  },

  visa: {
    intro:
      "Indian students intending to study in Italy for more than 90 days will generally require a national long-stay student visa (Type D).",
    steps: [
      "Receive admission from an Italian university.",
      "Complete the required pre-enrolment process via Universitaly where applicable.",
      "Prepare the visa application and all the supporting documentation.",
      "Provide evidence of financial resources, accommodation and health insurance as required.",
      "Attend the visa appointment and submit the application.",
      "Travel to Italy once the visa has been granted.",
      "Apply for a residence permit within eight days after arrival.",
    ],
    documents: [
      "Valid passport",
      "Admission letter from an Italian university",
      "Universitaly pre-enrolment documents (where applicable)",
      "Proof of financial resources",
      "Proof of accommodation",
      "Health insurance",
    ],
    note: "Visa requirements and financial requirements are subject to change. Always follow the most up-to-date instructions issued by the Italian Embassy or Consulate and the relevant visa application center.",
  },

  opportunities: {
    title: "Career and Post-Study Work Opportunity in Italy",
    intro:
      "Graduation from an Italian university can be a route into the Italian job market and into other international job markets. The actual opportunities will depend on your qualification, work experience, language skills and the demand for your specialism.",
    topics: [
      {
        title: "Engineering & automotive",
        summary:
          "Engineering and automotive manufacturing, plus renewable energy and sustainability.",
        tip: "Italian language skills can make a real difference when you're applying for jobs, especially in roles where you'll work with a local team or local customers.",
      },
      {
        title: "Technology, data & AI",
        summary:
          "Information technology and software development, data analytics and AI.",
        tip: "Italian language skills can make a real difference when you're applying for jobs, especially in roles where you'll work with a local team or local customers.",
      },
      {
        title: "Business, finance & logistics",
        summary:
          "Business, finance and consulting, plus supply chain and logistics.",
        tip: "Italian language skills can make a real difference when you're applying for jobs, especially in roles where you'll work with a local team or local customers.",
      },
      {
        title: "Fashion, design & life sciences",
        summary:
          "Fashion, luxury and design, plus biotechnology and life sciences.",
        tip: "Italian language skills can make a real difference when you're applying for jobs, especially in roles where you'll work with a local team or local customers.",
      },
    ],
  },

  career: {
    title: "Career Progression",
    intro:
      "A graduate's next step will depend on their course and career aims. Some will go straight into work; others will do further study, an internship or research. A practical approach is to start preparing for employment before completing the degree.",
    steps: [
      "Build up some relevant work experience via internships and projects.",
      "Improve your Italian language skills in conjunction with your academic studies.",
      "Attend university career fairs and networking events.",
      "Prepare a CV for the Italian and wider European market.",
      "Understand the residence permit options available upon graduation.",
    ],
    transition: {
      title: "Ideal Transition Period",
      paragraphs: [
        "Eligible international graduates can apply for a residence permit to seek employment or to start a business for up to 12 months (subject to the relevant rules).",
        "Once they have a suitable job in hand, the graduate may be in a position to convert their residence status to the appropriate work permit. That will depend on the job, the salary, the type of permit and the current immigration requirements.",
      ],
    },
  },

  pathways: {
    title: "Pathway to PR",
    intro:
      "Permanent residence in Italy is not automatic on completion of a degree or upon securing a job. International graduates will in general be required to build up a period of lawful residence and meet the requisite conditions.",
    stages: [
      [
        "Study",
        "Study permit",
        "Time spent on a study permit and any later changes to your residence status are governed by specific rules. Check how your own circumstances affect your eligibility before making long-term plans.",
      ],
      [
        "Post-study",
        "Job search permit (up to 12 months)",
        "Eligible graduates can apply for a residence permit to seek employment or start a business for up to 12 months, subject to the relevant rules.",
      ],
      [
        "Work",
        "Convert to a work permit",
        "With a suitable job in hand, you may be able to convert your residence status to the appropriate work permit, depending on the job, salary, permit type and current immigration requirements.",
      ],
      [
        "Long-term",
        "Long-term residence permit",
        "A long-term residence permit may be available after 5 years of qualifying residence, subject to other requirements such as income, accommodation and Italian language proficiency.",
      ],
    ],
  },

  studentLife: {
    intro:
      "Your experience as a student in Italy is even more special as the country's leading universities welcome you in its most popular cities. From Milan to Rome, pick an institute for undergraduate or postgraduate courses and enjoy the culture, food, and language.",
    topics: [
      {
        title: "Milan",
        description:
          "A major center for business, finance, fashion, design and technology, home to Politecnico di Milano and the University of Milan.",
      },
      {
        title: "Bologna",
        description:
          "Known for its strong academic credentials and thriving student life, home to the University of Bologna, one of the oldest universities in the world.",
      },
      {
        title: "Rome",
        description:
          "A strong historical heritage with a vibrant academic and student culture, home to Sapienza University of Rome, one of Europe’s largest and oldest universities.",
      },
      {
        title: "Support for students",
        description:
          "Universities and regional authorities offer academic advice, language support, accommodation help, counseling, career services, student welfare schemes and international student offices.",
      },
    ],
  },

  whyUs: {
    title: "Why Choose Taksheela to Study in Italy",
    description:
      "Choosing a university and completing an international application can be a multi-step process, and Taksheela supports students through every stage from shortlisting of courses right through to their move to Italy.",
    services: [
      {
        title: "Counselling Sessions",
        description:
          "Discuss your academic background, your interests, your budget and your plans to find the right study options.",
      },
      {
        title: "Admissions and Course Selection",
        description:
          "Get help with shortlisting universities and courses based on your qualifications, preferred subject, and career plans.",
      },
      {
        title: "SOP and Documentation Review",
        description:
          "Get advice on how to write your Statement of Purpose and what documents you'll need to put together for your university applications.",
      },
      {
        title: "Scholarship Support",
        description:
          "Learn about available scholarships, eligibility criteria, and the documents needed to apply.",
      },
      {
        title: "Visa Application Support",
        description:
          "Get assistance with understanding the student visa process and preparing the required paperwork.",
      },
      {
        title: "Pre- and Post-Admission Support",
        description:
          "Get guidance on what to do next after receiving an offer, including enrolment.",
      },
    ],
  },

  resources: {
    title: "Other Resources",
    intro: "Read our detailed guides on studying in Italy.",
    links: [
      {
        title:
          "DSU Scholarship in Italy 2027: Eligibility, Amounts, Documents and Application Steps",
        href: "/blogs/dsu-scholarship-in-italy-2027-eligibility-amounts-documents-and-application-steps",
      },
      {
        title:
          "Study in Italy 2027: Public vs Private Universities, Tuition Fees and Scholarships",
        href: "/blogs/study-in-italy-2027-public-vs-private-universities-tuition-fees-and-scholarships",
      },
      {
        title:
          "MBBS in Italy 2027: Top English-Taught Medical Universities, Fees and Career Reality",
        href: "/blogs/mbbs-in-italy-2027-top-english-taught-medical-universities-fees-and-career-reality",
      },
    ],
  },

  faq: [
    {
      question: "Is Italy a good destination for Indian students?",
      answer:
        "Italy can be a good option for Indian students looking for recognized universities, a range of English-taught programs and comparatively affordable public university fees. The country also offers scholarships and courses in fields such as engineering, business, design, and life sciences.",
    },
    {
      question: "Is IELTS required to study in Italy?",
      answer:
        "Not always. Some universities will accept an alternative English language test or some other form of evidence of English language ability. Some will also waive the test if the applicant's previous education was in English, subject to their own rules.",
    },
    {
      question: "Can Indian students get scholarships to study in Italy?",
      answer:
        "Yes. Indian students can explore regional DSU scholarships, MAECI scholarships, and Invest Your Talent in Italy, which provide tuition fee exemptions, financial allowances, or accommodation subsidies. These scholarships depend on the students’ countries or regions and are income-based and merit-based.",
    },
    {
      question: "Can international students work while studying in Italy?",
      answer:
        "If you are a non-EU international student, you need a valid permesso di soggiorno per motivi di studio (residence permit for study) to study in Italy. With that permit, international students can generally work up to 20 hours per week, mostly part-time.",
    },
    {
      question: "Can I stay in Italy after completing my degree?",
      answer:
        "After completing your graduation as an international student in Italy, you’ll get up to 12 months to look for a job. You must also meet the relevant conditions and follow the applicable immigration process.",
    },
    {
      question: "Can studying in Italy lead to permanent residency?",
      answer:
        "It may form part of a longer-term residence pathway, but completing a degree does not automatically grant permanent residency. Applicants must meet the qualifying residence period and other legal requirements.",
    },
  ],
};
