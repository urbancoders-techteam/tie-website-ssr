"use client";

import SectionNav from "@/components/navigation/SectionNav";

const tabs = [
  { label: "Testimonials", id: "home-testimonials" },
  { label: "Our Services", id: "home-services" },
  { label: "Study Abroad", id: "home-study-abroad" },
  { label: "MBBS Abroad", id: "home-mbbs" },
  { label: "Study in India", id: "home-study-india" },
  { label: "Test Prep", id: "home-test-prep" },
  { label: "Why Taksheela", id: "home-why-taksheela" },
  { label: "FAQs", id: "home-faq" },
];

export default function HomeSectionTabs() {
  return <SectionNav label="Home page sections" items={tabs} historyMode="none" />;
}
