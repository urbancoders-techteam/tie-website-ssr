"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import type { IconType } from "react-icons";
import {
  LuArrowRight,
  LuAward,
  LuBadgeCheck,
  LuCake,
  LuCalendar,
  LuCheck,
  LuChevronDown,
  LuCircleCheck,
  LuClipboardCheck,
  LuGlobe,
  LuGraduationCap,
  LuIdCard,
  LuLanguages,
  LuMail,
  LuMapPin,
  LuPercent,
  LuPhone,
  LuStamp,
  LuStethoscope,
  LuUser,
} from "react-icons/lu";
import ContainerWrapper from "@/components/ContainerWrapper";
import { baseUrl } from "@/utils/config";
import type { AbroadCountry } from "./AbroadHeroSection";
import {
  abroadDefaultEligibilityContent,
  type AbroadEligibilityContent,
} from "@/constants/abroad/russiaAbroadConstent";
import styles from "./EligibilityCriteraAbroad.module.css";

/* ---------- Criterion helpers ---------- */

type Tone = "teal" | "blue" | "amber" | "violet" | "coral" | "green";

// First match wins; tested against the label, then the value.
const kinds: [RegExp, IconType, Tone][] = [
  [/neet|entrance|entry (exam|pathway)|exam/i, LuClipboardCheck, "blue"],
  [/marks|%|percent|aggregate/i, LuPercent, "amber"],
  [/\bage\b/i, LuCake, "coral"],
  [/ielts|toefl|language|english/i, LuLanguages, "violet"],
  [/apostille|legalis|attest/i, LuStamp, "amber"],
  [/passport|document/i, LuIdCard, "green"],
  [/licens|fmge|next\b|practi/i, LuBadgeCheck, "violet"],
  [
    /10\s*\+\s*2|\+2|hsc|academic|qualification|science|background/i,
    LuGraduationCap,
    "teal",
  ],
];

function describe(label: string, value: string) {
  const match =
    kinds.find(([rule]) => rule.test(label)) ??
    kinds.find(([rule]) => rule.test(value));
  const [, icon, tone] = match ?? [null, LuCircleCheck, "teal" as Tone];
  return { icon, tone };
}

/** A short "key figure" shown as a pill, e.g. 50%, 17+ yrs, 10+2. */
function keyFigure(label: string, value: string) {
  const text = `${label} ${value}`;
  if (/\bage\b/i.test(label)) {
    const age = text.match(/(\d{2})\s*(\+|years?|yrs?)/i);
    if (age) return `${age[1]}+ yrs`;
  }
  if (/marks|pcb|%/i.test(label)) {
    const pct = text.match(/(\d{2})\s*%/);
    if (pct) return `${pct[1]}%`;
  }
  if (/ielts|toefl|language/i.test(label)) {
    if (/\b(no|not)\b[^.]*(ielts|toefl|required)|do not require/i.test(text))
      return "Not required";
  }
  if (/neet/i.test(label)) return "NEET-UG";
  if (/10\s*\+\s*2/.test(text)) return "10+2 · PCB";
  if (/apostille/i.test(text)) return "Apostille";
  return null;
}

/** "Nepal — minimum 50% in PCB" → { flag: "NP", label: "Minimum 50% in PCB" } */
function splitFlag(label: string) {
  const m = label.match(/^(Nepal|Bangladesh)\s*[—–-]\s*(.+)$/i);
  if (!m) return { flag: null, label };
  const rest = m[2].charAt(0).toUpperCase() + m[2].slice(1);
  return { flag: /nepal/i.test(m[1]) ? "NP" : "BD", label: rest };
}

/* ---------- Form ---------- */

function Field({
  icon: Icon,
  children,
}: {
  icon: IconType;
  children: ReactNode;
}) {
  return (
    <label className={styles.field}>
      <Icon aria-hidden className={styles.fieldIcon} />
      {children}
    </label>
  );
}

function EligibilityForm({
  destination,
  met,
  total,
}: {
  destination: string;
  met: number;
  total: number;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const year = new Date().getFullYear();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const data = new FormData(event.currentTarget);
    const score = String(data.get("score") || "");
    if (score && (+score < 0 || +score > 720)) {
      setError("Please enter a NEET score between 0 and 720.");
      return;
    }
    const name = String(data.get("name"));
    const email = String(data.get("email"));
    const phone = String(data.get("phone"));
    const message = `Eligibility enquiry. Destination: ${data.get("destination")}; 12th passing year: ${data.get("year")}; NEET score: ${score || "Not provided"}.`;
    const source = window.location.href;
    const time = new Date().toLocaleString();
    setLoading(true);
    try {
      const response = await axios.post(`${baseUrl}student/schedule-meeting`, {
        name,
        email,
        phone,
        city: String(data.get("city")),
        message,
        from_name: "TIE",
        source,
        time,
      });
      if (!response.data.success) {
        throw new Error("Unable to submit your enquiry. Please try again.");
      }
      const neodoveUrl = process.env.NEXT_PUBLIC_NEODOVE_LEADS_URL;
      if (neodoveUrl) {
        try {
          await axios.post(neodoveUrl, {
            name,
            mobile: Number(phone),
            email,
            detail1: message,
            detail2: `${source} | ${time}`,
            location: destination.toLowerCase(),
          });
        } catch {
          /* The enquiry has already been saved. */
        }
      }
      router.push("/thankyou");
    } catch {
      setError("Unable to submit your enquiry. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const ready = total > 0 && met === total;

  return (
    <form
      id="eligibility-check-form"
      onSubmit={submit}
      className={styles.form}
      aria-label="Free eligibility check"
    >
      <div className={styles.formHead}>
        <span aria-hidden className={styles.formBadge}>
          <LuStethoscope />
        </span>
        <div>
          <h3>Free Eligibility Check</h3>
          <p>Share your details and our counsellors will get in touch.</p>
        </div>
      </div>
      <ul className={styles.perks} aria-label="About this check">
        <li>
          <LuCheck aria-hidden /> Free
        </li>
        <li>
          <LuCheck aria-hidden /> 2-minute form
        </li>
        <li>
          <LuCheck aria-hidden /> No obligation
        </li>
      </ul>

      <p className={styles.selfCheck} data-ready={ready || undefined}>
        <span
          aria-hidden
          className={styles.selfBar}
          style={{ "--p": total ? met / total : 0 } as CSSProperties}
        />
        <span className={styles.selfText}>
          {ready
            ? "You tick every criterion — let’s confirm it."
            : met
              ? `Self-check: ${met} of ${total} criteria ticked`
              : "Tick the criteria you meet to self-check"}
        </span>
      </p>

      <div className={styles.fields}>
        <Field icon={LuUser}>
          <input
            name="name"
            aria-label="Your name"
            placeholder="Your Name"
            autoComplete="name"
            required
          />
        </Field>
        <Field icon={LuPhone}>
          <input
            name="phone"
            type="tel"
            aria-label="Your phone"
            placeholder="10-digit phone number"
            pattern="[0-9]{10}"
            maxLength={10}
            autoComplete="tel-national"
            required
          />
        </Field>
        <Field icon={LuMail}>
          <input
            name="email"
            type="email"
            aria-label="Your email"
            placeholder="Your Email"
            autoComplete="email"
            required
          />
        </Field>
        <div className={styles.pair}>
          <Field icon={LuMapPin}>
            <input
              name="city"
              aria-label="Your city"
              placeholder="Your City"
              required
            />
          </Field>
          <Field icon={LuGlobe}>
            <input
              name="destination"
              aria-label="Destination"
              placeholder="Destination"
              defaultValue={destination}
              required
            />
          </Field>
        </div>
        <Field icon={LuCalendar}>
          <select
            name="year"
            aria-label="12th passing year"
            defaultValue=""
            required
          >
            <option value="" disabled>
              12th Passing Year
            </option>
            {Array.from({ length: 15 }, (_, i) => year + 2 - i).map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
          <LuChevronDown aria-hidden className={styles.caret} />
        </Field>
        <Field icon={LuAward}>
          <input
            name="score"
            type="number"
            min="0"
            max="720"
            aria-label="NEET score if available"
            placeholder="NEET Score (0–720), if available"
          />
        </Field>
        <label className={styles.agree}>
          <input type="checkbox" required />
          <span>
            I agree to the{" "}
            <a href="/terms-and-conditions" target="_blank" rel="noreferrer">
              Terms and Conditions
            </a>
            .
          </span>
        </label>
        {error && (
          <p role="alert" className={styles.error}>
            {error}
          </p>
        )}
        <button type="submit" disabled={loading} className={styles.submit}>
          <span>{loading ? "Submitting..." : "Check Your Eligibility"}</span>
          <span aria-hidden className={styles.submitIcon}>
            <LuArrowRight />
          </span>
        </button>
      </div>
    </form>
  );
}

/* ---------- Section ---------- */

export default function EligibilityCriteraAbroad({
  country,
  eligibility,
}: {
  country: AbroadCountry;
  eligibility?: AbroadEligibilityContent;
}) {
  const [tab, setTab] = useState<"indian" | "npbd">("indian");
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [phase, setPhase] = useState<"idle" | "wait" | "play">("idle");
  const rootRef = useRef<HTMLDivElement>(null);
  const content = eligibility ?? abroadDefaultEligibilityContent;
  const fill = (text: string) => text.replace(/\{country\}/g, country.title);

  const rows = content[tab];
  const met = rows.filter((_, i) => checked[`${tab}-${i}`]).length;

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (node.getBoundingClientRect().top < window.innerHeight) return;
    setPhase("wait");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setPhase("play");
        observer.disconnect();
      },
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const toggle = (key: string) =>
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));

  const trackSpot = (e: PointerEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - box.top}px`);
  };

  return (
    <section
      id="eligibility-criteria-abroad"
      aria-labelledby="eligibility-criteria-title"
      className={styles.section}
    >
      <ContainerWrapper>
        <div ref={rootRef} data-phase={phase} className={styles.layout}>
          <div className={styles.formCol}>
            <EligibilityForm
              destination={country.title}
              met={met}
              total={rows.length}
            />
          </div>

          <div className={styles.main}>
            <p className={`${styles.eyebrow} type-eyebrow`}>
              <span aria-hidden className={styles.eyebrowLine} />
              {fill(content.eyebrow)}
            </p>
            <h2
              id="eligibility-criteria-title"
              className="type-section-title mt-3 text-[#102941]"
            >
              {content.titleLead}
              <span className="text-primary-button">{country.title}</span>{" "}
              {content.titleTrail}
            </h2>
            <p className={`${styles.lede} type-section-copy`}>
              {fill(content.subtitle)}
            </p>

            <div className={styles.controls}>
              <div
                className={styles.tabs}
                role="group"
                aria-label="Show requirements for"
                data-tab={tab}
              >
                <span aria-hidden className={styles.tabPill} />
                {(["indian", "npbd"] as const).map((value) => (
                  <button
                    type="button"
                    key={value}
                    onClick={() => setTab(value)}
                    aria-pressed={tab === value}
                  >
                    {value === "indian" ? content.tabIndian : content.tabNpbd}
                  </button>
                ))}
              </div>
              <div
                className={styles.meter}
                aria-live="polite"
                data-ready={
                  (rows.length > 0 && met === rows.length) || undefined
                }
              >
                <svg viewBox="0 0 36 36" aria-hidden>
                  <circle cx="18" cy="18" r="15" />
                  <circle
                    cx="18"
                    cy="18"
                    r="15"
                    pathLength={100}
                    style={
                      {
                        "--p": rows.length ? (met / rows.length) * 100 : 0,
                      } as CSSProperties
                    }
                  />
                </svg>
                <span>
                  <b>
                    {met}/{rows.length}
                  </b>{" "}
                  criteria met
                </span>
              </div>
            </div>

            <div className={styles.scroller}>
              <ul key={tab} className={styles.list}>
                {rows.map((row, index) => {
                  const key = `${tab}-${index}`;
                  const { flag, label } = splitFlag(row.label);
                  const { icon: Icon, tone } = describe(label, row.value);
                  const figure = keyFigure(label, row.value);
                  const on = !!checked[key];
                  return (
                    <li
                      key={key}
                      className={`${styles.row} ${styles[tone]}`}
                      style={{ "--i": index } as CSSProperties}
                      data-on={on || undefined}
                      onPointerMove={trackSpot}
                    >
                      <span aria-hidden className={styles.icon}>
                        <Icon />
                      </span>
                      <div className={styles.copy}>
                        <h3>
                          {flag && <span className={styles.flag}>{flag}</span>}
                          {label}
                          {figure && (
                            <span className={styles.figure}>{figure}</span>
                          )}
                        </h3>
                        <p>{row.value}</p>
                      </div>
                      <button
                        type="button"
                        className={styles.tick}
                        aria-pressed={on}
                        aria-label={`I meet this: ${label}`}
                        title={
                          on ? "Ticked: you meet this" : "Tick if you meet this"
                        }
                        onClick={() => toggle(key)}
                      >
                        <LuCheck aria-hidden />
                        <span className={styles.tickText}>
                          {on ? "I meet this" : "Do I meet this?"}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              {content.specialNotes.length > 0 && (
                <div className={styles.notes}>
                  {content.specialNotes.map((note) => (
                    <details
                      key={note.code}
                      className={styles.note}
                      data-code={note.code}
                    >
                      <summary>
                        <span aria-hidden className={styles.noteCode}>
                          {note.code}
                        </span>
                        <span className={styles.noteTitle}>
                          <small>{note.heading}</small>
                          {note.title}
                        </span>
                        <LuChevronDown
                          aria-hidden
                          className={styles.noteCaret}
                        />
                      </summary>
                      <ul className={styles.notePoints}>
                        {note.points.map((point) => (
                          <li key={point}>
                            <LuCheck aria-hidden />
                            {point}
                          </li>
                        ))}
                      </ul>
                      <p className={styles.noteFoot}>
                        <strong>{note.footerTitle}</strong> {note.footerText}
                      </p>
                    </details>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </ContainerWrapper>
    </section>
  );
}
