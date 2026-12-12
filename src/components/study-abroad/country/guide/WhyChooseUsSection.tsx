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

const services = [
  {
    title: "Counselling Sessions",
    description:
      "Discuss your academic background, budget and goals with our counsellors.",
    icon: FiMessageCircle,
  },
  {
    title: "Admissions & Course Selection",
    description:
      "Explore universities and programmes that align with your interests and qualifications.",
    icon: FiBookOpen,
  },
  {
    title: "SOP & Documentation Review",
    description:
      "Get guidance on preparing your statement of purpose and supporting documents.",
    icon: FiFileText,
  },
  {
    title: "Scholarship Support",
    description:
      "Explore funding opportunities and check their application requirements.",
    icon: FiAward,
  },
  {
    title: "Visa Application Support",
    description:
      "Prepare for your visa application with guidance on the applicable process and documents.",
    icon: FiGlobe,
  },
  {
    title: "Pre- and Post-Admission Support",
    description:
      "Plan your next steps after receiving an offer, including travel and accommodation considerations.",
    icon: FiCompass,
  },
];

export default function WhyChooseUsSection({
  id,
  country,
}: {
  id: string;
  country: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="bg-white py-10 text-[#102941] md:py-14"
    >
      <ContainerWrapper>
        <header className="flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-[#c7e1dc] bg-[#eff8f5] p-5 sm:p-8">
          <div className="max-w-2xl">
            <h2
              id={`${id}-title`}
              className="text-balance text-3xl font-bold leading-tight tracking-tight md:text-4xl"
            >
              How <span className="text-primary-button">Taksheela</span> Can
              Help You Study in {country}
            </h2>
            <p className="mt-3 max-w-prose leading-relaxed text-[#455e70]">
              Our counsellors help you explore study options and plan your
              application journey, from choosing a programme to preparing for
              your next steps abroad.
            </p>
          </div>
          <ModalTrigger
            variant="custom"
            aria-label="Talk to Our Counsellors"
            text="Talk to Our Counsellors"
            className="min-h-11 rounded-full bg-primary-button px-5 py-2.5 font-bold text-white transition-colors hover:bg-primary-button-hover"
          />
        </header>
        <ul className="mt-3 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ title, description, icon: Icon }) => (
            <li
              key={title}
              className="flex items-start gap-3 border-b border-[#cbdfda] py-5 sm:py-6"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#edf6f3] text-icon-accent">
                <Icon aria-hidden className="size-5" />
              </span>
              <div>
                <h3 className="text-lg font-bold leading-snug">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-[#455e70]">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </ContainerWrapper>
    </section>
  );
}
