import MbbsUniversitySections from "./MbbsUniversitySections";
import ConsultationBanner from "@/components/ConsultationBanner";
import ModalTrigger from "@/components/ModalTrigger";
import SplitBanner from "@/components/SplitBanner";
import { splitBannerButtonClass } from "@/components/splitBannerButton";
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
import { FiDownload, FiMessageCircle } from "react-icons/fi";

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

export default function UniversityDetailPage({ university }: { university: UniversityDetail }) {
  const isMbbs = university.category.toLowerCase().includes("mbbs");
  return (
    <>
      <SplitBanner
        eyebrow={`${university.category} · ${university.country}`}
        title={university.name}
        description={content.description}
        image={university.image}
        imageAlt={university.name}
        fallbackSrc="/images/universityViewBanner.png"
        actions={
          <>
            <ModalTrigger variant="custom" className={splitBannerButtonClass} aria-label="Talk to an expert">
              <FiMessageCircle aria-hidden /> Talk to Expert
            </ModalTrigger>
            {university.brochureUrl ? (
              <a href={university.brochureUrl} download className={splitBannerButtonClass}>
                <FiDownload aria-hidden /> Brochure
              </a>
            ) : (
              <button type="button" disabled title="Brochure coming soon" className={splitBannerButtonClass}>
                <FiDownload aria-hidden /> Brochure <span className="sr-only">coming soon</span>
              </button>
            )}
          </>
        }
      />

      {isMbbs ? <MbbsUniversitySections university={university} /> : <>
      <StudyAbroadUniversityIntro university={university} />

      <StudyAbroadRankings university={university.name} />

      <StudyAbroadCourses universityName={university.name} />

      <StudyAbroadAdmission university={university.name} />

      <StudyAbroadScholarships university={university.name} />

      <StudyAbroadCareers university={university.name} />

      <StudyAbroadCampus name={university.name} country={university.country} />

      <StudyAbroadFaqs university={university.name} items={content.faqs} />
      <OtherStudyUniversities current={university.name} country={university.country} countrySlug={university.countrySlug ?? ""} universities={university.otherUniversities ?? []} />

      <StudyAbroadBlogs university={university.name} />
      <ConsultationBanner
        id="next-steps"
        heading="Ready to start"
        accent="your journey?"
        description={`Talk to our team about your study options at ${university.name}.`}
        primaryLabel="Talk to Expert"
        secondaryLabel={`Explore ${university.country}`}
        secondaryHref={university.countryHref}
      />
      </>}
      {isMbbs && (
        <ConsultationBanner
          id="next-steps"
          heading="Ready to start"
          accent="your journey?"
          description={`Talk to our team about your study options at ${university.name}.`}
          primaryLabel="Talk to Expert"
          secondaryLabel={`Explore ${university.country}`}
          secondaryHref={university.countryHref}
        />
      )}
    </>
  );
}
