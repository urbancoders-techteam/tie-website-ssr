import { FiCheck } from "react-icons/fi";
import ContainerWrapper from "@/components/ContainerWrapper";
import type { AbroadFullPageCopy } from "@/constants/abroad/abroadFullPageRegistry";

export default function EducationLoanAbroad({
  content,
  sectionSlug,
}: {
  content: AbroadFullPageCopy["educationLoan"];
  sectionSlug?: string;
}) {
  return (
    <section
      id={sectionSlug ? `education-loan-${sectionSlug}` : "education-loan-abroad"}
      aria-labelledby="education-loan-heading"
      className="scroll-mt-36 bg-white pt-10 pb-4 text-[#102941] md:pt-14 md:pb-4"
    >
      <ContainerWrapper>
        <div className="mx-auto max-w-7xl">
          <header className="max-w-3xl">
            <p className="flex items-center gap-3 type-eyebrow text-primary-button">
              <span aria-hidden className="h-px w-8 bg-current" />
              {content.eyebrow}
            </p>
            <h2
              id="education-loan-heading"
              className="mt-3 type-section-title"
            >
              {content.title}
            </h2>
            {content.intro && (
              <p className="type-section-copy mt-3 text-[#455e70]">{content.intro}</p>
            )}
          </header>
          <ul className="mt-8 grid items-stretch gap-5 sm:grid-cols-2">
            {[content.nationalised, content.privateNbfc].map((card) => (
              <li
                key={card.title}
                className="flex h-full flex-col rounded-3xl border border-[#d5ebe6] bg-[#f7fbfa] p-5 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(16,41,65,0.06)] sm:p-6"
              >
                <h3 className="text-[1.3125rem] font-bold leading-snug text-[#102941]">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-base leading-relaxed text-[#455e70]">
                  {card.description}
                </p>
                <ul className="mt-4 flex-1 space-y-2">
                  {card.bullets.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-2 text-base leading-relaxed text-[#455e70]"
                    >
                      <FiCheck
                        aria-hidden
                        className="mt-0.5 size-4 shrink-0 text-icon-accent"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <article className="rounded-2xl border border-[#d5ebe6] bg-[#f6fbfa] px-5 py-5 sm:px-6">
            <h3 className="text-[1.3125rem] font-bold leading-snug text-[#102941]">
              {content.support.title}
            </h3>
            <p className="mt-1.5 text-base leading-relaxed text-[#455e70]">
              {content.support.description}
            </p>
          </article>
        </div>
      </ContainerWrapper>
    </section>
  );
}
