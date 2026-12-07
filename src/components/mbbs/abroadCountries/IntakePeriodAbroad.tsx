import ContainerWrapper from "@/components/ContainerWrapper";
import type { AbroadFullPageCopy } from "@/constants/abroad/abroadFullPageRegistry";

type IntakeCard = AbroadFullPageCopy["intake"]["primaryCard"];
function TimelineCard({ card, secondary }: { card: IntakeCard; secondary?: boolean }) {
 return <article className={`rounded-2xl border p-6 sm:p-8 ${secondary ? "border-[#ccece1] bg-[#f1fbf7]" : "border-[#d7e7ee] bg-[#f7fafc]"}`}>
  <div className="flex items-center gap-4"><span aria-hidden className={`flex h-14 w-14 items-center justify-center rounded-xl text-2xl ${secondary ? "bg-[#d7f2e8]" : "bg-[#def2f1]"}`}>{card.icon}</span><h3 className="text-xl font-bold text-[#008b8d]">{card.title}</h3></div>
  <h4 className="mt-7 font-bold text-[#007f83]">Application Timeline</h4><ul className="mt-4 grid gap-4 sm:grid-cols-2">{card.rows.map((row,i) => <li key={`${row.label}-${i}`} className="flex gap-3"><span aria-hidden className="mt-1 text-[#00999e]">●</span><div><p className="font-semibold text-[#102941]">{row.value}</p><p className="mt-1 text-sm text-[#52657a]">{row.label}</p></div></li>)}</ul>
  {card.footerNote && <p className="mt-6 border-t border-[#cfe4e4] pt-4 text-sm leading-relaxed text-[#52657a]">{card.footerNote}</p>}
 </article>;
}
export default function IntakePeriodAbroad({ content, showPlanningNote = true }: { content: AbroadFullPageCopy["intake"]; showPlanningNote?: boolean }) {
 return <section aria-labelledby="intake-period-heading" className="bg-white py-14 md:py-20"><ContainerWrapper><div className="mx-auto max-w-7xl"><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#00999e]">{content.eyebrow}</p><h2 id="intake-period-heading" className="mt-3 text-3xl font-bold text-[#102941] md:text-4xl">{content.titlePrimary} <span className="text-[#00999e]">{content.titleAccent}</span></h2><div className="mt-5 h-1 w-14 rounded bg-[#00999e]"/><p className="mt-5 max-w-5xl leading-relaxed text-[#52657a]">Explore the available intake periods and application milestones. Dates and availability may vary by university.</p><div className="mt-8 grid gap-5 md:grid-cols-2"><TimelineCard card={content.primaryCard}/><TimelineCard card={content.secondaryCard} secondary/></div>{showPlanningNote && <aside className="mt-7 rounded-2xl border-l-[6px] border-[#00ae9d] bg-[#eaf8f4] p-6 shadow-sm sm:p-8"><h3 className="text-xl font-bold text-[#102941]">Planning your application</h3><p className="mt-3 leading-relaxed text-[#52657a]">{content.primaryCard.footerNote} {content.secondaryCard.footerNote}</p></aside>}</div></ContainerWrapper></section>;
}
