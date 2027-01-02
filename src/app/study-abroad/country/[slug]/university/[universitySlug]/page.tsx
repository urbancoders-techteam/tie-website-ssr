/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import EngagementPopup from "@/components/EngagementPopup";
import PageAchievement from "@/components/PageAchievement";
import ContainerWrapper from "@/components/ContainerWrapper";
import LetsStart from "@/components/immersion/LetsStart";
import ModalTrigger from "@/components/ModalTrigger";
import SplitBanner, { splitBannerButtonClass } from "@/components/SplitBanner";
import StudyAbroadFeeStructure from "@/components/study-abroad/StudyAbroadUniversity";
import TestPackages from "@/components/test/TestPackages";
import { baseUrl, imageBaseUrl, studyAbroadImageUrl } from "@/utils/config";
import { Box, LinearProgress } from "@mui/material";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { FiArrowRight } from "react-icons/fi";

const canadaRecruiterImages: Record<string, string> = {
  "toronto dominion bank (td)": "Toronto Dominion Bank",
  "toronto dominion bank": "Toronto Dominion Bank",
  "rbc (royal bank of canada)": "Royal Bank of Canada",
  "royal bank of canada": "Royal Bank of Canada",
  "cibc (canadian imperial bank of commerce)": "Canadian Imperial Bank of Commerce",
  "canadian imperial bank of commerce": "Canadian Imperial Bank of Commerce",
  "deloitte": "Deloitte",
  "kpmg": "KPMG",
  "accenture": "Accenture",
  "siemens": "Siemens",
  "unilever": "Unilever",
  "hatch ltd": "Hatch Ltd",
  "hatch ltd.": "Hatch Ltd",
  "general motors": "General Motors",
};
const canadaKnowMoreImages: Record<string, string> = {
  "placement details": "Placement Details",
  "how to apply": " How to Apply",
  "brochure": "Brochure",
  "alumni": "Alumni",
  "campus life": "Campus Life",
};

export default function UniversityDetailPage() {
  // const { slug, universitySlug } = useParams<{
  //   slug: string;
  //   universitySlug: string;
  // }>();

  const { slug, universitySlug } = useParams<{
    slug: string;
    universitySlug: string;
  }>();

  const [university, setUniversity] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUniversity = async () => {
      try {
        const response = await axios.get(
          `${baseUrl}study-abroad-universities/web/${universitySlug}`
        );
        setUniversity(response.data?.data);
      } catch (err) {
        console.error("Error fetching university:", err);
      } finally {
        setLoading(false);
      }
    };

    if (universitySlug) fetchUniversity();
  }, [universitySlug]);

  if (loading) {
    return (
      <Box sx={{ width: "100%", mt: 2, color: "#00999e" }}>
        <LinearProgress color="inherit" />
      </Box>
    );
  }

  if (!university) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-semibold text-red-500">
          University not found
        </h2>
      </div>
    );
  }

  const universityDetails = [
    {
      id: 1,
      title: "Name",
      subtitle: university?.name || "N/A",
      image: imageBaseUrl + "universityinfo/1.png",
    },
    {
      id: 2,
      title: "Location",
      subtitle: university?.location || "N/A",
      image: imageBaseUrl + "universityinfo/2.png",
    },

    {
      id: 4,
      title: "Type",
      subtitle: university?.type || "N/A",
      image: imageBaseUrl + "universityinfo/4.png",
    },
    {
      id: 5,
      title: "Total Enrollment",
      subtitle: university?.totalEnrollment || "N/A",
      image: imageBaseUrl + "universityinfo/5.png",
    },
    {
      id: 6,
      title: "Indian Students",
      subtitle: university?.indianStudents || "N/A",
      image: imageBaseUrl + "universityinfo/6.png",
    },
    {
      id: 3,
      title: "Total Students",
      subtitle: university?.totalStudents || "N/A",
      image: imageBaseUrl + "universityinfo/3.png",
    },
    {
      id: 7,
      title: "Website",
      subtitle: university?.website || "N/A",
      image: imageBaseUrl + "universityinfo/7.png",
      url: university?.websiteUrl,
    },
  ];
  return (
    <>
      <SplitBanner
        eyebrow={`Study Abroad · ${slug}`}
        title={university?.name}
        description={[university?.location, university?.type].filter((item) => item && item !== "N/A").join(" · ")}
        image={university?.bgBanner}
        fallbackSrc="/images/universityViewBanner.png"
        imageAlt={university?.name || "University"}
        actions={
          <ModalTrigger
            variant="custom"
            text="Free Consultation"
            aria-label="Book a free consultation"
            className={splitBannerButtonClass}
          />
        }
      />

      <section className="bg-[#f3f8f7] py-8 text-[#102941] md:py-10">
        <ContainerWrapper>
          <h2 className="type-section-title">
            University <span className="text-primary-button">Details</span>
          </h2>
          <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {universityDetails.map((item) => {
              const icon = (
                <span className="relative size-12 shrink-0">
                  <Image
                    src={slug?.toLowerCase() === "canada"
                      ? `${studyAbroadImageUrl}country/canada/university/University%20Details/${encodeURIComponent(item.title === "Website" ? "Wbsite" : item.title)}.png`
                      : item.image}
                    alt=""
                    fill
                    className="object-contain"
                  />
                </span>
              );
              const body = (
                <>
                  {icon}
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-primary-button">{item.title}</span>
                    <span className="mt-1 block text-base font-semibold leading-snug text-[#102941] [overflow-wrap:anywhere]">{item.subtitle}</span>
                  </span>
                </>
              );
              return item.url ? (
                <Link key={item.id} href={item.url} target="_blank" rel="noopener noreferrer" className="flex h-full items-start gap-3 rounded-2xl bg-white p-4 ring-1 ring-[#d5ebe6] transition hover:bg-[#f6fbfa]">
                  {body}
                </Link>
              ) : (
                <div key={item.id} className="flex h-full items-start gap-3 rounded-2xl bg-white p-4 ring-1 ring-[#d5ebe6]">
                  {body}
                </div>
              );
            })}
          </dl>
        </ContainerWrapper>
      </section>

      <section className="bg-white py-8 text-[#102941] md:py-10">
        <ContainerWrapper>
          <h2 className="type-section-title">
            Why choose <span className="text-primary-button">{String(university.name).trim()}?</span>
          </h2>
          <ul className="mt-8 grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {university?.why?.map((item: any, index: number) => (
              <li key={item._id} className="flex h-full flex-col rounded-3xl bg-[#f7fbfa] p-5 ring-1 ring-[#d5ebe6] sm:p-6">
                <span className="text-sm font-bold tracking-[0.14em] text-primary-button">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-[1.3125rem] font-bold leading-snug text-[#102941]">{item?.insideTitle}</h3>
                <p className="mt-2 flex-1 text-base leading-relaxed text-[#455e70]">{item?.outsideTitle}</p>
              </li>
            ))}
          </ul>
          <ModalTrigger
            variant="custom"
            text="Talk to our Counsellor"
            className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary-button px-5 py-2.5 font-semibold text-white hover:bg-primary-button-hover"
          />
        </ContainerWrapper>
      </section>

      <section className="bg-[#f3f8f7] py-8 text-[#102941] md:py-10">
        <ContainerWrapper>
          <h2 className="type-section-title">
            Eligibility and <span className="text-primary-button">fee structure</span>
          </h2>
          <div className="mt-8">
            <StudyAbroadFeeStructure data={university?.feeStructure} />
          </div>
        </ContainerWrapper>
      </section>

      <section className="bg-white py-8 md:py-10">
        <ContainerWrapper>
          <TestPackages PackageData={university.scholarShip || []} Scholarship={"Scholarship"} />
        </ContainerWrapper>
      </section>

      <section className="bg-[#f3f8f7] py-8 text-[#102941] md:py-10">
        <ContainerWrapper>
          <h2 className="type-section-title">
            Popular <span className="text-primary-button">recruiters</span>
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {university?.popularRecruiters?.map((item: any) => {
              const canadaImage = typeof item?.name === "string"
                ? canadaRecruiterImages[item.name.trim().toLowerCase()]
                : undefined;
              const card = (
                <span className="flex h-full flex-col items-center rounded-3xl bg-white p-5 text-center ring-1 ring-[#d5ebe6] transition hover:bg-[#f6fbfa]">
                  <span className="relative size-20">
                    <Image
                      src={slug?.toLowerCase() === "canada" && canadaImage
                        ? `${studyAbroadImageUrl}country/canada/university/Popular%20Recruiters/${encodeURIComponent(canadaImage)}.png`
                        : item?.logo}
                      alt=""
                      fill
                      className="object-contain"
                    />
                  </span>
                  <span className="mt-3 text-[1.0625rem] font-bold leading-snug text-[#102941] [overflow-wrap:anywhere]">{item?.name || "Recruiter"}</span>
                </span>
              );
              return (
                <li key={item?.name} className="h-full">
                  {item.url ? (
                    <Link href={item.url} target="_blank" rel="noopener noreferrer" className="block h-full">{card}</Link>
                  ) : card}
                </li>
              );
            })}
          </ul>
        </ContainerWrapper>
      </section>

      <section className="bg-white py-8 text-[#102941] md:py-10">
        <ContainerWrapper>
          <h2 className="type-section-title">
            Know <span className="text-primary-button">more</span>
          </h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {university?.knowMore?.map((item: any) => {
              const canadaImage = typeof item?.label === "string"
                ? canadaKnowMoreImages[item.label.trim().toLowerCase()]
                : undefined;
              const image = slug?.toLowerCase() === "canada" && canadaImage
                ? `${studyAbroadImageUrl}country/canada/university/Know%20More/${encodeURIComponent(canadaImage)}.png`
                : item?.image;
              return (
                <li key={item?._id}>
                  <Link
                    href={item?.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-full items-center gap-4 rounded-2xl bg-[#f7fbfa] p-4 ring-1 ring-[#d5ebe6] transition hover:bg-white"
                  >
                    {image && (
                      <span className="relative size-14 shrink-0">
                        <Image src={image} alt="" fill className="object-contain" />
                      </span>
                    )}
                    <span className="min-w-0 flex-1 text-[1.3125rem] font-bold leading-snug text-[#102941]">{item?.label}</span>
                    <FiArrowRight aria-hidden className="shrink-0 text-primary-button" />
                  </Link>
                </li>
              );
            })}
          </ul>
          <ModalTrigger
            variant="custom"
            text="Talk to our Counsellor"
            className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary-button px-5 py-2.5 font-semibold text-white hover:bg-primary-button-hover"
          />
        </ContainerWrapper>
      </section>
      <LetsStart />
      <EngagementPopup
        variant="study-university"
        destination={university?.name}
      />
      <PageAchievement
        variant="study-university"
        destination={university?.name}
      />
    </>
  );
}
