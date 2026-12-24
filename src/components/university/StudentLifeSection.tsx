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
  LuBedDouble,
  LuBookOpen,
  LuCheck,
  LuLifeBuoy,
  LuUsers,
} from "react-icons/lu";
import ContainerWrapper from "@/components/ContainerWrapper";
import UniversityImage from "./UniversityImage";
import styles from "./StudentLifeSection.module.css";

const studentLife: {
  title: string;
  short: string;
  icon: IconType;
  tone: string;
  pin: { x: string; y: string };
  points: string[];
}[] = [
  {
    title: "Accommodation and Campus Life",
    short: "Hostel & campus",
    icon: LuBedDouble,
    tone: "teal",
    pin: { x: "24%", y: "64%" },
    points: [
      "Explore housing options",
      "Discover campus facilities",
      "Connect with fellow students",
    ],
  },
  {
    title: "Academic & Study Resources",
    short: "Library & labs",
    icon: LuBookOpen,
    tone: "blue",
    pin: { x: "50%", y: "38%" },
    points: [
      "Explore libraries and study spaces",
      "Learn about practical training",
      "Discover academic support",
    ],
  },
  {
    title: "Community & Activities",
    short: "Community",
    icon: LuUsers,
    tone: "amber",
    pin: { x: "74%", y: "66%" },
    points: [
      "Meet international students",
      "Explore student activities",
      "Experience local culture",
    ],
  },
  {
    title: "Student Support",
    short: "Support desk",
    icon: LuLifeBuoy,
    tone: "violet",
    pin: { x: "82%", y: "28%" },
    points: [
      "Get help with your arrival",
      "Discuss your study plans",
      "Explore available support",
    ],
  },
];

export default function StudentLifeSection({
  name,
  image,
}: {
  name: string;
  image: string;
}) {
  const [active, setActive] = useState<number | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"idle" | "wait" | "play">("idle");

  useEffect(() => {
    const node = rootRef.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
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

  const spot = (e: PointerEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - box.top}px`);
  };

  return (
    <section
      id="student-life"
      aria-labelledby="student-life-heading"
      className={styles.section}
    >
      <ContainerWrapper>
        <div ref={rootRef} data-phase={phase} className={styles.wrap}>
          <header className={styles.head}>
            <p className={`${styles.eyebrow} type-eyebrow`}>
              <span aria-hidden className={styles.eyebrowLine} />
              Life on campus
            </p>
            <h2 id="student-life-heading" className="mt-3 type-section-title">
              Student Life at <span className={styles.accent}>{name}</span>
            </h2>
            <p className={`${styles.lede} type-section-copy`}>
              Discover the campus experience, study resources and community
              available to international students.
            </p>
          </header>

          <div className={styles.layout}>
            <ol className={styles.grid} onPointerLeave={() => setActive(null)}>
              {studentLife.map((item, index) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.title}
                    className={`${styles.card} ${styles[item.tone]}`}
                    data-active={active === index || undefined}
                    style={{ "--i": index } as CSSProperties}
                    onPointerEnter={() => setActive(index)}
                    onPointerMove={spot}
                  >
                    <div className={styles.cardTop}>
                      <span aria-hidden className={styles.icon}>
                        <Icon />
                      </span>
                      <span aria-hidden className={styles.num}>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3>{item.title}</h3>
                    <ul className={styles.points}>
                      {item.points.map((point, j) => (
                        <li key={point} style={{ "--j": j } as CSSProperties}>
                          <span aria-hidden className={styles.tick}>
                            <LuCheck />
                          </span>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ol>

            <figure className={styles.map} aria-hidden>
              <UniversityImage
                src={image}
                sizes="(min-width: 1024px) 460px, 100vw"
              />
              <span className={styles.mapShade} />
              {studentLife.map((item, index) => (
                <span
                  key={item.title}
                  className={`${styles.pin} ${styles[item.tone]}`}
                  data-active={active === index || undefined}
                  style={
                    {
                      left: item.pin.x,
                      top: item.pin.y,
                      "--i": index,
                    } as CSSProperties
                  }
                  onPointerEnter={() => setActive(index)}
                  onPointerLeave={() => setActive(null)}
                >
                  <b>{index + 1}</b>
                  <span className={styles.pinLabel}>{item.short}</span>
                </span>
              ))}
              <figcaption className={styles.caption}>
                <span>Your campus</span>
                <strong>{name}</strong>
              </figcaption>
            </figure>
          </div>
        </div>
      </ContainerWrapper>
    </section>
  );
}
