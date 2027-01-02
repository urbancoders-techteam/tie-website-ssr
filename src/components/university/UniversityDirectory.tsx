import type { ReactNode } from "react";
import { FiBookOpen } from "react-icons/fi";
import UniversityImage from "./UniversityImage";

export function UniversityThumbnail({
  image,
  className = "",
}: {
  image?: string;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={`relative grid size-12 shrink-0 place-items-center overflow-hidden rounded-lg bg-[#d8ede7] text-icon-accent sm:size-16 ${className}`}
    >
      <FiBookOpen size={24} />
      <UniversityImage src={image ?? ""} sizes="64px" fallbackSrc={null} />
    </span>
  );
}

export default function UniversityDirectory({
  id,
  title,
  description,
  action,
  children,
}: {
  id: string;
  title: ReactNode;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-36 bg-[#f1f7f5] py-9 text-[#102941] md:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <header className="flex flex-wrap items-end justify-between gap-5 border-b-2 border-[#1b494c] pb-6">
          <div className="min-w-0">
            <h2 id={`${id}-heading`} className="type-section-title">
              {title}
            </h2>
            {description && (
              <p className="type-section-copy mt-3 text-[#455e70]">
                {description}
              </p>
            )}
          </div>
          {action}
        </header>
        {children}
      </div>
    </section>
  );
}
