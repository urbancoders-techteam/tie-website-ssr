"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ContainerWrapper from "../ContainerWrapper";
import {
  trustTaksheelaFeatures,
  trustTaksheelaHero,
  trustTaksheelaIntro,
} from "@/constants/home";
import {
  FaCalculator,
  FaFileAlt,
  FaHeart,
  FaPlane,
  FaTrophy,
  FaUsers,
} from "react-icons/fa";
import CountUpText from "./motion/CountUpText";

type IconKey = (typeof trustTaksheelaFeatures)[number]["icon"];

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  trophy: FaTrophy,
  calculator: FaCalculator,
  people: FaUsers,
  document: FaFileAlt,
  heart: FaHeart,
  airplane: FaPlane,
};

function FeatureIcon({ name, className }: { name: IconKey; className?: string }) {
  const Icon = ICONS[name];
  return Icon ? <Icon className={className} aria-hidden /> : null;
}

/**
 * Why Taksheela, told as a sticky story: the photo panel holds still while
 * the six reasons scroll past; the reason in the middle of the screen lights
 * up and the panel's number, icon and frame follow it. On small screens it is
 * a simple list.
 */
export default function TrustTaksheela() {
  const [active, setActive] = useState(0);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const total = trustTaksheelaFeatures.length;

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = itemRefs.current.indexOf(entry.target as HTMLLIElement);
          if (index >= 0) setActive(index);
        }
      },
      { rootMargin: "-46% 0px -46% 0px" },
    );
    itemRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const current = trustTaksheelaFeatures[active];

  return (
    <section className="fx-section fx-trust" aria-labelledby="home-trust-title">
      <ContainerWrapper className="fx-trust-grid">
        <div className="fx-trust-visual">
          <div className="fx-trust-panel" data-step={active} style={{ ["--step" as string]: active }}>
            <div className="fx-trust-photo" data-reveal="wipe">
              <div>
                <Image
                  src={trustTaksheelaHero.image}
                  alt="Student working on study abroad planning with Taksheela"
                  fill
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="fx-trust-badge">
              <p className="fx-trust-badge-value">
                <CountUpText value={trustTaksheelaHero.badgeValue} durationMs={1200} />
              </p>
              <p className="fx-trust-badge-label">{trustTaksheelaHero.badgeLabel}</p>
            </div>
            <div className="fx-trust-now" aria-hidden>
              <span className="fx-trust-now-icon" key={current.id}>
                <FeatureIcon name={current.icon} />
              </span>
              <span className="fx-trust-now-num">
                <b>{String(active + 1).padStart(2, "0")}</b> / {String(total).padStart(2, "0")}
              </span>
              <span className="fx-trust-now-bar">
                <i style={{ transform: `scaleX(${(active + 1) / total})` }} />
              </span>
            </div>
          </div>
        </div>

        <div className="fx-trust-story">
          <header>
            <p className="fx-eyebrow" data-reveal="rise">
              {trustTaksheelaIntro.eyebrow}
            </p>
            <h2 id="home-trust-title" className="fx-title mt-4" data-reveal="head">
              <span className="block">{trustTaksheelaIntro.title}</span>
            </h2>
            <p className="fx-lede mt-5" data-reveal="rise" style={{ ["--d" as string]: 120 }}>
              {trustTaksheelaIntro.description}
            </p>
          </header>

          <ol className="fx-trust-list">
            {trustTaksheelaFeatures.map((item, i) => (
              <li
                key={item.id}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                className="fx-trust-item"
                data-active={i === active || undefined}
              >
                <span className="fx-trust-item-icon">
                  <FeatureIcon name={item.icon} />
                </span>
                <div className="min-w-0">
                  <span className="fx-trust-item-num" aria-hidden>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="fx-trust-item-title">{item.heading}</h3>
                  <p className="fx-trust-item-text">{item.subheading}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="fx-trust-cta" data-reveal="rise">
            {trustTaksheelaIntro.ctaHref.startsWith("http") ? (
              <a
                href={trustTaksheelaIntro.ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                data-magnetic
                className="fx-btn fx-btn--teal"
              >
                {trustTaksheelaIntro.ctaLabel}
              </a>
            ) : (
              <Link href={trustTaksheelaIntro.ctaHref} data-magnetic className="fx-btn fx-btn--teal">
                {trustTaksheelaIntro.ctaLabel}
              </Link>
            )}
          </div>
        </div>
      </ContainerWrapper>
    </section>
  );
}
