/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import MainTabPage from "@/components/study-abroad/new-changes/countries/MainTabPage";
import CountryGuide from "@/components/study-abroad/country/guide/CountryGuide";
import type { GuideUniversity } from "@/components/study-abroad/country/guide/types";
import { GERMANY_COUNTRY_PAGE, isGermanyCountrySlug } from "@/constants/study-abroad/countryPages/germanyCountryPage";
import { isUKCountrySlug } from "@/constants/study-abroad/countryPages/ukCountryPage";
import { mapJsonData } from "@/constants/map";
import { baseUrl } from "@/utils/config";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import { Box, LinearProgress } from "@mui/material";

type PageData = {
  universties: any;
  pathname: string;
  info?: {
    title: string;
    image: string;
    content: string;
  };
  whyStudy?: {
    title: string;
    point1: string;
    point2: string;
    point3: string;
    point4: string;
    point5?: string;
    point6?: string;
  };
  places?: {
    title: string;
    data?: Array<{
      city: string;
      img: string;
    }>;
  };
  faq?: Array<{
    title: string;
    Desc: string;
  }>;
  recruiter?: Array<{
    title: string[];
    Image?: string;
  }>;

  popular?: any;
  intake?: any;
  cost?: any;
  post?: any;
  visa?: any;
};

export default function Page() {
  const { slug } = useParams<{ slug: string }>();
  const [universityData, setUniversityData] = useState<GuideUniversity[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadedSlug, setLoadedSlug] = useState("");
  const [universitiesError, setUniversitiesError] = useState(false);
  const isUK = isUKCountrySlug(slug);
  const isGermany = isGermanyCountrySlug(slug);
  const pageData = mapJsonData.find(data => data.pathname.toLowerCase() === slug?.toLowerCase()) as unknown as PageData | undefined;

  useEffect(() => {
    if (!slug || isUK || isGermany) return;
    const controller = new AbortController();
    setUniversityData([]);
    setLoading(true);
    setUniversitiesError(false);
    async function fetchUniversities() {
      try {
        const response = await axios.get(`${baseUrl}study-abroad-universities/web/list`, { params: { countryName: pageData?.pathname ?? slug }, signal: controller.signal });
        if (!controller.signal.aborted) setUniversityData(Array.isArray(response.data?.data) ? response.data.data : []);
      } catch {
        if (!controller.signal.aborted) setUniversitiesError(true);
      } finally {
        if (!controller.signal.aborted) { setLoadedSlug(slug); setLoading(false); }
      }
    }
    fetchUniversities();
    return () => controller.abort();
  }, [slug, isUK, isGermany, pageData?.pathname]);

  if (isUK || isGermany) {
    if (isUK && !pageData) {
      return (
        <div className="mt-5 flex min-h-[40vh] items-center justify-center px-4">
          <Box sx={{ width: "100%", maxWidth: 400, color: "#00999e" }}>
            <LinearProgress color="inherit" />
          </Box>
        </div>
      );
    }
    return (
      <MainTabPage
        pageData={pageData ?? undefined}
        slug={slug}
        countryPage={isGermany ? GERMANY_COUNTRY_PAGE : undefined}
      />
    );
  }


  if (!pageData) return <div className="px-6 py-20 text-center"><h1 className="text-2xl font-bold">Country guide not found</h1><p className="mt-3">Please select a destination from Study Abroad.</p></div>;
  return <CountryGuide key={slug} data={pageData} slug={slug} universities={loadedSlug === slug ? universityData : []} loading={loading || loadedSlug !== slug} universitiesError={loadedSlug === slug && universitiesError} />;
}
