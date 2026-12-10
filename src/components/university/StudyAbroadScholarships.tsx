import { FiAward, FiBookOpen, FiCompass, FiCheck } from "react-icons/fi";

const sources = [
  {
    icon: FiBookOpen,
    title: "University awards",
    detail:
      "Look for scholarships on the university’s funding pages and in your chosen department.",
  },
  {
    icon: FiCompass,
    title: "External funding",
    detail:
      "Explore awards from government bodies, foundations and organisations in your field.",
  },
];

const requirements = [
  "Check which nationalities and study levels qualify.",
  "Match your programme and grades to the award criteria.",
  "Gather the documents requested by the provider.",
  "Confirm how to apply and when applications close.",
];

export default function StudyAbroadScholarships({
  university,
}: {
  university: string;
}) {
  return (
    <section
      id="scholarships"
      aria-labelledby="scholarships-title"
      className="scroll-mt-36 bg-white py-10 text-[#102941] md:py-14"
    >
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr]">
        <header className="self-center">
          <p className="text-sm font-semibold text-[#087274]">{university}</p>
          <h2
            id="scholarships-title"
            className="mt-1 text-3xl font-bold tracking-tight max-w-md md:text-5xl"
          >
            Scholarships &amp; funding
          </h2>
        </header>

        <div className="min-w-0">
          <h3 className="text-xl font-bold">Where to look for funding</h3>
          <dl className="mt-5 divide-y divide-[#ccdeda]">
            {sources.map(({ icon: Icon, title, detail }) => (
              <div
                key={title}
                className="grid grid-cols-[auto_1fr] gap-x-4 py-4 first:pt-0 last:pb-0"
              >
                <dt className="col-span-2 grid grid-cols-subgrid items-center text-lg font-bold">
                  <span className="grid size-10 place-items-center rounded-xl border border-[#bdddd5] bg-white text-[#00777a]">
                    <Icon aria-hidden />
                  </span>
                  {title}
                </dt>
                <dd className="col-start-2 text-sm leading-relaxed text-[#49616d]">
                  {detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="border-t-2 border-[#167e79] bg-[#eff7f4] px-5 py-5 sm:px-6 lg:col-span-2">
          <div className="flex items-center gap-3 ">
            <FiAward aria-hidden className="text-2xl text-[#00777b]" />
            <h3 className="text-xl font-bold">Before you apply</h3>
          </div>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {requirements.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm leading-relaxed text-[#405966]"
              >
                <FiCheck
                  aria-hidden
                  className="mt-0.5 size-5 shrink-0 text-[#00777b]"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
