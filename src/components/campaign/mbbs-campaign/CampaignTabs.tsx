"use client";

import SectionNav from "@/components/navigation/SectionNav";

export const RUSSIA_CAMPAIGN_TABS: { label: string; href: string }[] = [
  { label: "Overview", href: "#overview" },
  { label: "Quick Facts", href: "#quick-facts" },
  { label: "Why to Choose", href: "#why-choose-russia" },
  { label: "Eligibility Criteria", href: "#eligibility-criteria" },
  { label: "Admission Process", href: "#admission-process" },
  { label: "Documents Required", href: "#documents-required" },
  { label: "Universities", href: "#universities" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

export const GEORGIA_CAMPAIGN_TABS: { label: string; href: string }[] = [
  { label: "Overview", href: "#overview" },
  { label: "Quick Facts", href: "#quick-facts" },
  { label: "Why to Choose", href: "#why-choose-georgia" },
  { label: "Eligibility Criteria", href: "#eligibility-criteria" },
  { label: "Admission Process", href: "#admission-process" },
  { label: "Documents Required", href: "#documents-required" },
  { label: "Universities", href: "#universities" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

export const KAZAKHSTAN_CAMPAIGN_TABS: { label: string; href: string }[] = [
  { label: "Overview", href: "#overview" },
  { label: "Quick Facts", href: "#quick-facts" },
  { label: "Why to Choose", href: "#why-choose-kazakhstan" },
  { label: "Eligibility Criteria", href: "#eligibility-criteria" },
  { label: "Admission Process", href: "#admission-process" },
  { label: "Documents Required", href: "#documents-required" },
  { label: "Universities", href: "#universities" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

export const KYRGYZSTAN_CAMPAIGN_TABS: { label: string; href: string }[] = [
  { label: "Overview", href: "#overview" },
  { label: "Quick Facts", href: "#quick-facts" },
  { label: "Why to Choose", href: "#why-choose-kyrgyzstan" },
  { label: "Eligibility Criteria", href: "#eligibility-criteria" },
  { label: "Admission Process", href: "#admission-process" },
  { label: "Documents Required", href: "#documents-required" },
  { label: "Universities", href: "#universities" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

export const UZBEKISTAN_CAMPAIGN_TABS: { label: string; href: string }[] = [
  { label: "Overview", href: "#overview" },
  { label: "Quick Facts", href: "#quick-facts" },
  { label: "Why to Choose", href: "#why-choose-uzbekistan" },
  { label: "Eligibility Criteria", href: "#eligibility-criteria" },
  { label: "Admission Process", href: "#admission-process" },
  { label: "Documents Required", href: "#documents-required" },
  { label: "Universities", href: "#universities" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

export interface CampaignTabsProps {
  tabs?: { label: string; href: string }[];
}

export default function CampaignTabs({ tabs = RUSSIA_CAMPAIGN_TABS }: CampaignTabsProps) {
  return (
    <SectionNav
      label="MBBS campaign sections"
      items={tabs.map(({ label, href }) => ({ label, id: href.slice(1) }))}
      headerFallbackPx={72}
      historyMode="push"
    />
  );
}
