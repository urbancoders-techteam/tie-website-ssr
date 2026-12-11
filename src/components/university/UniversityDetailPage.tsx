import UniversityImage from "./UniversityImage";
import MbbsUniversitySections from "./MbbsUniversitySections";
import Link from "next/link";
import Image from "next/image";
import ModalTrigger from "@/components/ModalTrigger";
import StudyAbroadUniversityIntro from "./StudyAbroadUniversityIntro";
import StudyAbroadAdmission from "./StudyAbroadAdmission";
import StudyAbroadFaqs from "./StudyAbroadFaqs";
import StudyAbroadCampus from "./StudyAbroadCampus";
import StudyAbroadCourses from "./StudyAbroadCourses";
import StudyAbroadRankings from "./StudyAbroadRankings";
import StudyAbroadCareers from "./StudyAbroadCareers";
import StudyAbroadScholarships from "./StudyAbroadScholarships";
import OtherStudyUniversities, { type DirectoryUniversity } from "./OtherStudyUniversities";
import StudyAbroadBlogs from "./StudyAbroadBlogs";
import { universityDetailSample as content } from "@/constants/university/detailContent";
import { FiArrowRight, FiDownload, FiMessageCircle } from "react-icons/fi";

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
  const isMbbs = university.category.toLowerCase().includes("mbbs");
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

      {isMbbs ? <MbbsUniversitySections university={university} /> : <>
      <StudyAbroadUniversityIntro university={university} />

      <StudyAbroadRankings university={university.name} />

      <StudyAbroadCourses universityName={university.name} />

      <StudyAbroadAdmission university={university.name} />

      <StudyAbroadScholarships university={university.name} />

      <StudyAbroadCareers university={university.name} />

      <StudyAbroadCampus name={university.name} country={university.country} />

      <StudyAbroadFaqs university={university.name} items={content.faqs} />
      <OtherStudyUniversities country={university.country} countrySlug={university.countrySlug ?? ""} universities={university.otherUniversities ?? []} />

      <StudyAbroadBlogs university={university.name} />
      <section
        id="next-steps"
        aria-labelledby="next-steps-heading"
        className="scroll-mt-36 overflow-hidden border-t border-[#c1ded7] bg-[#e6f4ef] text-[#102941]"
      >
        <div className="mx-auto grid max-w-7xl px-5 sm:px-6 md:grid-cols-[1.2fr_1fr] md:gap-8 lg:gap-16">
          <div className="min-w-0 self-center py-9 sm:py-12 lg:py-14">
            <h2 id="next-steps-heading" className="max-w-[17ch] text-4xl font-bold leading-[1.08] tracking-tight lg:text-5xl">
              Ready to start <span className="inline-block text-[#006f70]">your journey?</span>
            </h2>
            <p className="mt-4 max-w-[50ch] text-pretty leading-relaxed text-[#395765] [overflow-wrap:anywhere]">
              Talk to our team about your study options at {university.name}.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
              <ModalTrigger
                variant="custom"
                aria-label="Talk to an expert"
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-[#07585d] px-5 py-3 font-bold text-white hover:bg-[#103443] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#007479]"
              >
                <FiMessageCircle aria-hidden /> Talk to Expert
              </ModalTrigger>
              <Link
                href={university.countryHref}
                className="inline-flex min-h-12 max-w-full items-center gap-2 rounded-sm font-semibold text-[#095a60] underline decoration-[#78aaa3] underline-offset-4 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#007479]"
              >
                Explore {university.country} <FiArrowRight aria-hidden className="shrink-0" />
              </Link>
            </div>
          </div>
          <div className="relative mt-6 hidden overflow-hidden rounded-tl-[5rem] border-l-8 border-[#a8dacf] md:block lg:rounded-tl-[7rem]">
            <Image src="/images/study-abroad-conversation.webp" alt="" fill sizes="(min-width: 1280px) 535px, (min-width: 768px) 42vw, 1px" className="object-cover object-center" />
          </div>
        </div>
      </section>
      </>}
      {isMbbs && <section className="bg-[#0b777b] px-5 py-8 text-center text-white"><h2 className="text-2xl font-bold md:text-3xl">Ready to start your journey?</h2><p className="mx-auto mt-3 max-w-2xl text-white/85">Talk to our team about your study options at {university.name}.</p><div className="mt-6 flex flex-wrap justify-center gap-4"><ModalTrigger variant="custom" className={button} text="Talk to Expert" /><Link href={university.countryHref} className={button}>Explore {university.country}</Link></div></section>}
    </>
  );
}
