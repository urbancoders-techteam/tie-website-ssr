"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import ContainerWrapper from "@/components/ContainerWrapper";
import { globalReachDestinations, globalReachIntro } from "@/constants/home";
import SceneHeader from "./SceneHeader";
import { gsap, ScrollTrigger, clamp, pinIfFits, pinStart, registerPinned, useScene, headReveal, enterAt } from "./motion";
import { ORDER } from "./chapters";

type Destination = (typeof globalReachDestinations)[number];

/** Split-flap tile: each character flips over when the value changes. */
function FlapBoard({ code, name, index, total }: { code: string; name: string; index: number; total: number }) {
  return (
    <div aria-hidden className="ody-flap-board">
      <span className="ody-flap-label">Now boarding</span>
      <div className="flex gap-1.5">
        {code.split("").map((ch, i) => (
          <span key={`${code}-${i}`} className="ody-flap" style={{ animationDelay: `${i * 70}ms` }}>
            {ch}
          </span>
        ))}
      </div>
      <span key={name} className="ody-flap-name">
        {name}
      </span>
      <span className="ody-flap-count">
        {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </span>
    </div>
  );
}

export default function DeparturesScene() {
  const rootRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const list: Destination[] = globalReachDestinations;
  const current = list[active] ?? list[0];

  const pick = (i: number) => {
    if (i === activeRef.current) return;
    activeRef.current = i;
    setActive(i);
  };

  // Native swipe (narrow screens and reduced motion): active card = nearest to centre.
  useEffect(() => {
    const track = rootRef.current?.querySelector<HTMLElement>("[data-track]");
    if (!track) return;
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const mid = track.scrollLeft + track.clientWidth / 2;
        let best = 0;
        let dist = Infinity;
        track.querySelectorAll<HTMLElement>("[data-card]").forEach((card, i) => {
          const d = Math.abs(card.offsetLeft + card.offsetWidth / 2 - mid);
          if (d < dist) {
            dist = d;
            best = i;
          }
        });
        pick(best);
      });
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  useScene(rootRef, ORDER["home-study-abroad"], ({ wide, root, priority }) => {
    const q = gsap.utils.selector(root);
    headReveal(root, { scrollTrigger: enterAt(root, "top 72%") });

    const track = q<HTMLElement>("[data-track]")[0];
    const viewport = q<HTMLElement>("[data-viewport]")[0];
    const cards = q<HTMLElement>("[data-card]");
    if (!track || !viewport) return;

    const unpin = wide ? pinIfFits(root) : null;
    if (!unpin) {
      gsap.from(cards.slice(0, 4), {
        y: 60,
        rotate: 4,
        opacity: 0,
        stagger: 0.08,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: viewport, start: "top 88%", toggleActions: "play none none reverse" },
      });
      return;
    }

    const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
    const imgs = cards.map((c) => c.querySelector<HTMLElement>("[data-img]"));
    const setImg = imgs.map((img) => (img ? gsap.quickSetter(img, "xPercent") : () => undefined));
    const path = q<SVGPathElement>("[data-path]")[0];
    const plane = q<SVGGElement>("[data-plane]")[0];
    const length = path?.getTotalLength() ?? 0;
    if (path) gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

    const update = (progress: number) => {
      const x = Number(gsap.getProperty(track, "x"));
      const vw = viewport.clientWidth;
      let best = 0;
      let dist = Infinity;
      cards.forEach((card, i) => {
        const c = card.offsetLeft + card.offsetWidth / 2 + x - vw / 2;
        setImg[i](clamp((c / vw) * -14, -14, 14));
        if (Math.abs(c) < dist) {
          dist = Math.abs(c);
          best = i;
        }
      });
      pick(best);
      if (path && plane && length) {
        const len = length * progress;
        path.style.strokeDashoffset = String(length - len);
        const p = path.getPointAtLength(len);
        const p2 = path.getPointAtLength(Math.min(length, len + 2));
        const angle = (Math.atan2(p2.y - p.y, p2.x - p.x) * 180) / Math.PI;
        plane.setAttribute("transform", `translate(${p.x} ${p.y}) rotate(${angle})`);
      }
    };

    // Short holds at both ends give the first and last destinations time on screen.
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: root,
        start: pinStart,
        end: () => `+=${distance() + window.innerHeight * 0.35}`,
        pin: true,
        scrub: 0.8,
        refreshPriority: priority,
        invalidateOnRefresh: true,
        onRefresh: (self) => update(clamp((self.progress - 0.08) / 0.84, 0, 1)),
        onUpdate: (self) => update(clamp((self.progress - 0.08) / 0.84, 0, 1)),
      },
    });
    tl.to({}, { duration: 0.1 })
      .to(track, { x: () => -distance(), duration: 1.05 })
      .to(q("[data-ghost-wrap]"), { xPercent: -12, duration: 1.05 }, 0.1)
      .to({}, { duration: 0.1 });
    update(0);

    const st = tl.scrollTrigger as ScrollTrigger;
    const unregister = registerPinned(root, st, (target) => {
      const card = target.closest<HTMLElement>("[data-card]");
      const max = distance();
      if (!card || max <= 0) return 0;
      return 0.08 + clamp((card.offsetLeft + card.offsetWidth / 2 - viewport.clientWidth / 2) / max, 0, 1) * 0.84;
    });
    return () => {
      unregister();
      unpin();
      gsap.set(track, { clearProps: "transform" });
    };
  }, [], true);

  return (
    <div data-tone="dark">
      <section
        ref={rootRef}
        data-sheet
        className="ody-departures relative isolate flex flex-col overflow-hidden bg-[#0b1f33] py-20 text-white lg:py-28"
      >
        <div aria-hidden className="ody-stars absolute inset-0 -z-10 opacity-70" />
        <div data-ghost-wrap aria-hidden className="pointer-events-none absolute inset-x-0 bottom-[3%] -z-10 hidden overflow-hidden pl-[4%] lg:block">
          <p key={current.id} className="ody-ghost ody-dep-ghost whitespace-nowrap">
            {current.name}
          </p>
        </div>
        <svg aria-hidden className="pointer-events-none absolute inset-x-0 top-[40%] -z-10 hidden h-[40%] w-full lg:block" viewBox="0 0 1440 300" preserveAspectRatio="none">
          <path d="M0 240 C 220 60, 420 280, 640 150 S 1060 20, 1440 120" fill="none" stroke="rgba(140,227,217,0.12)" strokeWidth="1.5" strokeDasharray="4 8" />
          <path data-path d="M0 240 C 220 60, 420 280, 640 150 S 1060 20, 1440 120" fill="none" stroke="#8ce3d9" strokeWidth="2" strokeLinecap="round" />
          <g data-plane>
            <path d="M-9 -3 L6 0 L-9 3 L-6 0 Z" fill="#8ce3d9" />
          </g>
        </svg>

        <ContainerWrapper>
          <div className="grid items-end gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-14">
            <SceneHeader eyebrow={globalReachIntro.eyebrow} title={globalReachIntro.title} tone="dark" align="left" size="md" className="lg:max-w-none" />
            <div data-head className="flex flex-col items-center gap-5 lg:items-start">
              <p className="mx-auto max-w-2xl text-pretty text-center text-[1rem] leading-relaxed text-white/80 sm:text-[1.05rem] lg:mx-0 lg:text-left lg:text-[1.08rem]">
                {globalReachIntro.subtitle}
              </p>
              <div data-board>
                <FlapBoard code={current.code} name={current.name} index={active} total={list.length} />
              </div>
            </div>
          </div>
        </ContainerWrapper>

        <div data-viewport className="relative mt-10 flex min-h-0 flex-1 items-center lg:mt-[clamp(1.25rem,3.5vh,2.5rem)]">
          <div
            data-track
            role="region"
            aria-label="Study abroad destinations"
            className="ody-dep-track ody-edge flex w-full items-center gap-4 overflow-x-auto py-6 [scrollbar-width:none] snap-x snap-mandatory lg:gap-7 lg:py-5 [&::-webkit-scrollbar]:hidden"
          >
            {list.map((dest, i) => (
              <article
                key={dest.id}
                data-card
                data-active={i === active ? "1" : undefined}
                className={`ody-dest group relative h-[clamp(340px,52vh,500px)] w-[min(78vw,320px)] shrink-0 snap-center overflow-hidden rounded-[24px] lg:h-[clamp(280px,calc(100svh-29.5rem),470px)] lg:w-[clamp(250px,22vw,340px)] ${
                  i % 2 ? "lg:translate-y-3" : "lg:-translate-y-2"
                }`}
              >
                <div data-img className="absolute inset-y-0 -left-[16%] -right-[16%]">
                  <Image
                    src={dest.image}
                    alt={`${dest.name} — ${dest.tagline}`}
                    fill
                    draggable={false}
                    loading="lazy"
                    className="pointer-events-none select-none object-cover object-center transition-[scale] duration-700 ease-out group-hover:scale-110"
                    sizes="(max-width: 1023px) 78vw, 24vw"
                  />
                </div>
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0b1f33] via-[#0b1f33]/30 to-transparent" />
                <span className="ody-dest-code">{dest.code}</span>
                <div className="absolute inset-x-0 bottom-0 p-6 lg:p-7">
                  <h3 className="text-[1.6rem] font-black leading-tight tracking-tight text-white lg:text-[clamp(1.5rem,1.9vw,2rem)]">{dest.name}</h3>
                  <p className="mt-2 text-[0.95rem] font-medium leading-relaxed text-white/90 lg:text-[1.02rem]">{dest.tagline}</p>
                  <span aria-hidden className="ody-dest-bar" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
