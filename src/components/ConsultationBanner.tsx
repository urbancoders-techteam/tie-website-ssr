import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiMessageCircle, FiSend } from "react-icons/fi";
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
  /** Optional extra line under the buttons, e.g. a social DM keyword. */
  note?: string;
  /** "home" is the homepage's own presentation; every other page keeps the default. */
  variant?: "default" | "home";
  /** Colour scheme of the homepage presentation. */
  tone?: "light" | "dark";
};

export default function ConsultationBanner({
  id, heading, accent, description, primaryLabel, secondaryLabel, secondaryHref, redirectPath, note,
  variant = "default", tone = "light",
}: ConsultationBannerProps) {
  if (variant === "home") {
    return (
      <HomeTicketBanner
        {...{ id, heading, accent, description, primaryLabel, secondaryLabel, secondaryHref, redirectPath, note, tone }}
      />
    );
  }
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-36 overflow-hidden border-t border-[#c1ded7] bg-[#e6f4ef] text-[#102941]"
    >
      <div className="mx-auto grid max-w-7xl px-5 sm:px-6 md:grid-cols-[1.2fr_1fr] md:gap-8 lg:gap-16">
        <div className="min-w-0 self-center py-5 sm:py-6 lg:py-7">
          <h2 id={`${id}-heading`} className="max-w-[22ch] type-section-title">
            {heading} <span className="inline-block text-primary-button">{accent}</span>
          </h2>
          <p className="type-section-copy mt-4 max-w-prose text-pretty text-[#455e70] [overflow-wrap:anywhere]">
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
          {note && (
            <p className="mt-4 inline-flex items-center gap-2.5 rounded-full bg-white px-4 py-2 text-base font-semibold text-[#07585c] ring-1 ring-[#c1ded7]">
              <FiSend aria-hidden className="shrink-0 text-primary-button" />
              {note}
            </p>
          )}
        </div>
        <div className="relative mt-3 hidden overflow-hidden rounded-tl-[5rem] border-l-8 border-[#a8dacf] md:block lg:rounded-tl-[7rem]">
          <Image src="/images/study-abroad-conversation.webp" alt="" fill sizes="(min-width: 1280px) 535px, (min-width: 768px) 42vw, 1px" className="object-cover object-center" />
        </div>
      </div>
    </section>
  );
}

/**
 * Homepage presentation: the invitation is a boarding ticket that prints out
 * of a slot as it scrolls into view. Styles live in the homepage stylesheet
 * (`.home-xp .fx-ticket*`), so this markup only renders on the homepage.
 */
function HomeTicketBanner({
  id, heading, accent, description, primaryLabel, secondaryLabel, secondaryHref, redirectPath, note, tone,
}: Omit<ConsultationBannerProps, "variant">) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`fx-section fx-invite scroll-mt-36${tone === "dark" ? " fx-invite--dark fx-on-dark" : ""}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-10 md:px-8">
        <div className="fx-invite-print" data-reveal="print">
          <span className="fx-invite-slot" aria-hidden />
          <div className="fx-ticket" data-tilt="4">
            <div className="fx-ticket-main">
              <h2 id={`${id}-heading`} className="fx-ticket-title">
                {heading} <span className="fx-ticket-accent">{accent}</span>
              </h2>
              <p className="fx-ticket-copy">{description}</p>
              <div className="fx-ticket-actions">
                <ModalTrigger
                  variant="custom"
                  aria-label={primaryLabel}
                  redirectPath={redirectPath}
                  data-magnetic
                  className={`fx-btn ${tone === "dark" ? "fx-btn--white" : "fx-btn--teal"}`}
                >
                  <FiMessageCircle aria-hidden /> {primaryLabel}
                </ModalTrigger>
                <Link href={secondaryHref} className="fx-link fx-ticket-call">
                  {secondaryLabel} <FiArrowRight aria-hidden className="fx-arrow shrink-0" />
                </Link>
              </div>
              {note && (
                <p className="fx-ticket-note">
                  <FiSend aria-hidden className="shrink-0" />
                  {note}
                </p>
              )}
            </div>
            <div className="fx-ticket-stub">
              <div className="fx-ticket-photo">
                <Image
                  src="/images/study-abroad-conversation.webp"
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 360px, (min-width: 640px) 40vw, 90vw"
                  className="object-cover object-center"
                />
              </div>
              <span className="fx-ticket-code" aria-hidden />
            </div>
            <span className="fx-ticket-glare" aria-hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
