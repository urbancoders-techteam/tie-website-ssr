"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import type { TestimonialViewModel } from "@/utils/testimonialWeb";
import { initialFromName } from "@/utils/testimonialWeb";

/** Cards drawn behind the top one. */
const VISIBLE_BEHIND = 3;
const THROW_DISTANCE = 110;
const THROW_VELOCITY = 0.55;

function Avatar({ data }: { data: TestimonialViewModel }) {
  const [failed, setFailed] = useState(false);
  const url = data.studentImage?.trim();
  return (
    <span className="fx-pass-avatar">
      {url && !failed ? (
        <Image
          src={url}
          alt={`${data.studentName} photo`}
          fill
          sizes="56px"
          className="object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <span aria-hidden>{initialFromName(data.studentName)}</span>
      )}
    </span>
  );
}

function Pass({ data }: { data: TestimonialViewModel }) {
  const detail = [data.course, data.university].filter(Boolean).join(" · ");
  return (
    <>
      <div className="fx-pass-main">
        <svg className="fx-pass-quote" viewBox="0 0 48 36" aria-hidden focusable="false">
          <path
            d="M0 36V21.6C0 9.4 6.5 2.2 19.4 0l2 4.6C14.3 6.6 10.9 10.6 10.6 16.8H20V36H0zm27.9 0V21.6C27.9 9.4 34.4 2.2 47.3 0l2 4.6c-7.1 2-10.5 6-10.8 12.2h9.4V36H27.9z"
            fill="currentColor"
          />
        </svg>
        <p className="fx-pass-text">{data.paragraph}</p>
        <div className="fx-pass-person">
          <Avatar data={data} />
          <div className="min-w-0">
            <p className="fx-pass-name">{data.studentName}</p>
            {detail ? <p className="fx-pass-detail">{detail}</p> : null}
            <p className="fx-pass-stars" aria-label={`Rating ${data.rating} out of 5`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} aria-hidden>
                  {i < data.rating ? "★" : "☆"}
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>
      {data.countryBadge ? (
        <div className="fx-pass-stub">
          <span className="fx-pass-flag" aria-hidden>
            {data.countryBadge.flag}
          </span>
          <span className="fx-pass-badge">{data.countryBadge.label}</span>
        </div>
      ) : null}
    </>
  );
}

/**
 * Student stories as a deck of boarding passes. Drag (or swipe) the top pass
 * aside to throw it to the back of the deck; the buttons and the arrow keys do
 * the same. Only the top pass is exposed to assistive technology and keyboard
 * focus; every story stays in the DOM.
 */
export default function TestimonialDeck({
  testimonials,
}: {
  testimonials: TestimonialViewModel[];
}) {
  const count = testimonials.length;
  const [top, setTop] = useState(0);
  const [announce, setAnnounce] = useState(false);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const drag = useRef<{
    id: number;
    x: number;
    y: number;
    dx: number;
    t: number;
    v: number;
    locked: boolean | null;
  } | null>(null);
  const busy = useRef(false);

  const reduced = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const step = useCallback(
    (dir: 1 | -1, from = 0) => {
      if (count < 2 || busy.current) return;
      setAnnounce(true);
      const card = cardRefs.current[top];
      if (dir === 1 && card && !reduced() && card.animate) {
        busy.current = true;
        const sign = from < 0 ? -1 : 1;
        const anim = card.animate(
          [
            { transform: `translateX(${from}px) rotate(${from * 0.04}deg)` },
            {
              transform: `translateX(${sign * 115}%) rotate(${sign * 14}deg)`,
              opacity: 0,
            },
          ],
          { duration: 360, easing: "cubic-bezier(0.4, 0, 1, 1)" },
        );
        anim.onfinish = () => {
          card.style.transform = "";
          busy.current = false;
          setTop((t) => (t + 1) % count);
        };
        return;
      }
      setTop((t) => (t + dir + count) % count);
    },
    [count, top],
  );

  // Reset any inline drag transform when the top card changes.
  useEffect(() => {
    cardRefs.current.forEach((el) => {
      if (el) el.style.transform = "";
    });
  }, [top]);

  const onPointerDown = (event: ReactPointerEvent<HTMLElement>) => {
    if (busy.current || count < 2) return;
    if ((event.target as Element).closest("a, button")) return;
    drag.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      dx: 0,
      t: performance.now(),
      v: 0,
      locked: null,
    };
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    const dx = event.clientX - d.x;
    const dy = event.clientY - d.y;
    // Decide once whether this gesture is a horizontal drag or a page scroll.
    if (d.locked === null) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      d.locked = Math.abs(dx) > Math.abs(dy);
      if (d.locked) event.currentTarget.setPointerCapture(event.pointerId);
      else {
        drag.current = null;
        return;
      }
    }
    const now = performance.now();
    d.v = (dx - d.dx) / Math.max(1, now - d.t);
    d.t = now;
    d.dx = dx;
    event.currentTarget.style.transform = `translateX(${dx}px) rotate(${dx * 0.04}deg)`;
    event.currentTarget.dataset.dragging = "true";
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLElement>) => {
    const d = drag.current;
    drag.current = null;
    const card = event.currentTarget;
    delete card.dataset.dragging;
    if (!d || !d.locked) return;
    if (Math.abs(d.dx) > THROW_DISTANCE || Math.abs(d.v) > THROW_VELOCITY) {
      step(1, d.dx || (d.v > 0 ? 1 : -1));
      return;
    }
    // Not far enough: spring back.
    const from = card.style.transform;
    card.style.transform = "";
    if (from && card.animate && !reduced())
      card.animate([{ transform: from }, { transform: "none" }], {
        duration: 520,
        easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
      });
  };

  const onKeyDown = (event: ReactKeyboardEvent) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    }
  };

  return (
    <div className="fx-deck-wrap">
      <div
        className="fx-deck"
        role="group"
        aria-roledescription="carousel"
        aria-label="Student stories"
        onKeyDown={onKeyDown}
      >
        {testimonials.map((item, i) => {
          const pos = (i - top + count) % count;
          const hidden = pos > VISIBLE_BEHIND;
          const isTop = pos === 0;
          return (
            <article
              key={item.id}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className="fx-pass"
              data-pos={Math.min(pos, VISIBLE_BEHIND + 1)}
              style={{ ["--pos" as string]: Math.min(pos, VISIBLE_BEHIND + 1), zIndex: count - pos }}
              aria-hidden={!isTop || undefined}
              inert={!isTop || undefined}
              aria-label={isTop ? `Story ${i + 1} of ${count}` : undefined}
              aria-live={isTop && announce ? "polite" : undefined}
              onPointerDown={isTop ? onPointerDown : undefined}
              onPointerMove={isTop ? onPointerMove : undefined}
              onPointerUp={isTop ? onPointerUp : undefined}
              onPointerCancel={isTop ? onPointerUp : undefined}
              data-hidden={hidden || undefined}
            >
              <Pass data={item} />
            </article>
          );
        })}
      </div>

      {count > 1 && (
        <div className="fx-deck-controls">
          <button type="button" className="fx-round" aria-label="Previous story" onClick={() => step(-1)}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden focusable="false">
              <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <p className="fx-deck-count" aria-hidden>
            <b>{String(top + 1).padStart(2, "0")}</b>
            <span>/ {String(count).padStart(2, "0")}</span>
          </p>
          <button type="button" className="fx-round" aria-label="Next story" onClick={() => step(1)}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden focusable="false">
              <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <span className="fx-deck-hint" aria-hidden>
            Drag the pass
          </span>
        </div>
      )}
    </div>
  );
}
