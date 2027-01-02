"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import ContainerWrapper from "../ContainerWrapper";
import { ourserviceshomedata, ourServicesCornerImages } from "@/constants/home";

type ServiceData = {
  title: string;
  description: string;
  path: string;
};

type CornerImageData = {
  src: string | StaticImageData;
  alt: string;
};

function PlaneGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden focusable="false">
      <path
        d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"
        fill="currentColor"
        transform="rotate(90 12 12)"
      />
    </svg>
  );
}

/**
 * Our services: one platform, three paths. Each path is a tall panel; the one
 * you point at, focus or tap opens wider and the route's plane moves to it.
 * Every panel always shows its full description.
 */
export default function OurServices() {
  const [active, setActive] = useState(0);
  const serviceItems = ourserviceshomedata as ServiceData[];
  const cornerImages = ourServicesCornerImages as CornerImageData[];

  const cards = serviceItems
    .map((service, idx) => ({ service, image: cornerImages[idx] }))
    .filter((item): item is { service: ServiceData; image: CornerImageData } =>
      Boolean(item.image),
    );

  return (
    <section className="fx-section fx-paths fx-on-dark" aria-labelledby="home-services-title">
      <ContainerWrapper>
        <header className="fx-paths-head">
          <div>
            <p className="fx-eyebrow fx-eyebrow--light" data-reveal="rise">
              OUR SERVICES
            </p>
            <h2 id="home-services-title" className="fx-title fx-title--light mt-4" data-reveal="head">
              <span className="block">One Platform. Every Path to Global Education.</span>
            </h2>
          </div>
          <p className="fx-lede fx-lede--light" data-reveal="rise" style={{ ["--d" as string]: 140 }}>
            <a href="/study-abroad">Study Abroad</a>, MBBS, Immersion or Test Prep: Taksheela
            Institute of Education is among India&apos;s most trusted overseas education
            consultants in India, your single partner for international education from India.
          </p>
        </header>

        <div className="fx-paths-row" data-reveal="stagger" data-scroll>
          {cards.map(({ service, image }, i) => (
            <article
              key={service.path}
              className="fx-path"
              data-open={i === active || undefined}
              style={{ ["--i" as string]: i }}
              onMouseEnter={() => setActive(i)}
              onFocusCapture={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              <span className="fx-path-stop" aria-hidden>
                <i />
                <PlaneGlyph />
              </span>
              <div className="fx-path-media">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1023px) 100vw, (max-width: 1279px) 50vw, 640px"
                  className="fx-path-img object-cover"
                />
              </div>
              <span className="fx-path-num" aria-hidden>
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="fx-path-body">
                <h3 className="fx-path-title">{service.title}</h3>
                <p className="fx-path-text">{service.description}</p>
                <Link href={service.path} className="fx-btn fx-btn--white fx-path-cta" data-magnetic="0.2">
                  View Details <span className="fx-arrow" aria-hidden>›</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </ContainerWrapper>
    </section>
  );
}
