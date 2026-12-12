"use client";

import { useState } from "react";
import type { IconType } from "react-icons";
import {
  FaAmazon,
  FaApple,
  FaFacebookF,
  FaGoogle,
  FaMicrosoft,
} from "react-icons/fa";
import { FiMapPin } from "react-icons/fi";
import { SiGoldmansachs } from "react-icons/si";
import Image from "next/image";
import ContainerWrapper from "@/components/ContainerWrapper";
import type { CountryGuideData } from "./types";

const brandMarks: Record<string, IconType> = {
  Google: FaGoogle,
  Amazon: FaAmazon,
  Microsoft: FaMicrosoft,
  Apple: FaApple,
  Facebook: FaFacebookF,
  "Goldman Sachs": SiGoldmansachs,
};

function EmployerMark({ name, src, preferImage = false }: { name: string; src?: string; preferImage?: boolean }) {
  const [failedSource, setFailedSource] = useState<string>();
  const Brand = brandMarks[name];
  if (Brand && !preferImage) return <Brand className="size-8" />;

  if (src && src !== failedSource && /^(https?:\/\/|\/)/.test(src)) {
    return (
      <Image
        src={src}
        alt=""
        width={64}
        height={40}
        unoptimized
        className="h-10 w-16 object-contain"
        onError={() => setFailedSource(src)}
      />
    );
  }

  if (Brand) return <Brand className="size-8" />;

  const initials =
    name.match(/\(([^)]+)\)$/)?.[1] ??
    (name.length <= 3
      ? name
      : name
          .split(/\s+/)
          .slice(0, 2)
          .map((word) => word[0])
          .join(""));
  return (
    <span className="text-xl font-extrabold tracking-tight">{initials}</span>
  );
}

export default function RecruitersSection({
  id,
  country,
  recruiters,
}: {
  id: string;
  country: string;
  recruiters: NonNullable<CountryGuideData["recruiter"]>;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="bg-[#f2f7f5] py-9 text-[#102941] md:py-12"
    >
      <ContainerWrapper>
        <header className="mb-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <div>
            <p className="mb-1 flex items-center gap-2 text-sm font-semibold text-primary-button">
              <FiMapPin aria-hidden className="text-icon-accent" /> {country}
            </p>
            <h2
              id={`${id}-title`}
              className="text-3xl font-bold leading-tight tracking-tight md:text-4xl"
            >
              Popular <span className="text-primary-button">Recruiters</span>
            </h2>
          </div>
          <p className="text-sm font-semibold text-[#48626b]">
            {recruiters.length}{" "}
            {recruiters.length === 1 ? "employer" : "employers"}
          </p>
        </header>
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[#c9ddd7] bg-[#c9ddd7] sm:grid-cols-3 lg:grid-cols-5">
          {recruiters.map(({ title, Image: src }, index) => (
            <li
              key={`${title[0]}-${index}`}
              className="flex min-w-0 flex-col items-start gap-3 bg-white px-4 py-5 sm:px-6"
            >
              <span
                aria-hidden
                className="flex h-10 items-center text-icon-accent"
              >
                <EmployerMark name={title[0]} src={src} preferImage={country.toLowerCase() === "usa"} />
              </span>
              <span className="text-base font-bold leading-snug [overflow-wrap:anywhere]">
                {title[0]}
              </span>
            </li>
          ))}
        </ul>
      </ContainerWrapper>
    </section>
  );
}
