"use client";

import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import { FiArrowUpRight, FiBookOpen, FiBriefcase, FiCheck, FiShield, FiUsers } from "react-icons/fi";
import { realStudentsJourneysContent } from "@/constants/study_abroad/realStudentsJourneys";
import styles from "./GuideOpportunities.module.css";

const defaultTopics = [
  {
    title: "Career planning",
    icon: FiBriefcase,
    summary: "Get help with your CV, job search and interview skills from your university’s careers team.",
    tip: "Take a job posting and your CV to a careers appointment. Ask which skills you could show more clearly.",
  },
  {
    title: "Professional connections",
    icon: FiUsers,
    summary: "Meet employers and alumni to learn what skills matter in your field.",
    tip: "Find an alumnus in a role you’re considering. Ask what helped them land their first interview.",
  },
  {
    title: "Work permissions",
    icon: FiShield,
    summary: "Check how your qualification and immigration status affect your plans to work after graduation.",
    tip: "Use the official immigration portal to check which work conditions and application deadlines apply to you.",
  },
  {
    title: "Further study",
    icon: FiBookOpen,
    summary: "Compare postgraduate courses and research opportunities with your career goals.",
    tip: "Choose two programmes and compare their course modules, research projects and graduate outcomes.",
  },
];

export default function GuideOpportunities({
  country,
  title,
  intro,
  items,
}: {
  country: string;
  title?: ReactNode;
  intro?: ReactNode;
  items?: readonly { title: string; summary: string; tip: string }[];
}) {
  const topics = items?.length
    ? items.map((item, index) => ({ ...item, icon: defaultTopics[index % defaultTopics.length].icon }))
    : defaultTopics;
  const [active, setActive] = useState(0);
  const selectedCard = useRef<HTMLButtonElement>(null);
  const photo = realStudentsJourneysContent.gallery[3];

  return (
    <section id="study-guide-opportunities" aria-labelledby="study-guide-opportunities-heading"
      className="scroll-mt-36 bg-white py-8 text-[#102941] md:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 id="study-guide-opportunities-heading" className="type-section-title">
          {title ?? <>Post-Study Work <span className="text-primary-button">Opportunities in {country}</span></>}
        </h2>
        <p className="type-section-copy mt-3 text-[#455e70]">
          {intro ?? "What would you like to do after graduation? Choose a topic for a practical next step."}
        </p>
        <div className={styles.layout}>
          <div className={styles.feature}>
            <Image src={photo.src} alt="" fill sizes="(min-width: 1280px) 480px, (min-width: 901px) 40vw, 100vw" />
            <div className={styles.advice} aria-live="polite" aria-atomic="true">
              <p className={styles.kicker}>Your next step</p>
              <p key={active} className={styles.tip}>{topics[active].tip}</p>
              <div className={styles.bars} aria-hidden>
                {topics.map(({ title }, index) => <span key={title} className={active === index ? styles.current : undefined} />)}
              </div>
            </div>
          </div>
          <div className={styles.cards} role="group" aria-label="Post-study plans">
            {topics.map(({ icon: Icon, title, summary, tip }, index) => (
              <button key={title} type="button" aria-pressed={active === index}
                ref={active === index ? selectedCard : null}
                onClick={() => {
                  setActive(index);
                  requestAnimationFrame(() => {
                    if (window.matchMedia("(max-width: 900px)").matches) {
                      selectedCard.current?.scrollIntoView({ block: "nearest" });
                    }
                  });
                }}
                className={styles.card}>
                <span className={styles.icons} aria-hidden>
                  <Icon />
                  {active === index ? <FiCheck /> : <FiArrowUpRight />}
                </span>
                <span className={styles.title}>{title}</span>
                <span className={styles.summary}>{summary}</span>
                {active === index && (
                  <span className={styles.inlineTip}>
                    <strong>Your next step</strong> {tip}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
