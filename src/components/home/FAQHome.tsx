"use client";

import { useId, useState } from "react";
import ContainerWrapper from "../ContainerWrapper";
import { faqHome } from "@/constants/home";

type FaqItem = (typeof faqHome.items)[number];

function FaqRow({ item, open, onToggle }: { item: FaqItem; open: boolean; onToggle: () => void }) {
  const id = useId();
  return (
    <li className="fx-faq-item" data-open={open || undefined}>
      <h3>
        <button
          type="button"
          className="fx-faq-q"
          aria-expanded={open}
          aria-controls={`${id}-a`}
          id={`${id}-q`}
          onClick={onToggle}
        >
          <span>{item.question}</span>
          <i className="fx-faq-icon" aria-hidden />
        </button>
      </h3>
      <div className="fx-faq-a" id={`${id}-a`} role="region" aria-labelledby={`${id}-q`}>
        <div>
          <p>{item.answer}</p>
        </div>
      </div>
    </li>
  );
}

/**
 * Arrival. Questions and answers, then the runway: the flight route that runs
 * down the page touches down beside the last call to action.
 */
export default function FAQHome() {
  const [open, setOpen] = useState(0);
  return (
    <section className="fx-section fx-faq" aria-labelledby="home-faq-title">
      <ContainerWrapper>
        <div className="fx-faq-grid">
          <header className="fx-faq-head">
            <p className="fx-eyebrow" data-reveal="rise">
              {faqHome.eyebrow}
            </p>
            <h2 id="home-faq-title" className="fx-title mt-4" data-reveal="head">
              <span className="block">{faqHome.title}</span>
            </h2>
            <p className="fx-lede mt-5" data-reveal="rise" style={{ ["--d" as string]: 120 }}>
              {faqHome.description}
            </p>
          </header>
          <ol className="fx-faq-list" data-reveal="stagger">
            {faqHome.items.map((item, i) => (
              <FaqRow
                key={item.id}
                item={item}
                open={open === i}
                onToggle={() => setOpen((current) => (current === i ? -1 : i))}
              />
            ))}
          </ol>
        </div>

        <div className="fx-runway" data-reveal="fade">
          <div className="fx-runway-land" data-route-land>
            <a
              href={faqHome.cta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="fx-btn fx-btn--white"
              data-magnetic
            >
              {faqHome.cta.label}
              <span className="fx-arrow" aria-hidden>
                →
              </span>
            </a>
          </div>
          <span className="fx-runway-strip" data-route-runway aria-hidden>
            <i />
          </span>
        </div>
      </ContainerWrapper>
    </section>
  );
}
