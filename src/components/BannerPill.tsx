import Link from "next/link";
import type { ReactNode } from "react";

const pillClassName =
  "inline-flex w-fit max-w-full items-center gap-2.5 rounded-full border border-[#00999E]/70 bg-white/90 px-4 py-2 text-sm font-bold text-[#007c80] shadow-[0_0_0_1px_rgba(0,178,184,0.12)] sm:px-5 sm:py-2.5 sm:text-base";

type BannerPillProps = {
  children: ReactNode;
  href?: string;
  ariaLabel?: string;
  className?: string;
};

export default function BannerPill({ children, href, ariaLabel, className = "" }: BannerPillProps) {
  const classNames = `${pillClassName} ${className}`.trim();
  const content = (
    <>
      <span className="inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-[#00B2B8]" aria-hidden />
      <span className="min-w-0">{children}</span>
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        aria-label={ariaLabel}
        className={`${classNames} transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00999E]`}
      >
        {content}
      </Link>
    );
  }

  return <p className={classNames}>{content}</p>;
}
