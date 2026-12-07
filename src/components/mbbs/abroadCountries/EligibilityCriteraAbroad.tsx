"use client";

import { useState, type FormEvent } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import ContainerWrapper from "@/components/ContainerWrapper";
import { baseUrl } from "@/utils/config";
import type { AbroadCountry } from "./AbroadHeroSection";
import { abroadDefaultEligibilityContent, type AbroadEligibilityContent } from "@/constants/abroad/russiaAbroadConstent";

function EligibilityForm({ destination }: { destination: string }) {
 const router = useRouter();
 const [loading, setLoading] = useState(false);
 const [error, setError] = useState("");
 const year = new Date().getFullYear();
 async function submit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault(); setError("");
  const data = new FormData(event.currentTarget);
  const score = String(data.get("score") || "");
  if (score && (+score < 0 || +score > 720)) { setError("Please enter a NEET score between 0 and 720."); return; }
  const name = String(data.get("name")); const email = String(data.get("email")); const phone = String(data.get("phone"));
  const message = `Eligibility enquiry. Destination: ${data.get("destination")}; 12th passing year: ${data.get("year")}; NEET score: ${score || "Not provided"}.`;
  const source = window.location.href; const time = new Date().toLocaleString();
  setLoading(true);
  try {
   const response = await axios.post(`${baseUrl}student/schedule-meeting`, { name, email, phone, city: String(data.get("city")), message, from_name: "TIE", source, time });
   if (!response.data.success) throw new Error("Unable to submit your enquiry. Please try again.");
   const neodoveUrl = process.env.NEXT_PUBLIC_NEODOVE_LEADS_URL;
   if (neodoveUrl) { try { await axios.post(neodoveUrl, { name, mobile: Number(phone), email, detail1: message, detail2: `${source} | ${time}`, location: destination.toLowerCase() }); } catch { /* The enquiry has already been saved. */ } }
   router.push("/thankyou");
  } catch { setError("Unable to submit your enquiry. Please try again."); } finally { setLoading(false); }
 }
 const field = "w-full rounded-lg border border-white/20 bg-white px-4 py-3 text-sm text-[#102941] placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#64ddd4]";
 return <form onSubmit={submit} className="rounded-2xl bg-[#0b2942] p-6 shadow-xl sm:p-8"><h3 className="text-2xl font-bold text-white">Free Eligibility Check</h3><p className="mt-2 text-sm text-white/70">Share your details and our counsellors will get in touch.</p><div className="mt-6 grid gap-3">
  <input className={field} name="name" aria-label="Your name" placeholder="Your Name" required />
  <input className={field} name="phone" type="tel" aria-label="Your phone" placeholder="10-digit phone number" pattern="[0-9]{10}" maxLength={10} required />
  <input className={field} name="email" type="email" aria-label="Your email" placeholder="Your Email" required />
  <input className={field} name="city" aria-label="Your city" placeholder="Your City" required />
  <input className={field} name="destination" aria-label="Destination" placeholder="Destination" defaultValue={destination} required />
  <select className={field} name="year" aria-label="12th passing year" defaultValue="" required><option value="" disabled>12th Passing Year</option>{Array.from({length: 15}, (_, i) => year + 2 - i).map(y => <option key={y} value={y}>{y}</option>)}</select>
  <input className={field} name="score" type="number" min="0" max="720" aria-label="NEET score if available" placeholder="NEET Score (0–720), if available" />
  <label className="mt-2 flex items-start gap-2 text-sm text-white/80"><input type="checkbox" required className="mt-1 accent-[#00b1ae]"/><span>I agree to the <a className="underline" href="/terms-and-conditions" target="_blank" rel="noreferrer">Terms and Conditions</a>.</span></label>
  {error && <p role="alert" className="text-sm text-red-200">{error}</p>}<button type="submit" disabled={loading} className="mt-2 rounded-lg bg-[#00999e] px-4 py-3 font-bold text-white transition hover:bg-[#00aeb1] disabled:opacity-60">{loading ? "Submitting..." : "Check Your Eligibility"}</button>
 </div></form>;
}
export default function EligibilityCriteraAbroad({ country, eligibility }: { country: AbroadCountry; eligibility?: AbroadEligibilityContent }) {
 const [tab, setTab] = useState<"indian" | "npbd">("indian"); const content = eligibility ?? abroadDefaultEligibilityContent;
 return <section id="eligibility-criteria-abroad" className="bg-white py-14 md:py-20"><ContainerWrapper><div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
 <EligibilityForm destination={country.title}/><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#00999e]">{content.eyebrow.replace(/\{country\}/g, country.title)}</p><h2 className="mt-3 text-3xl font-bold leading-tight text-[#102941] md:text-4xl">{content.titleLead}<span className="text-[#00999e]">{country.title}</span> {content.titleTrail}</h2><div className="mt-5 h-1 w-14 rounded bg-[#00999e]"/><p className="mt-5 leading-relaxed text-[#52657a]">{content.subtitle.replace(/\{country\}/g, country.title)}</p>
 <div className="mt-6 flex flex-wrap gap-2">{(["indian", "npbd"] as const).map(t => <button type="button" key={t} onClick={() => setTab(t)} aria-pressed={tab === t} className={`rounded-full px-4 py-2 text-sm font-semibold ${tab === t ? "bg-[#007f83] text-white" : "bg-[#e9f5f4] text-[#216168]"}`}>{t === "indian" ? content.tabIndian : content.tabNpbd}</button>)}</div>
 <div role="region" aria-label="Eligibility criteria" tabIndex={0} className="mt-4 max-h-[420px] space-y-3 overflow-y-auto rounded-2xl bg-gradient-to-b from-[#f6faf9] to-[#e4f4f2] p-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00999e] sm:p-5">{content[tab].map((row, i) => <article key={`${row.label}-${i}`} className="rounded-xl border border-[#dce8e7] bg-white p-5"><h3 className="text-lg font-bold text-[#102941]">{row.label}</h3><p className="mt-2 text-sm leading-relaxed text-[#52657a] sm:text-base">{row.value}</p></article>)}</div>
 {content.specialNotes.map(note => <details key={note.code} className="mt-3 rounded-xl border border-[#dce8e7] p-4 text-[#52657a]"><summary className="cursor-pointer font-semibold text-[#102941]">{note.heading}: {note.title}</summary><ul className="mt-3 list-inside list-disc space-y-2 text-sm">{note.points.map(p => <li key={p}>{p}</li>)}</ul><p className="mt-3 text-sm"><strong>{note.footerTitle}</strong> {note.footerText}</p></details>)}
 </div></div></ContainerWrapper></section>;
}
