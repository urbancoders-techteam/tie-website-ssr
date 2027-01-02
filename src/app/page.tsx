import HomeHero from "@/components/home/HomeHero";
// import FreeCounsellingBanner from "@/components/home/FreeCouncellingBanner";
import OurServices from "@/components/home/OurServices";
import TrustTaksheela from "@/components/home/TrustTaksheela";
import MedicalEducation from "@/components/home/MedicalEducation";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import HomeMotion from "@/components/home/motion/HomeMotion";
import FlightPath from "@/components/home/motion/FlightPath";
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

export default function Page() {
  return (
    <div className="home-xp">
      <HomeMotion />
      <FlightPath />
      {/* Semantically important headings for SEO */}
      <h1 className="sr-only">
        Unlock Your Global Future with Taksheela Institute
      </h1>
      <h2 className="sr-only">Immigration Services Tailored to Your Needs</h2>
      <h2 className="sr-only">Expert Coaching for IELTS, SAT, GRE & More</h2>
      <h3 className="sr-only">Connect with Our Experts Today</h3>
      <h3 className="sr-only">Personalized Study Plans for Success</h3>
      <h4 className="sr-only">Contact Us for a Free Consultation</h4>

      {/* Each [data-leg] is one leg of the flight route that ties the page together. */}
      <HomeHero />
      <div id="home-testimonials" data-leg data-leg-label="Student stories">
        <Testimonial variant="home" />
      </div>
      <div id="home-services" data-leg data-leg-label="Our services">
        <OurServices />
      </div>
      <div id="home-study-abroad" data-leg data-leg-label="Destinations">
        <GlobalReach />
      </div>
      <div data-leg>
        <HomeConsultationBanner id="study-abroad-consultation" tone="light" />
      </div>
      <div id="home-mbbs" data-leg data-leg-label="MBBS abroad">
        <MedicalEducation />
      </div>
      <div id="home-study-india" data-leg data-leg-label="Study in India">
        <StudyInIndiaHome />
      </div>
      <div id="home-test-prep" data-leg data-leg-label="Test prep">
        <TestPrepSectionHome />
      </div>
      <div id="home-why-taksheela" data-leg data-leg-label="Why Taksheela">
        <TrustTaksheela />
      </div>
      <div data-leg>
        <HomeConsultationBanner id="home-consultation" tone="dark" />
      </div>
      {/* <TaksheelaInsights /> */}
      <div id="home-events" data-leg data-leg-label="Events">
        <WebinarEvent showBrochure variant="home" />
      </div>
      <div id="blog-section" data-leg data-leg-label="Blogs">
        <Blogs />
      </div>
      <div id="home-faq" data-leg data-leg-label="FAQs">
        <FAQHome />
      </div>
    </div>
  );
}

function HomeConsultationBanner({
  id,
  tone,
}: {
  id: string;
  tone: "light" | "dark";
}) {
  return (
    <ConsultationBanner
      id={id}
      variant="home"
      tone={tone}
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
