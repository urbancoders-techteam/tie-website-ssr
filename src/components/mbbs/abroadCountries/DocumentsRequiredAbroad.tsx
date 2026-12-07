"use client";

import { useState } from "react";
import Image from "next/image";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import ContainerWrapper from "@/components/ContainerWrapper";
import type { AbroadCountry } from "./AbroadHeroSection";

// General guidance until destination-specific document lists are available.
const documents = [
  "10th & 12th mark sheets",
  "NEET score card, if applicable",
  "Valid passport",
  "Passport-sized photographs",
  "University application form",
  "Admission or offer letter",
  "Visa application documents",
  "Medical documents, if required",
];

export default function DocumentsRequiredAbroad({
  country,
}: {
  country: AbroadCountry;
}) {
  const [page, setPage] = useState(0);
  const pages = Math.ceil(documents.length / 4);
  return (
    <section
      id="documents-required-abroad"
      className="bg-[#f6fafb] py-14 md:py-20"
    >
      <ContainerWrapper>
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="relative min-h-[300px] overflow-hidden rounded-3xl bg-gradient-to-br from-[#0b263c] to-[#00999e] shadow-xl sm:min-h-[420px]">
            <Image
              src="/images/whatismbbs.png"
              alt="Medical student"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#00999e]">
              Prepare your application
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-[#102941] md:text-4xl">
              Documents Required for{" "}
              <span className="text-[#00999e]">MBBS in {country.title}</span>
            </h2>
            <div className="mt-5 h-1 w-14 rounded bg-[#00999e]" />
            <p className="mt-5 leading-relaxed text-[#52657a]">
              Prepare your academic, identification and application documents
              for your chosen university. Requirements vary by university and
              destination; our counsellors can help you confirm the current
              checklist.
            </p>
            <div
              aria-live="polite"
              className="mt-7 grid grid-cols-2 gap-3 sm:gap-4"
            >
              {documents.slice(page * 4, page * 4 + 4).map((doc) => (
                <div
                  key={doc}
                  className="flex min-h-24 items-center justify-center rounded-xl border border-[#dce8eb] bg-white p-4 text-center text-sm font-semibold text-[#183449] shadow-sm sm:text-base"
                >
                  {doc}
                </div>
              ))}
            </div>
            <div className="mt-6 flex justify-center gap-3">
              <button
                type="button"
                aria-label="Previous documents"
                disabled={page === 0}
                onClick={() => setPage(page - 1)}
                className="rounded-lg border border-[#00999e] p-3 text-[#008b90] disabled:opacity-30"
              >
                <FiArrowLeft />
              </button>
              <button
                type="button"
                aria-label="Next documents"
                disabled={page === pages - 1}
                onClick={() => setPage(page + 1)}
                className="rounded-lg border border-[#00999e] p-3 text-[#008b90] disabled:opacity-30"
              >
                <FiArrowRight />
              </button>
            </div>
          </div>
        </div>
      </ContainerWrapper>
    </section>
  );
}
