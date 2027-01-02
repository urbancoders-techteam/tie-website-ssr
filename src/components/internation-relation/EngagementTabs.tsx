"use client";

import SectionNav from "@/components/navigation/SectionNav";

const engagementTabs = [
  { label: "Student Recruitment", id: "international-student-recruitment" },
  { label: "Global Immersion", id: "global-immersion" },
  { label: "Exchange Semester Abroad", id: "student-exchange-semester-abroad" },
  { label: "Research & Seminars", id: "collaborative-research-seminars" },
  { label: "Dual & Joint Degree", id: "twinning-programmes" },
  { label: "Internship Opportunities", id: "internship-opportunities" },
];

export default function EngagementTabs() {
  return <SectionNav label="International engagement programmes" items={engagementTabs} historyMode="none" />;
}
