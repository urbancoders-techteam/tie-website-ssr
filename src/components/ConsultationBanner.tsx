import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiMessageCircle } from "react-icons/fi";
import ModalTrigger from "@/components/ModalTrigger";

type ConsultationBannerProps = {
  id: string;
  heading: string;
  accent: string;
  description: string;
  primaryLabel: string;
  secondaryLabel: string;
  secondaryHref: string;
  redirectPath?: string;
};

export default function ConsultationBanner({
  id, heading, accent, description, primaryLabel, secondaryLabel, secondaryHref, redirectPath,
}: ConsultationBannerProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-36 overflow-hidden border-t border-[#c1ded7] bg-[#e6f4ef] text-[#102941]"
    >
      <div className="mx-auto grid max-w-7xl px-5 sm:px-6 md:grid-cols-[1.2fr_1fr] md:gap-8 lg:gap-16">
        <div className="min-w-0 self-center py-5 sm:py-6 lg:py-7">
          <h2 id={`${id}-heading`} className="max-w-[22ch] text-3xl font-bold leading-[1.08] tracking-tight lg:text-4xl">
            {heading} <span className="inline-block text-primary-button">{accent}</span>
          </h2>
          <p className="mt-3 max-w-prose text-pretty leading-relaxed text-[#395765] [overflow-wrap:anywhere]">
            {description}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
            <ModalTrigger
              variant="custom"
              aria-label={primaryLabel}
              redirectPath={redirectPath}
              className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-primary-button px-5 py-3 font-bold text-white hover:bg-primary-button-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-button-hover"
            >
              <FiMessageCircle aria-hidden /> {primaryLabel}
            </ModalTrigger>
            <Link
              href={secondaryHref}
              className="inline-flex min-h-12 max-w-full items-center gap-2 rounded-sm font-semibold text-primary-button underline underline-offset-4 hover:text-primary-button-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-button-hover"
            >
              {secondaryLabel} <FiArrowRight aria-hidden className="shrink-0 text-icon-accent" />
            </Link>
          </div>
        </div>
        <div className="relative mt-3 hidden overflow-hidden rounded-tl-[5rem] border-l-8 border-[#a8dacf] md:block lg:rounded-tl-[7rem]">
          <Image src="/images/study-abroad-conversation.webp" alt="" fill sizes="(min-width: 1280px) 535px, (min-width: 768px) 42vw, 1px" className="object-cover object-center" />
        </div>
      </div>
    </section>
  );
}
