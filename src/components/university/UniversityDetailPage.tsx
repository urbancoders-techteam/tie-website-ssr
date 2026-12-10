import UniversityImage from "./UniversityImage";
import MbbsUniversitySections from "./MbbsUniversitySections";
import Link from "next/link";
import ModalTrigger from "@/components/ModalTrigger";
import StudyAbroadUniversityIntro from "./StudyAbroadUniversityIntro";
import StudyAbroadAdmission from "./StudyAbroadAdmission";
import OtherStudyUniversities, { type DirectoryUniversity } from "./OtherStudyUniversities";
import { GuideRelatedBlogs, GuideFaqs } from "@/components/study-abroad/country/guide/GuideMoreSections";
import guideStyles from "@/components/study-abroad/country/guide/CountryGuide.module.css";
import { universityDetailSample as content } from "@/constants/university/detailContent";
import { FiDownload, FiMessageCircle, FiCheckCircle } from "react-icons/fi";

export type UniversityDetail = {
  name: string;
  country: string;
  countryHref: string;
  image: string;
  category: string;
  rating?: string;
  brochureUrl?: string;
  countrySlug?: string;
  otherUniversities?: DirectoryUniversity[];
};

const wrap = "mx-auto max-w-7xl px-5 sm:px-6";
const button = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white px-6 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-[#103d58]";

export default function UniversityDetailPage({ university }: { university: UniversityDetail }) {
  return (
    <>
      <section className="relative overflow-hidden bg-[#092c46] text-white">
        <UniversityImage src={university.image} priority sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071c30]/95 via-[#092c46]/85 to-[#092c46]/55" />
        <div className={`${wrap} relative flex min-h-[470px] items-center py-16 md:min-h-[560px]`}>
          <div className="max-w-2xl space-y-5">
            <p className="text-sm font-bold uppercase tracking-widest text-[#67e8e1]">{university.category} · {university.country}</p>
            <h1 className="text-3xl font-extrabold leading-tight md:text-5xl">{university.name}</h1>
            <p className="max-w-xl text-base leading-relaxed text-slate-100 md:text-lg">{content.description}</p>
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm"><span className="tracking-widest text-amber-300" aria-hidden>★★★★★</span><span className="font-bold">{university.rating ?? content.rating}</span>{!university.rating && <span className="text-slate-200">({content.ratingLabel})</span>}</div>
            <div className="flex flex-wrap gap-3 pt-2">
              <ModalTrigger variant="custom" className={button} aria-label="Talk to an expert"><FiMessageCircle aria-hidden /> Talk to Expert</ModalTrigger>
              {university.brochureUrl ? <a href={university.brochureUrl} download className={button}><FiDownload aria-hidden /> Brochure</a> : <button type="button" disabled title="Brochure coming soon" className={`${button} cursor-not-allowed opacity-65`}><FiDownload aria-hidden /> Brochure <span className="sr-only">coming soon</span></button>}
            </div>
          </div>
        </div>
      </section>

      {university.category.toLowerCase().includes("mbbs") ? <MbbsUniversitySections university={university} /> : <>
      <StudyAbroadUniversityIntro university={university} />

      <StudyAbroadAdmission university={university.name} />

      <section id="roi" className="scroll-mt-36 bg-white py-8 md:py-12"><div className={wrap}>
        <h2 className="text-3xl font-bold tracking-tight text-[#102941] md:text-[40px]">Return on Investment <span className="text-[#00898e]">(ROI)</span></h2>
        <div className="mt-6 h-1 w-20 rounded-full bg-[#00999e]" />
        <p className="mt-7 max-w-5xl text-base leading-relaxed text-[#52657a] md:text-lg">Consider your total study costs alongside potential career paths when evaluating {university.name}. Earnings depend on your role, location, experience and employer. Explore the example fields below and check current figures for your circumstances.</p>
        <div className="mt-6 overflow-x-auto rounded-xl border border-[#dce8e7] shadow-[0_12px_32px_rgba(15,45,55,.07)]"><table className="w-full min-w-[640px] border-collapse text-left"><caption className="sr-only">Example career fields and salary information</caption><thead className="bg-[#102f3b] text-white"><tr><th scope="col" className="px-6 py-3 font-semibold">Field of Work</th><th scope="col" className="px-6 py-3 font-semibold">Career Options</th><th scope="col" className="px-6 py-3 font-semibold">Salary Information</th></tr></thead><tbody className="text-[#40545b]">{[["Business & Finance", "Business and finance roles"], ["Technology", "Software and technology roles"], ["Engineering", "Engineering roles"], ["Research", "Academic and research roles"]].map(([field, role]) => <tr key={field} className="border-t border-[#e6eeec] odd:bg-[#f6f9f8] even:bg-white"><th scope="row" className="px-6 py-3 font-semibold text-[#203c44]">{field}</th><td className="px-6 py-3">{role}</td><td className="px-6 py-3">Not available</td></tr>)}</tbody></table></div>
        <p className="mt-6 text-sm leading-relaxed text-[#52657a]">These fields are examples, not university-specific graduate outcomes. Salary and ROI data for this university are not available here.</p>
      </div></section>

      <section id="scholarships" className="scroll-mt-36 bg-gradient-to-br from-[#071b2a] via-[#082e3f] to-[#0b4b56] py-8 text-white md:py-12"><div className={`${wrap} grid items-center gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16`}>
        <div><h2 className="text-3xl font-bold leading-tight text-[#bce8dc] md:text-[40px]">Scholarships at {university.name}</h2><div className="mt-6 h-1 w-20 rounded-full bg-[#8bd7c7]"/><p className="mt-7 text-base leading-[1.8] text-[#e5f0f0] md:text-lg">Explore funding options as you plan your studies. Scholarship availability, award values and eligibility vary by university, programme and application cycle.</p></div>
        <div className="grid gap-5 sm:grid-cols-2">{[["Scholarships", ["Explore university-funded awards", "Review external funding opportunities", "Check awards for your study level", "Confirm current application deadlines"]], ["Requirements", ["Review the eligibility criteria for each award", "Check academic and programme requirements", "Prepare the requested supporting documents", "Confirm the application process and deadline"]]].map(([title, items]) => <article key={title as string} tabIndex={0} className="group relative min-h-[320px] rounded-2xl border border-[#9fdad3] bg-[#f8fcfb] p-7 shadow-lg transition-colors duration-200 hover:border-[#006f74] hover:bg-[#00868c] focus-visible:bg-[#00868c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8bd7c7]"><h3 className="text-2xl font-bold text-[#007f83] group-hover:text-white group-focus-visible:text-white">{title as string}</h3><ul className="mt-7 grid gap-5">{(items as string[]).map(item => <li key={item} className="flex items-start gap-3 text-[#465b63] group-hover:text-white group-focus-visible:text-white"><FiCheckCircle aria-hidden className="mt-1 shrink-0 text-[#00999e] group-hover:text-white group-focus-visible:text-white"/><span>{item}</span></li>)}</ul></article>)}</div>
      </div></section>

      <OtherStudyUniversities country={university.country} countrySlug={university.countrySlug ?? ""} universities={university.otherUniversities ?? []} />

      <section id="campus-locator" className="scroll-mt-36 bg-white py-8 md:py-12"><div className={wrap}>
        <h2 className="text-3xl font-bold tracking-tight text-[#102941] md:text-[40px]">Campus <span className="text-[#00898e]">Locator</span></h2>
        <div className="mt-6 h-1 w-20 rounded-full bg-[#00999e]" />
        <p className="mt-7 max-w-5xl text-base leading-relaxed text-[#52657a] md:text-lg">Explore the location of {university.name} in {university.country}. Confirm the address of your specific campus with the university before planning your visit.</p>
        <div className="mt-10 overflow-hidden rounded-2xl border border-[#b8ded8] bg-[#eef8f6] shadow-[0_16px_35px_rgba(15,45,55,.12)]"><div className="flex flex-wrap items-center justify-between gap-4 bg-[#087c80] px-6 py-5 text-white"><div><h3 className="text-lg font-bold">{university.name}</h3><p className="text-sm text-[#d7f3ef]">{university.country}</p></div><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${university.name}, ${university.country}`)}`} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-white/70 px-4 py-2 text-sm font-semibold hover:bg-white hover:text-[#007f83]">Open in Maps ↗</a></div><iframe title={`Map search for ${university.name}`} src={`https://maps.google.com/maps?q=${encodeURIComponent(`${university.name}, ${university.country}`)}&output=embed`} className="block h-[360px] w-full border-0 sm:h-[480px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div>
      </div></section>

      <section id="blogs" className={`${guideStyles.page} ${guideStyles.section} ${guideStyles.blogsSection} ${guideStyles.universityCompactSection} scroll-mt-36`}><div className={wrap}><GuideRelatedBlogs country={university.country} searchTerm={university.name} /></div></section>
      <section id="faq" className={`${guideStyles.page} ${guideStyles.section} ${guideStyles.faqsSection} ${guideStyles.universityCompactSection} scroll-mt-36`}><div className={wrap}><GuideFaqs items={content.faqs.map(item => ({ title: item.question, Desc: item.answer }))} /></div></section>
      </>}
      <section className="bg-[#0b777b] px-5 py-8 text-center text-white"><h2 className="text-2xl font-bold md:text-3xl">Ready to start your journey?</h2><p className="mx-auto mt-3 max-w-2xl text-white/85">Talk to our team about your study options at {university.name}.</p><div className="mt-6 flex flex-wrap justify-center gap-4"><ModalTrigger variant="custom" className={button} text="Talk to Expert" /><Link href={university.countryHref} className={button}>Explore {university.country}</Link></div></section>
    </>
  );
}
