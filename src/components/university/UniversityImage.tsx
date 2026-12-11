"use client";

import Image from "next/image";
import { useState } from "react";

const FALLBACK_IMAGE = "/images/universityViewBanner.png";

export default function UniversityImage({
  src,
  priority = false,
  sizes,
  fallbackSrc = FALLBACK_IMAGE,
}: {
  src: string;
  priority?: boolean;
  sizes: string;
  fallbackSrc?: string | null;
}) {
  const [failedSrc, setFailedSrc] = useState<string>();
  const imageSrc = src && src !== failedSrc ? src : fallbackSrc;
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
      unoptimized={imageSrc.startsWith("http")}
      onError={() => setFailedSrc(src)}
    />
  );
}
