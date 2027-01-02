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
  LuBuilding2,
  LuCheck,
  LuClock,
  LuGraduationCap,
  LuHospital,
  LuLandmark,
  LuLanguages,
  LuLibrary,
  LuLock,
  LuPlane,
  LuReceipt,
  LuRotateCcw,
  LuShieldCheck,
  LuUtensils,
} from "react-icons/lu";
import ContainerWrapper from "@/components/ContainerWrapper";
import ModalTrigger from "@/components/ModalTrigger";
import styles from "./UniversityInfoSections.module.css";

type Phase = "idle" | "wait" | "play";

/* ---------- Shared helpers ---------- */

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  useEffect(() => {
    const node = ref.current;
    if (
      !node ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      node.getBoundingClientRect().top < window.innerHeight
    )
      return;
    setPhase("wait");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setPhase("play");
      },
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return { ref, phase };
}

function trackSpot(event: PointerEvent<HTMLElement>) {
  const box = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty(
    "--mx",
    `${event.clientX - box.left}px`,
  );
  event.currentTarget.style.setProperty("--my", `${event.clientY - box.top}px`);
}

const pad = (n: number) => String(n).padStart(2, "0");

function Header({
  id,
  eyebrow,
  title,
  copy,
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  copy: string;
}) {
  return (
    <header className={styles.head}>
      <p className={`${styles.eyebrow} type-eyebrow`}>
        <span aria-hidden className={styles.eyebrowLine} />
        {eyebrow}
      </p>
      <h2 id={id} className={`${styles.title} type-section-title`}>
        {title}
      </h2>
      <p className={`${styles.lede} type-section-copy`}>{copy}</p>
    </header>
  );
}

function Cta({ children }: { children: string }) {
  return (
    <ModalTrigger variant="custom" className={styles.cta}>
      <span className={styles.ctaLabel}>{children}</span>
      <span aria-hidden className={styles.ctaIcon}>
        <LuArrowUpRight />
      </span>
    </ModalTrigger>
  );
}

/* ---------- Recognition ---------- */

const recognitionItems: { title: string; text: string; icon: IconType }[] = [
  {
    title: "University accreditation",
    text: "Check the university's licence and accreditation status in its home country.",
    icon: LuLandmark,
  },
  {
    title: "Medical school directory",
    text: "Confirm the university's listing in the World Directory of Medical Schools.",
    icon: LuLibrary,
  },
  {
    title: "National authorities",
    text: "Review the rules set by the NMC and other national regulators for foreign graduates.",
    icon: LuShieldCheck,
  },
  {
    title: "International pathways",
    text: "Understand licensing routes if you plan to practise in another country later.",
    icon: LuPlane,
  },
];

export function UniversityRecognition({ name }: { name: string }) {
  const { ref, phase } = useReveal<HTMLDivElement>();
  const [active, setActive] = useState(-1);
  const reach = active < 0 ? 0 : active / (recognitionItems.length - 1);

  return (
    <section
      id="recognition"
      aria-labelledby="recognition-title"
      className={`${styles.section} ${styles.tinted}`}
    >
      <ContainerWrapper>
        <div ref={ref} data-phase={phase} className={styles.wrap}>
          <div className={styles.recHead}>
            <Header
              id="recognition-title"
              eyebrow="Verified pathway"
              title={
                <>
                  Recognition &amp;{" "}
                  <span className={styles.accent}>Accreditation</span>
                </>
              }
              copy={`Explore the recognition and accreditation details relevant to ${name}. Our counsellors can help you check the latest information for your programme.`}
            />
            <svg viewBox="0 0 120 120" aria-hidden className={styles.seal}>
              <defs>
                <path
                  id="seal-ring"
                  d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0"
                />
              </defs>
              <circle cx="60" cy="60" r="56" className={styles.sealOuter} />
              <g className={styles.sealSpin}>
                <text>
                  <textPath href="#seal-ring">
                    RECOGNISED · ACCREDITED · VERIFIED ·
                  </textPath>
                </text>
              </g>
              <circle cx="60" cy="60" r="30" className={styles.sealInner} />
              <path
                d="m47 61 9 9 18-19"
                className={styles.sealTick}
                fill="none"
              />
            </svg>
          </div>

          <div
            className={styles.trail}
            style={{ "--reach": reach } as CSSProperties}
            aria-hidden
          >
            <span className={styles.trailFill} />
            {recognitionItems.map(({ title }, index) => (
              <span
                key={title}
                className={styles.trailDot}
                data-on={index <= active || undefined}
                style={{ "--i": index } as CSSProperties}
              >
                <LuCheck />
              </span>
            ))}
          </div>

          <ol className={styles.recGrid} onPointerLeave={() => setActive(-1)}>
            {recognitionItems.map(({ title, text, icon: Icon }, index) => (
              <li
                key={title}
                className={styles.recCard}
                data-on={index <= active || undefined}
                style={{ "--i": index } as CSSProperties}
                onPointerEnter={() => setActive(index)}
                onPointerMove={trackSpot}
              >
                <span aria-hidden className={styles.recIcon}>
                  <Icon />
                </span>
                <span aria-hidden className={styles.recNo}>
                  {pad(index + 1)}
                </span>
                <h3 className={styles.recTitle}>{title}</h3>
                <p className={styles.recText}>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </ContainerWrapper>
    </section>
  );
}

/* ---------- NMC compliance ---------- */

const complianceIcons: [RegExp, IconType][] = [
  [/duration/i, LuClock],
  [/medium|language/i, LuLanguages],
  [/subject|curriculum/i, LuBookOpen],
  [/validity|degree/i, LuBadgeCheck],
  [/internship|clinical/i, LuHospital],
];

export function UniversityCompliance({
  name,
  items,
}: {
  name: string;
  items: { title: string; text: string }[];
}) {
  const { ref, phase } = useReveal<HTMLDivElement>();
  const [done, setDone] = useState<boolean[]>(() => items.map(() => false));
  const count = done.filter(Boolean).length;
  const all = count === items.length;
  const C = 2 * Math.PI * 42;

  const toggle = (index: number) =>
    setDone((prev) => prev.map((value, i) => (i === index ? !value : value)));

  return (
    <section
      id="compliance"
      aria-labelledby="compliance-title"
      className={styles.section}
    >
      <ContainerWrapper>
        <div ref={ref} data-phase={phase} className={styles.wrap}>
          <Header
            id="compliance-title"
            eyebrow="NMC checklist"
            title={
              <>
                NMC Compliance for <span className={styles.accent}>{name}</span>
              </>
            }
            copy="Review the applicable requirements for your chosen programme and future registration with our counsellors."
          />

          <div className={styles.nmcLayout}>
            <aside className={styles.nmcPanel} onPointerMove={trackSpot}>
              <div className={styles.meter}>
                <svg viewBox="0 0 100 100" aria-hidden>
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    className={styles.meterTrack}
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    className={styles.meterArc}
                    style={
                      {
                        strokeDasharray: C,
                        strokeDashoffset: C * (1 - count / items.length),
                      } as CSSProperties
                    }
                  />
                </svg>
                <span className={styles.meterValue}>
                  <b>{count}</b>/{items.length}
                </span>
              </div>
              <p className={styles.meterLabel} aria-live="polite">
                {all
                  ? "All points reviewed"
                  : `${count} of ${items.length} points reviewed`}
              </p>
              <p className={styles.meterHint}>
                {all
                  ? `Great. Let our team confirm each point for ${name}.`
                  : "Tap each requirement once you have read it."}
              </p>

              <div className={styles.commit}>
                <span aria-hidden className={styles.commitIcon}>
                  <LuShieldCheck />
                </span>
                <div>
                  <h3>Our Commitment</h3>
                  <p>
                    Our team can help you find current information and
                    understand the requirements for your study plans.
                  </p>
                </div>
              </div>

              <div className={styles.panelActions}>
                <Cta>Verify with a Counsellor</Cta>
                {count > 0 && (
                  <button
                    type="button"
                    className={styles.reset}
                    onClick={() => setDone(items.map(() => false))}
                  >
                    <LuRotateCcw aria-hidden /> Reset
                  </button>
                )}
              </div>
            </aside>

            <ul className={styles.nmcList}>
              {items.map((item, index) => {
                const Icon =
                  complianceIcons.find(([rule]) =>
                    rule.test(item.title),
                  )?.[1] ?? LuBadgeCheck;
                return (
                  <li
                    key={item.title}
                    style={{ "--i": index } as CSSProperties}
                  >
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={done[index]}
                      className={styles.rule}
                      onClick={() => toggle(index)}
                      onPointerMove={trackSpot}
                    >
                      <span aria-hidden className={styles.ruleIcon}>
                        <Icon />
                      </span>
                      <span className={styles.ruleBody}>
                        <span className={styles.ruleTag}>
                          Rule {pad(index + 1)}
                        </span>
                        <span className={styles.ruleTitle}>{item.title}</span>
                        <span className={styles.ruleText}>{item.text}</span>
                      </span>
                      <span aria-hidden className={styles.ruleCheck}>
                        <LuCheck />
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </ContainerWrapper>
    </section>
  );
}

/* ---------- Fees ---------- */

const feeRows: { label: string; hint: string; icon: IconType }[] = [
  {
    label: "Tuition fee",
    hint: "Paid to the university",
    icon: LuGraduationCap,
  },
  { label: "Hostel fee", hint: "On-campus accommodation", icon: LuBuilding2 },
  { label: "Food and living", hint: "Meals and daily costs", icon: LuUtensils },
  { label: "Other expenses", hint: "Visa, insurance, travel", icon: LuReceipt },
];

const years = [
  ["first", "1st Year"],
  ["sixth", "6th Year"],
] as const;

export function UniversityFees({ name }: { name: string }) {
  const { ref, phase } = useReveal<HTMLDivElement>();
  const [year, setYear] = useState<(typeof years)[number][0]>("first");
  const yearIndex = years.findIndex(([value]) => value === year);

  return (
    <section
      id="fees"
      aria-labelledby="fees-title"
      className={`${styles.section} ${styles.tinted}`}
    >
      <ContainerWrapper>
        <div ref={ref} data-phase={phase} className={styles.feeLayout}>
          <div className={styles.feeIntro}>
            <Header
              id="fees-title"
              eyebrow="Plan your budget"
              title={
                <>
                  {name} <span className={styles.accent}>Fees</span>
                </>
              }
              copy="Plan your studies with a breakdown of tuition and living expenses. Contact our team for the latest university-specific figures."
            />
            <ul className={styles.feePerks}>
              <li>
                <LuCheck aria-hidden /> Year-wise tuition and hostel figures
              </li>
              <li>
                <LuCheck aria-hidden /> Living costs for your city
              </li>
              <li>
                <LuCheck aria-hidden /> Scholarship and payment options
              </li>
            </ul>
            <Cta>Get a Cost Breakdown</Cta>
          </div>

          <div className={styles.feeCard}>
            <div className={styles.feeTop}>
              <div
                className={styles.yearSwitch}
                role="tablist"
                aria-label="Select fee year"
                style={{ "--x": yearIndex } as CSSProperties}
              >
                <span aria-hidden className={styles.yearThumb} />
                {years.map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    role="tab"
                    aria-selected={year === value}
                    className={styles.yearTab}
                    onClick={() => setYear(value)}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <span className={styles.feeBadge}>
                <LuLock aria-hidden /> Figures on request
              </span>
            </div>

            <dl key={year} className={styles.feeRows}>
              {feeRows.map(({ label, hint, icon: Icon }, index) => (
                <div
                  key={label}
                  className={styles.feeRow}
                  style={{ "--i": index } as CSSProperties}
                  onPointerMove={trackSpot}
                >
                  <dt className={styles.feeLabel}>
                    <span aria-hidden className={styles.feeIcon}>
                      <Icon />
                    </span>
                    <span>
                      {label}
                      <small>{hint}</small>
                    </span>
                  </dt>
                  <dd className={styles.feeValue}>
                    <span aria-hidden className={styles.feeBlur}>
                      ₹ ••,••,•••
                    </span>
                    <span className={styles.feeAsk}>
                      Details available on request
                    </span>
                  </dd>
                </div>
              ))}
            </dl>

            <p className={styles.feeNote}>
              Fees vary by university and academic year. Please contact our team
              for the current {year === "first" ? "first" : "sixth"}-year
              breakdown.
            </p>
          </div>
        </div>
      </ContainerWrapper>
    </section>
  );
}
