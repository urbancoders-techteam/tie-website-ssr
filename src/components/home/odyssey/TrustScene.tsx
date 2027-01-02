"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaCalculator, FaFileAlt, FaHeart, FaPlane, FaTrophy, FaUsers } from "react-icons/fa";
import ContainerWrapper from "@/components/ContainerWrapper";
import { trustTaksheelaFeatures, trustTaksheelaHero, trustTaksheelaIntro } from "@/constants/home";
import SceneHeader from "./SceneHeader";
import Odometer from "./Odometer";
import { gsap, ScrollTrigger, useScene, headReveal, enterAt } from "./motion";
import { ORDER } from "./chapters";

const ICONS = {
  trophy: FaTrophy,
  calculator: FaCalculator,
  people: FaUsers,
  document: FaFileAlt,
  heart: FaHeart,
  airplane: FaPlane,
} as const;

const CTA =
  "ody-cta inline-flex min-h-14 items-center justify-center rounded-full bg-primary-button px-8 py-3.5 text-base font-bold text-white shadow-[0_12px_28px_-12px_rgba(0,153,158,0.9)] transition hover:-translate-y-0.5 hover:bg-primary-button-hover sm:text-lg";

/**
 * The Taksheela difference: the photo stays beside the copy (sticky, never pinned)
 * while each reason unlocks as it reaches reading height.
 */
export default function TrustScene() {
  const rootRef = useRef<HTMLElement>(null);
  const badgeNum = Number.parseInt(trustTaksheelaHero.badgeValue, 10);
  const badgeSuffix = trustTaksheelaHero.badgeValue.replace(/^\d+/, "");
  const total = trustTaksheelaFeatures.length;

  useScene(rootRef, ORDER["home-why-taksheela"], ({ wide, root }) => {
    const q = gsap.utils.selector(root);
    const tiles = q<HTMLElement>("[data-tile]");
    let unlocked = 0;
    const unlock = (n: number) => {
      unlocked = n;
      tiles.forEach((t, i) => (t.dataset.unlocked = i < n ? "1" : ""));
    };
    unlock(0);

    headReveal(q("[data-copy]")[0], { scrollTrigger: enterAt(q("[data-copy]")[0]) });
    gsap
      .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: q("[data-lens]")[0], start: "top 92%", end: wide ? "top 25%" : "top 35%", scrub: 0.6 } })
      .fromTo(q("[data-lens]"), { clipPath: "circle(22% at 50% 50%)" }, { clipPath: "circle(75% at 50% 50%)" }, 0)
      .fromTo(q("[data-lens] img"), { scale: 1.35 }, { scale: 1 }, 0);
    gsap.from(q("[data-badge]"), {
      scale: 0,
      rotate: -20,
      duration: 0.7,
      ease: "back.out(2)",
      scrollTrigger: { trigger: q("[data-lens]")[0], start: "top 40%", toggleActions: "play none none reverse" },
    });
    gsap.from(q("[data-cta]"), {
      y: 24,
      opacity: 0,
      duration: 0.7,
      ease: "power3.out",
      scrollTrigger: { trigger: q("[data-cta]")[0], start: "top 92%", toggleActions: "play none none reverse" },
    });
    // The rail fills with the reading line, a node lights as the line reaches it.
    const spine = q<HTMLElement>("[data-spine]")[0];
    gsap.fromTo(
      q("[data-spine-fill]"),
      { scaleY: 0 },
      { scaleY: 1, transformOrigin: "50% 0%", ease: "none", scrollTrigger: { trigger: spine, start: "top 72%", end: "bottom 72%", scrub: 0.5 } },
    );
    tiles.forEach((tile, i) => {
      ScrollTrigger.create({
        trigger: tile,
        start: "top 72%",
        onEnter: () => unlock(Math.max(i + 1, unlocked)),
        onLeaveBack: () => unlock(i),
      });
    });
    return () => unlock(total);
  });

  return (
    <div id="home-why-taksheela" data-tone="light" className="ody-scene">
      <section ref={rootRef} data-sheet className="relative isolate overflow-x-clip bg-white py-20 lg:py-28">
        <div aria-hidden className="ody-grid absolute inset-0 -z-10 opacity-60" />
        <ContainerWrapper>
          <div className="flex flex-col items-stretch gap-12 lg:flex-row lg:items-start lg:gap-14 xl:gap-20">
            <div className="ody-trust-aside relative mx-auto w-full max-w-md shrink-0 lg:mx-0 lg:w-[42%] lg:max-w-none">
              <div data-lens className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] bg-[#e6f4ef] lg:aspect-auto lg:h-[min(calc(100svh-var(--ody-header,96px)-5rem),640px)]">
                <Image
                  src={trustTaksheelaHero.image}
                  alt="Student working on study abroad planning with Taksheela"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1023px) 100vw, 42vw"
                />
              </div>
              <div data-badge className="ody-badge-seal absolute -bottom-5 -right-3 sm:-right-5">
                <p className="text-4xl font-black leading-none sm:text-5xl">
                  <Odometer value={Number.isFinite(badgeNum) ? badgeNum : 10} suffix={badgeSuffix} />
                </p>
                <p className="mt-1.5 text-[0.7rem] font-bold uppercase tracking-[0.18em]">{trustTaksheelaHero.badgeLabel}</p>
              </div>
            </div>

            <div data-copy className="min-w-0 flex-1">
              <SceneHeader eyebrow={trustTaksheelaIntro.eyebrow} title={trustTaksheelaIntro.title} subtitle={trustTaksheelaIntro.description} align="left" />

              {/* Proof spine: the rail fills as you read, each reason lights up on it. */}
              <div data-spine className="ody-spine mt-10">
                <span aria-hidden className="ody-spine-rail">
                  <span data-spine-fill className="ody-spine-fill" />
                </span>
                <ul>
                  {trustTaksheelaFeatures.map((item) => {
                    const Icon = ICONS[item.icon as keyof typeof ICONS] ?? FaTrophy;
                    return (
                      <li key={item.id} data-tile data-unlocked="1" className="ody-proof">
                        <span aria-hidden className="ody-proof-node">
                          <Icon className="h-[1.1rem] w-[1.1rem]" />
                        </span>
                        <span className="min-w-0">
                          <span className="ody-proof-title">{item.heading}</span>
                          <span className="ody-proof-text">{item.subheading}</span>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div data-cta className="mt-10 flex justify-center lg:justify-start">
                {trustTaksheelaIntro.ctaHref.startsWith("http") ? (
                  <a href={trustTaksheelaIntro.ctaHref} target="_blank" rel="noopener noreferrer" className={CTA}>
                    {trustTaksheelaIntro.ctaLabel}
                  </a>
                ) : (
                  <Link href={trustTaksheelaIntro.ctaHref} className={CTA}>
                    {trustTaksheelaIntro.ctaLabel}
                  </Link>
                )}
              </div>
            </div>
          </div>
        </ContainerWrapper>
      </section>
    </div>
  );
}
