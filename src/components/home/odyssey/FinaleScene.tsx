"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useScene } from "./motion";
import { ORDER } from "./chapters";

/**
 * Closing scene: the globe the journey began with returns as a horizon (drawn
 * by the stage behind this transparent scene), every route flies home, and the
 * FAQ sheet rises over it.
 */
export default function FinaleScene({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLElement>(null);

  useScene(rootRef, ORDER["home-faq"], ({ wide, root }) => {
    const q = gsap.utils.selector(root);
    gsap.fromTo(
      q("[data-sheet]"),
      { y: wide ? 160 : 80, scale: wide ? 0.9 : 0.96, rotateX: wide ? 10 : 0, opacity: 0.35 },
      {
        y: 0,
        scale: 1,
        rotateX: 0,
        opacity: 1,
        ease: "power2.out",
        scrollTrigger: { trigger: root, start: "top 92%", end: "top 15%", scrub: 0.7 },
      },
    );
    gsap.from(q("[data-faq-card]"), {
      y: 30,
      opacity: 0,
      stagger: 0.06,
      duration: 0.7,
      ease: "power3.out",
      scrollTrigger: { trigger: q("[data-sheet]")[0], start: "top 60%", toggleActions: "play none none reverse" },
    });
  });

  return (
    <div id="home-faq" data-tone="dark" className="ody-scene">
      <section ref={rootRef} data-globe="finale" className="relative isolate overflow-hidden px-3 pb-14 pt-24 sm:px-6 lg:pb-20 lg:pt-36" style={{ perspective: "1600px" }}>
        <div aria-hidden className="ody-stars absolute inset-0 -z-20 opacity-70" />
        <div data-sheet className="ody-sheet relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-white shadow-[0_-30px_80px_-30px_rgba(140,227,217,0.35)]">
          {children}
        </div>
      </section>
    </div>
  );
}
