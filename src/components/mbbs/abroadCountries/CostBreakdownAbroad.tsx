"use client";

import { useState } from "react";
import ContainerWrapper from "@/components/ContainerWrapper";
import ModalTrigger from "@/components/ModalTrigger";
import type { AbroadFullPageCopy } from "@/constants/abroad/abroadFullPageRegistry";

export default function CostBreakdownAbroad({ content }: { content: AbroadFullPageCopy["cost"] }) {
 const [tab, setTab] = useState<"tuition" | "living">("tuition");
 const rows = tab === "tuition" ? content.tuitionRows.map(row => [row.university, row.annualTuition, row.sixYearTotal]) : content.livingRows.map(row => [row.item, row.monthly, row.annual]);
 const columns = tab === "tuition" ? ["University", content.tuitionColAnnual, content.tuitionColSixYear] : ["Living expense", content.livingColMonthly, content.livingColAnnual];
 return <section aria-labelledby="cost-breakdown-heading" className="bg-gradient-to-br from-[#091e32] via-[#0b3046] to-[#006a70] py-14 text-white md:py-20"><ContainerWrapper><div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14">
 <div><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8ce3d9]">{content.eyebrow}</p><h2 id="cost-breakdown-heading" className="mt-3 text-3xl font-bold leading-tight md:text-4xl">{content.titlePrimary} <span className="text-[#8ce3d9]">{content.titleAccent}</span></h2><div className="mt-5 h-1 w-14 rounded bg-[#8ce3d9]"/><p className="mt-5 leading-relaxed text-white/85">{content.subtitle}</p><ModalTrigger variant="custom" className="mt-7 rounded-lg bg-white px-6 py-3 font-semibold text-[#007f83] hover:bg-[#e5f8f5]">Talk to our Counsellor <span aria-hidden>→</span></ModalTrigger></div>
 <div><div className="flex flex-wrap gap-3" aria-label="Cost category">{(["tuition", "living"] as const).map(value => <button key={value} type="button" aria-pressed={tab === value} onClick={() => setTab(value)} className={`rounded-lg border px-5 py-3 font-bold transition ${tab === value ? "border-white bg-white text-[#007f83]" : "border-white/60 text-white hover:bg-white/10"}`}>{value === "tuition" ? "Fees Structure" : "Cost of Living"}</button>)}</div>
 <div className="mt-5 overflow-x-auto"><table className="w-full min-w-[480px] border-separate border-spacing-y-2 text-left text-sm sm:text-base"><caption className="sr-only">{tab === "tuition" ? content.tuitionTableTitle : content.livingTableTitle}</caption><thead><tr>{columns.map(column => <th key={column} scope="col" className="px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white/75">{column}</th>)}</tr></thead><tbody>{rows.map((row, index) => <tr key={`${row[0]}-${index}`} className="bg-white text-[#203c4c]">{row.map((value, i) => <td key={i} className={`border-[#e5eeee] px-4 py-4 ${i === 0 ? "rounded-l-lg font-semibold" : "border-l"} ${i === row.length - 1 ? "rounded-r-lg" : ""}`}>{value}</td>)}</tr>)}</tbody></table></div>
 <div className="mt-5 rounded-xl border border-white/20 bg-white/10 p-5"><h3 className="font-bold">{content.summaryCardTitle}</h3><dl className="mt-3 grid gap-2 text-sm text-white/90 sm:grid-cols-2">{content.summaryLines.map(line => <div key={line.label} className="flex justify-between gap-3"><dt>{line.label}</dt><dd className="font-semibold">{line.value}</dd></div>)}<div className="flex justify-between gap-3 font-bold"><dt>{content.summaryTotalLabel}</dt><dd>{content.summaryTotalValue}</dd></div></dl><p className="mt-4 text-sm leading-relaxed text-white/80">{content.summaryFootnote}</p></div></div>
 </div></ContainerWrapper></section>;
}
