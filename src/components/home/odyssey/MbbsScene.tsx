"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import ContainerWrapper from "@/components/ContainerWrapper";
import { medicalEducationAbroad } from "@/constants/home";
import SceneHeader from "./SceneHeader";
import { gsap, ScrollTrigger, useScene, headReveal, enterAt } from "./motion";
import { ORDER } from "./chapters";
import { focusGlobe } from "./meridian/bus";

/** A single heartbeat on a flat trace: P wave, QRS spike, T wave. */
const ECG_D = "M0 18 H140 q6 -6 12 0 H170 l5 6 l7 -22 l7 30 l5 -14 H218 q9 -9 18 0 H480";
/** Height of the glowing pulse that runs down the flag rail. */
const PULSE_H = 56;

/** Restart a one-shot CSS "beat" animation on an element. */
function beat(el: Element | undefined) {
  if (!el) return;
  el.removeAttribute("data-beat");
  void (el as HTMLElement).offsetWidth;
  el.setAttribute("data-beat", "");
}

export default function MbbsScene() {
  const data = medicalEducationAbroad;
  const rootRef = useRef<HTMLElement>(null);

  useScene(rootRef, ORDER["home-mbbs"], ({ wide, root }) => {
    const q = gsap.utils.selector(root);
    const [head] = q("[data-head]");
    const [panel] = q("[data-panel]");
    const [photo] = q("[data-photo]");
    const [tilt] = q("[data-tilt]");
    const [photoImg] = q("[data-photo-img]");
    const [drift] = q("[data-photo-drift]");
    const [ecgWrap] = q("[data-ecg-wrap]");
    const [blip] = q("[data-ecg-blip]");
    const [pulse] = q("[data-rail-pulse]");
    const [ctaMain] = q("[data-cta-main]");
    const rows = q("[data-country]");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const offs: Array<() => void> = [];
    const on = <K extends keyof HTMLElementEventMap>(el: HTMLElement, type: K, fn: (e: HTMLElementEventMap[K]) => void) => {
      el.addEventListener(type, fn);
      offs.push(() => el.removeEventListener(type, fn));
    };
    const parallax = { trigger: root, start: "top bottom", end: "bottom top", scrub: true };

    headReveal(head, { scrollTrigger: enterAt(head) });
    gsap.fromTo(
      q("[data-ecg]"),
      { strokeDashoffset: 1 },
      { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut", scrollTrigger: enterAt(ecgWrap, "top 85%") },
    );

    // Heartbeat loop: a pulse runs along the heading's trace, drops into the
    // flag rail, beats every country on the way down and lands on the CTA.
    let centers: number[] = [];
    let next = 0;
    const measure = () => {
      centers = rows.map((r) => r.offsetTop + r.offsetHeight / 2);
      next = 0;
    };
    const ids = data.countries.map((c) => c.id);
    // The heartbeat lights each country's route on the globe as it beats its row
    // (unless a row is being pointed at, which wins).
    let pointing = false;
    const beatRow = (i: number) => {
      beat(rows[i]);
      if (!pointing) focusGlobe("mbbs", ids[i] ?? null);
    };
    const rail = { p: 0 };
    const loop = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 1.6 });
    loop
      .fromTo(blip, { opacity: 1, strokeDashoffset: 0.08 }, { strokeDashoffset: -1, duration: 1.3, ease: "power1.inOut", immediateRender: false })
      .set(blip, { opacity: 0 })
      .call(() => {
        beat(ecgWrap);
        measure();
      })
      .fromTo(
        rail,
        { p: 0 },
        {
          p: 1,
          duration: 1.6,
          ease: "power1.inOut",
          immediateRender: false,
          onUpdate: () => {
            if (!centers.length) measure();
            const first = centers[0];
            const y = first + (centers[centers.length - 1] - first) * rail.p;
            gsap.set(pulse, { y: y - PULSE_H / 2 });
            while (next < centers.length && centers[next] <= y + 1) beatRow(next++);
          },
        },
        "+=0.1",
      )
      .fromTo(pulse, { opacity: 0 }, { opacity: 1, duration: 0.2, immediateRender: false }, "<")
      .to(pulse, { opacity: 0, duration: 0.3 }, ">-0.3")
      .call(() => {
        beat(ctaMain);
        if (!pointing) focusGlobe("mbbs", null);
      });

    let inView = false;
    let live = false;
    const sync = () => (inView && live ? loop.play() : loop.pause());
    ScrollTrigger.create({
      trigger: root,
      start: "top bottom",
      end: "bottom top",
      onToggle: (self) => {
        inView = self.isActive;
        sync();
      },
    });

    // Power-on: the photo is scanned from teal to colour, the rail draws down
    // and each country switches on as the rail reaches it.
    const tl = gsap.timeline({
      scrollTrigger: enterAt(panel, "top 85%"),
      onComplete: () => {
        live = true;
        sync();
      },
      onReverseComplete: () => {
        live = false;
        loop.pause(0);
        gsap.set([blip, pulse], { opacity: 0 });
      },
    });
    tl.from(panel, { y: 48, opacity: 0, duration: 1.1, ease: "expo.out" }, 0)
      .from(q("[data-photo] img"), { scale: 1.15, duration: 1.8, ease: "expo.out" }, 0.1)
      .fromTo(q("[data-photo-tint]"), { clipPath: "inset(0% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 100%)", duration: 1.5, ease: "power2.inOut" }, 0.35)
      .fromTo(q("[data-scan]"), { x: 0, opacity: 1 }, { x: () => photo.clientWidth, duration: 1.5, ease: "power2.inOut" }, 0.35)
      .to(q("[data-scan]"), { opacity: 0, duration: 0.3 }, ">-0.25")
      .from(rows, { y: 12, opacity: 0, duration: 0.6, stagger: 0.16, ease: "power3.out" }, 0.5)
      .from(q("[data-rail]"), { scaleY: 0, duration: 0.3, stagger: 0.16, ease: "none" }, 0.55)
      .from(q("[data-flag]"), { scale: 0.4, rotation: -25, duration: 0.7, stagger: 0.16, ease: "back.out(2)" }, 0.55);
    rows.forEach((r, i) => tl.call(() => beat(r), undefined, 0.75 + i * 0.16));

    // Rows answer the pointer: the globe turns to that country and draws its route.
    rows.forEach((r, i) => {
      on(r, "pointerenter", () => {
        pointing = true;
        focusGlobe("mbbs", ids[i] ?? null);
      });
      on(r, "pointerleave", () => {
        pointing = false;
        focusGlobe("mbbs", null);
      });
    });

    gsap.from(q("[data-cta]"), {
      y: 18,
      opacity: 0,
      duration: 0.8,
      stagger: 0.08,
      ease: "power3.out",
      scrollTrigger: enterAt(q("[data-ctas]")[0], "top 92%"),
    });

    gsap.fromTo(photoImg, { yPercent: -4 }, { yPercent: 4, ease: "none", scrollTrigger: parallax });
    gsap.fromTo(
      q("[data-watermark]"),
      { xPercent: 4, backgroundPosition: "100% 0%" },
      { xPercent: -6, backgroundPosition: "0% 0%", ease: "none", scrollTrigger: parallax },
    );

    if (wide && fine) {
      // The panel leans toward the cursor; the photo drifts the other way and a soft glare follows.
      gsap.set(tilt, { transformPerspective: 1200 });
      const rx = gsap.quickTo(tilt, "rotationX", { duration: 0.7, ease: "power3" });
      const ry = gsap.quickTo(tilt, "rotationY", { duration: 0.7, ease: "power3" });
      const px = gsap.quickTo(drift, "x", { duration: 0.9, ease: "power3" });
      on(tilt, "pointermove", (e) => {
        const r = tilt.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        ry(nx * 6);
        rx(-ny * 5);
        px(-nx * 16);
        tilt.style.setProperty("--gx", `${((nx + 0.5) * 100).toFixed(1)}%`);
        tilt.style.setProperty("--gy", `${((ny + 0.5) * 100).toFixed(1)}%`);
      });
      on(tilt, "pointerleave", () => {
        rx(0);
        ry(0);
        px(0);
      });
    }

    if (fine) {
      q("[data-pull]").forEach((el) => {
        const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
        const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
        on(el, "pointermove", (e) => {
          const r = el.getBoundingClientRect();
          xTo((e.clientX - (r.left + r.width / 2)) * 0.28);
          yTo((e.clientY - (r.top + r.height / 2)) * 0.36);
        });
        on(el, "pointerleave", () => {
          xTo(0);
          yTo(0);
        });
      });
    }

    return () => {
      offs.forEach((off) => off());
      root.querySelectorAll("[data-beat]").forEach((el) => el.removeAttribute("data-beat"));
      focusGlobe("mbbs", null);
    };
  });

  return (
    <div id="home-mbbs" data-tone="dark" className="ody-scene">
      <section
        ref={rootRef}
        data-sheet
        data-globe="mbbs"
        className="ody-mbbs relative isolate overflow-hidden pb-24 pt-20 text-white lg:pb-[7.5rem] lg:pt-24"
      >
        <div aria-hidden className="ody-mbbs-glow absolute inset-0 -z-10" />
        <span aria-hidden data-watermark className="ody-mbbs-watermark -z-10">
          {data.watermark}
        </span>

        <ContainerWrapper className="relative">
          <SceneHeader eyebrow={data.eyebrow} title={data.title} subtitle={data.description} tone="dark" align="split" size="md" />
          <div data-ecg-wrap aria-hidden className="relative mx-auto mt-8 max-w-md lg:mx-0 lg:mt-10 lg:max-w-[calc((100%-3rem)*5/12)] xl:max-w-[calc((100%-4rem)*5/12)]">
            <svg viewBox="0 0 480 32" preserveAspectRatio="none" className="ody-ecg-rule">
              <path d={ECG_D} pathLength={1} className="ody-ecg-base" />
              <path data-ecg d={ECG_D} pathLength={1} className="ody-ecg-line" />
              <path data-ecg-blip d={ECG_D} pathLength={1} className="ody-ecg-blip" />
            </svg>
            <span className="ody-ecg-dot" />
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:mt-8 lg:grid-cols-12 lg:grid-rows-[minmax(0,1fr)_auto] lg:gap-x-12 lg:gap-y-8 xl:gap-x-16">
            <div className="ody-mbbs-dock lg:col-span-5 lg:row-start-1">
              <div data-globe-slot className="ody-mbbs-slot" />
            </div>

            <div data-panel className="min-w-0 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
              <div data-tilt className="ody-mbbs-panel">
                <span aria-hidden className="ody-mbbs-glare" />
                <div data-photo className="ody-mbbs-photo relative aspect-[11/5] overflow-hidden rounded-[22px] sm:aspect-[5/2] lg:aspect-[11/4]">
                  <div data-photo-img className="absolute -inset-x-[3%] -inset-y-[6%]">
                    <div data-photo-drift className="absolute inset-0">
                      <Image
                        src={data.heroImage}
                        alt="Medical education — anatomy and clinical learning"
                        fill
                        className="object-cover object-[50%_23%]"
                        sizes="(max-width: 1024px) 100vw, 55vw"
                      />
                      <div data-photo-tint aria-hidden className="ody-mbbs-tint">
                        <Image src={data.heroImage} alt="" fill className="object-cover object-[50%_23%]" sizes="(max-width: 1024px) 100vw, 55vw" />
                      </div>
                    </div>
                  </div>
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0b1f33]/55 via-transparent to-transparent" />
                  <span data-scan aria-hidden className="ody-mbbs-scan" />
                </div>

                <div className="relative mt-1.5">
                  <span data-rail-pulse aria-hidden className="ody-rail-pulse" />
                  <ul>
                    {data.countries.map((c) => (
                      <li key={c.id} data-country className="ody-country">
                        <span data-rail aria-hidden className="ody-rail" />
                        <span aria-hidden className="ody-flag-pulse" />
                        <span data-flag className="ody-country-flag">
                          <Image src={c.flag} alt="" width={48} height={48} className="h-full w-full object-cover" />
                        </span>
                        <span className="ody-country-name">{c.name}</span>
                        <span className="ody-badge">{c.badge}</span>
                        <span className="ody-country-detail">{c.detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div
              data-ctas
              className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:justify-start"
            >
              <span data-cta className="flex">
                <Link data-pull data-cta-main href={data.primaryCta.href} className="ody-mbbs-cta ody-mbbs-cta-main w-full">
                  {data.primaryCta.label}
                </Link>
              </span>
              <span data-cta className="flex">
                <Link data-pull href={data.secondaryCta.href} className="ody-mbbs-cta ody-mbbs-cta-ghost w-full">
                  {data.secondaryCta.label}
                </Link>
              </span>
            </div>
          </div>
        </ContainerWrapper>
      </section>
    </div>
  );
}
