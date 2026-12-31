"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import Slider from "react-slick";
import Image from "next/image";
import BannerPill from "@/components/BannerPill";
import ContainerWrapper from "../ContainerWrapper";
import ModalTrigger from "@/components/ModalTrigger";
import { baseUrl } from "@/utils/config";
import fallbackBannerImage from "@/assets/doctor.png";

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

const SLIDE_HEIGHT =
  "min-h-[620px] sm:min-h-[660px] md:min-h-[var(--home-banner-height,calc(100dvh-280px))]";
const SLICK_FULL_HEIGHT =
  "[&_.slick-slider]:relative [&_.slick-slider]:overflow-visible";
/** Pull dots inside the banner (slick-theme defaults to bottom:-25px, which clips below fixed-height heroes). */
const SLICK_DOTS =
  "[&_ul.slick-dots]:!relative [&_ul.slick-dots]:!inset-auto [&_ul.slick-dots]:!mt-0 [&_ul.slick-dots]:!mb-0 [&_ul.slick-dots]:!w-auto [&_ul.slick-dots]:!translate-none [&_li.slick-active>div]:!bg-[#00B2B8] [&_li.slick-active>div]:!opacity-100";
const TITLE_CLASS =
  "text-[#102b43] text-[clamp(1.75rem,4vw,2.5rem)] md:text-[clamp(2rem,4.8vh,3rem)] font-extrabold leading-[1.15] tracking-tight";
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

function BannerArrow({
  onClick,
  direction,
}: {
  onClick?: () => void;
  direction: "prev" | "next";
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "prev" ? "Previous slide" : "Next slide"}
      className="banner-mobile-arrow absolute bottom-4 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-[#00999E]/25 bg-white text-[#007c80] shadow-sm transition hover:bg-[#dcf5f2] md:hidden"
      style={direction === "prev" ? { right: "3.25rem" } : { right: "1rem" }}
    >
      <span className="text-lg leading-none" aria-hidden>
        {direction === "prev" ? "‹" : "›"}
      </span>
    </button>
  );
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
        className={`${TITLE_CLASS} [&_span]:text-[#00B2B8]`}
        dangerouslySetInnerHTML={{ __html: trimmed }}
      />
    );
  }
  return <h2 className={TITLE_CLASS}>{trimmed}</h2>;
}

function BannerFallback() {
  return (
    <div className={`relative w-full ${SLIDE_HEIGHT}`}>
      <BannerSlide item={FALLBACK_BANNER} priority isStatic />
    </div>
  );
}

function BannerSlide({
  item,
  priority = false,
  isStatic = false,
}: {
  item: BannerItem;
  priority?: boolean;
  /** A lone slide outside the carousel plays its entrance straight away. */
  isStatic?: boolean;
}) {
  const category = (item.category || DEFAULT_CATEGORY).toUpperCase();
  const body = item.content || FALLBACK_BODY;

  return (
    <div
      className={`hx-slide relative overflow-hidden bg-[#eaf8f6] ${SLIDE_HEIGHT}`}
      data-static={isStatic || undefined}
    >
      <div
        data-hx="image"
        className="absolute inset-x-0 top-0 h-[42%] overflow-hidden md:inset-y-0 md:left-[42%] md:right-0 md:h-full"
      >
        <Image
          src={item.image}
          alt=""
          fill
          className="object-cover object-center"
          priority={priority}
          loading={priority ? "eager" : "lazy"}
          sizes="(max-width: 767px) 100vw, 60vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#eaf8f6] via-transparent to-transparent md:bg-gradient-to-r md:from-[#eaf8f6] md:via-[#eaf8f6]/20 md:to-transparent" />
      </div>

      <div className="relative flex min-h-[620px] items-end px-0 pb-12 pt-[270px] sm:min-h-[660px] sm:pt-[300px] md:min-h-[var(--home-banner-height,calc(100dvh-280px))] md:items-center md:py-8">
        <ContainerWrapper className="w-full">
          <div
            data-hx="content"
            className="relative w-full min-w-0 md:w-[53%] lg:w-[48%]"
          >
            <div data-hx="pill" className="w-fit">
              <BannerPill
                href={item.href}
                ariaLabel={item.href ? `Explore ${category}` : undefined}
              >
                {category}
              </BannerPill>
            </div>

            <div data-hx="title" className="mt-4">
              <BannerHeroTitle title={item.title} />
            </div>

            <p
              data-hx="body"
              className="mt-3 max-w-xl text-sm leading-relaxed text-[#385762] sm:text-base"
            >
              {body}
            </p>
            <div
              data-hx="cta"
              className="mt-5 flex flex-wrap items-center gap-3"
            >
              <a
                href="tel:+919831241212"
                data-magnetic
                className="hx-shine inline-flex items-center justify-center gap-2 rounded-full bg-primary-button px-5 py-3 text-center text-sm font-bold text-white shadow-[0_8px_20px_rgba(0,153,158,0.22)] transition hover:bg-primary-button-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-button-hover"
              >
                📞 Need Help Registering for an Event?
              </a>
              <ModalTrigger
                variant="custom"
                text="Free Consultation"
                aria-label="Book a free consultation"
                data-magnetic
                className="hx-shine inline-flex items-center justify-center gap-2 rounded-full bg-primary-button px-5 py-3 text-center text-sm font-bold text-white shadow-[0_8px_20px_rgba(0,153,158,0.22)] transition hover:bg-primary-button-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-button-hover"
              />
            </div>
          </div>
        </ContainerWrapper>
      </div>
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

  const sliderSettings = useMemo(
    () => ({
      dots: true,
      infinite: true,
      speed: 700,
      slidesToShow: 1,
      adaptiveHeight: true,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 2500,
      fade: true,
      arrows: true,
      prevArrow: <BannerArrow direction="prev" />,
      nextArrow: <BannerArrow direction="next" />,
      appendDots: (dots: ReactNode) => (
        <div>
          {/* Mobile dots */}
          <div className="pointer-events-none absolute inset-x-0 bottom-1 z-30 flex justify-center px-4 md:hidden">
            <ul className="pointer-events-auto flex items-center justify-center gap-2">
              {dots}
            </ul>
          </div>
          {/* Laptop/Desktop dots */}
          <div className="pointer-events-none absolute inset-x-0 bottom-[18px] z-30 hidden justify-center px-4 md:flex">
            <ul className="pointer-events-auto flex items-center justify-center gap-2">
              {dots}
            </ul>
          </div>
        </div>
      ),
      customPaging: () => (
        <div className="h-[3px] w-8 rounded-full bg-[#007c80]/30 transition-all" />
      ),
    }),
    [],
  );

  if (loading) {
    return <BannerFallback />;
  }

  if (banners.length === 0) {
    return <BannerFallback />;
  }

  return (
    <>
      <div
        className={`relative w-full ${SLIDE_HEIGHT} ${SLICK_FULL_HEIGHT} ${SLICK_DOTS}`}
      >
        <Slider {...sliderSettings}>
          {banners.map((item, idx) => (
            <BannerSlide key={item.id} item={item} priority={idx === 0} />
          ))}
        </Slider>
      </div>
    </>
  );
}
