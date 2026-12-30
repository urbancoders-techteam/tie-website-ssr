import { FiArrowUpRight, FiCompass, FiHome, FiMapPin } from "react-icons/fi";
import type { StudyUniversityContent } from "@/constants/study-abroad/universityProfiles";
import UniversityLinks from "./UniversityLinks";

export default function StudyAbroadCampus({
  name,
  country,
  data,
}: {
  name: string;
  country: string;
  /** Teaching sites and facilities; a single map search shows when absent. */
  data?: StudyUniversityContent["campus"];
}) {
  const query = encodeURIComponent(data?.mapQuery ?? `${name}, ${country}`);

  return (
    <section
      id="campus-locator"
      aria-labelledby="campus-heading"
      className="scroll-mt-36 bg-[#f1f7f5] py-8 md:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid overflow-hidden rounded-3xl border border-[#c9deda] bg-white lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div className="relative isolate flex flex-col items-start justify-center overflow-hidden bg-[#103544] p-6 text-white sm:p-8">
            <FiCompass
              aria-hidden
              className="pointer-events-none absolute -right-12 -top-12 -z-10 size-48 text-icon-accent opacity-25"
              strokeWidth={0.65}
            />
            <h2
              id="campus-heading"
              className="text-sm font-bold uppercase tracking-[0.15em] text-primary-button"
            >
              Campus locator
            </h2>
            <p className="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              {name}
            </p>
            <p className="mt-3 flex items-center gap-2 text-[#d9eeeb]">
              <FiMapPin aria-hidden className="text-icon-accent" />
              {country}
            </p>
            <p className="mt-5 max-w-prose border-t border-white/20 pt-4 text-base leading-relaxed text-[#d9eeeb]">
              {data?.intro ??
                "Check the campus address for your programme before planning your visit."}
            </p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${query}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-3 rounded-full bg-primary-button px-5 py-3 text-base font-bold text-white hover:bg-primary-button-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Open in Google Maps <FiArrowUpRight aria-hidden />
            </a>
          </div>
          <iframe
            title={`Campus map search for ${name}, ${country}`}
            src={`https://maps.google.com/maps?q=${query}&output=embed`}
            className="block h-72 w-full border-0 lg:h-full lg:min-h-[360px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
        {data?.locations.length ? (
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {data.locations.map((location, index) => (
              <li key={location.name}>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name}, ${location.name.replace(" – ", " ")}, ${country}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${location.name}: ${location.detail} Open in Google Maps`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#c9deda] bg-white p-5 transition duration-300 hover:border-primary-button hover:shadow-[0_14px_30px_-18px_#07585c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-button motion-safe:hover:-translate-y-1"
                >
                  <span
                    aria-hidden
                    className="absolute top-3 right-4 text-4xl font-bold leading-none text-[#102941]/[0.06] transition group-hover:text-primary-button/15"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="grid size-10 place-items-center rounded-xl bg-[#dff5f1] text-primary-button transition duration-300 group-hover:bg-primary-button group-hover:text-white">
                    <FiMapPin aria-hidden />
                  </span>
                  <strong className="mt-4 pr-8 text-lg leading-snug text-[#102941]">
                    {location.name}
                  </strong>
                  <span className="mt-1.5 text-base leading-relaxed text-[#455e70]">
                    {location.detail}
                  </span>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-bold text-primary-button">
                    View on map
                    <FiArrowUpRight
                      aria-hidden
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        ) : null}
        {data?.facilities && (
          <div className="mt-5 flex items-start gap-3 rounded-2xl bg-white px-5 py-4 text-base leading-relaxed text-[#455e70] ring-1 ring-[#c9deda]">
            <FiHome
              aria-hidden
              className="mt-1 size-5 shrink-0 text-primary-button"
            />
            <div className="min-w-0">
              <strong className="block text-lg text-[#102941]">
                {data.facilitiesTitle ?? "Facilities & housing"}
              </strong>
              {data.facilities}
              {data.links?.length ? (
                <UniversityLinks links={data.links} />
              ) : null}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
