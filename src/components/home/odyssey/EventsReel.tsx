"use client";

import { useEffect, useRef } from "react";
import ContainerWrapper from "@/components/ContainerWrapper";
import WebinarCard from "@/components/WebinarCard";
import EventActions from "@/components/home/EventActions";
import type { EventData } from "@/components/home/Webinar";
import SceneHeader from "./SceneHeader";
import { gsap, MQ, clamp, useScene, headReveal, enterAt } from "./motion";
import { ShelfButtons, ShelfProgress, useShelf } from "./Shelf";
import { ORDER } from "./chapters";

const yearOf = (date?: string) => date?.match(/\d{4}/)?.[0] ?? "";

/**
 * Events on a timeline, newest first: cards hang from a dotted line that fills
 * in as you travel, a giant year behind them follows the first card in view,
 * photos drift inside their frames as the row moves, and Read More flips a
 * card over to its full story.
 */
export default function EventsReel({ events }: { events: EventData[] }) {
  const rootRef = useRef<HTMLElement>(null);
  const n = events.length;
  const { shelfRef, thumbRef, range, page, dragProps, atStart, atEnd } = useShelf(n);
  const year = yearOf(events[range[0]]?.date);

  // Photo parallax: each frame gets --px from its distance to the shelf's centre.
  useEffect(() => {
    const shelf = shelfRef.current;
    if (!shelf || !window.matchMedia(MQ.motion).matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = shelf.scrollLeft + shelf.clientWidth / 2;
      for (const el of Array.from(shelf.children) as HTMLElement[]) {
        const d = (el.offsetLeft + el.offsetWidth / 2 - mid) / shelf.clientWidth;
        el.style.setProperty("--px", (clamp(d, -1, 1) * -7).toFixed(2));
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    shelf.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      shelf.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [shelfRef, n]);

  useScene(
    rootRef,
    ORDER["home-events"],
    ({ wide, root }) => {
      const q = gsap.utils.selector(root);
      headReveal(root, { scrollTrigger: enterAt(root, "top 78%") });
      const k = wide ? 4 : 2;
      const cards = q("[data-frame-card]") as HTMLElement[];
      gsap
        .timeline({ scrollTrigger: enterAt(shelfRef.current, "top 85%") })
        .from(q("[data-year]"), { yPercent: 35, opacity: 0, duration: 1.4, ease: "expo.out" }, 0)
        .from(q("[data-tl-line]").slice(0, k + 1), { scaleX: 0, transformOrigin: "0% 50%", stagger: 0.12, duration: 0.7, ease: "power2.inOut" }, 0)
        .from(q("[data-tl-dot]").slice(0, k), { scale: 0, stagger: 0.12, duration: 0.5, ease: "back.out(2.4)" }, 0.15)
        // Dealt in from the right like cards off a deck.
        .from(cards.slice(0, k), { x: wide ? 260 : 120, rotation: 7, opacity: 0, stagger: 0.1, duration: 1.15, ease: "power4.out" }, 0.1)
        .from(q("[data-progress]"), { opacity: 0, y: 16, duration: 0.8, ease: "power3.out" }, 0.55);

      if (!wide) return;
      // Cards lean toward the pointer.
      const offs = cards.map((card) => {
        gsap.set(card, { transformPerspective: 1100 });
        const rx = gsap.quickTo(card, "rotationX", { duration: 0.5, ease: "power3" });
        const ry = gsap.quickTo(card, "rotationY", { duration: 0.5, ease: "power3" });
        const move = (e: PointerEvent) => {
          const b = card.getBoundingClientRect();
          ry(((e.clientX - b.left) / b.width - 0.5) * 9);
          rx(-((e.clientY - b.top) / b.height - 0.5) * 7);
        };
        const leave = () => {
          rx(0);
          ry(0);
        };
        card.addEventListener("pointermove", move);
        card.addEventListener("pointerleave", leave);
        return () => {
          card.removeEventListener("pointermove", move);
          card.removeEventListener("pointerleave", leave);
        };
      });
      return () => offs.forEach((off) => off());
    },
    [n],
  );

  return (
    <div id="home-events" data-tone="light" className="ody-scene">
      <section ref={rootRef} data-sheet className="relative isolate w-full overflow-hidden bg-[#effdff] py-20 lg:py-28">
        <div aria-hidden className="ody-events-bg absolute inset-0 -z-10" />
        {year ? (
          <div aria-hidden data-year className="pointer-events-none absolute -right-4 top-10 -z-10 select-none lg:right-[2vw] lg:top-6">
            <span key={year} className="ody-ev-year">
              {year}
            </span>
          </div>
        ) : null}
        <ContainerWrapper>
          <div className="flex flex-col items-center gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
            <SceneHeader title="Webinar & Events" titleId="home-events-title" align="left" />
            {n > 0 ? (
              <div data-reveal className="flex shrink-0 items-center justify-center gap-3">
                <ShelfButtons page={page} atStart={atStart} atEnd={atEnd} label="events" />
              </div>
            ) : null}
          </div>
        </ContainerWrapper>

        {n > 0 ? (
          <>
            <div
              ref={shelfRef}
              role="region"
              aria-labelledby="home-events-title"
              className="ody-edge ody-shelf relative mt-8 flex gap-4 overflow-x-auto pb-14 pt-2 [scrollbar-width:none] max-lg:snap-x max-lg:snap-mandatory lg:mt-12 lg:gap-6 [&::-webkit-scrollbar]:hidden"
              {...dragProps}
            >
              {events.map((item, index) => (
                <div
                  key={`${item.title}-${index}`}
                  data-frame
                  data-seen={index <= range[1] ? "1" : undefined}
                  data-now={index === range[0] ? "1" : undefined}
                  className="ody-tl relative shrink-0 snap-start pt-10"
                >
                  <span aria-hidden data-tl-line className="ody-tl-line" />
                  <span aria-hidden data-tl-dot className="ody-tl-dot" />
                  <div data-frame-card>
                    <WebinarCard data={item} variant="reel" />
                  </div>
                </div>
              ))}
            </div>
            <ContainerWrapper>
              <ShelfProgress range={range} count={n} thumbRef={thumbRef} className="-mt-5" />
            </ContainerWrapper>
          </>
        ) : (
          <div className="py-6 text-center">
            <p className="text-lg text-[#26333f]">No Events are available at the moment..!</p>
          </div>
        )}
        <ContainerWrapper>
          <div className="mt-6 lg:mt-8">
            <EventActions showBrochure />
          </div>
        </ContainerWrapper>
      </section>
    </div>
  );
}
