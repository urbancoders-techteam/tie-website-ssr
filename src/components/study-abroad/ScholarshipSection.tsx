import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import { FiAward, FiBookOpen, FiCheck } from "react-icons/fi";

export default function ScholarshipSection({
  id,
  context,
  title = "Scholarships & funding",
  titleId,
  intro,
  sources,
  requirements,
}: {
  id: string;
  context: string;
  title?: ReactNode;
  titleId?: string;
  intro?: ReactNode;
  sources: { title: string; icon?: IconType; detail?: string }[];
  requirements: string[];
}) {
  const headingId = titleId ?? `${id}-title`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="scroll-mt-36 bg-white py-10 text-[#102941] md:py-14"
    >
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr]">
        <header className="self-center">
          <p className="text-sm font-semibold text-primary-button">{context}</p>
          <h2
            id={headingId}
            className="mt-1 max-w-md text-3xl font-bold tracking-tight md:text-5xl"
          >
            {title}
          </h2>
          {intro}
        </header>

        <div className="min-w-0">
          <h3 className="text-xl font-bold">Where to look for funding</h3>
          <ul className="mt-5 divide-y divide-[#ccdeda]">
            {sources.map(({ icon: Icon = FiBookOpen, title: sourceTitle, detail }) => (
              <li
                key={sourceTitle}
                className="grid grid-cols-[auto_1fr] gap-x-4 py-4 first:pt-0 last:pb-0"
              >
                <div className="col-span-2 grid grid-cols-subgrid items-center text-lg font-bold">
                  <span className="grid size-10 place-items-center rounded-xl border border-[#bdddd5] bg-white text-icon-accent">
                    <Icon aria-hidden />
                  </span>
                  {sourceTitle}
                </div>
                {detail && (
                  <p className="col-start-2 text-sm leading-relaxed text-[#49616d]">
                    {detail}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t-2 border-[#167e79] bg-[#eff7f4] px-5 py-5 sm:px-6 lg:col-span-2">
          <div className="flex items-center gap-3">
            <FiAward aria-hidden className="text-2xl text-icon-accent" />
            <h3 className="text-xl font-bold">Before you apply</h3>
          </div>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(12rem,1fr))]">
            {requirements.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm leading-relaxed text-[#405966]"
              >
                <FiCheck
                  aria-hidden
                  className="mt-0.5 size-5 shrink-0 text-icon-accent"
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
