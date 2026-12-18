"use client";

import { useState, type FormEvent } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import ContainerWrapper from "@/components/ContainerWrapper";
import { baseUrl } from "@/utils/config";
import type { AbroadCountry } from "./AbroadHeroSection";
import {
  abroadDefaultEligibilityContent,
  type AbroadEligibilityContent,
} from "@/constants/abroad/russiaAbroadConstent";

function EligibilityForm({ destination }: { destination: string }) {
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

  const field =
    "w-full rounded-lg border border-[#91b8b1] bg-white px-4 py-3 text-base text-[#102941] placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-button";

  return (
    <form
      onSubmit={submit}
      className="h-full rounded-2xl border border-[#c7e1dc] bg-[#eff8f5] p-6 sm:p-8"
      aria-label="Free eligibility check"
    >
      <h3 className="text-[1.3125rem] font-bold leading-snug text-[#102941]">Free Eligibility Check</h3>
      <p className="mt-2 text-base leading-relaxed text-[#455e70]">
        Share your details and our counsellors will get in touch.
      </p>
      <div className="mt-6 grid gap-3">
        <input className={field} name="name" aria-label="Your name" placeholder="Your Name" required />
        <input className={field} name="phone" type="tel" aria-label="Your phone" placeholder="10-digit phone number" pattern="[0-9]{10}" maxLength={10} required />
        <input className={field} name="email" type="email" aria-label="Your email" placeholder="Your Email" required />
        <input className={field} name="city" aria-label="Your city" placeholder="Your City" required />
        <input className={field} name="destination" aria-label="Destination" placeholder="Destination" defaultValue={destination} required />
        <select className={field} name="year" aria-label="12th passing year" defaultValue="" required>
          <option value="" disabled>
            12th Passing Year
          </option>
          {Array.from({ length: 15 }, (_, i) => year + 2 - i).map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
        <input className={field} name="score" type="number" min="0" max="720" aria-label="NEET score if available" placeholder="NEET Score (0–720), if available" />
        <label className="mt-2 flex items-start gap-2 text-base text-[#455e70]">
          <input type="checkbox" required className="mt-1 accent-primary-button" />
          <span>
            I agree to the{" "}
            <a className="underline text-primary-button" href="/terms-and-conditions" target="_blank" rel="noreferrer">
              Terms and Conditions
            </a>
            .
          </span>
        </label>
        {error && (
          <p role="alert" className="text-sm text-red-700">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={loading}
          className="mt-2 rounded-full bg-primary-button px-4 py-3 font-bold text-white transition hover:bg-primary-button-hover disabled:opacity-60"
        >
          {loading ? "Submitting..." : "Check Your Eligibility"}
        </button>
      </div>
    </form>
  );
}

export default function EligibilityCriteraAbroad({
  country,
  eligibility,
}: {
  country: AbroadCountry;
  eligibility?: AbroadEligibilityContent;
}) {
  const [tab, setTab] = useState<"indian" | "npbd">("indian");
  const content = eligibility ?? abroadDefaultEligibilityContent;

  return (
    <section
      id="eligibility-criteria-abroad"
      aria-labelledby="eligibility-criteria-title"
      className="scroll-mt-36 bg-white pt-4 pb-10 md:pb-14"
    >
      <ContainerWrapper>
        <div className="mx-auto grid max-w-7xl items-stretch gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <EligibilityForm destination={country.title} />
          <div className="flex min-h-0 flex-col lg:h-0 lg:min-h-full">
            <p className="flex shrink-0 items-center gap-3 type-eyebrow text-primary-button">
              <span aria-hidden className="h-px w-8 bg-current" />
              {content.eyebrow.replace(/\{country\}/g, country.title)}
            </p>
            <h2
              id="eligibility-criteria-title"
              className="mt-3 shrink-0 type-section-title text-[#102941]"
            >
              {content.titleLead}
              <span className="text-primary-button">{country.title}</span>{" "}
              {content.titleTrail}
            </h2>
            <p className="type-section-copy mt-3 shrink-0 text-[#455e70]">
              {content.subtitle.replace(/\{country\}/g, country.title)}
            </p>
            <div className="mt-6 flex shrink-0 flex-wrap gap-2">
              {(["indian", "npbd"] as const).map((value) => (
                <button
                  type="button"
                  key={value}
                  onClick={() => setTab(value)}
                  aria-pressed={tab === value}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    tab === value
                      ? "bg-primary-button text-white"
                      : "bg-[#e9f5f4] text-[#216168] hover:bg-[#d9efec]"
                  }`}
                >
                  {value === "indian" ? content.tabIndian : content.tabNpbd}
                </button>
              ))}
            </div>
            <div className="mt-4 min-h-0 flex-1 overflow-y-auto overscroll-contain pr-2 max-lg:max-h-[28rem] [scrollbar-color:#8fd4cc_transparent] [scrollbar-width:thin]">
              <ul>
                {content[tab].map((row) => (
                  <li key={row.label} className="border-t border-[#b9d7cf] py-4">
                    <h3 className="text-[1.3125rem] font-bold leading-snug text-[#102941]">{row.label}</h3>
                    <p className="mt-1.5 text-base leading-relaxed text-[#455e70]">
                      {row.value}
                    </p>
                  </li>
                ))}
              </ul>
              {content.specialNotes.map((note) => (
                <details
                  key={note.code}
                  className="mt-3 rounded-xl border border-[#c7e1dc] p-4 text-[#455e70]"
                >
                  <summary className="cursor-pointer font-semibold text-[#102941]">
                    {note.heading}: {note.title}
                  </summary>
                  <ul className="mt-3 list-inside list-disc space-y-2 text-base leading-relaxed">
                    {note.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <p className="mt-3 text-base leading-relaxed">
                    <strong>{note.footerTitle}</strong> {note.footerText}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </ContainerWrapper>
    </section>
  );
}
