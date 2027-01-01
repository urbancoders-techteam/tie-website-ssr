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
  /** "ticket" renders the homepage airmail-letter layout (animated by the homepage stage); default is the standard banner. */
  variant?: "default" | "ticket";
  /** Ticket only: light mint stage (navy envelope) or navy stage (mint envelope). */
  tone?: "light" | "dark";
};

export default function ConsultationBanner(props: ConsultationBannerProps) {
  if (props.variant === "ticket") return <TicketBanner {...props} />;
  const { id, heading, accent, description, primaryLabel, secondaryLabel, secondaryHref, redirectPath, note } = props;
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

/** Faint flight routes with paper planes gliding along them (decorative). */
function FlightPaths() {
  const routes = [
    { d: "M-60 640 C 260 420, 620 330, 980 430 S 1400 400, 1520 170", dur: "16s" },
    { d: "M-80 170 C 240 250, 540 110, 840 160 S 1270 300, 1520 230", dur: "21s" },
  ];
  return (
    <svg aria-hidden viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" className="ody-flights pointer-events-none absolute inset-0 h-full w-full">
      {routes.map((r) => (
        <g key={r.d}>
          <path d={r.d} className="ody-flight-path" />
          <path d="M-11 -7 L13 0 L-11 7 L-6 0 Z" className="ody-flight-plane">
            <animateMotion dur={r.dur} repeatCount="indefinite" rotate="auto" path={r.d} />
          </path>
        </g>
      ))}
    </svg>
  );
}

/**
 * Airmail letter: an envelope opens on scroll, the letter slides out, grows
 * and settles on top; the photo is its postage stamp. The homepage stage
 * (OdysseyStage) drives the motion; without it the letter simply rests on the
 * open envelope.
 */
function TicketBanner({
  id, heading, accent, description, primaryLabel, secondaryLabel, secondaryHref, redirectPath, note, tone = "light",
}: ConsultationBannerProps) {
  const dark = tone === "dark";
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      data-tone={dark ? "dark" : "light"}
      data-letter-tone={dark ? "dark" : "light"}
      data-sheet
      className={`ody-letter-stage relative isolate scroll-mt-36 overflow-hidden py-20 lg:py-28 ${dark ? "bg-[#0b1f33]" : "bg-[#e6f4ef]"}`}
    >
      <FlightPaths />
      <div className="relative mx-auto max-w-5xl px-4 sm:px-8">
        <div data-letter-scene className="ody-letter-scene relative isolate">
          {/* Envelope parts are siblings of the letter so it can pass between them. */}
          <div aria-hidden data-env className="ody-env ody-env-back" />
          <div aria-hidden data-env data-env-flap className="ody-env ody-env-flap" />
          <div aria-hidden data-env className="ody-env ody-env-front" />

          <div data-letter className="ody-letter relative mx-[3%] sm:mx-[6%]">
            <div aria-hidden className="ody-stamp-wrap" data-letter-stamp>
              <div className="ody-stamp">
                <div className="relative h-full w-full overflow-hidden">
                  <Image src="/images/study-abroad-conversation.webp" alt="" fill sizes="(min-width: 1024px) 150px, 100px" className="object-cover object-center" />
                </div>
              </div>
              <svg viewBox="0 0 150 90" data-letter-postmark className="ody-postmark">
                <circle cx="104" cy="45" r="30" />
                <circle cx="104" cy="45" r="23" />
                <path d="M93 45 L118 38 L106 52 L104 46 Z" className="ody-postmark-plane" />
                <path d="M4 30 q 8 -6 16 0 t 16 0 t 16 0 t 16 0" />
                <path d="M2 45 q 8 -6 16 0 t 16 0 t 16 0 t 16 0" />
                <path d="M4 60 q 8 -6 16 0 t 16 0 t 16 0 t 16 0" />
              </svg>
            </div>

            <div className="relative px-6 pb-8 pt-7 sm:px-10 sm:pb-10 sm:pt-10 sm:pl-16 lg:px-14 lg:pb-12 lg:pl-20">
              <div className="pr-[6.5rem] sm:pr-[10.5rem]">
                <p aria-hidden className="flex items-center gap-3 text-[#007c80]">
                  <span className="h-px w-8 bg-current" />
                  <FiSend className="shrink-0" />
                </p>
                <h2 id={`${id}-heading`} className="mt-4 text-balance text-[clamp(1.75rem,4.2vw,3.1rem)] font-black leading-[1.06] tracking-[-0.03em] text-[#0a0f16]">
                  {heading}{" "}
                  <span className="relative inline-block text-primary-button">
                    {accent}
                    <svg aria-hidden viewBox="0 0 300 20" preserveAspectRatio="none" className="ody-scribble absolute -bottom-2.5 left-0 h-3.5 w-full sm:-bottom-3 sm:h-4">
                      <path data-letter-scribble d="M3 13 C 55 5, 110 17, 165 9 S 262 5, 297 12" pathLength={1} />
                    </svg>
                  </span>
                </h2>
              </div>
              <p className="mt-6 max-w-[60ch] text-pretty text-[1.02rem] leading-relaxed text-[#26333f] [overflow-wrap:anywhere] sm:text-[1.08rem]">
                {description}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
                <span data-magnetic className="inline-flex">
                  <ModalTrigger
                    variant="custom"
                    aria-label={primaryLabel}
                    redirectPath={redirectPath}
                    className="ody-cta inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full bg-primary-button px-7 py-3.5 text-[1.02rem] font-bold text-white shadow-[0_16px_32px_-14px_rgba(0,153,158,0.95)] transition-colors hover:bg-[#0b1f33] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-button-hover"
                  >
                    <FiMessageCircle aria-hidden /> {primaryLabel}
                  </ModalTrigger>
                </span>
                <Link
                  href={secondaryHref}
                  className="group inline-flex min-h-12 max-w-full items-center gap-2 rounded-sm font-bold text-[#007c80] underline decoration-2 underline-offset-[6px] hover:text-[#0a0f16] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-button-hover"
                >
                  {secondaryLabel} <FiArrowRight aria-hidden className="shrink-0 transition-[translate] group-hover:translate-x-1" />
                </Link>
              </div>
              {note && (
                <p className="mt-5 inline-flex items-center gap-2.5 rounded-full bg-[#e6f4ef] px-4 py-2 text-base font-semibold text-[#07585c]">
                  <FiSend aria-hidden className="shrink-0 text-primary-button" />
                  {note}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
