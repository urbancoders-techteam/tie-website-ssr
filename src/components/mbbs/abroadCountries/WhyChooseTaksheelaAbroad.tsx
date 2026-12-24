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
  LuBadgeCheck,
  LuCheck,
  LuFileCheck,
  LuGlobe,
  LuGraduationCap,
  LuHeadset,
  LuHeartHandshake,
  LuPlane,
  LuScale,
  LuSearchCheck,
  LuShieldCheck,
  LuWallet,
} from "react-icons/lu";
import ContainerWrapper from "@/components/ContainerWrapper";
import ModalTrigger from "@/components/ModalTrigger";
import type { AbroadFullPageCopy } from "@/constants/abroad/abroadFullPageRegistry";
import styles from "./WhyChooseTaksheelaAbroad.module.css";

const tones = ["teal", "blue", "amber", "violet", "coral", "green"] as const;

// First match wins; tested against the title.
const icons: [RegExp, IconType][] = [
  [/commission|bias|unbiased/i, LuScale],
  [/fee|remit|payment|loan/i, LuWallet],
  [/visa|travel|flight/i, LuPlane],
  [/fmge|next|exam|prep/i, LuGraduationCap],
  [/document|paperwork|admission|compliance/i, LuFileCheck],
  [/data|shortlist|transparent|verif|nmc/i, LuSearchCheck],
  [/ground|representative|local|city/i, LuGlobe],
  [/arrival|care|welfare|support/i, LuHeartHandshake],
  [/counsel|specialist|advisor|expert/i, LuHeadset],
];

const iconFor = (title: string) =>
  icons.find(([rule]) => rule.test(title))?.[1] ?? LuBadgeCheck;

const pad = (n: number) => String(n).padStart(2, "0");

export default function WhyChooseTaksheelaAbroad({
  content,
  sectionSlug,
}: {
  content: AbroadFullPageCopy["whyTaksheela"];
  sectionSlug?: string;
}) {
  const items = content.items;
  const [active, setActive] = useState<number | null>(null);
  const [phase, setPhase] = useState<"idle" | "wait" | "play">("idle");
  const rootRef = useRef<HTMLDivElement>(null);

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

  const trackSpot = (e: PointerEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - box.top}px`);
  };

  return (
    <section
      id={sectionSlug ? `why-taksheela-${sectionSlug}` : "why-taksheela-abroad"}
      aria-labelledby="why-taksheela-heading"
      className={styles.section}
    >
      <ContainerWrapper>
        <div ref={rootRef} data-phase={phase} className={styles.layout}>
          {/* Promise panel */}
          <div className={styles.panel}>
            <div className={styles.panelInner}>
              <p className={`${styles.eyebrow} type-eyebrow`}>
                <span aria-hidden className={styles.eyebrowLine} />
                {content.eyebrow}
              </p>
              <h2
                id="why-taksheela-heading"
                className="type-section-title mt-3 text-balance"
              >
                {content.titlePrimary}{" "}
                <span className={styles.accent}>{content.titleAccent}</span>
              </h2>
              <p className={styles.lede}>{content.subtitle}</p>

              <div className={styles.seal} aria-hidden>
                <svg viewBox="0 0 120 120" className={styles.sealRing}>
                  <defs>
                    <path
                      id="why-taksheela-ring"
                      d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0"
                    />
                  </defs>
                  <text>
                    <textPath
                      href="#why-taksheela-ring"
                      textLength="286"
                      lengthAdjust="spacing"
                    >
                      ONE TEAM · EVERY STEP · TAKSHEELA ·
                    </textPath>
                  </text>
                </svg>
                <span className={styles.sealCore}>
                  <LuShieldCheck />
                </span>
              </div>

              <ol className={styles.index} aria-label="Our commitments">
                {items.map((item, index) => (
                  <li
                    key={item.title}
                    style={{ "--i": index } as CSSProperties}
                    data-on={active === index || undefined}
                  >
                    <span aria-hidden className={styles.tick}>
                      <LuCheck />
                    </span>
                    {item.title}
                  </li>
                ))}
              </ol>

              <ModalTrigger
                variant="custom"
                aria-label="Talk to Our Counsellors"
                className={styles.cta}
              >
                <span>Talk to Our Counsellors</span>
                <span aria-hidden className={styles.ctaIcon}>
                  <LuArrowUpRight />
                </span>
              </ModalTrigger>
            </div>
          </div>

          {/* Commitment cards */}
          <ul className={styles.grid} onPointerLeave={() => setActive(null)}>
            {items.map((item, index) => {
              const Icon = iconFor(item.title);
              return (
                <li
                  key={item.title}
                  className={`${styles.card} ${styles[tones[index % tones.length]]}`}
                  style={{ "--i": index } as CSSProperties}
                  data-active={active === index || undefined}
                  onPointerEnter={() => setActive(index)}
                  onPointerMove={trackSpot}
                >
                  <div className={styles.cardTop}>
                    <span aria-hidden className={styles.icon}>
                      <Icon />
                    </span>
                    <span aria-hidden className={styles.num}>
                      {pad(index + 1)}
                    </span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </ContainerWrapper>
    </section>
  );
}
