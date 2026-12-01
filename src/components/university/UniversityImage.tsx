"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const FALLBACK_IMAGE = "/images/universityViewBanner.png";

export default function UniversityImage({ src, priority = false, sizes }: { src: string; priority?: boolean; sizes: string }) {
  const [imageSrc, setImageSrc] = useState(src);

  useEffect(() => setImageSrc(src), [src]);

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
      onError={() => setImageSrc(FALLBACK_IMAGE)}
    />
  );
}
