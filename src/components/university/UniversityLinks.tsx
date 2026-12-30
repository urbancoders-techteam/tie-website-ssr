import { FiArrowUpRight, FiFileText } from "react-icons/fi";
import type { UniversityLink } from "@/constants/study-abroad/universityProfiles/types";

/** Chips for related official pages; a chip without a URL renders as a label. */
export default function UniversityLinks({
  title = "Related pages",
  links,
  tone = "light",
}: {
  title?: string;
  links: readonly UniversityLink[];
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  const chip = `group inline-flex min-h-10 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition duration-300 ${
    dark
      ? "bg-white/10 text-white ring-1 ring-white/20"
      : "bg-white text-[#102941] ring-1 ring-[#c9deda]"
  }`;
  return (
    <nav aria-label={title} className="mt-5">
      <p
        className={`text-xs font-bold uppercase tracking-[0.14em] ${dark ? "text-[#8ce3d9]" : "text-primary-button"}`}
      >
        {title}
      </p>
      <ul className="mt-2.5 flex flex-wrap gap-2">
        {links.map((link) => (
          <li key={link.label}>
            {link.href ? (
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${chip} hover:bg-primary-button hover:text-white hover:ring-primary-button focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-button motion-safe:hover:-translate-y-0.5`}
              >
                {link.label}
                <FiArrowUpRight
                  aria-hidden
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            ) : (
              <span className={chip}>
                <FiFileText aria-hidden className="text-primary-button" />
                {link.label}
              </span>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
