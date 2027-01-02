"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";

const FALLBACK_IMAGE = "/images/universityViewBanner.png";

export default function UniversityImage({
  src,
  priority = false,
  sizes,
  fallbackSrc = FALLBACK_IMAGE,
}: {
  src: string | StaticImageData;
  priority?: boolean;
  sizes: string;
  fallbackSrc?: string | null;
}) {
  const [failedSrc, setFailedSrc] = useState<string>();
  const sourceUrl = typeof src === "string" ? src : src?.src;
  const imageSrc = sourceUrl && sourceUrl !== failedSrc ? src : fallbackSrc;
  if (!imageSrc) return null;

  return (
    <Image
      src={imageSrc}
      alt=""
      fill
      priority={priority}
      sizes={sizes}
      className="object-cover"
      aria-hidden
      unoptimized={typeof imageSrc === "string" && imageSrc.startsWith("http")}
      onError={() => setFailedSrc(sourceUrl)}
    />
  );
}
