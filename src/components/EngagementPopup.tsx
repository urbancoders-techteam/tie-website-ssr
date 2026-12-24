"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { createPortal } from "react-dom";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import type { IconType } from "react-icons";
import {
  LuArmchair,
  LuArrowUpRight,
  LuBadgePercent,
  LuBookOpen,
  LuCalendarCheck,
  LuCheck,
  LuClipboardCheck,
  LuGlobe,
  LuGraduationCap,
  LuPenLine,
  LuPlane,
  LuShieldCheck,
  LuStethoscope,
  LuWallet,
  LuX,
} from "react-icons/lu";
import styles from "./EngagementPopup.module.css";

const RegistrationModal = dynamic(() => import("./RegistrationModal"), {
  ssr: false,
});

/** Seconds of visible time on the page before the popup appears. */
const DELAY_SECONDS = 12;
const SUBMITTED_KEY = "tie-engage-submitted";

function readSubmitted() {
  try {
    return localStorage.getItem(SUBMITTED_KEY) === "1";
  } catch {
    return false;
  }
}

function persistSubmitted() {
  try {
    localStorage.setItem(SUBMITTED_KEY, "1");
  } catch {
    /* private mode / quota */
  }
}

export type EngagementVariant =
  "mbbs-country" | "mbbs-university" | "study-country" | "study-university";

type Copy = {
  eyebrow: string;
  title: string;
  copy: string;
  perks: { icon: IconType; text: string }[];
  cta: string;
  tag: string;
};

function copyFor(variant: EngagementVariant, name?: string): Copy {
  switch (variant) {
    case "mbbs-country": {
      const where = name ?? "abroad";
      return {
        eyebrow: `MBBS in ${where} · Offers`,
        title: `Unlock fee offers for MBBS in ${where}`,
        copy: `Speak to an MBBS counsellor about current fee discounts at NMC-compliant universities in ${where}, and check your eligibility with your NEET score.`,
        perks: [
          {
            icon: LuBadgePercent,
            text: "Fee discounts at partner universities",
          },
          { icon: LuStethoscope, text: "NEET-based eligibility check" },
          {
            icon: LuCalendarCheck,
            text: "Seat availability for the next intake",
          },
        ],
        cta: "Check My MBBS Offers",
        tag: "Fee offers",
      };
    }
    case "mbbs-university": {
      const uni = name ?? "this university";
      return {
        eyebrow: "Seat enquiry",
        title: `Planning MBBS at ${uni}?`,
        copy: `Ask our counsellors about seat availability, current fee offers and the admission steps for ${uni}.`,
        perks: [
          { icon: LuArmchair, text: "Seat availability this intake" },
          { icon: LuWallet, text: "Fee offers and payment plans" },
          { icon: LuClipboardCheck, text: "Step-by-step admission help" },
        ],
        cta: "Ask About Seats & Fees",
        tag: "Seat pass",
      };
    }
    case "study-country": {
      const where = name ?? "abroad";
      return {
        eyebrow: `Study in ${where}`,
        title: `Study in ${where} for less`,
        copy: `Find the scholarships, fee offers and loan options you may qualify for, with a counsellor who knows ${where} admissions.`,
        perks: [
          { icon: LuGraduationCap, text: "Scholarships you may qualify for" },
          { icon: LuBadgePercent, text: "University fee offers" },
          { icon: LuPlane, text: "Visa and education loan guidance" },
        ],
        cta: "Find My Scholarships",
        tag: "Scholarships",
      };
    }
    case "study-university": {
      const uni = name ?? "your dream university";
      return {
        eyebrow: "Admission help",
        title: `Get into ${uni} with expert help`,
        copy: `Get guidance on courses, intakes and the offers available at ${uni}, and have your application reviewed before you apply.`,
        perks: [
          { icon: LuBookOpen, text: "Course and intake guidance" },
          { icon: LuBadgePercent, text: "Scholarship and fee offers" },
          { icon: LuPenLine, text: "SOP and application review" },
        ],
        cta: "Get Admission Help",
        tag: "Apply smart",
      };
    }
  }
}

function monogram(name = "") {
  const letters = name
    .split(/\s+/)
    .filter((word) => /^[A-Z]/.test(word))
    .map((word) => word[0])
    .join("");
  return (letters || name.slice(0, 2)).slice(0, 4).toUpperCase() || "UNI";
}

const confetti = Array.from({ length: 10 }, (_, i) => (
  <i
    key={i}
    className={styles.confetti}
    style={{ "--i": i } as CSSProperties}
  />
));

/* ---------- Page-specific visuals ---------- */

function MbbsCountryVisual({ tag }: { tag: string }) {
  return (
    <>
      <span className={styles.orbit} />
      <span className={styles.orbit} data-outer />
      <span className={styles.orbiter}>
        <span className={styles.chip}>
          <LuCheck /> NMC
        </span>
        <span className={styles.chip}>
          <LuCheck /> WHO
        </span>
      </span>
      {confetti}
      <span className={styles.hero}>
        <LuStethoscope />
      </span>
      <span className={styles.coupon}>
        <LuBadgePercent />
        {tag}
      </span>
    </>
  );
}

function MbbsUniversityVisual({ name, tag }: { name?: string; tag: string }) {
  return (
    <>
      {confetti}
      <span className={styles.pass}>
        <span className={styles.passHead}>
          <b>{monogram(name)}</b>
          <small>Admission pass</small>
        </span>
        <span className={styles.seats}>
          {Array.from({ length: 18 }, (_, i) => (
            <i
              key={i}
              data-taken={[1, 2, 5, 7, 8, 12, 15, 16].includes(i) || undefined}
              data-you={i === 10 || undefined}
              style={{ "--i": i } as CSSProperties}
            />
          ))}
        </span>
        <span className={styles.passFoot}>
          <LuArmchair /> Your seat is waiting
        </span>
      </span>
      <span className={styles.coupon} data-pos="top">
        <LuBadgePercent />
        {tag}
      </span>
    </>
  );
}

function StudyCountryVisual({ tag }: { tag: string }) {
  return (
    <>
      {confetti}
      <svg viewBox="0 0 240 160" aria-hidden className={styles.flight}>
        <path
          id="engage-route"
          d="M20 130 C 70 20, 170 20, 220 110"
          className={styles.route}
        />
        <circle cx="20" cy="130" r="5" className={styles.pin} />
        <circle cx="220" cy="110" r="5" className={styles.pin} />
        <g className={styles.plane}>
          <path d="M-9 -3 L9 0 L-9 3 L-5 0 Z" />
          <animateMotion dur="3.6s" repeatCount="indefinite" rotate="auto">
            <mpath href="#engage-route" />
          </animateMotion>
        </g>
      </svg>
      <span className={styles.hero} data-round>
        <LuGlobe />
      </span>
      <span className={styles.coupon}>
        <LuGraduationCap />
        {tag}
      </span>
    </>
  );
}

function StudyUniversityVisual({ tag }: { tag: string }) {
  const steps = ["Profile", "Documents", "SOP review", "Offer letter"];
  return (
    <>
      {confetti}
      <span className={styles.app}>
        <span className={styles.appHead}>
          <LuGraduationCap />
          Application
        </span>
        {steps.map((step, i) => (
          <span
            key={step}
            className={styles.appStep}
            style={{ "--i": i } as CSSProperties}
          >
            <i>
              <LuCheck />
            </i>
            {step}
          </span>
        ))}
        <span className={styles.appBar}>
          <span />
        </span>
      </span>
      <span className={styles.coupon} data-pos="top">
        <LuBadgePercent />
        {tag}
      </span>
    </>
  );
}

/**
 * Page-specific engagement popup. Shows on each page visit, DELAY_SECONDS
 * after the page has fully loaded (only time with the tab in front counts).
 * Never shows again once the registration form has been submitted from it.
 */
export default function EngagementPopup({
  variant,
  destination,
  hideOnPathIncludes,
}: {
  variant: EngagementVariant;
  /** Country or university name used in the copy. */
  destination?: string;
  /** Skip rendering on nested routes, e.g. "/university/" under a country layout. */
  hideOnPathIncludes?: string;
}) {
  const pathname = usePathname();
  const hidden = !!hideOnPathIncludes && pathname.includes(hideOnPathIncludes);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(false);
  const [mounted, setMounted] = useState(false);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setMounted(true);
    if (hidden || readSubmitted()) return;

    // Start the clock once the page has fully loaded,
    // and only count time while this tab is in front.
    let elapsed = 0;
    let timer = 0;
    const tick = () => {
      if (document.visibilityState !== "visible") return;
      elapsed += 1;
      if (elapsed < DELAY_SECONDS) return;
      // Wait while another dialog (e.g. the enquiry form) is open.
      if (document.querySelector('[aria-modal="true"]')) return;
      window.clearInterval(timer);
      lastFocus.current = document.activeElement as HTMLElement | null;
      setOpen(true);
    };
    const start = () => {
      timer = window.setInterval(tick, 1000);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      window.clearInterval(timer);
    };
  }, [hidden, pathname]);

  const close = useCallback(() => {
    setOpen(false);
    lastFocus.current?.focus?.();
  }, []);

  useEffect(() => {
    if (!open) return;
    ctaRef.current?.focus({ preventScroll: true });
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  if (!mounted || hidden) return null;

  const content = copyFor(variant, destination);

  return (
    <>
      {open &&
        createPortal(
          <div className={styles.backdrop} onClick={close}>
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="engage-title"
              aria-describedby="engage-copy"
              className={styles.card}
              data-variant={variant}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className={styles.close}
                onClick={close}
                aria-label="Close"
              >
                <LuX aria-hidden />
              </button>

              <div aria-hidden className={styles.visual}>
                {variant === "mbbs-country" && (
                  <MbbsCountryVisual tag={content.tag} />
                )}
                {variant === "mbbs-university" && (
                  <MbbsUniversityVisual name={destination} tag={content.tag} />
                )}
                {variant === "study-country" && (
                  <StudyCountryVisual tag={content.tag} />
                )}
                {variant === "study-university" && (
                  <StudyUniversityVisual tag={content.tag} />
                )}
              </div>

              <div className={styles.body}>
                <p className={styles.eyebrow}>{content.eyebrow}</p>
                <h2 id="engage-title" className={styles.title}>
                  {content.title}
                </h2>
                <p id="engage-copy" className={styles.copy}>
                  {content.copy}
                </p>

                <ul className={styles.perks}>
                  {content.perks.map(({ icon: Icon, text }, i) => (
                    <li key={text} style={{ "--i": i } as CSSProperties}>
                      <span aria-hidden>
                        <Icon />
                      </span>
                      {text}
                    </li>
                  ))}
                </ul>

                <div className={styles.actions}>
                  <button
                    ref={ctaRef}
                    type="button"
                    className={styles.cta}
                    onClick={() => {
                      setOpen(false);
                      setForm(true);
                    }}
                  >
                    <span className={styles.ctaLabel}>{content.cta}</span>
                    <span aria-hidden className={styles.ctaIcon}>
                      <LuArrowUpRight />
                    </span>
                  </button>
                  <button
                    type="button"
                    className={styles.later}
                    onClick={close}
                  >
                    Maybe later
                  </button>
                </div>

                <p className={styles.trust}>
                  <LuShieldCheck aria-hidden />
                  Free and no obligation
                </p>
              </div>
            </div>
          </div>,
          document.body,
        )}

      {form && (
        <RegistrationModal
          open={form}
          onClose={() => setForm(false)}
          onSubmitSuccess={persistSubmitted}
        />
      )}
    </>
  );
}
