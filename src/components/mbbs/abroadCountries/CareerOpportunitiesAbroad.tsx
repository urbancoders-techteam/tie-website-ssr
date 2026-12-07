import ContainerWrapper from "@/components/ContainerWrapper";
import type { AbroadFullPageCopy } from "@/constants/abroad/abroadFullPageRegistry";

export default function CareerOpportunitiesAbroad({ content }: { content: AbroadFullPageCopy["career"] }) {
  const groups = [
    { title: "Practice & postgraduate study", items: content.items.slice(0, 2), symbol: "🇮🇳", colors: "from-[#08294a] to-[#007e86]" },
    { title: "International opportunities", items: content.items.slice(2), symbol: "🌍", colors: "from-[#152c3a] to-[#80601e]" },
  ].filter((group) => group.items.length > 0);

  return (
    <section id="career-opportunities-abroad" aria-labelledby="career-opportunities-heading" className="bg-white py-14 md:py-20">
      <ContainerWrapper>
        <div className="mx-auto max-w-7xl">
          <h2 id="career-opportunities-heading" className="text-3xl font-bold text-[#102941] md:text-4xl">
            {content.titlePrimary} <span className="text-[#00999e]">{content.titleAccent}</span>
          </h2>
          <div className="mt-5 h-1 w-14 rounded bg-[#00999e]" />
          {content.intro && <p className="mt-5 max-w-5xl leading-relaxed text-[#52657a]">{content.intro}</p>}
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {groups.map((group) => (
              <article key={group.title} className={`rounded-2xl bg-gradient-to-br ${group.colors} p-6 text-white shadow-md sm:p-8`}>
                <div className="flex items-center gap-5">
                  <span aria-hidden="true" className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-white/15 text-3xl">🏥</span>
                  <div className="border-l border-white/25 pl-5">
                    <h3 className="text-xl font-bold sm:text-2xl">{group.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/80">Explore career pathways after your medical studies.</p>
                  </div>
                </div>
                <div className="mt-8 flex items-stretch gap-3">
                  <ul className="flex-1 space-y-4 rounded-xl border border-white/20 bg-black/15 p-5">
                    {group.items.map((item) => (
                      <li key={item.title} className="flex gap-3">
                        <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-sm font-bold text-[#008f91]">✓</span>
                        <div><h4 className="font-bold">{item.title}</h4><p className="mt-1 text-sm leading-relaxed text-white/80">{item.description}</p></div>
                      </li>
                    ))}
                  </ul>
                  <div aria-hidden="true" className="hidden w-24 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-black/15 text-5xl sm:flex">{group.symbol}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </ContainerWrapper>
    </section>
  );
}
