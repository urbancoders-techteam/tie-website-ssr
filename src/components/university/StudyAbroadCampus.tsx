import { FiArrowUpRight, FiCompass, FiMapPin } from "react-icons/fi";

export default function StudyAbroadCampus({
  name,
  country,
}: {
  name: string;
  country: string;
}) {
  const query = encodeURIComponent(`${name}, ${country}`);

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
              Check the campus address for your programme before planning your
              visit.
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
      </div>
    </section>
  );
}
