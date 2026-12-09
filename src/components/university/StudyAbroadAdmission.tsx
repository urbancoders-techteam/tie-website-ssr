"use client";

import Image from "next/image";
import { MdAssignment, MdDescription, MdSend, MdVerified } from "react-icons/md";
import ModalTrigger from "@/components/ModalTrigger";
import GuideCarousel from "@/components/study-abroad/country/guide/GuideCarousel";
import styles from "@/components/study-abroad/country/guide/CountryGuide.module.css";
import { realStudentsJourneysContent } from "@/constants/study_abroad/realStudentsJourneys";

const steps = [
  { title: "Counselling With an Expert", description: "Discuss your academic background, preferred programme, budget and application goals with a counsellor." },
  { title: "Prepare Documentation", description: "Gather your transcripts, passport and supporting documents, and check any language or programme requirements." },
  { title: "Submit the Application", description: "Complete the application using the university’s designated process and submit the required documents before the deadline." },
  { title: "Review Your Offer", description: "Review the university’s decision and any offer conditions, then plan your next steps for enrolment and travel." },
];
const icons = [MdAssignment, MdDescription, MdSend, MdVerified];

export default function StudyAbroadAdmission({ university }: { university: string }) {
  return <section id="admission" className={`${styles.page} ${styles.section} ${styles.dark} ${styles.admission} scroll-mt-36`}>
    <Image src={realStudentsJourneysContent.gallery[2].src} alt="" fill sizes="100vw" className={styles.admissionImage} />
    <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
      <h2>{university} <span>Admission Process</span></h2>
      <p>Prepare for your application by checking the academic, language and documentation requirements for your chosen programme. Our counsellors can help you plan each step.</p>
      <GuideCarousel label="admission steps" controlsTop>{steps.map((step, index) => {
        const Icon = icons[index];
        return <article className={styles.step} key={step.title}><div className={styles.stepMarker} aria-hidden /><span className={styles.stepNumber}>Step {index + 1}</span><div className={styles.stepBody}><Icon className={styles.icon} aria-hidden /><div><h3>{step.title}</h3><p>{step.description}</p></div></div></article>;
      })}</GuideCarousel>
      <div className={styles.center}><ModalTrigger variant="custom" text="Start Your Admission Process" className={styles.cta} /></div>
    </div>
  </section>;
}
