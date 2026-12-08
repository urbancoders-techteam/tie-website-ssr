"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { baseUrl } from "@/utils/config";
import styles from "./CountryGuide.module.css";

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
      <h3>Check Your Scholarship Eligibility</h3>
      <p>Share your details for guidance from our counsellors.</p>
      <fieldset disabled={submitting}>
        <input
          aria-label="Your name"
          name="name"
          autoComplete="name"
          placeholder="Your Name"
          required
        />
        <div className={styles.phone}>
          <span>+91</span>
          <input
            aria-label="Your 10-digit phone number"
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            pattern="[0-9]{10}"
            maxLength={10}
            placeholder="Your Phone"
            required
          />
        </div>
        <input
          aria-label="Your email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="Your Email"
          required
        />
        <input
          aria-label="Your city"
          name="city"
          autoComplete="address-level2"
          placeholder="Your City"
          required
        />
        <input aria-label="Study destination" value={country} readOnly />
        <select
          aria-label="12th passing year"
          name="year"
          defaultValue=""
          required
        >
          <option value="" disabled>
            12th Passing Year
          </option>
          {Array.from({ length: 18 }, (_, i) => currentYear + 2 - i).map(
            (year) => (
              <option key={year}>{year}</option>
            ),
          )}
        </select>
        <label className={styles.consent}>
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
        <button type="submit" className={styles.cta}>
          {submitting ? "Submitting…" : "Check Your Eligibility"}
        </button>
      </fieldset>
    </form>
  );
}
