"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import Image from "next/image";
import BannerPill from "@/components/BannerPill";
import ContainerWrapper from "../ContainerWrapper";
import ModalTrigger from "@/components/ModalTrigger";
import { baseUrl } from "@/utils/config";
import fallbackBannerImage from "@/assets/doctor.png";
import { globalReachDestinations } from "@/constants/home";
import { useInView, usePageVisible, useReducedMotion } from "./motion/hooks";

interface BannerItem {
  id: string;
  category?: string;
  href?: string;
  title: string;
  content: string;
  image: string;
}

type ApiBannerRow = {
  _id: string;
  category?: string;
  title?: string;
  content?: string;
  subContent?: string;
  bannerImg?: string;
};

const DEFAULT_CATEGORY = "TEST PREPARATION";
const FALLBACK_BODY =
  "Expert coaching for IELTS, TOEFL, PTE, GRE, GMAT, SAT & DUOLINGO. Personalised study plans with certified trainers online and at centres across India.";
const FALLBACK_BANNER: BannerItem = {
  id: "fallback-banner",
  category: "MBBS ABROAD",
  href: "/mbbs",
  title: "Become globally recognised doctor <span>from ₹20 Lakhs</span>",
  content:
    "End-to-end MBBS abroad support across Russia, Georgia, Kazakhstan, Kyrgyzstan & Uzbekistan with transparent fees, visa guidance and trusted university admissions.",
  image: fallbackBannerImage.src,
};

/** How long each slide stays (the tab's progress line runs for this long). */
const SLIDE_MS = 6500;

/** Destination tags that float around the window (decorative depth layer). */
const WINDOW_TAGS = ["UK", "DE", "CA", "AU"]
  .map((code) => globalReachDestinations.find((d) => d.code === code)?.name)
  .filter(Boolean) as string[];

function getCategoryHref(category?: string): string | undefined {
  const normalizedCategory = category?.trim().toLowerCase() ?? "";

  if (normalizedCategory.includes("study abroad")) return "/study-abroad";
  if (normalizedCategory.includes("mbbs")) return "/mbbs";
  if (normalizedCategory.includes("immersion")) return "/immersion";
  if (normalizedCategory.includes("international engagement")) {
    return "/international-relation";
  }
  if (normalizedCategory.includes("test")) return "/test";

  return undefined;
}

function mapApiRowToBanner(row: ApiBannerRow): BannerItem | null {
  const image = row.bannerImg?.trim();
  if (!image) return null;
  return {
    id: row._id,
    category: row.category ?? row.title ?? undefined,
    href: getCategoryHref(row.category ?? row.title),
    title: row.title ?? row.content ?? "",
    content: row.content ?? row.subContent ?? "",
    image,
  };
}

function BannerHeroTitle({ title }: { title: string }) {
  const trimmed = title.trim();
  const isHtml = trimmed.includes("<") && trimmed.includes(">");
  if (isHtml) {
    return (
      <h2
        className="fx-hero-title"
        dangerouslySetInnerHTML={{ __html: trimmed }}
      />
    );
  }
  return <h2 className="fx-hero-title">{trimmed}</h2>;
}

function Chevron({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden focusable="false">
      <path
        d={dir === "prev" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * The hero: the current slide's story on the left and the view from a window
 * seat on the right. Slides change with a shade-lift wipe in the window and a
 * masked reveal of the copy; a thin line in the active tab shows the time left.
 * Autoplay stops for hover, keyboard focus, a background tab, an off-screen
 * hero, or reduced motion.
 */
function HeroSlides({ slides }: { slides: BannerItem[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [rawIndex, setIndex] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [hold, setHold] = useState(false);
  const reduced = useReducedMotion();
  const visible = usePageVisible();
  const inView = useInView(rootRef);
  const swipe = useRef<{ x: number; y: number; id: number } | null>(null);

  const count = slides.length;
  const index = rawIndex % count;
  const slide = slides[index];
  const running = count > 1 && !hold && !reduced && visible && inView;

  const go = (next: number) => {
    const target = ((next % count) + count) % count;
    if (target === index) return;
    setPrevious(index);
    setIndex(target);
  };

  // Without motion there is no progress line to finish, so a timer advances.
  useEffect(() => {
    if (!reduced || count < 2) return;
    const id = window.setTimeout(() => go(index + 1), SLIDE_MS * 1.4);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, index, count]);

  const onPointerDown = (event: ReactPointerEvent) => {
    if (event.pointerType === "mouse") return;
    swipe.current = { x: event.clientX, y: event.clientY, id: event.pointerId };
  };
  const onPointerUp = (event: ReactPointerEvent) => {
    const start = swipe.current;
    swipe.current = null;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3)
      go(index + (dx < 0 ? 1 : -1));
  };

  const category = (slide.category || DEFAULT_CATEGORY).toUpperCase();
  const body = slide.content || FALLBACK_BODY;

  return (
    <div
      ref={rootRef}
      className="fx-hero-stage"
      data-running={running || undefined}
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocusCapture={() => setHold(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHold(false);
      }}
    >
      <ContainerWrapper className="fx-hero-grid">
        <div className="fx-hero-copy">
          <div
            className="fx-hero-copy-slide"
            key={slide.id}
            aria-live={hold ? "polite" : "off"}
          >
            <div className="fx-hero-line fx-hero-pill">
              <BannerPill
                href={slide.href}
                ariaLabel={slide.href ? `Explore ${category}` : undefined}
              >
                {category}
              </BannerPill>
            </div>
            <div className="fx-hero-line">
              <BannerHeroTitle title={slide.title} />
            </div>
            <p className="fx-hero-line fx-hero-body">{body}</p>
          </div>

          <div className="fx-hero-ctas">
            <a href="tel:+919831241212" data-magnetic className="fx-btn fx-btn--teal">
              📞 Need Help Registering for an Event?
            </a>
            <ModalTrigger
              variant="custom"
              text="Free Consultation"
              aria-label="Book a free consultation"
              data-magnetic
              className="fx-btn fx-btn--navy"
            />
          </div>

          {count > 1 && (
            <div className="fx-hero-controls">
              <div className="fx-hero-tabs" role="group" aria-label="Choose a slide">
                {slides.map((item, i) => (
                  <button
                    key={item.id}
                    type="button"
                    className="fx-hero-tab"
                    aria-current={i === index ? "true" : undefined}
                    aria-label={`Slide ${i + 1} of ${count}: ${(item.category || DEFAULT_CATEGORY).toLowerCase()}`}
                    onClick={() => go(i)}
                  >
                    <span className="fx-hero-tab-num" aria-hidden>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="fx-hero-tab-track" aria-hidden>
                      {i === index && (
                        <i
                          key={`${item.id}-${rawIndex}`}
                          onAnimationEnd={() => {
                            // Reduced motion has its own, slower timer.
                            if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
                              go(index + 1);
                          }}
                        />
                      )}
                    </span>
                  </button>
                ))}
              </div>
              <div className="fx-hero-arrows">
                <button type="button" className="fx-round" aria-label="Previous slide" onClick={() => go(index - 1)}>
                  <Chevron dir="prev" />
                </button>
                <button type="button" className="fx-round" aria-label="Next slide" onClick={() => go(index + 1)}>
                  <Chevron dir="next" />
                </button>
              </div>
            </div>
          )}
        </div>

        <div
          className="fx-hero-visual"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => (swipe.current = null)}
        >
          <div className="fx-window">
            <div className="fx-window-glass">
              {slides.map((item, i) => (
                <div
                  key={item.id}
                  className="fx-window-img"
                  data-state={i === index ? "active" : i === previous ? "leaving" : "idle"}
                >
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    priority={i === 0}
                    loading={i === 0 ? "eager" : "lazy"}
                    sizes="(max-width: 767px) 70vw, 36vw"
                    className="object-cover object-center"
                  />
                </div>
              ))}
              <span className="fx-window-cloud fx-window-cloud--a" aria-hidden />
              <span className="fx-window-cloud fx-window-cloud--b" aria-hidden />
              <span className="fx-window-glare" aria-hidden />
              <span className="fx-window-shade" aria-hidden />
            </div>
            <i className="fx-route-origin" data-route-origin aria-hidden />
          </div>
          <ul className="fx-window-tags" aria-hidden>
            {WINDOW_TAGS.map((name, i) => (
              <li key={name} style={{ ["--i" as string]: i }}>
                <svg viewBox="0 0 24 24" width="12" height="12" focusable="false">
                  <path
                    d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"
                    fill="currentColor"
                    transform="rotate(90 12 12)"
                  />
                </svg>
                {name}
              </li>
            ))}
          </ul>
        </div>
      </ContainerWrapper>
    </div>
  );
}

export default function Banner() {
  const [banners, setBanners] = useState<BannerItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        if (!baseUrl) return;
        const res = await fetch(`${baseUrl}web-banner`);
        if (!res.ok) throw new Error(`Banner request failed: ${res.status}`);
        const data: { data?: { formattedData?: ApiBannerRow[] } } =
          await res.json();
        const rows = data?.data?.formattedData;
        if (!Array.isArray(rows) || cancelled) return;

        const next: BannerItem[] = [];
        for (const row of rows) {
          const item = mapApiRowToBanner(row);
          if (item) next.push(item);
        }
        if (!cancelled) setBanners(next);
      } catch (err) {
        if (!cancelled) console.warn("Using the home banner fallback.", err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const slides = !loading && banners.length > 0 ? banners : [FALLBACK_BANNER];
  return <HeroSlides slides={slides} />;
}
