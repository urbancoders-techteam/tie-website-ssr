import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import { FiArrowUpRight, FiBookOpen, FiCreditCard } from "react-icons/fi";
import ModalTrigger from "@/components/ModalTrigger";

type Subject = {
  name: string;
  description: string;
  enquiryLabel: string;
  icon?: IconType;
};

export default function CourseSection({
  id,
  context,
  title,
  intro,
  controls,
  tuitionNote,
  subjects,
  listLabel,
  actionText = "Enquire",
}: {
  id: string;
  context: string;
  title: string;
  intro: string;
  controls?: ReactNode;
  tuitionNote: string;
  subjects: Subject[];
  listLabel: string;
  actionText?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-36 bg-white py-8 md:py-12"
    >
      <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.7fr)]">
        <div className="relative isolate flex flex-col overflow-hidden rounded-3xl bg-gradient-to-br from-[#102941] via-[#103847] to-[#07545a] p-6 text-white sm:p-8">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-28 -z-10 h-56 w-56 rounded-full border border-white/10 ring-8 ring-white/5"
          />
          <p className="text-sm font-semibold text-primary-button">{context}</p>
          <h2
            id={`${id}-heading`}
            className="mt-2 text-4xl font-bold tracking-tight"
          >
            {title}
          </h2>
          <p className="mt-4 leading-relaxed text-[#deeeef]">{intro}</p>
          {controls}
          <div className="mt-auto pt-8">
            <div className="border-t border-white/20 pt-4">
              <p className="flex items-center gap-2 font-bold">
                <FiCreditCard aria-hidden className="text-icon-accent" /> Tuition &amp; duration
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#deeeef]">
                {tuitionNote}
              </p>
            </div>
          </div>
        </div>
        <ul aria-label={listLabel} className="grid gap-3 sm:grid-cols-2">
          {subjects.map(
            ({ name, icon: Icon = FiBookOpen, description, enquiryLabel }) => (
              <li key={name}>
                <ModalTrigger
                  variant="custom"
                  aria-label={enquiryLabel}
                  className="group flex h-full w-full flex-col items-start rounded-2xl border border-[#cfe2df] bg-[#f6faf9] p-5 text-left transition-colors hover:border-[#549d96] hover:bg-[#edf7f4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-button-hover"
                >
                  <span className="mb-4 flex w-full items-center justify-between">
                    <Icon aria-hidden className="text-2xl text-icon-accent" />
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary-button group-hover:text-primary-button-hover">
                      {actionText} <FiArrowUpRight aria-hidden className="text-icon-accent" />
                    </span>
                  </span>
                  <span className="text-lg font-bold leading-snug text-[#102941]">
                    {name}
                  </span>
                  <span className="mt-1 text-sm leading-relaxed text-[#516772]">
                    {description}
                  </span>
                </ModalTrigger>
              </li>
            ),
          )}
        </ul>
      </div>
    </section>
  );
}
