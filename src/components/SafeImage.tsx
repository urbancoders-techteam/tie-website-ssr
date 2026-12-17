"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useState } from "react";

type SafeImageProps = Omit<ImageProps, "src" | "onError"> & {
  src?: string | null;
  /** Shown when src is missing or the image fails to load. */
  fallbackSrc?: string | null;
  /** Extra class for the empty placeholder when no fallbackSrc is set. */
  placeholderClassName?: string;
};

/**
 * next/image wrapper that never leaves a browser broken-image icon.
 * Falls back to `fallbackSrc`, then a neutral placeholder.
 */
export default function SafeImage({
  src,
  alt,
  fallbackSrc = null,
  placeholderClassName = "bg-slate-100",
  className,
  ...rest
}: SafeImageProps) {
  const [failedSrc, setFailedSrc] = useState<string>();
  const source = typeof src === "string" ? src.trim() : "";

  useEffect(() => {
    setFailedSrc(undefined);
  }, [source, fallbackSrc]);

  const activeSrc =
    source && source !== failedSrc
      ? source
      : fallbackSrc && fallbackSrc !== failedSrc
        ? fallbackSrc
        : null;

  if (!activeSrc) {
    return (
      <div
        className={`absolute inset-0 flex items-center justify-center ${placeholderClassName}`}
        role="img"
        aria-label={typeof alt === "string" ? alt : "Image unavailable"}
      >
        <span className="rounded-xl border border-slate-200/80 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
          TIE
        </span>
      </div>
    );
  }

  return (
    <Image
      {...rest}
      src={activeSrc}
      alt={alt}
      className={className}
      unoptimized={
        rest.unoptimized ??
        (typeof activeSrc === "string" && activeSrc.startsWith("http"))
      }
      onError={() => setFailedSrc(activeSrc)}
    />
  );
}
