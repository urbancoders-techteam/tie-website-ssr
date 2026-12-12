import { FiBookOpen, FiGlobe, FiInfo } from "react-icons/fi";

export default function StudyAbroadRankings({
  university,
}: {
  university: string;
}) {
  return (
    <section
      id="rankings"
      aria-labelledby="rankings-heading"
      className="scroll-mt-36 bg-white py-10 text-[#102941] md:py-14"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <header className="mb-6 text-center">
          <p className="text-sm font-semibold text-primary-button">{university}</p>
          <h2
            id="rankings-heading"
            className="mt-1 text-3xl font-bold tracking-tight md:text-4xl"
          >
            University rankings
          </h2>
        </header>
        <div className="min-w-0">
          <dl className="divide-y divide-[#c9dbd7] border-y border-[#c9dbd7]">
            {[
              {
                title: "World rankings",
                icon: FiGlobe,
                description:
                  "Compare the university as a whole with institutions worldwide. Use the same publisher and year when comparing places on your shortlist.",
              },
              {
                title: "Subject rankings",
                icon: FiBookOpen,
                description:
                  "Narrow the comparison to your field of study. Check which discipline the ranking covers and how closely it matches your chosen course.",
              },
            ].map(({ title, icon: Icon, description }) => (
              <div
                key={title}
                className="grid gap-2 py-5 sm:grid-cols-[11rem_1fr] sm:gap-5"
              >
                <dt className="flex items-start gap-3 font-bold">
                  <Icon aria-hidden className="mt-1 shrink-0 text-icon-accent" />
                  {title}
                </dt>
                <dd className="max-w-prose leading-relaxed text-[#435f68]">
                  {description}
                </dd>
              </div>
            ))}
          </dl>
          <p className="flex items-start gap-2 mt-4 text-sm text-[#49616d]">
            <FiInfo aria-hidden className="mt-0.5 shrink-0 text-icon-accent" />
            Verified ranking positions are currently unavailable for this
            profile.
          </p>
        </div>
      </div>
    </section>
  );
}
