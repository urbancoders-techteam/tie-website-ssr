"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import {
  FaChalkboardTeacher,
  FaClipboardList,
  FaLaptopHouse,
  FaRegFileAlt,
} from "react-icons/fa";
import ContainerWrapper from "../ContainerWrapper";
import ModalTrigger from "../ModalTrigger";
import { testPrepSectionHome } from "@/constants/home";
import CountUpText from "./motion/CountUpText";
import { burstFrom } from "./motion/burst";

type TestPrepTest = {
  id: string;
  name: string;
  target: string;
  statEyebrow: string;
  statValue: string;
};

type TestPrepFeature = {
  id: string;
  title: string;
  description: string;
  icon: string;
};

const FEATURE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  plans: FaClipboardList,
  trainers: FaChalkboardTeacher,
  mocks: FaRegFileAlt,
  modes: FaLaptopHouse,
};

/** The climb drawn on the result card each time a test is chosen. */
const CLIMB = "M4 92 C 40 90, 52 74, 80 70 S 122 58, 146 40 S 188 18, 236 8";

/**
 * Test prep as a level select: pick your exam and the result card replays a
 * climb to the average improvement, with a small reward burst at the top.
 * The test list is a real tab list (arrow keys move between tests).
 */
export default function TestPrepSectionHome() {
  const data = testPrepSectionHome;
  const tests = data.tests as TestPrepTest[];
  const [activeId, setActiveId] = useState(tests[0]?.id ?? "ielts");
  const activeIndex = Math.max(0, tests.findIndex((t) => t.id === activeId));
  const activeTest = tests[activeIndex];
  const uid = useId();
  const statRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const firstRender = useRef(true);

  // Choosing an exam "levels up" the result card.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const card = statRef.current;
    if (!card) return;
    card.removeAttribute("data-levelup");
    void card.offsetWidth;
    card.setAttribute("data-levelup", "");
  }, [activeId]);

  const onTabKey = (event: React.KeyboardEvent, index: number) => {
    const last = tests.length - 1;
    let next = -1;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = index === last ? 0 : index + 1;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = index === 0 ? last : index - 1;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = last;
    if (next < 0) return;
    event.preventDefault();
    setActiveId(tests[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <section className="fx-section fx-prep" aria-labelledby="home-prep-title" data-scroll>
      <ContainerWrapper>
        <div className="fx-prep-grid">
          <div className="fx-prep-main">
            <p className="fx-eyebrow" data-reveal="rise">
              {data.eyebrow}
            </p>
            <h2 id="home-prep-title" className="fx-title mt-4" data-reveal="head">
              <span className="block">{data.title}</span>
            </h2>
            <p className="fx-lede mt-5" data-reveal="rise" style={{ ["--d" as string]: 120 }}>
              {data.description}
            </p>

            <div
              className="fx-prep-levels"
              role="tablist"
              aria-label="Select test type"
              data-reveal="stagger"
            >
              {tests.map((t, i) => {
                const selected = t.id === activeId;
                return (
                  <button
                    key={t.id}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    id={`${uid}-tab-${t.id}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={`${uid}-panel`}
                    tabIndex={selected ? 0 : -1}
                    className="fx-prep-level"
                    style={{ ["--i" as string]: i }}
                    onClick={() => setActiveId(t.id)}
                    onKeyDown={(event) => onTabKey(event, i)}
                  >
                    <span className="fx-prep-level-name">{t.name}</span>
                    <span className="fx-prep-level-target">{t.target}</span>
                    <span className="fx-prep-level-bar" aria-hidden>
                      <i />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className="fx-prep-result"
            role="tabpanel"
            id={`${uid}-panel`}
            aria-labelledby={`${uid}-tab-${activeTest.id}`}
          >
            <div className="fx-prep-photo" data-reveal="wipe">
              <div>
                <Image
                  src={data.heroImage}
                  alt="Students preparing for English and aptitude tests with laptops in a modern classroom"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div
              ref={statRef}
              className="fx-prep-card"
              aria-live="polite"
              onAnimationStart={(event) => {
                if (event.animationName === "fx-levelup")
                  burstFrom(statRef.current?.querySelector(".fx-prep-peak") ?? null, {
                    count: 12,
                    spread: 70,
                  });
              }}
            >
              <svg className="fx-prep-climb" viewBox="0 0 240 100" aria-hidden focusable="false">
                <path className="fx-prep-climb-base" d={CLIMB} />
                <path key={activeId} className="fx-prep-climb-line" d={CLIMB} pathLength={1} />
                <circle className="fx-prep-peak" cx="236" cy="8" r="5" />
              </svg>
              <p className="fx-prep-card-eyebrow">{activeTest.statEyebrow}</p>
              <p className="fx-prep-card-value">
                <CountUpText value={activeTest.statValue} durationMs={800} />
              </p>
              <p className="fx-prep-card-note">After Taksheela coaching</p>
              <p className="fx-prep-card-target" aria-hidden>
                {activeTest.name} · {activeTest.target}
              </p>
            </div>
          </div>
        </div>

        <ul className="fx-prep-features" data-reveal="stagger">
          {(data.features as TestPrepFeature[]).map((f, i) => {
            const Icon = FEATURE_ICONS[f.icon] ?? FaClipboardList;
            return (
              <li key={f.id} className="fx-prep-feature" style={{ ["--i" as string]: i }}>
                <span className="fx-prep-feature-icon" aria-hidden>
                  <Icon />
                </span>
                <p className="fx-prep-feature-title">{f.title}</p>
                <p className="fx-prep-feature-text">{f.description}</p>
              </li>
            );
          })}
        </ul>

        <div className="fx-prep-cta" data-reveal="rise">
          <ModalTrigger variant="custom" data-magnetic className="fx-btn fx-btn--teal">
            Book a Free Counsellor{" "}
            <span className="fx-arrow" style={{ fontSize: "1.5rem", lineHeight: 1 }} aria-hidden>
              ›
            </span>
          </ModalTrigger>
        </div>
      </ContainerWrapper>
    </section>
  );
}
