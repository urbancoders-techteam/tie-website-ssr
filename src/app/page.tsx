import type { Metadata } from "next";
import ConsultationBanner from "@/components/ConsultationBanner";
import FAQHome from "@/components/home/FAQHome";
import OdysseyStage from "@/components/home/odyssey/OdysseyStage";
import Prologue from "@/components/home/odyssey/Prologue";
import VoicesScene from "@/components/home/odyssey/VoicesScene";
import PortalsScene from "@/components/home/odyssey/PortalsScene";
import DeparturesScene from "@/components/home/odyssey/DeparturesScene";
import MbbsScene from "@/components/home/odyssey/MbbsScene";
import SaarcScene from "@/components/home/odyssey/SaarcScene";
import ArenaScene from "@/components/home/odyssey/ArenaScene";
import TrustScene from "@/components/home/odyssey/TrustScene";
import EventsScene from "@/components/home/odyssey/EventsScene";
import BlogsScene from "@/components/home/odyssey/BlogsScene";
import FinaleScene from "@/components/home/odyssey/FinaleScene";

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
    <OdysseyStage>
      {/* Semantically important headings for SEO */}
      <h1 className="sr-only">Unlock Your Global Future with Taksheela Institute</h1>
      <h2 className="sr-only">Immigration Services Tailored to Your Needs</h2>
      <h2 className="sr-only">Expert Coaching for IELTS, SAT, GRE & More</h2>
      <h3 className="sr-only">Connect with Our Experts Today</h3>
      <h3 className="sr-only">Personalized Study Plans for Success</h3>
      <h4 className="sr-only">Contact Us for a Free Consultation</h4>

      <Prologue />
      <VoicesScene />
      <PortalsScene />
      <div id="home-study-abroad" className="ody-scene">
        <DeparturesScene />
        <div data-globe="letter">
          <HomeConsultationBanner id="study-abroad-consultation" tone="light" />
        </div>
      </div>
      <MbbsScene />
      <SaarcScene />
      <ArenaScene />
      <TrustScene />
      <div data-globe="ticket">
        <HomeConsultationBanner id="home-consultation" tone="dark" />
      </div>
      <EventsScene />
      <BlogsScene />
      <FinaleScene>
        <FAQHome />
      </FinaleScene>
    </OdysseyStage>
  );
}

function HomeConsultationBanner({ id, tone }: { id: string; tone: "light" | "dark" }) {
  return (
    <ConsultationBanner
      id={id}
      variant="ticket"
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
