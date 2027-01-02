"use client";

import {
  useDeferredValue,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import Link from "next/link";
import {
  LuArrowUpRight,
  LuMapPin,
  LuSearch,
  LuSparkles,
  LuX,
} from "react-icons/lu";
import ModalTrigger from "@/components/ModalTrigger";
import UniversityImage from "./UniversityImage";
import styles from "./OtherStudyUniversities.module.css";

export type DirectoryUniversity = {
  name: string;
  slug: string;
  image?: string;
};

const FALLBACK_COVER = "/images/universityViewBanner.png";
const SKIP = new Set(["of", "the", "and", "at", "in", "for", "de"]);

function monogram(name: string) {
  const clean = name.trim();
  if (/^[A-Z]{2,5}$/.test(clean)) return clean;
  const letters = clean
    .split(/[\s\-–,&]+/)
    .filter((word) => word && !SKIP.has(word.toLowerCase()))
    .map((word) => word[0].toUpperCase());
  return letters.slice(0, 3).join("") || clean.slice(0, 2).toUpperCase();
}

export default function OtherStudyUniversities({
  country,
  countrySlug,
  universities,
  current,
}: {
  country: string;
  countrySlug: string;
  universities: DirectoryUniversity[];
  current?: string;
}) {
  const boardRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"idle" | "wait" | "play">("idle");
  const [query, setQuery] = useState("");
  const deferred = useDeferredValue(query);
  const count = universities.length;
  const searchable = count > 6;

  const term = deferred.trim().toLowerCase();
  const shown = universities
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => !term || item.name.toLowerCase().includes(term));
  const [active, setActive] = useState<string | null>(null);
  const activeItem = shown.find(({ item }) => item.slug === active) ?? shown[0];

  useEffect(() => {
    const node = boardRef.current;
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
      { threshold: 0.1 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="other-universities"
      aria-labelledby="other-universities-heading"
      className={styles.section}
    >
      <div ref={boardRef} data-phase={phase} className={styles.board}>
        <header className={styles.head}>
          <div className={styles.intro}>
            <p className="flex items-center gap-3 type-eyebrow text-primary-button">
              <span aria-hidden className="h-px w-8 bg-current" />
              {country}
              {count > 0 && (
                <span className={styles.countPill}>
                  {String(count).padStart(2, "0")}
                </span>
              )}
            </p>
            <h2
              id="other-universities-heading"
              className="mt-3 type-section-title"
            >
              Explore other{" "}
              <span className="text-primary-button">universities</span>
            </h2>
            <p className="type-section-copy mt-3 text-[#455e70]">
              {count
                ? `Open another profile in ${country} and compare courses, campus and funding.`
                : `Other universities in ${country} are not listed yet.`}
            </p>
            {current && (
              <p className={styles.current}>
                <LuMapPin aria-hidden />
                You’re viewing <strong>{current}</strong>
              </p>
            )}
          </div>

          <div className={styles.tools}>
            {searchable && (
              <label className={styles.search}>
                <LuSearch aria-hidden className={styles.searchIcon} />
                <span className="sr-only">
                  Search universities in {country}
                </span>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={`Search ${count} universities`}
                />
                {query && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    className={styles.clear}
                    onClick={() => setQuery("")}
                  >
                    <LuX aria-hidden />
                  </button>
                )}
              </label>
            )}
            <ModalTrigger
              variant="custom"
              aria-label="Start your journey"
              className={styles.cta}
            >
              <span className={styles.ctaLabel}>Start Your Journey</span>
              <span aria-hidden className={styles.ctaIcon}>
                <LuArrowUpRight />
              </span>
            </ModalTrigger>
          </div>
        </header>

        {count ? (
          <>
            {searchable && (
              <p className="sr-only" aria-live="polite">
                {shown.length} of {count} universities shown
              </p>
            )}
            {shown.length ? (
              <div className={styles.explorer}>
                {activeItem && (
                  <aside className={styles.preview} aria-hidden>
                    <span
                      key={activeItem.item.slug}
                      className={styles.previewPhoto}
                    >
                      <UniversityImage
                        src={activeItem.item.image || FALLBACK_COVER}
                        sizes="(min-width: 1024px) 480px, 100vw"
                        fallbackSrc={FALLBACK_COVER}
                      />
                    </span>
                    <span className={styles.previewShade} />
                    <span
                      key={`m-${activeItem.item.slug}`}
                      className={styles.previewMono}
                    >
                      {monogram(activeItem.item.name)}
                    </span>
                    <span className={styles.previewTop}>
                      <span className={styles.previewCount}>
                        {String(activeItem.index + 1).padStart(2, "0")}
                        <small>/ {String(count).padStart(2, "0")}</small>
                      </span>
                      <span className={styles.previewPlace}>
                        <LuMapPin /> {country}
                      </span>
                    </span>
                    <span
                      key={`n-${activeItem.item.slug}`}
                      className={styles.previewText}
                    >
                      <span className={styles.previewLabel}>
                        Up next to explore
                      </span>
                      <span className={styles.previewName}>
                        {activeItem.item.name}
                      </span>
                      <span className={styles.previewTags}>
                        {[
                          "Courses",
                          "Admissions",
                          "Scholarships",
                          "Campus",
                        ].map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </span>
                    </span>
                  </aside>
                )}

                <ul key={term} className={styles.list}>
                  {shown.map(({ item, index }, order) => {
                    const on = activeItem?.item.slug === item.slug;
                    return (
                      <li
                        key={item.slug}
                        style={{ "--i": order } as CSSProperties}
                      >
                        <Link
                          href={`/universities/study-abroad/${encodeURIComponent(countrySlug)}/${encodeURIComponent(item.slug)}`}
                          className={styles.row}
                          data-on={on || undefined}
                          onPointerEnter={() => setActive(item.slug)}
                          onFocus={() => setActive(item.slug)}
                        >
                          <span aria-hidden className={styles.rowNum}>
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className={styles.rowName}>{item.name}</span>
                          <span aria-hidden className={styles.rowArrow}>
                            <LuArrowUpRight />
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                  {shown.length % 2 === 1 && (
                    <li style={{ "--i": shown.length } as CSSProperties}>
                      <ModalTrigger
                        variant="custom"
                        className={styles.shortlist}
                      >
                        <LuSparkles aria-hidden />
                        <span>
                          <strong>Can’t decide?</strong>
                          <small>
                            Get a free shortlist from our counsellors
                          </small>
                        </span>
                      </ModalTrigger>
                    </li>
                  )}
                </ul>
              </div>
            ) : (
              <div className={styles.empty}>
                <p>
                  No university in {country} matches “{query.trim()}”.
                </p>
                <ModalTrigger variant="custom" className={styles.emptyCta}>
                  Ask a counsellor to shortlist for me
                </ModalTrigger>
              </div>
            )}
          </>
        ) : (
          <p className="mt-8 text-[#49626b]">
            Other universities are not available in this directory yet.
          </p>
        )}
      </div>
    </section>
  );
}
