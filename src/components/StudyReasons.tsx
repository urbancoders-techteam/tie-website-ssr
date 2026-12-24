"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
} from "react";
import type { IconType } from "react-icons";
import {
  LuArrowUpRight,
  LuBadgeCheck,
  LuBookOpen,
  LuBriefcase,
  LuGlobe,
  LuGraduationCap,
  LuHeartHandshake,
  LuHospital,
  LuHouse,
  LuLandmark,
  LuLanguages,
  LuLightbulb,
  LuMicroscope,
  LuPlane,
  LuShieldCheck,
  LuSparkles,
  LuTrendingUp,
  LuUsers,
  LuWallet,
} from "react-icons/lu";
import { useStickyChromeOffset } from "@/hooks/useStickyChromeOffset";
import ModalTrigger from "./ModalTrigger";
import styles from "./StudyReasons.module.css";

type StudyReason = {
  title: string;
  description: string;
};

/** Theme icons picked from the reason's title, in priority order. */
const iconRules: [RegExp, IconType][] = [
  [/afford|cost|fee|tuition|budget|value/i, LuWallet],
  [/recogni|accredit|nmc|who|approved|licen/i, LuBadgeCheck],
  [/clinic|hospital|patient|practical/i, LuHospital],
  [/research|innovation|science|lab/i, LuMicroscope],
  [/employ|career|job|work|industry|placement/i, LuBriefcase],
  [/salary|growth|return|econom|opportunit/i, LuTrendingUp],
  [/english|language|medium/i, LuLanguages],
  [/safe|secur|stable/i, LuShieldCheck],
  [/donation|capitation|transparen|merit/i, LuHeartHandshake],
  [/heritage|history|legacy|years|tradition/i, LuLandmark],
  [/student community|indian|peer|friend/i, LuUsers],
  [/visa|travel|immigra|stay back|post.?study/i, LuPlane],
  [/cultur|divers|global|international|community|multicultural/i, LuGlobe],
  [/life|living|environment|landscape|location|home|hostel|food/i, LuHouse],
  [/program|course|curricul|syllabus|subject/i, LuBookOpen],
  [/admission|entrance|eligib|simple|easy|no donation/i, LuLightbulb],
  [/rank|top|universit|quality|education|degree/i, LuGraduationCap],
];

const iconFor = (title: string) =>
  iconRules.find(([rule]) => rule.test(title))?.[1] ?? LuSparkles;

function trackSpot(e: PointerEvent<HTMLElement>) {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - box.top}px`);
}

/**
 * Shared "Why study / why choose" block: used on study-abroad country pages,
 * the new-changes country page and MBBS abroad country pages.
 */
export default function StudyReasons({
  headingId,
  eyebrow,
  heading,
  subtitle,
  reasons,
  enquiryLabel,
  buttonText = "Enquire Now",
}: {
  headingId: string;
  eyebrow: string;
  heading: ReactNode;
  subtitle: string;
  reasons: StudyReason[];
  enquiryLabel: string;
  buttonText?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"idle" | "wait" | "play">("idle");
  // Site header + breadcrumbs, then the section tab bar (~46px) and a gap,
  // so the sticky intro rests just below the tabs instead of under them.
  const stickyTop = useStickyChromeOffset() + 88;

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (node.getBoundingClientRect().top < window.innerHeight) return;
    setPhase("wait");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setPhase("play");
        observer.disconnect();
      },
      { threshold: 0.12 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const count = reasons.length;

  return (
    <div
      ref={rootRef}
      data-phase={phase}
      className={styles.root}
      style={{ "--sticky-top": `${stickyTop}px` } as CSSProperties}
    >
      <div className={styles.layout}>
        <header className={styles.head}>
          <p className="flex items-center gap-3 type-eyebrow text-primary-button">
            <span aria-hidden className="h-px w-8 bg-current" />
            {eyebrow}
          </p>
          <h2 id={headingId} className="mt-3 type-section-title text-[#102941]">
            {heading}
          </h2>
          <p className="type-section-copy mt-4 max-w-prose text-[#455e70]">
            {subtitle}
          </p>

          {count > 0 && (
            <div className={styles.tally} aria-hidden>
              <span className={styles.tallyNum}>
                {String(count).padStart(2, "0")}
              </span>
              <span className={styles.tallyText}>
                <strong>reasons</strong> students shortlist this choice
              </span>
              <span className={styles.tallyDots}>
                {reasons.map((reason, i) => (
                  <i key={reason.title} style={{ "--i": i } as CSSProperties} />
                ))}
              </span>
            </div>
          )}

          <ModalTrigger
            variant="custom"
            aria-label={enquiryLabel}
            className={styles.cta}
          >
            <span className={styles.ctaLabel}>{buttonText}</span>
            <span aria-hidden className={styles.ctaIcon}>
              <LuArrowUpRight />
            </span>
          </ModalTrigger>
        </header>

        {count > 0 && (
          <ul className={styles.grid} data-odd={count % 2 === 1 || undefined}>
            {reasons.map((reason, i) => {
              const Icon = iconFor(reason.title);
              return (
                <li
                  key={reason.title}
                  className={styles.card}
                  style={{ "--i": i } as CSSProperties}
                  onPointerMove={trackSpot}
                >
                  <span aria-hidden className={styles.num}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span aria-hidden className={styles.icon}>
                    <Icon />
                  </span>
                  <span className={styles.text}>
                    <h3 className={styles.title}>{reason.title}</h3>
                    <p className={styles.desc}>{reason.description}</p>
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
