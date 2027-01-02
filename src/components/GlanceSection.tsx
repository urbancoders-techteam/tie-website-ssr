import type { ReactNode } from "react";
import ContainerWrapper from "@/components/ContainerWrapper";
import {
  CountryDataTable,
  type CountryTableRow,
} from "@/components/study-abroad/new-changes/countries/components/countrySectionUi";

export type GlanceHighlight = {
  label: string;
  value: string;
  icon: ReactNode;
};

type Props = {
  id: string;
  titleId: string;
  title: ReactNode;
  description: ReactNode;
  highlights?: GlanceHighlight[];
  rows: CountryTableRow[];
  action?: ReactNode;
  tableCaption?: string;
  className?: string;
};

/** Primary enquiry control used on the dark glance header. */
export const glanceEnquiryClass =
  "mt-5 inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-primary-button px-5 py-2.5 font-semibold text-white transition hover:bg-primary-button-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export default function GlanceSection({
  id,
  titleId,
  title,
  description,
  highlights,
  rows,
  action,
  tableCaption,
  className = "",
}: Props) {
  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={`bg-[#f3f8f7] py-8 text-[#102941] md:py-12 ${className}`}
    >
      <ContainerWrapper>
        <header
          className={`grid gap-6 rounded-2xl bg-[#113744] p-6 text-white sm:p-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-12 ${action ? "items-start" : "items-end"}`}
        >
          <div className="min-w-0">
            <h2 id={titleId} className="type-section-title">
              {title}
            </h2>
            <p className="type-section-copy mt-3 max-w-prose text-[#deecee]">{description}</p>
            {action}
          </div>
          {!!highlights?.length && (
            <dl className="grid min-w-0 gap-4 border-t border-white/25 pt-5 min-[420px]:grid-cols-2 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
              {highlights.map((item) => (
                <div key={item.label} className="min-w-0">
                  <dt className="flex items-center gap-2 text-base font-semibold text-primary-button">
                    {item.icon}
                    <span className="min-w-0">{item.label}</span>
                  </dt>
                  <dd className="mt-1 text-[1.3125rem] font-bold leading-snug [overflow-wrap:anywhere]">{item.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </header>
        <CountryDataTable
          rows={rows}
          caption={tableCaption}
          headerClassName="bg-primary-button"
          className="mt-6 shadow-[0_16px_40px_rgba(16,41,65,0.06)]"
        />
      </ContainerWrapper>
    </section>
  );
}
