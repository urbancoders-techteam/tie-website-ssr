import ContainerWrapper from "@/components/ContainerWrapper";
import type { AbroadFullPageCopy } from "@/constants/abroad/abroadFullPageRegistry";

type IntakeCard = AbroadFullPageCopy["intake"]["primaryCard"];

function TimelineCard({
  card,
  secondary,
}: {
  card: IntakeCard;
  secondary?: boolean;
}) {
  return (
    <article
      className={`rounded-2xl border p-6 sm:p-8 ${
        secondary
          ? "border-[#c7e1dc] bg-[#eff8f5]"
          : "border-[#cddedb] bg-white"
      }`}
    >
      <div className="flex items-center gap-4">
        <span
          aria-hidden
          className={`flex h-14 w-14 items-center justify-center rounded-xl text-2xl ${
            secondary ? "bg-[#d7f2e8]" : "bg-[#e4f4ef]"
          }`}
        >
          {card.icon}
        </span>
        <h3 className="text-[1.3125rem] font-bold leading-snug text-primary-button">{card.title}</h3>
      </div>
      <h4 className="mt-7 font-bold text-[#102941]">Application Timeline</h4>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2">
        {card.rows.map((row, index) => (
          <li key={`${row.label}-${index}`} className="flex gap-3">
            <span aria-hidden className="mt-1 text-icon-accent">
              ●
            </span>
            <div>
              <p className="text-base font-semibold text-[#102941]">{row.value}</p>
              <p className="mt-1 text-base leading-relaxed text-[#455e70]">{row.label}</p>
            </div>
          </li>
        ))}
      </ul>
      {card.footerNote && (
        <p className="mt-6 border-t border-[#cfe4e4] pt-4 text-base leading-relaxed text-[#455e70]">
          {card.footerNote}
        </p>
      )}
    </article>
  );
}

export default function IntakePeriodAbroad({
  content,
  showPlanningNote = true,
}: {
  content: AbroadFullPageCopy["intake"];
  showPlanningNote?: boolean;
}) {
  return (
    <section
      aria-labelledby="intake-period-heading"
      className="scroll-mt-36 bg-[#f2f7f5] py-10 text-[#102941] md:py-14"
    >
      <ContainerWrapper>
        <div className="mx-auto max-w-7xl">
          <header className="mb-6">
            <p className="flex items-center gap-3 type-eyebrow text-primary-button">
              <span aria-hidden className="h-px w-8 bg-current" />
              {content.eyebrow}
            </p>
            <h2
              id="intake-period-heading"
              className="mt-3 type-section-title"
            >
              {content.titlePrimary}{" "}
              <span className="text-primary-button">{content.titleAccent}</span>
            </h2>
            <p className="type-section-copy mt-3 max-w-prose text-[#455e70]">
              Explore the available intake periods and application milestones.
              Dates and availability may vary by university.
            </p>
          </header>
          <div className="grid gap-5 md:grid-cols-2">
            <TimelineCard card={content.primaryCard} />
            <TimelineCard card={content.secondaryCard} secondary />
          </div>
          {showPlanningNote && (
            <aside className="mt-7 rounded-2xl border-l-[6px] border-primary-button bg-[#eaf8f4] p-6 sm:p-8">
              <h3 className="text-[1.3125rem] font-bold leading-snug text-[#102941]">
                Planning your application
              </h3>
              <p className="mt-3 leading-relaxed text-[#455e70]">
                {content.primaryCard.footerNote} {content.secondaryCard.footerNote}
              </p>
            </aside>
          )}
        </div>
      </ContainerWrapper>
    </section>
  );
}
