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
  const cards = [content.nationalised, content.privateNbfc, content.support];

  return (
    <section
      id={sectionSlug ? `education-loan-${sectionSlug}` : "education-loan-abroad"}
      aria-labelledby="education-loan-heading"
      className="scroll-mt-36 bg-white py-10 text-[#102941] md:py-14"
    >
      <ContainerWrapper>
        <div className="mx-auto max-w-7xl">
          <header className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-button">
              {content.eyebrow}
            </p>
            <h2
              id="education-loan-heading"
              className="mt-3 text-3xl font-bold tracking-tight md:text-4xl"
            >
              {content.title}
            </h2>
            {content.intro && (
              <p className="mt-3 leading-relaxed text-[#455e70]">{content.intro}</p>
            )}
          </header>
          <ul className="mt-8 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((card) => (
              <li
                key={card.title}
                className="border-t border-[#b9d7cf] py-5"
              >
                <h3 className="text-lg font-bold leading-snug text-[#102941]">
                  {card.title}
                </h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#455e70]">
                  {card.description}
                </p>
                {"bullets" in card && Array.isArray(card.bullets) && (
                  <ul className="mt-4 space-y-2">
                    {card.bullets.map((line) => (
                      <li
                        key={line}
                        className="flex items-start gap-2 text-sm leading-relaxed text-[#455e70]"
                      >
                        <FiCheck
                          aria-hidden
                          className="mt-0.5 size-4 shrink-0 text-icon-accent"
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      </ContainerWrapper>
    </section>
  );
}
