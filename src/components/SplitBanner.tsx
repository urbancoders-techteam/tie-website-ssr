"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import BannerPill from "./BannerPill";
import ContainerWrapper from "./ContainerWrapper";

export const splitBannerButtonClass =
  "inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary-button px-6 py-3.5 text-center text-base font-bold leading-none text-white shadow-[0_10px_24px_rgba(0,153,158,0.22)] transition hover:bg-primary-button-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-button-hover sm:w-auto";

export type SplitBannerStat = {
  label: string;
  value: string;
};

type SplitBannerProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  image?: string | StaticImageData | null;
  imageAlt?: string;
  /** Used when the main image is missing or fails to load. */
  fallbackSrc?: string | null;
  actions?: ReactNode;
  stats?: SplitBannerStat[];
  priority?: boolean;
};

const SLIDE_MIN =
  "min-h-[620px] sm:min-h-[660px] md:min-h-[var(--split-banner-height,calc(100dvh-11rem))]";

function imageSource(image: SplitBannerProps["image"]) {
  if (!image) return "";
  return typeof image === "string" ? image.trim() : image.src;
}

export default function SplitBanner({
  eyebrow,
  title,
  description,
  image,
  imageAlt = "",
  fallbackSrc = null,
  actions,
  stats = [],
  priority = true,
}: SplitBannerProps) {
  const rootRef = useRef<HTMLElement>(null);
  const source = imageSource(image);
  const fallback = fallbackSrc?.trim() ?? "";
  const [activeSrc, setActiveSrc] = useState(source || fallback);

  useEffect(() => {
    setActiveSrc(source || fallback);
  }, [source, fallback]);

  useEffect(() => {
    const banner = rootRef.current;
    if (!banner) return;

    const updateHeight = () => {
      const top = banner.getBoundingClientRect().top + window.scrollY;
      const available = window.innerHeight - top;
      banner.style.setProperty("--split-banner-height", `${Math.max(480, available)}px`);
    };

    const observer = new ResizeObserver(updateHeight);
    const header = document.querySelector("header");
    if (header) observer.observe(header);
    window.addEventListener("resize", updateHeight);
    updateHeight();

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateHeight);
    };
  }, []);

  const showImage = Boolean(activeSrc);

  return (
    <section ref={rootRef} className="w-full">
      <div className={`relative overflow-hidden bg-[#eaf8f6] ${SLIDE_MIN}`}>
        {showImage ? (
          <div className="absolute inset-x-0 top-0 h-[42%] md:inset-y-0 md:left-[42%] md:right-0 md:h-full">
            <Image
              src={activeSrc}
              alt={imageAlt}
              fill
              priority={priority}
              className="object-cover object-center"
              sizes="(max-width: 767px) 100vw, 60vw"
              unoptimized={activeSrc.startsWith("http")}
              onError={() => {
                if (fallback && activeSrc !== fallback) {
                  setActiveSrc(fallback);
                  return;
                }
                setActiveSrc("");
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#eaf8f6] via-transparent to-transparent md:bg-gradient-to-r md:from-[#eaf8f6] md:via-[#eaf8f6]/20 md:to-transparent" />
          </div>
        ) : null}

        <div
          className={`relative flex px-0 md:items-center md:py-8 ${SLIDE_MIN} ${
            showImage
              ? "items-end pb-10 pt-[38%] sm:pb-12 md:items-center md:py-8 md:pt-8"
              : "items-center py-12 sm:py-16"
          }`}
        >
          <ContainerWrapper className="w-full">
            <div className="relative flex w-full min-w-0 flex-col gap-5 sm:gap-6 md:w-[53%] md:gap-6 lg:w-[48%] lg:gap-7">
              <BannerPill>{eyebrow}</BannerPill>
              <h1 className="text-balance text-[clamp(1.7rem,6.2vw,2.35rem)] font-extrabold leading-[1.2] tracking-[-0.02em] text-[#102b43] md:text-[clamp(1.85rem,4.4vh,2.75rem)] md:leading-[1.22]">
                {title}
              </h1>
              {description ? (
                <div className="-mt-1 line-clamp-4 max-w-xl text-sm leading-relaxed text-[#385762] sm:text-base">
                  {description}
                </div>
              ) : null}
              {actions ? (
                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">{actions}</div>
              ) : null}
            </div>
            {stats.length > 0 ? (
              <dl
                className={`mt-6 grid w-full gap-px overflow-hidden rounded-2xl border border-white/25 bg-[#083532]/30 shadow-[0_16px_40px_rgba(8,48,46,0.16)] backdrop-blur-md sm:mt-7 lg:mt-8 lg:w-[70%] ${
                  stats.length >= 5 ? "grid-cols-2 lg:grid-cols-5" : "grid-cols-2 sm:grid-cols-4"
                }`}
              >
                {stats.map((stat, index) => (
                  <div
                    key={stat.label}
                    className={`bg-[#0b3f3b]/68 px-3 py-3 sm:px-4 sm:py-4 ${
                      stats.length % 2 === 1 && index === stats.length - 1
                        ? "col-span-2 lg:col-span-1"
                        : ""
                    }`}
                  >
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-white/85 sm:text-[13px]">
                      {stat.label}
                    </dt>
                    <dd className="mt-1 text-lg font-extrabold leading-none tracking-tight text-white sm:mt-1.5 sm:text-xl lg:text-2xl">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </ContainerWrapper>
        </div>
      </div>
    </section>
  );
}
