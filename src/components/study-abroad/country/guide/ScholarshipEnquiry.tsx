"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { baseUrl } from "@/utils/config";
import { FiArrowRight, FiCalendar, FiChevronDown, FiGlobe, FiLoader, FiMail, FiMapPin, FiUser } from "react-icons/fi";
import styles from "./ScholarshipEnquiry.module.css";

function ScholarshipMedal() {
  return (
    <svg viewBox="0 0 320 140" className={styles.art} aria-hidden="true">
      <g fill="none" stroke="#75decd" opacity=".35">
        <ellipse cx="160" cy="76" rx="145" ry="32" transform="rotate(-12 160 76)" strokeDasharray="4 5" />
        <circle cx="160" cy="145" r="132" />
        <circle cx="160" cy="145" r="116" />
      </g>
      <g className={styles.medal}>
        <path fill="#36dfc4" d="M131 77l-19 55 20-9 10 14 18-54 18 54 10-14 20 9-19-55Z" />
        <path fill="#0e9e98" d="M131 77l-9 26 24 11 14-31 14 31 24-11-9-26Z" />
        <circle cx="160" cy="60" r="46" fill="#e79632" />
        <circle cx="160" cy="56" r="45" fill="#ffcb60" stroke="#ffe69f" strokeWidth="3" />
        <circle cx="160" cy="56" r="36" fill="#ffdc83" stroke="#eaa039" strokeWidth="2" />
        <path fill="#d47c1a" stroke="#d47c1a" strokeWidth="4" strokeLinejoin="round" d="m160 34 7 15 17 2-13 12 4 17-15-9-15 9 4-17-13-12 17-2Z" />
        <path fill="#fff7ca" d="m160 31 8 16 18 2-13 13 3 17-16-9-16 9 3-17-13-13 18-2Z" />
      </g>
      <g fill="#ffdc83" className={styles.sparkles}>
        <path d="M75 26q1 13 11 14-10 1-11 14-1-13-11-14 10-1 11-14M241 61q1 13 11 14-10 1-11 14-1-13-11-14 10-1 11-14" />
        <circle cx="98" cy="86" r="4" /><circle cx="222" cy="27" r="3" />
      </g>
    </svg>
  );
}

export default function ScholarshipEnquiry({
  country,
  slug,
}: {
  country: string;
  slug: string;
}) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const currentYear = new Date().getFullYear();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    setError("");
    const values = new FormData(event.currentTarget);
    const name = String(values.get("name") ?? "").trim();
    const email = String(values.get("email") ?? "").trim();
    const phone = String(values.get("phone") ?? "").trim();
    const city = String(values.get("city") ?? "").trim();
    if (!name || !city) {
      setError("Please enter your name and city.");
      return;
    }
    const message = `Scholarship eligibility enquiry. Destination: ${country}; 12th passing year: ${values.get("year")}.`;
    const source = window.location.href;
    const time = new Date().toLocaleString();
    setSubmitting(true);
    try {
      const response = await axios.post(`${baseUrl}student/schedule-meeting`, {
        name,
        email,
        phone,
        city,
        message,
        from_name: "TIE",
        source,
        time,
      });
      if (!response.data.success) throw new Error("Enquiry was not saved");
      const leadUrl = process.env.NEXT_PUBLIC_NEODOVE_LEADS_URL;
      if (leadUrl) {
        try {
          await axios.post(leadUrl, {
            name,
            mobile: Number(phone),
            email,
            detail1: message,
            detail2: `${source} | ${time}`,
            location: slug.toLowerCase(),
          });
        } catch {
          /* The enquiry is already saved; a secondary sync must not cause duplicate submissions. */
        }
      }
      router.push("/thankyou");
    } catch {
      setError("We couldn't submit your enquiry. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <form
      className={styles.enquiry}
      onSubmit={submit}
      aria-label="Scholarship eligibility enquiry"
    >
      <header className={styles.enquiryIntro}>
        <h3>Check your <span>scholarship eligibility</span></h3>
        <p>Our counsellors can help you explore scholarships for your studies in {country}.</p>
        <ScholarshipMedal />
      </header>
      <fieldset disabled={submitting}>
        <label>
          Your name
          <span className={styles.field}>
            <FiUser aria-hidden />
            <input name="name" autoComplete="name" placeholder="Full name" required />
          </span>
        </label>
        <label>
          Phone number
          <span className={styles.field}>
            <span className={styles.prefix}>+91</span>
            <input name="phone" type="tel" inputMode="numeric" autoComplete="tel-national"
              placeholder="10 digits" aria-label="Your 10-digit phone number" pattern="[0-9]{10}" maxLength={10} required />
          </span>
        </label>
        <label>
          Email address
          <span className={styles.field}>
            <FiMail aria-hidden />
            <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
          </span>
        </label>
        <label>
          Your city
          <span className={styles.field}>
            <FiMapPin aria-hidden />
            <input name="city" autoComplete="address-level2" placeholder="City name" required />
          </span>
        </label>
        <label>
          Study destination
          <span className={styles.field}>
            <FiGlobe aria-hidden />
            <input value={country} readOnly />
          </span>
        </label>
        <label>
          12th passing year
          <span className={styles.field}>
            <FiCalendar aria-hidden />
            <select name="year" defaultValue="" required>
              <option value="" disabled>Select year</option>
              {Array.from({ length: 18 }, (_, i) => currentYear + 2 - i).map(
                (year) => <option key={year}>{year}</option>,
              )}
            </select>
            <FiChevronDown aria-hidden />
          </span>
        </label>
        {error && <p role="alert" className={styles.error}>{error}</p>}
        <div className={styles.actions}>
          <label className={styles.consent}>
            <input type="checkbox" required />
            <span>
              I agree to the{" "}
              <a href="/terms-and-conditions" target="_blank" rel="noreferrer">
                Terms and Conditions
              </a>.
            </span>
          </label>
          <button type="submit" className={styles.cta}>
            {submitting ? <>Submitting… <FiLoader aria-hidden /></> : <>Check my eligibility <FiArrowRight aria-hidden /></>}
          </button>
        </div>
      </fieldset>
    </form>
  );
}
