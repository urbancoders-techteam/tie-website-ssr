import HomeHero from "@/components/home/HomeHero";
// import FreeCounsellingBanner from "@/components/home/FreeCouncellingBanner";
import OurServices from "@/components/home/OurServices";
import TrustTaksheela from "@/components/home/TrustTaksheela";
import MedicalEducation from "@/components/home/MedicalEducation";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import HomeMotion from "@/components/home/motion/HomeMotion";
import CinemaStage from "@/components/home/motion/CinemaStage";
import JourneyRail, {
  type JourneyStop,
} from "@/components/home/motion/JourneyRail";
import "@/styles/home-motion.css";

const Testimonial = dynamic(() => import("@/components/home/Testimonials"));
const GlobalReach = dynamic(() => import("@/components/home/GlobalReach"));
const StudyInIndiaHome = dynamic(
  () => import("@/components/home/StudyInIndiaHome"),
);
const TestPrepSectionHome = dynamic(
  () => import("@/components/home/TestPrepSectionHome"),
);
const FAQHome = dynamic(() => import("@/components/home/FAQHome"));
import ConsultationBanner from "@/components/ConsultationBanner";
// const TaksheelaInsights = dynamic(() => import("@/components/home/TaksheelaInsights"));
const WebinarEvent = dynamic(() => import("@/components/home/Webinar"));
const Blogs = dynamic(() => import("@/components/home/Blogs"));

// Cache the route output for short windows to improve TTFB while staying fresh.
export const revalidate = 300;

export const metadata: Metadata = {
  title: "Best Study Abroad & Test Prep Experts | Taksheela Institute",
  description:
    "Explore Taksheela Institute for expert study abroad, immigration, Counselling and test prep services—your gateway to global education!",
  keywords: [
    "Study Abroad",
    "Immigration",
    "IELTS Coaching",
    "GRE",
    "SAT",
    "Taksheela Institute",
    "Global Education",
    "Test Prep",
    "Counselling",
  ],
  openGraph: {
    title: "Best Study Abroad & Test Prep Experts | Taksheela Institute",
    description:
      "Explore Taksheela Institute for expert study abroad, immigration, Counselling and test prep services—your gateway to global education!",
    url: "https://www.taksheela.com/",
    siteName: "Taksheela Institute",
    images: [
      {
        url: "https://www.taksheela.com/static/media/TIE_LOGO.242b5d5230b25dd9bcb6.png",
        width: 1200,
        height: 630,
        alt: "Taksheela Institute",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Study Abroad & Test Prep Experts | Taksheela Institute",
    description:
      "Explore Taksheela Institute for expert study abroad, immigration, counselling and test prep services—your gateway to global education!",
    images: [
      "https://www.taksheela.com/static/media/TIE_LOGO.242b5d5230b25dd9bcb6.png",
    ],
    site: "@TIE_Taksheela",
    creator: "@TIE_Taksheela",
  },
  verification: {
    other: {
      "facebook-domain-verification": "l4obyi53zexvonm8y3o6zyji9np05c",
    },
  },
};

/** Checkpoints on the homepage journey rail, in page order. */
const JOURNEY: readonly JourneyStop[] = [
  { id: "home-testimonials", label: "Student stories" },
  { id: "home-services", label: "Our services" },
  { id: "home-study-abroad", label: "Destinations" },
  { id: "home-mbbs", label: "MBBS abroad" },
  { id: "home-study-india", label: "Study in India" },
  { id: "home-test-prep", label: "Test prep" },
  { id: "home-why-taksheela", label: "Why Taksheela" },
  { id: "home-events", label: "Events" },
  { id: "blog-section", label: "Blogs" },
  { id: "home-faq", label: "FAQs" },
];

export default function Page() {
  return (
    <div className="home-xp">
      <HomeMotion />
      <CinemaStage />
      <JourneyRail stops={JOURNEY} />
      {/* Semantically important headings for SEO */}
      <h1 className="sr-only">
        Unlock Your Global Future with Taksheela Institute
      </h1>
      <h2 className="sr-only">Immigration Services Tailored to Your Needs</h2>
      <h2 className="sr-only">Expert Coaching for IELTS, SAT, GRE & More</h2>
      <h3 className="sr-only">Connect with Our Experts Today</h3>
      <h3 className="sr-only">Personalized Study Plans for Success</h3>
      <h4 className="sr-only">Contact Us for a Free Consultation</h4>

      {/* The film: a sticky stage the scenes play on (normal flow without JS) */}
      <div className="hx-track">
        <div className="hx-stage">
          <div data-scene="first">
            <HomeHero />
            <div className="h-1 bg-white" aria-hidden="true" />
          </div>
          <div
            id="home-testimonials"
            className="hx-quotes"
            data-scene="window"
            data-scroll
            data-reveal="deal"
          >
            <Testimonial />
          </div>
          <div id="home-services" data-scene="deck">
            <OurServices />
          </div>
          <div id="home-study-abroad" data-scene="iris">
            <GlobalReach />
          </div>
          <div data-scene="fly" data-reveal="cta">
            <HomeConsultationBanner id="study-abroad-consultation" />
          </div>
          <div id="home-mbbs" data-scene="doors">
            <MedicalEducation />
          </div>
          <div id="home-study-india" data-scene="slide" data-reveal="deal-x">
            <StudyInIndiaHome />
          </div>
          <div id="home-test-prep" data-scene="wipe">
            <TestPrepSectionHome />
          </div>
          <div id="home-why-taksheela" data-scene="fly">
            <TrustTaksheela />
          </div>
          <div data-scene="window" data-reveal="cta">
            <HomeConsultationBanner id="home-consultation" />
          </div>
          {/* <TaksheelaInsights /> */}
          <div id="home-events" data-scene="slide-left">
            <div data-reveal="block">
              <WebinarEvent showBrochure />
            </div>
          </div>
          <div data-scene="deck">
            <div data-reveal="block">
              <Blogs />
            </div>
          </div>
          <div id="home-faq" data-scene="iris">
            <div data-reveal="block">
              <FAQHome />
            </div>
          </div>
          <div aria-hidden className="hx-porthole" />
        </div>
      </div>
    </div>
  );
}

function HomeConsultationBanner({ id }: { id: string }) {
  return (
    <ConsultationBanner
      id={id}
      heading="Ready to Write"
      accent="Your Global Story?"
      description="Book your FREE counselling session today with one of India's most trusted overseas education consultants in India. 3,000+ students did, and never looked back."
      primaryLabel="Book Free Consultation"
      redirectPath="/thankyou"
      secondaryLabel="Call Now"
      secondaryHref="tel:+919831241212"
    />
  );
}
