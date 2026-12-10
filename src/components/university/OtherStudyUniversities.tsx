"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FiArrowRight, FiBookOpen } from "react-icons/fi";
import ModalTrigger from "@/components/ModalTrigger";

export type DirectoryUniversity = {
  name: string;
  slug: string;
  image?: string;
};

function UniversityEntry({
  item,
  countrySlug,
}: {
  item: DirectoryUniversity;
  countrySlug: string;
}) {
  const [failedImage, setFailedImage] = useState<string>();
  return (
    <li className="min-w-0 border-b border-[#c4d9d4]">
      <Link
        href={`/universities/study-abroad/${encodeURIComponent(countrySlug)}/${encodeURIComponent(item.slug)}`}
        className="group flex h-full items-center gap-4 py-4 text-[#102941] hover:text-[#006c70] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00777b] sm:gap-5"
      >
        <span
          aria-hidden
          className="relative grid size-14 shrink-0 place-items-center overflow-hidden rounded-lg bg-[#d8ede7] text-[#28716d] sm:size-16"
        >
          <FiBookOpen size={24} />
          {item.image && failedImage !== item.image && (
            <Image
              src={item.image}
              alt=""
              fill
              sizes="64px"
              className="object-cover"
              onError={() => setFailedImage(item.image)}
            />
          )}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-lg font-bold leading-tight [overflow-wrap:anywhere] sm:text-xl">
            {item.name}
          </span>
          <span className="mt-1 block text-sm text-[#466467]">
            View university
          </span>
        </span>
        <FiArrowRight
          aria-hidden
          className="mr-1 shrink-0 text-[#007479] motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
        />
      </Link>
    </li>
  );
}

export default function OtherStudyUniversities({
  country,
  countrySlug,
  universities,
}: {
  country: string;
  countrySlug: string;
  universities: DirectoryUniversity[];
}) {
  return (
    <section
      id="other-universities"
      aria-labelledby="other-universities-heading"
      className="scroll-mt-36 bg-[#f1f7f5] py-9 text-[#102941] md:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <header className="flex flex-wrap items-end justify-between gap-5 border-b-2 border-[#1b494c] pb-6">
          <div className="min-w-0">
            <h2
              id="other-universities-heading"
              className="text-3xl font-bold leading-tight tracking-tight md:text-[40px]"
            >
              Explore other <span className="text-[#007479]">universities</span>
            </h2>
            <p className="mt-2 leading-relaxed text-[#49626b]">
              Explore other universities in {country} and compare your study
              options.
            </p>
          </div>
          <ModalTrigger
            variant="custom"
            aria-label="Start your journey"
            className="inline-flex min-h-11 items-center gap-3 rounded-full bg-[#0f3843] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#005e63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00777b]"
          >
            Start Your Journey <FiArrowRight aria-hidden />
          </ModalTrigger>
        </header>
        {universities.length ? (
          <ul className="grid md:grid-cols-2 md:gap-x-12">
            {universities.map((item) => (
              <UniversityEntry
                key={item.slug}
                item={item}
                countrySlug={countrySlug}
              />
            ))}
          </ul>
        ) : (
          <p className="pt-5 text-[#49626b]">
            Other universities are not available in this directory yet.
          </p>
        )}
      </div>
    </section>
  );
}
