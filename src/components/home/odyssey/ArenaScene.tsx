"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ComponentType, type KeyboardEvent, type PointerEvent } from "react";
import Image from "next/image";
import { FaChalkboardTeacher, FaClipboardList, FaLaptopHouse, FaRegFileAlt } from "react-icons/fa";
import ContainerWrapper from "@/components/ContainerWrapper";
import ModalTrigger from "@/components/ModalTrigger";
import { testPrepSectionHome } from "@/constants/home";
import SceneHeader from "./SceneHeader";
import { gsap, MQ, ScrollTrigger, clamp, useScene, headReveal, enterAt } from "./motion";
import { ORDER } from "./chapters";

type TestPrepTest = { id: string; name: string; target: string; statEyebrow: string; statValue: string };
type TestPrepFeature = { id: string; title: string; description: string; icon: string };

const ICONS: Record<string, ComponentType<{ className?: string }>> = {
  plans: FaClipboardList,
  trainers: FaChalkboardTeacher,
  mocks: FaRegFileAlt,
  modes: FaLaptopHouse,
};

/** The gauge sweeps 240°, measured clockwise from 12 o'clock. */
const START = -120;
const END = 120;
const SWEEP = END - START;
const C = 200; // SVG centre (viewBox 0 0 400 400)
const R_ARC = 112;
const R_TICK = 126;
const NEEDLE = 92;
const TICK_STEP = 5;
const LABEL_R = 41; // % of the dial box, from its centre

const rad = (deg: number) => (deg * Math.PI) / 180;
const polar = (deg: number, r: number) => [C + r * Math.sin(rad(deg)), C - r * Math.cos(rad(deg))] as const;
const ARC_D = (() => {
  const [x1, y1] = polar(START, R_ARC);
  const [x2, y2] = polar(END, R_ARC);
  return `M${x1.toFixed(2)} ${y1.toFixed(2)} A${R_ARC} ${R_ARC} 0 1 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
})();
const TICKS = Array.from({ length: SWEEP / TICK_STEP + 1 }, (_, i) => START + i * TICK_STEP);

/** "+1.5 Bands" → sign "+", number 1.5 (1 decimal), rest " Bands". */
function parseStat(value: string) {
  const m = value.match(/^([+-]?)(\d+(?:\.\d+)?)(.*)$/);
  if (!m) return null;
  return { sign: m[1], num: Number(m[2]), decimals: m[2].split(".")[1]?.length ?? 0, rest: m[3] };
}

function RollingStat({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const parsed = useMemo(() => parseStat(value), [value]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !parsed || !window.matchMedia(MQ.motion).matches) return;
    const state = { v: 0 };
    const tween = gsap.to(state, {
      v: parsed.num,
      duration: 1.1,
      ease: "power3.out",
      onUpdate: () => {
        el.textContent = `${parsed.sign}${state.v.toFixed(parsed.decimals)}${parsed.rest}`;
      },
    });
    return () => {
      tween.kill();
      el.textContent = value;
    };
  }, [parsed, value]);

  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden>
        {value}
      </span>
    </>
  );
}

/**
 * Test prep as a score gauge: every exam sits on the dial, the needle swings to
 * the one you pick (or drag it round), the track lights up behind it and the
 * average lift rolls in underneath. It sweeps once like a dashboard at ignition.
 */
export default function ArenaScene() {
  const data = testPrepSectionHome;
  const tests = data.tests as TestPrepTest[];
  const features = data.features as TestPrepFeature[];
  const n = tests.length;
  const stop = useCallback((i: number) => START + (i * SWEEP) / Math.max(1, n - 1), [n]);

  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  activeRef.current = active;
  const current = tests[active] ?? tests[0];
  const rootRef = useRef<HTMLElement>(null);
  const faceRef = useRef<HTMLDivElement>(null);
  const needleRef = useRef<SVGGElement>(null);
  const arcRef = useRef<SVGPathElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const angle = useRef({ a: START });
  const anim = useRef<gsap.core.Animation | null>(null);
  const drag = useRef<{ id: number; moved: boolean; x: number; y: number; grabbed: boolean } | null>(null);
  const ignited = useRef(false);

  /** Paint needle, lit track and ticks for the current angle. */
  const render = useCallback(() => {
    const a = angle.current.a;
    needleRef.current?.setAttribute("transform", `rotate(${a.toFixed(2)} ${C} ${C})`);
    if (arcRef.current) arcRef.current.style.strokeDashoffset = (SWEEP - (a - START)).toFixed(2);
    faceRef.current?.querySelectorAll<SVGLineElement>("[data-tick]").forEach((t) => {
      const lit = Number(t.dataset.tick) <= a + 0.5 ? "1" : "0";
      if (t.dataset.lit !== lit) t.dataset.lit = lit;
    });
  }, []);

  const swing = useCallback(
    (to: number) => {
      anim.current?.kill();
      if (!window.matchMedia(MQ.motion).matches) {
        angle.current.a = to;
        render();
        return;
      }
      anim.current = gsap.to(angle.current, { a: to, duration: 1.15, ease: "elastic.out(1, 0.5)", onUpdate: render });
    },
    [render],
  );

  // Before the section is reached the needle rests at zero; without motion it simply points at the pick.
  useEffect(() => {
    if (!window.matchMedia(MQ.motion).matches) {
      ignited.current = true;
      angle.current.a = stop(activeRef.current);
    }
    render();
  }, [render, stop]);

  // A new pick swings the needle (dragging moves it directly instead).
  useEffect(() => {
    if (!ignited.current || drag.current?.moved) return;
    swing(stop(active));
  }, [active, stop, swing]);

  const choose = (i: number, focus = false) => {
    const next = ((i % n) + n) % n;
    ignited.current = true;
    setActive(next);
    if (focus) tabRefs.current[next]?.focus();
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const map: Record<string, number> = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: n - 1 };
    if (!(e.key in map)) return;
    e.preventDefault();
    choose(map[e.key], true);
  };

  /** Angle of a pointer around the dial's centre, clamped to the sweep. */
  const angleAt = (e: PointerEvent) => {
    const box = faceRef.current!.getBoundingClientRect();
    const dx = e.clientX - (box.left + box.width / 2);
    const dy = e.clientY - (box.top + box.height / 2);
    return clamp((Math.atan2(dx, -dy) * 180) / Math.PI, START, END);
  };
  const nearest = (deg: number) => Math.round(((deg - START) / SWEEP) * (n - 1));

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as Element).closest("button")) return;
    // Touch only turns the dial from the needle, so the page still scrolls over the gauge.
    const grabbed = e.pointerType === "mouse" || Boolean((e.target as Element).closest("[data-grab]"));
    drag.current = { id: e.pointerId, moved: false, x: e.clientX, y: e.clientY, grabbed };
    if (grabbed) {
      e.currentTarget.setPointerCapture(e.pointerId);
      anim.current?.kill();
    }
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId || !d.grabbed) return;
    if (!d.moved && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 4) return;
    d.moved = true;
    ignited.current = true;
    angle.current.a = angleAt(e);
    render();
    const i = nearest(angle.current.a);
    if (i !== active) setActive(i);
  };
  const onUp = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    drag.current = null;
    if (!d || d.id !== e.pointerId) return;
    if (!d.moved && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 10) return; // that was a scroll, not a tap
    ignited.current = true;
    const i = nearest(d.moved ? angle.current.a : angleAt(e));
    setActive(i);
    swing(stop(i));
  };

  useScene(rootRef, ORDER["home-test-prep"], ({ wide, root }) => {
    const q = gsap.utils.selector(root);
    headReveal(root, { scrollTrigger: enterAt(root, "top 72%") });
    const dial = q("[data-dial]")[0];
    gsap
      .timeline({ scrollTrigger: enterAt(dial, "top 82%") })
      .fromTo(
        q("[data-console]"),
        { clipPath: "inset(10% 10% 10% 10% round 48px)", opacity: 0 },
        { clipPath: "inset(0% 0% 0% 0% round 32px)", opacity: 1, duration: 1.2, ease: "expo.out" },
        0,
      )
      .from(q("[data-dial-ring]"), { scale: 0.72, rotation: -40, opacity: 0, transformOrigin: "50% 50%", duration: 1.2, ease: "expo.out" }, 0.15)
      .from(q("[data-exam]"), { scale: 0, opacity: 0, stagger: 0.05, duration: 0.55, ease: "back.out(2.2)" }, 0.45)
      .from(q("[data-readout]"), { y: 24, opacity: 0, duration: 0.8, ease: "power3.out" }, 0.6);
    // The spec panel opens, then each row is ruled in and its words rise after the line.
    gsap
      .timeline({ scrollTrigger: { trigger: q("[data-modules]")[0], start: "top 85%", toggleActions: "play none none reverse" } })
      .fromTo(
        q("[data-modules]"),
        { clipPath: "inset(0% 0% 100% 0% round 28px)" },
        { clipPath: "inset(0% 0% 0% 0% round 28px)", duration: 1.1, ease: "expo.out" },
        0,
      )
      .from(q("[data-spec-line]"), { scaleX: 0, transformOrigin: "0% 50%", stagger: 0.12, duration: 0.7, ease: "power2.inOut" }, 0.2)
      .from(q("[data-spec-icon]"), { scale: 0.4, rotation: -30, opacity: 0, stagger: 0.12, duration: 0.6, ease: "back.out(2)" }, 0.3)
      .from(q("[data-spec-word]"), { y: 18, opacity: 0, stagger: 0.06, duration: 0.6, ease: "power3.out" }, 0.35);

    // Pointer light: a soft glow follows the cursor across the console.
    const consoleEl = q<HTMLElement>("[data-console]")[0];
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let offLight = () => {};
    if (wide && fine && consoleEl) {
      const lx = gsap.quickTo(consoleEl, "--lx", { duration: 0.35, ease: "power3" });
      const ly = gsap.quickTo(consoleEl, "--ly", { duration: 0.35, ease: "power3" });
      const move = (e: globalThis.PointerEvent) => {
        const b = consoleEl.getBoundingClientRect();
        lx(((e.clientX - b.left) / b.width) * 100);
        ly(((e.clientY - b.top) / b.height) * 100);
      };
      consoleEl.addEventListener("pointermove", move);
      offLight = () => consoleEl.removeEventListener("pointermove", move);
    }
    gsap.fromTo(
      q("[data-console-img]"),
      { yPercent: -6 },
      { yPercent: 6, ease: "none", scrollTrigger: { trigger: dial, start: "top bottom", end: "bottom top", scrub: true } },
    );
    // Ignition: a full sweep, then the needle settles on the current pick.
    ScrollTrigger.create({
      trigger: dial,
      start: "top 70%",
      once: true,
      onEnter: () => {
        if (ignited.current) return;
        ignited.current = true;
        anim.current?.kill();
        anim.current = gsap
          .timeline({ delay: 0.5 })
          .to(angle.current, { a: END, duration: 0.95, ease: "power2.inOut", onUpdate: render })
          .to(angle.current, { a: stop(activeRef.current), duration: 1.4, ease: "elastic.out(1, 0.45)", onUpdate: render });
      },
    });
    return () => offLight();
  });

  return (
    <div id="home-test-prep" data-tone="light" className="ody-scene">
      <section ref={rootRef} data-sheet className="relative isolate overflow-hidden bg-[#f3f8fa] py-20 lg:py-28">
        <div aria-hidden className="ody-mosaic-bg absolute inset-0 -z-10" />
        <ContainerWrapper>
          <SceneHeader eyebrow={data.eyebrow} title={data.title} subtitle={data.description} align="split" />

          <div className="mt-10 grid grid-cols-1 gap-6 lg:mt-14 lg:grid-cols-12 lg:gap-8">
            {/* Console with the gauge */}
            <div data-console className="ody-console relative isolate overflow-hidden rounded-[32px] bg-[#0b1f33] px-4 pb-7 pt-6 sm:px-8 sm:py-8 lg:col-span-7">
              <div aria-hidden className="absolute inset-0 -z-10">
                <div data-console-img className="absolute -inset-y-[8%] inset-x-0">
                  <Image
                    src={data.heroImage}
                    alt="Students preparing for English and aptitude tests with laptops in a modern classroom"
                    fill
                    className="object-cover object-center opacity-[0.22] mix-blend-luminosity"
                    sizes="(max-width: 1024px) 100vw, 56vw"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-b from-[#0b1f33]/70 via-[#0b1f33]/55 to-[#0b1f33]/90" />
                <div className="ody-console-glow absolute inset-0" />
                <div className="ody-stars absolute inset-0 opacity-30" />
              </div>

              <div data-dial className="@container relative mx-auto w-full max-w-[540px]">
                <div
                  ref={faceRef}
                  role="tablist"
                  aria-label="Select test type"
                  className="ody-dial relative aspect-square w-full select-none"
                  onPointerDown={onDown}
                  onPointerMove={onMove}
                  onPointerUp={onUp}
                  onPointerCancel={() => (drag.current = null)}
                >
                  <svg aria-hidden viewBox="0 0 400 400" className="absolute inset-0 h-full w-full overflow-visible">
                    <defs>
                      <linearGradient id="ody-gauge-grad" x1="0" y1="1" x2="1" y2="0">
                        <stop offset="0" stopColor="#00999e" />
                        <stop offset="1" stopColor="#8ce3d9" />
                      </linearGradient>
                      <radialGradient id="ody-gauge-face">
                        <stop offset="0" stopColor="#15375a" />
                        <stop offset="1" stopColor="#0b1f33" />
                      </radialGradient>
                    </defs>
                    <g data-dial-ring>
                      <circle cx={C} cy={C} r="146" fill="url(#ody-gauge-face)" className="ody-dial-face" />
                      <circle cx={C} cy={C} r="146" fill="none" stroke="rgba(140,227,217,0.14)" strokeWidth="1" />
                      <path d={ARC_D} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="10" strokeLinecap="round" />
                      <path
                        ref={arcRef}
                        d={ARC_D}
                        pathLength={SWEEP}
                        fill="none"
                        stroke="url(#ody-gauge-grad)"
                        strokeWidth="10"
                        strokeLinecap="round"
                        strokeDasharray={SWEEP}
                        strokeDashoffset={SWEEP}
                        className="ody-dial-arc"
                      />
                      {TICKS.map((t) => {
                        const major = tests.some((_, i) => Math.abs(stop(i) - t) < 0.01);
                        const [x1, y1] = polar(t, R_TICK);
                        const [x2, y2] = polar(t, R_TICK + (major ? 13 : 7));
                        return (
                          <line
                            key={t}
                            data-tick={t}
                            data-major={major ? "1" : undefined}
                            x1={x1.toFixed(2)}
                            y1={y1.toFixed(2)}
                            x2={x2.toFixed(2)}
                            y2={y2.toFixed(2)}
                            className="ody-dial-tick"
                          />
                        );
                      })}
                    </g>
                    <g ref={needleRef} transform={`rotate(${START} ${C} ${C})`}>
                      <line data-grab x1={C} y1={C + 14} x2={C} y2={C - NEEDLE} stroke="transparent" strokeWidth="34" className="ody-grab" />
                      <path d={`M${C - 5} ${C + 16} L${C - 1.5} ${C - NEEDLE} L${C + 1.5} ${C - NEEDLE} L${C + 5} ${C + 16} Z`} className="ody-needle-body" />
                      <circle cx={C} cy={C - NEEDLE + 2} r="3.2" className="ody-needle-tip" />
                    </g>
                    <circle data-grab cx={C} cy={C} r="15" className="ody-needle-hub ody-grab" />
                    <circle cx={C} cy={C} r="5" fill="#0b1f33" />
                  </svg>

                  {tests.map((t, i) => {
                    const deg = stop(i);
                    const on = i === active;
                    return (
                      <button
                        key={t.id}
                        ref={(el) => {
                          tabRefs.current[i] = el;
                        }}
                        data-exam
                        type="button"
                        role="tab"
                        id={`arena-tab-${t.id}`}
                        aria-selected={on}
                        aria-controls="arena-panel"
                        tabIndex={on ? 0 : -1}
                        onClick={() => choose(i)}
                        onKeyDown={(e) => onKey(e, i)}
                        data-on={on ? "1" : undefined}
                        className="ody-exam"
                        style={{ left: `${50 + LABEL_R * Math.sin(rad(deg))}%`, top: `${50 - LABEL_R * Math.cos(rad(deg))}%` }}
                      >
                        <span className="ody-exam-name">{t.name}</span>
                        <span className="ody-exam-target">{t.target}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Readout: in the open gap under the hub, or below the dial on phones. */}
                <div
                  id="arena-panel"
                  role="tabpanel"
                  aria-labelledby={`arena-tab-${current.id}`}
                  data-readout
                  className="relative -mt-12 text-center sm:pointer-events-none sm:absolute sm:inset-x-[22%] sm:top-[57%] sm:mt-0"
                >
                  <div key={current.id} className="ody-readout">
                    <p className="text-[0.68rem] font-black uppercase tracking-[0.2em] text-[#8ce3d9] sm:text-[0.7rem]">{current.statEyebrow}</p>
                    <p className="mt-1.5 whitespace-nowrap text-[clamp(1.9rem,8cqw,2.9rem)] font-black leading-none tracking-tight text-white">
                      <RollingStat value={current.statValue} />
                    </p>
                    <p className="mt-2 text-[0.88rem] leading-snug text-white/70">After Taksheela coaching</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Modules */}
            <div className="flex min-w-0 flex-col gap-4 lg:col-span-5">
              <ul data-modules className="ody-spec">
                {features.map((f) => {
                  const Icon = ICONS[f.icon] ?? FaClipboardList;
                  return (
                    <li key={f.id} data-module className="ody-spec-row">
                      <span aria-hidden data-spec-line className="ody-spec-line" />
                      <span aria-hidden data-spec-icon className="ody-spec-icon">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span data-spec-word className="ody-spec-title">
                          {f.title}
                        </span>
                        <span data-spec-word className="ody-spec-text">
                          {f.description}
                        </span>
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-auto pt-2">
                <ModalTrigger
                  variant="custom"
                  className="ody-cta inline-flex min-h-14 w-full items-center justify-center rounded-full bg-primary-button px-8 py-3.5 text-base font-bold text-white shadow-[0_12px_28px_-12px_rgba(0,153,158,0.9)] transition-colors hover:bg-primary-button-hover sm:text-lg"
                >
                  Book a Free Counsellor{" "}
                  <span className="ml-1 inline-block text-2xl leading-none" aria-hidden>
                    ›
                  </span>
                </ModalTrigger>
              </div>
            </div>
          </div>
        </ContainerWrapper>
      </section>
    </div>
  );
}
