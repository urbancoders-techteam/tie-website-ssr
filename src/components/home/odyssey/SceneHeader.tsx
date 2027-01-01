import type { ReactNode } from "react";

type Props = {
  eyebrow?: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  tone?: "light" | "dark";
  /** center: stacked and centred. left: stacked, left on desktop. split: title left, intro right on desktop. */
  align?: "center" | "left" | "split";
  className?: string;
  titleId?: string;
  size?: "md" | "lg";
};

/** Section heading used by every Odyssey scene: eyebrow, display title, intro copy. */
export default function SceneHeader({
  eyebrow,
  title,
  subtitle,
  tone = "light",
  align = "center",
  className = "",
  titleId,
  size = "lg",
}: Props) {
  const dark = tone === "dark";
  const titleSize =
    size === "lg"
      ? "text-[clamp(1.9rem,5vw,2.6rem)] lg:text-[clamp(2.3rem,3.3vw,3.4rem)]"
      : "text-[clamp(1.75rem,4.6vw,2.3rem)] lg:text-[clamp(2rem,2.7vw,2.7rem)]";
  const eyebrowEl = eyebrow ? (
    <p data-reveal className={`ody-eyebrow mb-4 ${dark ? "text-[#8ce3d9]" : "text-[#007c80]"}`}>
      <span aria-hidden className="ody-eyebrow-line" />
      {eyebrow}
    </p>
  ) : null;
  const titleEl = (
    <h2 id={titleId} data-title className={`text-balance font-black leading-[1.04] tracking-[-0.035em] ${titleSize} ${dark ? "text-white" : "text-[#0a0f16]"}`}>
      {title}
    </h2>
  );
  const subCls = `text-pretty text-[1rem] leading-relaxed sm:text-[1.05rem] lg:text-[1.08rem] ${dark ? "text-white/80" : "text-[#26333f]"}`;

  if (align === "split") {
    return (
      <header data-head className={`grid gap-5 text-center lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-end lg:gap-14 lg:text-left ${className}`}>
        <div>
          {eyebrowEl}
          {titleEl}
        </div>
        {subtitle ? <p data-reveal className={`mx-auto max-w-2xl lg:mx-0 lg:pb-1 ${subCls}`}>{subtitle}</p> : null}
      </header>
    );
  }

  const alignCls = align === "center" ? "mx-auto text-center" : "text-center lg:text-left";
  return (
    <header data-head className={`max-w-4xl ${alignCls} ${className}`}>
      {eyebrowEl}
      {titleEl}
      {subtitle ? <p data-reveal className={`mt-5 max-w-3xl ${align === "center" ? "mx-auto" : "mx-auto lg:mx-0"} ${subCls}`}>{subtitle}</p> : null}
    </header>
  );
}
