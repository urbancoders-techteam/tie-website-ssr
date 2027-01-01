"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import ContainerWrapper from "@/components/ContainerWrapper";
import TestimonialCard from "@/components/TestimonialCard";
import { baseUrl } from "@/utils/config";
import { normalizeWebTestimonial, type TestimonialViewModel, type TestimonialWebRaw } from "@/utils/testimonialWeb";
import SceneHeader from "./SceneHeader";
import { gsap, ScrollTrigger, clamp, pinIfFits, pinStart, registerPinned, requestRefresh, useScene, headReveal, enterAt } from "./motion";
import { ORDER } from "./chapters";

const SECTION_EYEBROW = "TRIUMPH TALES";
const SECTION_TITLE = "What Our Students Say About Taksheela";
const SECTION_SUB =
  "As trusted abroad education consultants in India, Taksheela has placed 3,000+ students globally across 30+ countries. Here is what some of them have to say.";

export default function VoicesScene() {
  const [testimonials, setTestimonials] = useState<TestimonialViewModel[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const rootRef = useRef<HTMLElement>(null);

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
  }, [testimonials.length, loading, error]);

  useScene(
    rootRef,
    ORDER["home-testimonials"],
    ({ wide, root, priority }) => {
      const q = gsap.utils.selector(root);
      headReveal(root, { scrollTrigger: enterAt(root, "top 72%") });

      const track = q<HTMLElement>("[data-track]")[0];
      const viewport = q<HTMLElement>("[data-viewport]")[0];
      const cards = q<HTMLElement>("[data-card]");
      if (!track || !viewport || cards.length === 0) return;

      const unpin = wide && track.scrollWidth - viewport.clientWidth >= 40 ? pinIfFits(root) : null;
      if (!unpin) {
        gsap.from(cards.slice(0, 4), {
          x: 80,
          opacity: 0,
          stagger: 0.08,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: viewport, start: "top 85%", toggleActions: "play none none reverse" },
        });
        return;
      }

      const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);

      const setters = cards.map((card) => ({
        rot: gsap.quickSetter(card, "rotationY", "deg"),
        z: gsap.quickSetter(card, "z", "px"),
        y: gsap.quickSetter(card, "y", "px"),
        o: gsap.quickSetter(card, "opacity"),
      }));

      const depth = () => {
        const x = Number(gsap.getProperty(track, "x"));
        const vw = viewport.clientWidth;
        cards.forEach((card, i) => {
          const center = card.offsetLeft + card.offsetWidth / 2 + x - vw / 2;
          const d = clamp(center / (vw * 0.55), -1.6, 1.6);
          const s = setters[i];
          s.rot(d * -12);
          s.z(-Math.abs(d) * 110);
          s.y(0);
          s.o(1 - Math.min(0.35, Math.abs(d) * 0.22));
        });
      };

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          start: pinStart,
          end: () => `+=${distance() + window.innerHeight * 0.15}`,
          pin: true,
          scrub: 0.8,
          refreshPriority: priority,
          invalidateOnRefresh: true,
          onRefresh: depth,
          onUpdate: depth,
        },
      });
      tl.to(track, { x: () => -distance(), duration: 1 }, 0)
        .to(q("[data-ghost]"), { xPercent: -28, duration: 1 }, 0)
        .to(q("[data-stars]"), { backgroundPositionX: "-480px", duration: 1 }, 0);
      depth();

      const st = tl.scrollTrigger as ScrollTrigger;
      const unregister = registerPinned(root, st, (target) => {
        const card = target.closest<HTMLElement>("[data-card]");
        if (!card) return 0;
        const max = distance();
        return max > 0 ? clamp((card.offsetLeft + card.offsetWidth / 2 - viewport.clientWidth / 2) / max, 0, 1) : 0;
      });
      return () => {
        unregister();
        unpin();
        gsap.set(track, { clearProps: "transform" });
        gsap.set(cards, { clearProps: "transform,opacity" });
      };
    },
    [testimonials.length],
    true,
  );

  return (
    <div id="home-testimonials" data-tone="dark" className="ody-scene">
      <section
        ref={rootRef}
        className="ody-voices relative isolate flex flex-col overflow-hidden bg-[#0b1f33] py-20 text-white lg:py-28"
      >
        <div data-stars aria-hidden className="ody-stars absolute inset-0 -z-10" />
        <p data-ghost aria-hidden className="ody-ghost absolute left-0 top-[52%] -z-10 -translate-y-1/2 whitespace-nowrap">
          {SECTION_EYEBROW} · {SECTION_EYEBROW}
        </p>

        <ContainerWrapper>
          <SceneHeader eyebrow={SECTION_EYEBROW} title={SECTION_TITLE} subtitle={SECTION_SUB} tone="dark" align="split" size="md" />
        </ContainerWrapper>

        <div data-viewport className="relative mt-10 flex min-h-0 flex-1 items-center lg:mt-[clamp(1rem,3vh,2.5rem)]" style={{ perspective: "1400px" }}>
          {loading ? (
            <div className="flex w-full justify-center py-12" role="status" aria-busy="true">
              <span className="ody-spinner" aria-hidden />
            </div>
          ) : error ? (
            <div className="w-full py-10 text-center" role="status">
              <p className="text-lg text-white/80">Testimonials could not be loaded. Please try again.</p>
              <button
                type="button"
                onClick={load}
                className="mt-4 rounded-full bg-primary-button px-6 py-2 font-semibold text-white transition hover:bg-primary-button-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Retry
              </button>
            </div>
          ) : testimonials.length > 0 ? (
            <div
              data-track
              role="region"
              aria-label="Student testimonials"
              className="ody-voice-track ody-edge flex w-full snap-x snap-mandatory gap-5 overflow-x-auto py-4 [scrollbar-width:none] lg:gap-7 lg:[transform-style:preserve-3d] [&::-webkit-scrollbar]:hidden"
            >
              {testimonials.map((item) => (
                <div
                  key={item.id}
                  data-card
                  className="w-[min(84vw,380px)] shrink-0 snap-center [transform-style:preserve-3d] lg:w-[min(30vw,400px)]"
                >
                  <TestimonialCard data={item} />
                </div>
              ))}
            </div>
          ) : (
            <div className="w-full py-10 text-center">
              <p className="text-lg text-white/80">No testimonials are available at the moment.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
