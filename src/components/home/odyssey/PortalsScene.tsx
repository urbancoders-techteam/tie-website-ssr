"use client";

import { useRef, useState, type CSSProperties } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import ContainerWrapper from "@/components/ContainerWrapper";
import { ourserviceshomedata, ourServicesCornerImages } from "@/constants/home";
import SceneHeader from "./SceneHeader";
import { gsap, ScrollTrigger, MQ, clamp, pinIfFits, pinStart, registerPinned, scrollToProgress, useScene, headReveal, enterAt } from "./motion";
import { ORDER } from "./chapters";

type ServiceData = { title: string; description: string; path: string };
type CornerImageData = { src: string | StaticImageData; alt: string };

const OPEN = 5.2;

/**
 * Gateways: on wide screens the scene pins and each service opens in turn to
 * most of the width while the others fold into vertical spines.
 */
export default function PortalsScene() {
  const rootRef = useRef<HTMLElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const services = ourserviceshomedata as ServiceData[];
  const images = ourServicesCornerImages as CornerImageData[];
  const cards = services
    .map((service, i) => ({ service, image: images[i] }))
    .filter((c): c is { service: ServiceData; image: CornerImageData } => Boolean(c.image));
  const n = cards.length;

  /** Progress at which gateway i is fully open (holds sit between the moves). */
  const openAt = (i: number) => (n <= 1 ? 0 : i / (n - 1));

  const openGate = (i: number) => {
    const st = stRef.current;
    if (st) scrollToProgress(st, 0.08 + openAt(i) * 0.84, window.matchMedia(MQ.motion).matches);
  };

  useScene(rootRef, ORDER["home-services"], ({ wide, root, priority }) => {
    const q = gsap.utils.selector(root);
    const gates = q<HTMLElement>("[data-gate]");

    const unpin = wide && n > 1 ? pinIfFits(root) : null;
    if (!unpin) {
      headReveal(root, { scrollTrigger: enterAt(root, "top 78%") });
      gates.forEach((gate) => {
        const img = gate.querySelector("[data-img]");
        gsap
          .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: gate, start: "top 95%", end: "top 45%", scrub: 0.7 } })
          .fromTo(gate, { clipPath: "inset(30% 6% 30% 6% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 28px)" }, 0)
          .fromTo(img, { scale: 1.35 }, { scale: 1.04 }, 0);
      });
      return;
    }

    root.dataset.accordion = "1";
    const bodies = gates.map((g) => g.querySelector<HTMLElement>("[data-body]"));
    const spines = gates.map((g) => g.querySelector<HTMLElement>("[data-spine]"));
    const imgs = gates.map((g) => g.querySelector<HTMLElement>("[data-img]"));

    gates.forEach((g, i) => gsap.set(g, { flexGrow: i === 0 ? OPEN : 1 }));
    // Bodies only fade (never visibility:hidden) so every link stays reachable by keyboard;
    // focusing one scrolls the scene to that gateway.
    bodies.forEach((b, i) => gsap.set(b, { opacity: i === 0 ? 1 : 0, y: i === 0 ? 0 : 30 }));
    spines.forEach((s, i) => gsap.set(s, { autoAlpha: i === 0 ? 0 : 1 }));

    // The heading and gateways arrive while the scene scrolls in, so it is never empty before the pin.
    headReveal(root, { scrollTrigger: enterAt(root, "top 75%") });
    gsap.from(gates, { y: 80, opacity: 0, stagger: 0.08, duration: 1, ease: "power3.out", scrollTrigger: enterAt(root, "top 62%") });

    const tl = gsap.timeline({ defaults: { ease: "power2.inOut" } });
    tl.to({}, { duration: 0.6 });
    for (let i = 1; i < n; i++) {
      const at = tl.duration();
      tl.to(gates[i - 1], { flexGrow: 1, duration: 1 }, at)
        .to(gates[i], { flexGrow: OPEN, duration: 1 }, at)
        .to(bodies[i - 1], { opacity: 0, y: -20, duration: 0.35 }, at)
        .to(spines[i - 1], { autoAlpha: 1, duration: 0.35 }, at + 0.55)
        .to(spines[i], { autoAlpha: 0, duration: 0.3 }, at)
        .fromTo(bodies[i], { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }, at + 0.55)
        .fromTo(imgs[i], { scale: 1.25 }, { scale: 1.04, duration: 1 }, at)
        .to({}, { duration: 1.1 });
    }

    const st = ScrollTrigger.create({
      animation: tl,
      trigger: root,
      start: pinStart,
      end: () => `+=${window.innerHeight * (0.6 + n * 0.55)}`,
      pin: true,
      scrub: 0.7,
      refreshPriority: priority,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const i = clamp(Math.round(self.progress * (n - 1)), 0, n - 1);
        if (i !== activeRef.current) {
          activeRef.current = i;
          setActive(i);
        }
      },
    });
    stRef.current = st;
    const unregister = registerPinned(root, st, (target) => {
      const gate = target.closest<HTMLElement>("[data-gate]");
      const i = gate ? gates.indexOf(gate) : 0;
      return 0.08 + openAt(Math.max(0, i)) * 0.84;
    });

    // Pointer parallax inside each gateway.
    const cleanups = gates.map((gate, i) => {
      const img = imgs[i];
      if (!img) return () => undefined;
      const ix = gsap.quickTo(img, "x", { duration: 0.9, ease: "power3" });
      const iy = gsap.quickTo(img, "y", { duration: 0.9, ease: "power3" });
      const move = (e: PointerEvent) => {
        const r = gate.getBoundingClientRect();
        ix(((e.clientX - r.left) / r.width - 0.5) * -24);
        iy(((e.clientY - r.top) / r.height - 0.5) * -18);
      };
      const leave = () => {
        ix(0);
        iy(0);
      };
      gate.addEventListener("pointermove", move);
      gate.addEventListener("pointerleave", leave);
      return () => {
        gate.removeEventListener("pointermove", move);
        gate.removeEventListener("pointerleave", leave);
      };
    });

    return () => {
      cleanups.forEach((fn) => fn());
      unregister();
      stRef.current = null;
      delete root.dataset.accordion;
      unpin();
      gsap.set([...gates, ...bodies, ...spines], { clearProps: "all" });
    };
  }, [], true);

  return (
    <div id="home-services" data-tone="light" className="ody-scene">
      <section
        ref={rootRef}
        data-sheet
        className="ody-gates relative isolate flex flex-col overflow-hidden bg-[#eef7f6] py-20 lg:py-28"
      >
        <div aria-hidden className="ody-grid absolute inset-0 -z-10" />
        <ContainerWrapper className="flex min-h-0 w-full flex-1 flex-col">
          <SceneHeader
            align="split"
            eyebrow="OUR SERVICES"
            title="One Platform. Every Path to Global Education."
            subtitle={
              <>
                <a href="/study-abroad" className="font-semibold text-[#007c80] underline underline-offset-4 transition-colors hover:text-[#0a0f16]">
                  Study Abroad
                </a>
                , MBBS, Immersion or Test Prep: Taksheela Institute of Education is among India&apos;s most trusted overseas education consultants in India, your single partner for international education from India.
              </>
            }
          />

          <div
            className="ody-gate-row mt-10 flex min-h-0 flex-1 flex-col gap-4 lg:mt-[clamp(1.25rem,3.5vh,2.5rem)] lg:min-h-[380px] lg:flex-row"
            style={{ "--n": n } as CSSProperties}
          >
            {cards.map(({ service, image }, i) => (
              <article
                key={service.path}
                data-gate
                data-open={i === active ? "1" : undefined}
                className="ody-gate group relative isolate min-h-[460px] overflow-hidden rounded-[28px] bg-[#0b1f33] text-white lg:min-h-[520px] lg:flex-1"
              >
                <div data-img className="absolute -inset-6 -z-10">
                  <Image src={image.src} alt={image.alt} fill loading="lazy" sizes="(max-width: 1023px) 100vw, 70vw" className="object-cover object-center" />
                </div>
                <div aria-hidden className="ody-gate-shade absolute inset-0 -z-10" />

                <button
                  type="button"
                  data-spine
                  onClick={() => openGate(i)}
                  className="ody-gate-spine absolute inset-0 z-10 hidden flex-col items-center justify-between py-7 text-white"
                  aria-label={`Open ${service.title}`}
                  tabIndex={-1}
                >
                  <span aria-hidden className="font-mono text-sm font-bold text-[#8ce3d9]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span aria-hidden className="ody-gate-spine-title">{service.title}</span>
                  <span aria-hidden className="ody-gate-plus">+</span>
                </button>

                <div data-body className="ody-gate-body flex h-full flex-col justify-end gap-[clamp(0.9rem,2.2vh,1.4rem)] p-7 sm:p-9 lg:p-[clamp(1.75rem,3vw,2.75rem)]">
                  <span aria-hidden className="ody-gate-num">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="text-[clamp(1.6rem,2.8vw,2.6rem)] font-black uppercase leading-none tracking-[0.06em]">{service.title}</h3>
                  <p className="max-w-[58ch] text-[1rem] leading-relaxed text-white/90 lg:text-[clamp(1.02rem,1.2vw,1.2rem)]">{service.description}</p>
                  <div>
                    <Link
                      href={service.path}
                      className="ody-gate-link inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-black text-[#007c80] shadow-lg transition-colors hover:bg-[#8ce3d9] hover:text-[#0a0f16] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-base"
                    >
                      View Details <span aria-hidden>›</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </ContainerWrapper>
      </section>
    </div>
  );
}
