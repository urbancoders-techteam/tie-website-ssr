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
  services?: readonly WhyChooseUsItem[];
  ctaLabel?: string;
}) {
  const headingId = titleId ?? `${id}-title`;
  const items = services?.length ? services : defaultServices;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="scroll-mt-36 bg-white py-8 text-[#102941] md:py-10"
    >
      <ContainerWrapper>
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
          <header className="lg:sticky lg:top-[calc(var(--guide-scroll-offset)_+_16px)]">
            <p className="flex items-center gap-3 type-eyebrow text-primary-button">
              <span aria-hidden className="h-px w-8 bg-current" />
              With you
            </p>
            <h2 id={headingId} className="mt-3 text-balance type-section-title">
              {title ?? (
                <>
                  How <span className="text-primary-button">Taksheela</span> can
                  help you study in {country}
                </>
              )}
            </h2>
            <p className="type-section-copy mt-3 text-[#455e70]">
              {description ??
                "Our counsellors help you explore study options and plan your application journey, from choosing a programme to preparing for your next steps abroad."}
            </p>
            <ModalTrigger
              variant="custom"
              aria-label={ctaLabel}
              text={ctaLabel}
              className="mt-6 inline-flex min-h-11 items-center rounded-full bg-primary-button px-5 py-2.5 font-bold text-white hover:bg-primary-button-hover"
            />
          </header>
          <ol className="divide-y divide-[#d5ebe6] border-y border-[#d5ebe6]">
            {items.map(({ title: itemTitle, description: itemDescription, icon }, index) => (
              <li key={itemTitle} className="grid grid-cols-[auto_auto_minmax(0,1fr)] items-start gap-3 py-5 sm:gap-4">
                <span className="pt-2 text-sm font-bold tabular-nums tracking-[0.14em] text-primary-button">{String(index + 1).padStart(2, "0")}</span>
                <span className="grid size-10 place-items-center rounded-xl bg-[#f3faf8] text-primary-button ring-1 ring-[#d5ebe6]">
                  {icon ?? defaultServices[index]?.icon ?? <FiCompass aria-hidden className="size-5" />}
                </span>
                <div className="min-w-0">
                  <h3 className="text-[1.25rem] font-bold leading-snug">{itemTitle}</h3>
                  <p className="mt-1 text-base leading-relaxed text-[#455e70]">{itemDescription}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </ContainerWrapper>
    </section>
  );
}
