"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
import type { IconType } from "react-icons";
import {
  LuArrowUpRight,
  LuBookOpen,
  LuGlobe,
  LuGraduationCap,
  LuHeadset,
  LuHospital,
  LuMapPin,
  LuShieldCheck,
  LuSparkles,
  LuUsers,
  LuWallet,
} from "react-icons/lu";
import ContainerWrapper from "@/components/ContainerWrapper";
import ModalTrigger from "@/components/ModalTrigger";
import UniversityImage from "./UniversityImage";
import styles from "./UniversityWhyChoose.module.css";

export type UniversityReason = { title: string; text: string };

type Phase = "idle" | "wait" | "play";

const CYCLE_MS = 4500;

const iconRules: [RegExp, IconType][] = [
  [/support|guidance|help/i, LuHeadset],
  [/international|community|culture|students/i, LuUsers],
  [/academic|learning|curriculum|teaching/i, LuBookOpen],
  [/clinical|hospital|practice/i, LuHospital],
  [/fee|cost|afford/i, LuWallet],
  [/safe|secur/i, LuShieldCheck],
  [/recogni|global|world/i, LuGlobe],
  [/degree|career/i, LuGraduationCap],
];

const iconFor = (title: string) =>
  iconRules.find(([rule]) => rule.test(title))?.[1] ?? LuSparkles;

function trackSpot(event: PointerEvent<HTMLElement>) {
  const box = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty(
    "--mx",
    `${event.clientX - box.left}px`,
  );
  event.currentTarget.style.setProperty("--my", `${event.clientY - box.top}px`);
}

export default function UniversityWhyChoose({
  name,
  country,
  image,
  reasons,
}: {
  name: string;
  country: string;
  image: string;
  reasons: UniversityReason[];
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [motionOk, setMotionOk] = useState(false);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    setMotionOk(!reduce);
    if (!reduce && node.getBoundingClientRect().top > window.innerHeight)
      setPhase("wait");
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setPhase((p) => (p === "wait" ? "play" : p));
      },
      { threshold: 0.2 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const autoplay = motionOk && inView && !paused && reasons.length > 1;

  useEffect(() => {
    if (!autoplay) return;
    const timer = window.setTimeout(
      () => setActive((i) => (i + 1) % reasons.length),
      CYCLE_MS,
    );
    return () => window.clearTimeout(timer);
  }, [autoplay, active, reasons.length]);

  const current = reasons[active] ?? reasons[0];
  if (!current) return null;
  const CurrentIcon = iconFor(current.title);
  const total = String(reasons.length).padStart(2, "0");

  return (
    <section
      id="why-choose"
      aria-labelledby="why-choose-title"
      className={styles.section}
    >
      <ContainerWrapper>
        <div
          ref={rootRef}
          data-phase={phase}
          className={styles.layout}
          style={{ "--cycle": `${CYCLE_MS}ms` } as CSSProperties}
        >
          <div className={styles.visualCol}>
            <header className={styles.head}>
              <p className={`${styles.eyebrow} type-eyebrow`}>
                <span aria-hidden className={styles.eyebrowLine} />
                Why this university
              </p>
              <h2
                id="why-choose-title"
                className={`${styles.title} type-section-title`}
              >
                Why Choose <span className={styles.accent}>{name}</span>
              </h2>
              <p className={`${styles.lede} type-section-copy`}>
                Explore the learning environment and support available to
                international students.
              </p>
            </header>

            <figure className={styles.photo} onPointerMove={trackSpot}>
              <UniversityImage
                src={image}
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <span aria-hidden className={styles.photoShade} />
              <span className={styles.photoChip}>
                <LuMapPin aria-hidden />
                MBBS in {country}
              </span>
              <figcaption className={styles.caption} aria-hidden>
                <span key={`i${active}`} className={styles.captionIcon}>
                  <CurrentIcon />
                </span>
                <span key={`t${active}`} className={styles.captionText}>
                  <small>
                    Reason {String(active + 1).padStart(2, "0")} / {total}
                  </small>
                  <b>{current.title}</b>
                </span>
              </figcaption>
            </figure>
          </div>

          <div className={styles.listCol}>
            <ol
              className={styles.list}
              onPointerEnter={() => setPaused(true)}
              onPointerLeave={() => setPaused(false)}
            >
              {reasons.map((reason, index) => {
                const Icon = iconFor(reason.title);
                const isActive = index === active;
                return (
                  <li
                    key={reason.title}
                    className={styles.card}
                    data-active={isActive || undefined}
                    data-autoplay={(isActive && autoplay) || undefined}
                    style={{ "--i": index } as CSSProperties}
                    onPointerEnter={() => setActive(index)}
                    onPointerMove={trackSpot}
                  >
                    <span aria-hidden className={styles.node}>
                      <Icon />
                    </span>
                    <div className={styles.cardBody}>
                      <span aria-hidden className={styles.no}>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className={styles.cardTitle}>{reason.title}</h3>
                      <p className={styles.cardText}>{reason.text}</p>
                    </div>
                    <span aria-hidden className={styles.timer} />
                  </li>
                );
              })}
            </ol>

            <div className={styles.footer}>
              <p>Want to know if {name} fits your NEET score and budget?</p>
              <ModalTrigger variant="custom" className={styles.cta}>
                <span className={styles.ctaLabel}>Talk to a Counsellor</span>
                <span aria-hidden className={styles.ctaIcon}>
                  <LuArrowUpRight />
                </span>
              </ModalTrigger>
            </div>
          </div>
        </div>
      </ContainerWrapper>
    </section>
  );
}
