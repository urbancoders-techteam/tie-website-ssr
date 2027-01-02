"use client";

import { useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import ContainerWrapper from "../ContainerWrapper";
import ModalTrigger from "@/components/ModalTrigger";
import EventActions from "./EventActions";
import { studyInIndiaHome } from "@/constants/home";

type Program = (typeof studyInIndiaHome.programs)[number] & {
  ctaLabel?: string;
  ctaHref?: string;
};

const programs = studyInIndiaHome.programs as Program[];
const COUNT = programs.length;
const STEP = 360 / COUNT;

/**
 * Study in India: the eight SAARC countries sit on a slowly turning ring.
 * Choosing a country (chips, arrows, swipe or arrow keys) turns the ring to
 * bring it to the front and opens its programme beside it. Every programme's
 * details stay in the page; only the chosen one is shown.
 */
export default function StudyInIndiaHome() {
  const { eyebrow, titleBefore, titleHighlight, titleAfter, description } = studyInIndiaHome;
  // `turn` keeps counting past the ends so the ring always takes the short way.
  const [turn, setTurn] = useState(0);
  const active = ((turn % COUNT) + COUNT) % COUNT;
  const swipe = useRef<{ x: number; y: number } | null>(null);

  const goTo = (index: number) => {
    let delta = index - active;
    if (delta > COUNT / 2) delta -= COUNT;
    if (delta < -COUNT / 2) delta += COUNT;
    setTurn((t) => t + delta);
  };

  const onPointerDown = (event: ReactPointerEvent) => {
    swipe.current = { x: event.clientX, y: event.clientY };
  };
  const onPointerUp = (event: ReactPointerEvent) => {
    const start = swipe.current;
    swipe.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(event.clientY - start.y))
      setTurn((t) => t + (dx < 0 ? 1 : -1));
  };

  return (
    <section className="fx-section fx-india" aria-labelledby="home-india-title" data-scroll>
      <ContainerWrapper>
        <header className="fx-india-head">
          <div>
            <p className="fx-eyebrow" data-reveal="rise">
              {eyebrow}
            </p>
            <h2 id="home-india-title" className="fx-title mt-4" data-reveal="head">
              <span className="block">
                {titleBefore}
                <em>{titleHighlight}</em>
                {titleAfter}
              </span>
            </h2>
          </div>
          <p className="fx-lede" data-reveal="rise" style={{ ["--d" as string]: 140 }}>
            {description}
          </p>
        </header>

        <div className="fx-india-stage">
          <div className="fx-india-orbit-col" data-reveal="zoom">
            <div
              className="fx-india-orbit"
              onPointerDown={onPointerDown}
              onPointerUp={onPointerUp}
              onPointerCancel={() => (swipe.current = null)}
              aria-hidden
            >
              <div className="fx-india-ring" style={{ ["--a" as string]: turn * STEP }}>
                {programs.map((program, i) => {
                  let d = Math.abs(i - active);
                  d = Math.min(d, COUNT - d);
                  return (
                    <div
                      key={program.id}
                      className="fx-india-card"
                      data-d={d}
                      style={{ ["--i" as string]: i }}
                      onClick={() => goTo(i)}
                    >
                      <Image
                        src={program.image}
                        alt=""
                        fill
                        sizes="240px"
                        className="object-cover"
                        draggable={false}
                      />
                      <span className="fx-india-card-code">{program.countryCode}</span>
                      <span className="fx-india-card-name">{program.countryName}</span>
                    </div>
                  );
                })}
              </div>
              <span className="fx-india-floor" />
            </div>

            <div className="fx-india-controls">
              <button type="button" className="fx-round" aria-label="Previous country" onClick={() => setTurn((t) => t - 1)}>
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden focusable="false">
                  <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <div className="fx-india-chips" role="group" aria-label="Choose a country">
                {programs.map((program, i) => (
                  <button
                    key={program.id}
                    type="button"
                    className="fx-india-chip"
                    aria-pressed={i === active}
                    aria-label={program.countryName}
                    title={program.countryName}
                    onClick={() => goTo(i)}
                    onKeyDown={(event) => {
                      if (event.key === "ArrowRight") setTurn((t) => t + 1);
                      if (event.key === "ArrowLeft") setTurn((t) => t - 1);
                    }}
                  >
                    {program.countryCode}
                  </button>
                ))}
              </div>
              <button type="button" className="fx-round" aria-label="Next country" onClick={() => setTurn((t) => t + 1)}>
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden focusable="false">
                  <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>

          <div className="fx-india-details" aria-live="polite">
            {programs.map((program, i) => {
              const isActive = i === active;
              return (
                <article
                  key={program.id}
                  className="fx-india-detail"
                  data-active={isActive || undefined}
                  aria-hidden={!isActive || undefined}
                  inert={!isActive || undefined}
                >
                  <div className="fx-india-detail-top">
                    <span className="fx-india-code" aria-hidden>
                      {program.duration}
                    </span>
                    <span className="fx-india-count" aria-hidden>
                      {String(i + 1).padStart(2, "0")} / {String(COUNT).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="fx-india-name">
                    <span className="sr-only">{program.countryCode} </span>
                    {program.countryName}
                  </h3>
                  <p className="fx-india-text">{program.description}</p>
                  <ul className="fx-india-tags">
                    {program.tags.map((tag) => (
                      <li key={`${program.id}-${tag}`}>{tag}</li>
                    ))}
                  </ul>
                  <div className="fx-india-cta">
                    {program.ctaHref ? (
                      <Link href={program.ctaHref} className="fx-btn fx-btn--teal" data-magnetic>
                        {program.ctaLabel ?? "Enquiry Now →"}
                      </Link>
                    ) : (
                      <ModalTrigger variant="custom" className="fx-btn fx-btn--teal" data-magnetic>
                        {program.ctaLabel ?? "Enquiry Now →"}
                      </ModalTrigger>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="fx-india-actions" data-reveal="rise">
          <EventActions showBrochure />
        </div>
      </ContainerWrapper>
    </section>
  );
}
