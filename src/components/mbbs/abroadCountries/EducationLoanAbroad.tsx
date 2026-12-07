import ContainerWrapper from "@/components/ContainerWrapper";
import type { AbroadFullPageCopy } from "@/constants/abroad/abroadFullPageRegistry";

export default function EducationLoanAbroad({ content, sectionSlug }: { content: AbroadFullPageCopy["educationLoan"]; sectionSlug?: string }) {
  const cards = [content.nationalised, content.privateNbfc];
  const cardClass = "group rounded-2xl border border-[#cbe5e3] bg-[#f7fbfa] p-6 text-[#102941] shadow-sm transition-colors duration-200 hover:border-[#007f83] hover:bg-gradient-to-br hover:from-[#0c4050] hover:to-[#007f83] hover:text-white";

  return (
    <section id={sectionSlug ? `education-loan-${sectionSlug}` : "education-loan-abroad"} aria-labelledby="education-loan-heading" className="bg-white py-14 md:py-20">
      <ContainerWrapper>
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#00999e]">{content.eyebrow}</p>
          <h2 id="education-loan-heading" className="mt-3 text-3xl font-bold text-[#102941] md:text-4xl">{content.title}</h2>
          <div className="mt-5 h-1 w-14 rounded bg-[#00999e]" />
          {content.intro && <p className="mt-5 max-w-5xl leading-relaxed text-[#52657a]">{content.intro}</p>}
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {cards.map((card) => (
              <article key={card.title} className={cardClass}>
                <h3 className="text-xl font-bold">{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#52657a] group-hover:text-white/85">{card.description}</p>
                <ul className="mt-5 space-y-3">
                  {card.bullets.map((line, index) => (
                    <li key={index} className="flex gap-3 text-sm leading-relaxed">
                      <span aria-hidden className="text-[#00999e] group-hover:text-[#8ce3d9]">✓</span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
            <article className={cardClass}>
              <h3 className="text-xl font-bold">{content.support.title}</h3>
              <p className="mt-4 leading-relaxed text-[#52657a] group-hover:text-white/85">{content.support.description}</p>
            </article>
          </div>
        </div>
      </ContainerWrapper>
    </section>
  );
}
