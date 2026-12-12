"use client";

import UniversityDirectory, {
  UniversityThumbnail,
} from "./UniversityDirectory";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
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
  return (
    <li className="min-w-0 border-b border-[#c4d9d4]">
      <Link
        href={`/universities/study-abroad/${encodeURIComponent(countrySlug)}/${encodeURIComponent(item.slug)}`}
        className="group flex h-full items-center gap-4 py-4 text-[#102941] hover:text-primary-button-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-button-hover sm:gap-5"
      >
        <UniversityThumbnail image={item.image} />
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
          className="mr-1 shrink-0 text-icon-accent motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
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
    <UniversityDirectory
      id="other-universities"
      title={
        <>
          Explore other <span className="text-primary-button">universities</span>
        </>
      }
      description={`Explore other universities in ${country} and compare your study options.`}
      action={
        <ModalTrigger
          variant="custom"
          aria-label="Start your journey"
          className="inline-flex min-h-11 items-center gap-3 rounded-full bg-primary-button px-5 py-2.5 text-sm font-bold text-white hover:bg-primary-button-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-button-hover"
        >
          Start Your Journey <FiArrowRight aria-hidden />
        </ModalTrigger>
      }
    >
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
    </UniversityDirectory>
  );
}
