import ContainerWrapper from "@/components/ContainerWrapper";
import ModalTrigger from "@/components/ModalTrigger";
import type { AbroadFullPageCopy } from "@/constants/abroad/abroadFullPageRegistry";

export default function WhyChooseTaksheelaAbroad({
  content,
  sectionSlug,
}: {
  content: AbroadFullPageCopy["whyTaksheela"];
  sectionSlug?: string;
}) {
  return (
    <section
      id={sectionSlug ? `why-taksheela-${sectionSlug}` : "why-taksheela-abroad"}
      aria-labelledby="why-taksheela-heading"
      className="scroll-mt-36 bg-[#f3f8f7] pt-8 pb-10 text-[#102941] md:pt-10 md:pb-12"
    >
      <ContainerWrapper>
        <header className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 type-eyebrow text-primary-button">
              <span aria-hidden className="h-px w-8 bg-current" />
              {content.eyebrow}
            </p>
            <h2 id="why-taksheela-heading" className="mt-3 text-balance type-section-title">
              {content.titlePrimary}{" "}
              <span className="text-primary-button">{content.titleAccent}</span>
            </h2>
            <p className="type-section-copy mt-3 text-[#455e70]">{content.subtitle}</p>
          </div>
          <ModalTrigger
            variant="custom"
            aria-label="Talk to Our Counsellors"
            text="Talk to Our Counsellors"
            className="min-h-11 shrink-0 rounded-full bg-primary-button px-5 py-2.5 font-bold text-white transition-colors hover:bg-primary-button-hover"
          />
        </header>

        <ol className="mt-10 grid items-stretch gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {content.items.map((item, index) => (
            <li
              key={item.title}
              className="group relative flex h-full flex-col last:[&_.step-line]:hidden lg:[&:nth-child(3n)_.step-line]:hidden"
            >
              <span
                aria-hidden
                className="step-line pointer-events-none absolute top-6 left-6 hidden h-px w-[calc(100%+1rem)] bg-[#b7e4dc] lg:block"
              />
              <div className="relative z-10 flex">
                <span className="grid size-12 place-items-center rounded-full bg-white text-sm font-bold tracking-[0.14em] text-primary-button ring-2 ring-primary-button ring-offset-4 ring-offset-[#f3f8f7] transition duration-300 group-hover:bg-primary-button group-hover:text-white">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <article className="mt-4 flex flex-1 flex-col rounded-[1.35rem] bg-white px-5 py-5 shadow-[0_12px_32px_rgba(16,41,65,0.05)] ring-1 ring-[#e4f1ee] transition duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:shadow-[0_18px_40px_rgba(16,41,65,0.08)] sm:px-6 sm:py-6">
                <div className="flex items-start gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#eff8f5] text-lg leading-none">
                    <span aria-hidden>{item.icon}</span>
                  </span>
                  <h3 className="pt-1 text-[1.3125rem] font-bold leading-snug text-[#102941]">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-3 flex-1 text-base leading-relaxed text-[#455e70]">
                  {item.description}
                </p>
              </article>
            </li>
          ))}
        </ol>
      </ContainerWrapper>
    </section>
  );
}
