import ContainerWrapper from "@/components/ContainerWrapper";
import type { AbroadCountry } from "./AbroadHeroSection";
import { abroadDefaultWhyChooseMbbsContent, abroadDefaultWhyChooseMbbsSectionContent, type AbroadWhyChooseMbbsContent, type AbroadWhyChooseMbbsItem } from "@/constants/abroad/russiaAbroadConstent";
export type { AbroadWhyChooseMbbsContent, AbroadWhyChooseMbbsItem };
export default function WhyChooseMbbs({ country, content }: { country: AbroadCountry; content?: AbroadWhyChooseMbbsContent }) {
 const section = content?.section ?? abroadDefaultWhyChooseMbbsSectionContent;
 const reasons = content?.reasons?.length ? content.reasons : abroadDefaultWhyChooseMbbsContent;
 return <section id="why-choose-mbbs-abroad" className="bg-white py-14 md:py-20"><ContainerWrapper><div className="mx-auto max-w-7xl">
 <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#00999e]">{section.eyebrow.replace(/\{country\}/g, country.title)}</p>
 <h2 className="mt-3 text-3xl font-bold leading-tight text-[#102941] md:text-4xl">{section.titleLead}<span className="text-[#00999e]">{country.title}</span> {section.titleTrail}</h2><div className="mt-5 h-1 w-14 rounded bg-[#00999e]"/>
 <p className="mt-5 max-w-5xl leading-relaxed text-[#52657a]">{section.subtitle.replace(/\{country\}/g, country.title)}</p>
 <div role="region" aria-label={`Reasons to study in ${country.title}`} tabIndex={0} className="mt-8 max-h-[490px] overflow-y-auto rounded-2xl bg-gradient-to-b from-[#f5faf9] to-[#e3f3f1] p-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00999e] sm:p-6"><div className="grid gap-4 md:grid-cols-2">{reasons.map((reason, i) => <article key={`${reason.title}-${i}`} className="rounded-xl border border-[#dce8e7] bg-white p-5 shadow-sm sm:p-6"><h3 className="text-lg font-bold text-[#102d40]">{reason.title}</h3><p className="mt-3 text-sm leading-relaxed text-[#52657a] sm:text-base">{reason.description}</p></article>)}</div></div>
 </div></ContainerWrapper></section>;
}
