import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import { FiAward, FiBookOpen } from "react-icons/fi";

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
  const [lead, ...rest] = sources;
  const detailed = sources.some((source) => source.detail);
  const LeadIcon = lead?.icon ?? FiBookOpen;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="scroll-mt-36 bg-white py-8 text-[#102941] md:py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <header className="max-w-3xl">
          <p className="flex items-center gap-3 type-eyebrow text-primary-button">
            <span aria-hidden className="h-px w-8 bg-current" />
            {context}
          </p>
          <h2 id={headingId} className="mt-3 type-section-title">
            {title}
          </h2>
          {intro}
        </header>

        <div className="mt-8 grid items-start gap-4 lg:grid-cols-[minmax(0,1.25fr)_minmax(16rem,0.75fr)] lg:gap-5">
          <div className="min-w-0">
            {lead && detailed ? (
              <>
                <article className="relative overflow-hidden rounded-[1.6rem] bg-[#102941] px-6 py-7 text-white sm:px-8">
                  <span
                    aria-hidden
                    className="pointer-events-none absolute top-2 right-4 text-[4.5rem] font-bold leading-none text-white/10 sm:text-[5.5rem]"
                  >
                    01
                  </span>
                  <span className="grid size-11 place-items-center rounded-2xl bg-white/10 text-[#9ee8e0]">
                    <LeadIcon aria-hidden className="size-5" />
                  </span>
                  <h3 className="mt-5 max-w-md pr-12 text-[1.5rem] font-bold leading-snug">
                    {lead.title}
                  </h3>
                  {lead.detail && (
                    <p className="mt-3 max-w-lg text-base leading-relaxed text-[#d5e4ea]">
                      {lead.detail}
                    </p>
                  )}
                </article>
                {rest.length > 0 && (
                  <ul className="mt-3 space-y-3">
                    {rest.map((source, index) => {
                      const Icon = source.icon ?? FiBookOpen;
                      return (
                        <li
                          key={source.title}
                          className="relative overflow-hidden rounded-[1.35rem] bg-[#f7fbfa] px-5 py-5 ring-1 ring-[#d5ebe6] sm:ml-10 sm:px-6"
                        >
                          <div className="flex items-start gap-4">
                            <span className="pt-1 text-sm font-bold tabular-nums tracking-[0.14em] text-primary-button">
                              {String(index + 2).padStart(2, "0")}
                            </span>
                            <div className="min-w-0 flex-1">
                              <h3 className="text-[1.25rem] font-bold leading-snug">
                                {source.title}
                              </h3>
                              {source.detail && (
                                <p className="mt-1.5 text-base leading-relaxed text-[#455e70]">
                                  {source.detail}
                                </p>
                              )}
                            </div>
                            <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-white text-primary-button ring-1 ring-[#d5ebe6]">
                              <Icon aria-hidden className="size-5" />
                            </span>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </>
            ) : (
              <ol className="overflow-hidden rounded-[1.5rem] bg-[#f7fbfa] ring-1 ring-[#d5ebe6]">
                {sources.map((source, index) => (
                  <li
                    key={source.title}
                    className="flex items-start gap-4 border-b border-[#e4f1ee] px-5 py-4 last:border-b-0 sm:px-6"
                  >
                    <span className="pt-1 text-sm font-bold tabular-nums tracking-[0.14em] text-primary-button">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-[1.125rem] font-bold leading-snug">{source.title}</h3>
                  </li>
                ))}
              </ol>
            )}
          </div>

          <aside className="rounded-[1.6rem] bg-[#f3f8f7] px-5 py-6 sm:px-6">
            <div className="flex items-center gap-3">
              <FiAward aria-hidden className="size-5 text-primary-button" />
              <h3 className="text-[1.3125rem] font-bold leading-snug">Before you apply</h3>
            </div>
            <ol className="relative mt-6">
              <span aria-hidden className="absolute top-4 bottom-4 left-4 w-px bg-[#b7e4dc]" />
              {requirements.map((item, index) => (
                <li key={item} className="relative flex items-start gap-4 pb-5 last:pb-0">
                  <span className="relative z-10 grid size-8 shrink-0 place-items-center rounded-full bg-white text-sm font-bold text-primary-button ring-1 ring-[#cfe6e1]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="min-w-0 pt-0.5 text-base leading-relaxed text-[#455e70]">{item}</p>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </div>
    </section>
  );
}
