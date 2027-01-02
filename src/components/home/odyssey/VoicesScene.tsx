"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { FaQuoteLeft } from "react-icons/fa";
import ContainerWrapper from "@/components/ContainerWrapper";
import { baseUrl } from "@/utils/config";
import { initialFromName, normalizeWebTestimonial, type TestimonialViewModel, type TestimonialWebRaw } from "@/utils/testimonialWeb";
import SceneHeader from "./SceneHeader";
import { gsap, MQ, SplitText, requestRefresh, useScene, headReveal, enterAt } from "./motion";
import { ORDER } from "./chapters";

const SECTION_EYEBROW = "TRIUMPH TALES";
const SECTION_TITLE = "What Our Students Say About Taksheela";
const SECTION_SUB =
  "As trusted abroad education consultants in India, Taksheela has placed 3,000+ students globally across 30+ countries. Here is what some of them have to say.";
const AUTOPLAY_MS = 7000;

function Avatar({ item, size }: { item: TestimonialViewModel; size: number }) {
  const [failed, setFailed] = useState(false);
  const url = item.studentImage?.trim();
  return url && !failed ? (
    <Image src={url} alt="" fill sizes={`${size}px`} className="object-cover" onError={() => setFailed(true)} />
  ) : (
    <span className="flex h-full w-full items-center justify-center bg-[#00999e] text-lg font-black text-white">{initialFromName(item.studentName)}</span>
  );
}

/**
 * Triumph tales: night has fallen over the globe (drawn by the stage behind),
 * and the students sit along its horizon. The one in focus speaks in large
 * type; pick another, let it tour on its own, or use the arrow keys.
 */
export default function VoicesScene() {
  const [testimonials, setTestimonials] = useState<TestimonialViewModel[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [active, setActive] = useState(0);
  const [hold, setHold] = useState(false);
  const [inView, setInView] = useState(false);
  const [motionOK, setMotionOK] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const first = useRef(true);
  const n = testimonials.length;

  const load = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      if (!baseUrl) throw new Error("Testimonials API URL is not configured");
      const response = await fetch(`${baseUrl}testimonial/web`, {
        method: "POST",
        cache: "no-store",
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw new Error(`Testimonials request failed: ${response.status}`);
      const result = await response.json();
      if (!result?.success || !Array.isArray(result.data)) throw new Error("Invalid testimonials response");
      setTestimonials((result.data as TestimonialWebRaw[]).map((row) => normalizeWebTestimonial(row)));
    } catch {
      setError(true);
      setTestimonials([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    requestRefresh();
  }, [n, loading, error]);

  useEffect(() => {
    setMotionOK(window.matchMedia(MQ.motion).matches);
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const choose = (i: number, focus = false) => {
    if (!n) return;
    const next = ((i % n) + n) % n;
    setActive(next);
    if (focus) tabRefs.current[next]?.focus();
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const map: Record<string, number> = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: n - 1 };
    if (!(e.key in map)) return;
    e.preventDefault();
    choose(map[e.key], true);
  };

  // Tour on its own while visible, unless the visitor is reading or pointing.
  const autoplay = motionOK && inView && !hold && n > 1;
  useEffect(() => {
    if (!autoplay) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % n), AUTOPLAY_MS);
    return () => window.clearTimeout(t);
  }, [autoplay, active, n]);

  // Keep the chosen face in view in the (phone) scroller, without moving the page.
  useEffect(() => {
    const tab = tabRefs.current[active];
    const rail = tab?.closest<HTMLElement>("[data-faces]");
    if (!tab || !rail || rail.scrollWidth <= rail.clientWidth + 2) return;
    rail.scrollTo({ left: tab.offsetLeft - rail.clientWidth / 2 + tab.offsetWidth / 2, behavior: motionOK ? "smooth" : "auto" });
  }, [active, motionOK]);

  // A new voice: its lines rise out of their masks, name and details follow.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const stage = stageRef.current;
    const quote = stage?.querySelector<HTMLElement>("[data-on] [data-quote]");
    if (!stage || !quote || !window.matchMedia(MQ.motion).matches) return;
    const split = SplitText.create(quote, { type: "lines", mask: "lines" });
    const tl = gsap.timeline();
    tl.from(split.lines, { yPercent: 105, duration: 0.85, stagger: 0.045, ease: "expo.out" }).from(
      stage.querySelectorAll("[data-on] [data-meta]"),
      { y: 14, opacity: 0, duration: 0.6, ease: "power3.out" },
      0.15,
    );
    return () => {
      tl.kill();
      split.revert();
    };
  }, [active]);

  useScene(
    rootRef,
    ORDER["home-testimonials"],
    ({ wide, root }) => {
      const q = gsap.utils.selector(root);
      headReveal(root, { scrollTrigger: enterAt(root, "top 72%") });
      if (!q("[data-face]").length) return;
      // The students rise over the horizon one after another, like stars coming out.
      gsap.from(q("[data-face]"), {
        y: 70,
        opacity: 0,
        scale: 0.6,
        stagger: { each: 0.05, from: "center" },
        duration: 1,
        ease: "expo.out",
        scrollTrigger: enterAt(q("[data-faces]")[0], "top 95%"),
      });
      gsap.from(q("[data-stage]"), { y: 40, opacity: 0, duration: 1.1, ease: "power3.out", scrollTrigger: enterAt(q("[data-stage]")[0], "top 88%") });
      // The arc of faces drifts a touch across as the page moves.
      if (wide) {
        gsap.fromTo(q("[data-faces-row]"), { xPercent: 2.5 }, { xPercent: -2.5, ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true } });
      }
    },
    [n],
  );

  const current = testimonials[active];

  return (
    <div id="home-testimonials" data-tone="dark" className="ody-scene">
      <section
        ref={rootRef}
        data-globe="voices"
        className="ody-voices relative isolate overflow-hidden pb-16 pt-20 text-white lg:pb-24 lg:pt-28"
        onPointerEnter={() => setHold(true)}
        onPointerLeave={() => setHold(false)}
        onFocusCapture={() => setHold(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHold(false);
        }}
      >
        <div aria-hidden className="ody-stars absolute inset-0 -z-10 opacity-60" />

        <ContainerWrapper>
          <SceneHeader eyebrow={SECTION_EYEBROW} title={SECTION_TITLE} subtitle={SECTION_SUB} tone="dark" align="split" size="md" />

          {loading ? (
            <div className="flex w-full justify-center py-16" role="status" aria-busy="true">
              <span className="ody-spinner" aria-hidden />
              <span className="sr-only">Loading testimonials</span>
            </div>
          ) : error ? (
            <div className="w-full py-14 text-center" role="status">
              <p className="text-lg text-white/80">Testimonials could not be loaded. Please try again.</p>
              <button
                type="button"
                onClick={load}
                className="mt-4 rounded-full bg-primary-button px-6 py-2 font-semibold text-white transition hover:bg-primary-button-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Retry
              </button>
            </div>
          ) : n > 0 && current ? (
            <>
              {/* All voices share one cell, so the stage keeps the tallest height and never jumps. */}
              <div ref={stageRef} data-stage className="ody-voice-stage mt-12 grid lg:mt-16">
                {testimonials.map((t, i) => {
                  const detail = [t.course, t.university].filter(Boolean).join(" · ");
                  return (
                    <figure
                      key={t.id}
                      id={`voice-panel-${t.id}`}
                      role="tabpanel"
                      aria-labelledby={`voice-tab-${t.id}`}
                      data-on={i === active ? "1" : undefined}
                      className="ody-voice"
                    >
                      <FaQuoteLeft aria-hidden className="ody-voice-mark" />
                      <blockquote data-quote className="ody-voice-quote">
                        {t.paragraph}
                      </blockquote>
                      <figcaption data-meta className="ody-voice-meta">
                        <span className="ody-voice-photo">
                          <Avatar item={t} size={64} />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[1.1rem] font-black leading-tight text-white sm:text-[1.2rem]">{t.studentName}</span>
                          {detail ? <span className="mt-1 block text-[0.95rem] leading-snug text-white/75">{detail}</span> : null}
                          <span className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">
                            <span className="text-[1rem] tracking-[0.12em] text-[#8ce3d9]" role="img" aria-label={`Rating ${t.rating} out of 5`}>
                              {Array.from({ length: 5 }, (_, k) => (k < t.rating ? "★" : "☆")).join("")}
                            </span>
                            {t.countryBadge ? (
                              <span className="inline-flex items-center gap-1.5 text-[0.85rem] font-semibold text-white/80">
                                <span aria-hidden>{t.countryBadge.flag}</span>
                                {t.countryBadge.label}
                              </span>
                            ) : null}
                          </span>
                        </span>
                      </figcaption>
                    </figure>
                  );
                })}
              </div>

              {/* The horizon of faces: tabs that pick the voice above. */}
              <div data-faces className="ody-faces -mx-4 mt-10 overflow-x-auto px-4 pb-4 pt-8 [scrollbar-width:none] sm:mx-0 sm:px-0 lg:mt-12 [&::-webkit-scrollbar]:hidden">
                <div data-faces-row role="tablist" aria-label="Student testimonials" className="ody-faces-row">
                  {testimonials.map((t, i) => {
                    const on = i === active;
                    const mid = (n - 1) / 2;
                    const d = mid ? (i - mid) / mid : 0;
                    return (
                      // GSAP moves the wrapper; CSS keeps the curve and the hover scale on the button.
                      <span key={t.id} data-face className="ody-face-slot">
                      <button
                        ref={(el) => {
                          tabRefs.current[i] = el;
                        }}
                        type="button"
                        role="tab"
                        id={`voice-tab-${t.id}`}
                        aria-selected={on}
                        aria-controls={`voice-panel-${t.id}`}
                        aria-label={t.studentName}
                        tabIndex={on ? 0 : -1}
                        onClick={() => choose(i)}
                        onKeyDown={(e) => onKey(e, i)}
                        data-on={on ? "1" : undefined}
                        className="ody-face"
                        style={{ ["--arc" as string]: (d * d).toFixed(3) }}
                      >
                        <span className="ody-face-photo">
                          <Avatar item={t} size={72} />
                        </span>
                        {on && autoplay ? (
                          <svg aria-hidden viewBox="0 0 40 40" className="ody-face-timer">
                            <circle key={active} cx="20" cy="20" r="18.5" pathLength={1} style={{ animationDuration: `${AUTOPLAY_MS}ms` }} />
                          </svg>
                        ) : null}
                      </button>
                      </span>
                    );
                  })}
                </div>
              </div>
            </>
          ) : (
            <div className="w-full py-14 text-center">
              <p className="text-lg text-white/80">No testimonials are available at the moment.</p>
            </div>
          )}
        </ContainerWrapper>
      </section>
    </div>
  );
}
