"use client";

import Image from "next/image";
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
  LuClipboardCheck,
  LuHospital,
  LuLanguages,
  LuMicroscope,
  LuMonitorSmartphone,
  LuPresentation,
  LuUsers,
} from "react-icons/lu";
import ContainerWrapper from "@/components/ContainerWrapper";
import ModalTrigger from "@/components/ModalTrigger";
import { useStickyChromeOffset } from "@/hooks/useStickyChromeOffset";
import type { AbroadFullPageCopy } from "@/constants/abroad/abroadFullPageRegistry";
import styles from "./CountryTeachingSection.module.css";

const tones = ["teal", "blue", "coral", "violet", "amber", "green"] as const;

// First match wins; tested against the title, then the description.
const icons: [RegExp, IconType][] = [
  [/lecture|theor|instruction|class/i, LuPresentation],
  [/lab|practical|practice|simulat|dissect|microscop/i, LuMicroscope],
  [/hospital|clinical|rotation|bedside|patient/i, LuHospital],
  [/language|russian|georgian|kazakh|uzbek|kyrgyz|communication/i, LuLanguages],
  [/digital|e-learning|online|virtual|simulat/i, LuMonitorSmartphone],
  [/assess|exam|evaluat|osce|viva/i, LuClipboardCheck],
  [/group|seminar|peer|team|tutor|mentor/i, LuUsers],
];

function iconFor(title: string, description: string) {
  return (
    icons.find(([rule]) => rule.test(title))?.[1] ??
    icons.find(([rule]) => rule.test(description))?.[1] ??
    LuBookOpen
  );
}

/** "…from Year 3, rotations…" → "From Year 3" */
function yearChip(text: string) {
  const m = text.match(/\b(?:from|in|by)\s+year\s+(\d)/i);
  return m ? `From Year ${m[1]}` : null;
}

const pad = (n: number) => String(n).padStart(2, "0");

export default function CountryTeachingSection({
  content,
}: {
  content: AbroadFullPageCopy["teaching"];
}) {
  const items = content.items;
  const offset = useStickyChromeOffset();
  const [active, setActive] = useState(0);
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
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const trackSpot = (e: PointerEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - box.top}px`);
  };

  const current = items[active];
  const CurrentIcon = current
    ? iconFor(current.title, current.description)
    : LuBookOpen;

  return (
    <section
      id="teaching-methodology"
      aria-labelledby="teaching-methodology-heading"
      className={styles.section}
    >
      <ContainerWrapper>
        <div ref={rootRef} data-phase={phase} className={styles.wrap}>
          <header className={styles.head}>
            <div>
              <p className={`${styles.eyebrow} type-eyebrow`}>
                <span aria-hidden className={styles.eyebrowLine} />
                {content.eyebrow}
              </p>
              <h2
                id="teaching-methodology-heading"
                className="type-section-title mt-3 text-[#102941]"
              >
                {content.titlePrimary}{" "}
                <span className="text-primary-button">
                  {content.titleAccent}
                </span>
              </h2>
              {content.intro && (
                <p className={`${styles.lede} type-section-copy`}>
                  {content.intro}
                </p>
              )}
            </div>
            <ModalTrigger
              variant="custom"
              aria-label="Enquire about teaching methodology"
              className={styles.cta}
            >
              <span>Enquire Now</span>
              <span aria-hidden className={styles.ctaIcon}>
                <LuArrowUpRight />
              </span>
            </ModalTrigger>
          </header>

          <div className={styles.layout}>
            {/* Photo panel: mirrors the hovered learning mode */}
            <div
              className={styles.panel}
              style={{ "--top": `${offset + 72}px` } as CSSProperties}
            >
              <div className={styles.photo}>
                <Image
                  src="/images/whatismbbs.png"
                  alt="Medical student"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className={styles.img}
                />
              </div>
              <span aria-hidden className={styles.blend}>
                {items.length} ways you learn
              </span>
              {current && (
                <div
                  className={`${styles.caption} ${styles[tones[active % tones.length]]}`}
                  aria-hidden
                >
                  <span key={active} className={styles.captionIcon}>
                    <CurrentIcon />
                  </span>
                  <div key={`t-${active}`} className={styles.captionText}>
                    <small>
                      Mode {pad(active + 1)} / {pad(items.length)}
                    </small>
                    <strong>{current.title}</strong>
                  </div>
                  <div className={styles.dots}>
                    {items.map((item, i) => (
                      <span
                        key={item.title}
                        data-on={i === active || undefined}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            <ul className={styles.grid}>
              {items.map((item, index) => {
                const Icon = iconFor(item.title, item.description);
                const chip = yearChip(item.description);
                return (
                  <li
                    key={`${item.title}-${index}`}
                    className={`${styles.card} ${styles[tones[index % tones.length]]}`}
                    style={{ "--i": index } as CSSProperties}
                    data-active={index === active || undefined}
                    onPointerEnter={() => setActive(index)}
                    onFocus={() => setActive(index)}
                    onPointerMove={trackSpot}
                    tabIndex={0}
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
                    {chip && <span className={styles.chip}>{chip}</span>}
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
