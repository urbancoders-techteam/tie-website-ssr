import type { ReactNode } from "react";
import {
  FiMessageCircle,
  FiBookOpen,
  FiFileText,
  FiAward,
  FiGlobe,
  FiCompass,
} from "react-icons/fi";
import ContainerWrapper from "@/components/ContainerWrapper";
import ModalTrigger from "@/components/ModalTrigger";

export type WhyChooseUsItem = {
  title: string;
  description: string;
  icon?: ReactNode;
};

const defaultServices: WhyChooseUsItem[] = [
  {
    title: "Counselling Sessions",
    description:
      "Discuss your academic background, budget and goals with our counsellors.",
    icon: <FiMessageCircle aria-hidden className="size-5" />,
  },
  {
    title: "Admissions & Course Selection",
    description:
      "Explore universities and programmes that align with your interests and qualifications.",
    icon: <FiBookOpen aria-hidden className="size-5" />,
  },
  {
    title: "SOP & Documentation Review",
    description:
      "Get guidance on preparing your statement of purpose and supporting documents.",
    icon: <FiFileText aria-hidden className="size-5" />,
  },
  {
    title: "Scholarship Support",
    description:
      "Explore funding opportunities and check their application requirements.",
    icon: <FiAward aria-hidden className="size-5" />,
  },
  {
    title: "Visa Application Support",
    description:
      "Prepare for your visa application with guidance on the applicable process and documents.",
    icon: <FiGlobe aria-hidden className="size-5" />,
  },
  {
    title: "Pre- and Post-Admission Support",
    description:
      "Plan your next steps after receiving an offer, including travel and accommodation considerations.",
    icon: <FiCompass aria-hidden className="size-5" />,
  },
];

export default function WhyChooseUsSection({
  id,
  country,
  title,
  titleId,
  description,
  services,
  ctaLabel = "Talk to Our Counsellors",
}: {
  id: string;
  country: string;
  title?: ReactNode;
  titleId?: string;
  description?: string;
  services?: WhyChooseUsItem[];
  ctaLabel?: string;
}) {
  const headingId = titleId ?? `${id}-title`;
  const items = services?.length ? services : defaultServices;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="scroll-mt-36 bg-white py-10 text-[#102941] md:py-14"
    >
      <ContainerWrapper>
        <header className="flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-[#c7e1dc] bg-[#eff8f5] p-5 sm:p-8">
          <div className="max-w-2xl">
            <h2
              id={headingId}
              className="text-balance text-3xl font-bold leading-tight tracking-tight md:text-4xl"
            >
              {title ?? (
                <>
                  How <span className="text-primary-button">Taksheela</span> Can
                  Help You Study in {country}
                </>
              )}
            </h2>
            <p className="mt-3 max-w-prose leading-relaxed text-[#455e70]">
              {description ??
                "Our counsellors help you explore study options and plan your application journey, from choosing a programme to preparing for your next steps abroad."}
            </p>
          </div>
          <ModalTrigger
            variant="custom"
            aria-label={ctaLabel}
            text={ctaLabel}
            className="min-h-11 rounded-full bg-primary-button px-5 py-2.5 font-bold text-white transition-colors hover:bg-primary-button-hover"
          />
        </header>
        <ul className="mt-3 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ title: itemTitle, description: itemDescription, icon }) => (
            <li
              key={itemTitle}
              className="flex items-start gap-3 border-b border-[#cbdfda] py-5 sm:py-6"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#edf6f3] text-icon-accent">
                {icon ?? <FiCompass aria-hidden className="size-5" />}
              </span>
              <div>
                <h3 className="text-lg font-bold leading-snug">{itemTitle}</h3>
                <p className="mt-1 text-sm leading-relaxed text-[#455e70]">
                  {itemDescription}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </ContainerWrapper>
    </section>
  );
}
