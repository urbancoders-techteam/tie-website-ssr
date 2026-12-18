import ContainerWrapper from "@/components/ContainerWrapper";
import type { AbroadFullPageCopy } from "@/constants/abroad/abroadFullPageRegistry";

export default function AccomodationAndClimateAbroad({
  content,
}: {
  content: AbroadFullPageCopy["accommodation"];
}) {
  const seasons = ["Summer", "Winter"] as const;
  const seasonRows = (season: string) =>
    content.climate.rows.flatMap((row) => {
      if (row.city.toLowerCase().includes(season.toLowerCase())) {
        return [{ label: row.city, value: row.ranges }];
      }
      const part = row.ranges
        .split("|")
        .map((value) => value.trim())
        .find((value) =>
          value.toLowerCase().startsWith(`${season.toLowerCase()}:`),
        );
      return part
        ? [{ label: row.city, value: part.replace(/^[^:]+:\s*/, "") }]
        : [];
    });
  const otherRows = content.climate.rows.filter(
    (row) => !/summer|winter/i.test(`${row.city} ${row.ranges}`),
  );

  return (
    <>
      <section
        id="climate-conditions"
        aria-labelledby="climate-conditions-heading"
        className="scroll-mt-36 bg-[#f7fbfa] pt-6 pb-4"
      >
        <ContainerWrapper>
          <div className="mx-auto max-w-7xl">
            <header className="max-w-3xl">
              <h2
                id="climate-conditions-heading"
                className="type-section-title text-[#102941]"
              >
                {content.climate.title}
              </h2>
              <p className="type-section-copy mt-3 text-[#455e70]">
                {content.climate.intro}
              </p>
            </header>
            <div className="mt-8 grid items-stretch gap-4 md:grid-cols-2">
              {seasons.map((season) => (
                <article
                  key={season}
                  className={`flex h-full flex-col rounded-3xl border p-6 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(16,41,65,0.06)] sm:p-8 ${
                    season === "Summer"
                      ? "border-[#f4dec5] bg-[#fff8ef]"
                      : "border-[#c6e5ee] bg-[#f3f9fd]"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span aria-hidden className="text-3xl">
                      {season === "Summer" ? "☀️" : "❄️"}
                    </span>
                    <h3 className="text-[1.3125rem] font-bold leading-snug text-[#102941]">
                      {season} Season
                    </h3>
                  </div>
                  <ul className="mt-5 flex flex-1 flex-col">
                    {seasonRows(season).map((row, i) => (
                      <li
                        key={`${row.label}-${i}`}
                        className="flex items-baseline justify-between gap-4 border-b border-[#102941]/10 py-2.5 text-base leading-relaxed text-[#455e70] last:border-b-0"
                      >
                        <span className="font-semibold text-[#102941]">{row.label}</span>
                        <span className="shrink-0 text-right">{row.value}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            {otherRows.length > 0 && (
              <details className="mt-5 rounded-xl border border-[#c7e1dc] bg-white p-5 text-base leading-relaxed text-[#455e70]">
                <summary className="cursor-pointer font-semibold text-[#102941]">
                  Other seasons
                </summary>
                <ul className="mt-3 space-y-2">
                  {otherRows.map((row, i) => (
                    <li key={`${row.city}-${i}`}>
                      <strong>{row.city}: </strong>
                      {row.ranges}
                    </li>
                  ))}
                </ul>
              </details>
            )}
            <div className="mt-5 rounded-xl border-l-4 border-primary-button bg-[#eaf8f4] p-5 text-base leading-relaxed text-[#455e70]">
              <strong className="text-[#102941]">
                {content.climate.tipLabel}:{" "}
              </strong>
              {content.climate.tipBody}
            </div>
          </div>
        </ContainerWrapper>
      </section>
    </>
  );
}
