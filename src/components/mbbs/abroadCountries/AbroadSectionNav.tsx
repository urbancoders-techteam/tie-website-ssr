"use client";

import SectionNav from "@/components/navigation/SectionNav";

const tabs = [
  ["Overview", "overview-abroad"], ["Quick Facts", "quick-facts-abroad"],
  ["Why Choose", "why-choose-mbbs-abroad"], ["Eligibility", "eligibility-criteria-abroad"],
  ["Admission", "admission-process-abroad"], ["Documents Required", "documents-required-abroad"], ["Universities", "top-universities"],
  ["Things to Consider", "consider-before-heading"], ["NMC Gazette", "regulatory-framework-heading"],
  ["NMC Compliance", "nmc-compliance"], ["Cost", "cost-breakdown-heading"], ["Intake", "intake-period-heading"],
  ["Teaching Methodology", "teaching-methodology"], ["Syllabus", "mbbs-syllabus-heading"], ["Comparison", "complete-comparison-heading"], ["Testimonials", "our-stories-heading"], ["Destinations", "other-destinations-heading"], ["Blogs", "related-blogs-heading"], ["Hostel Accommodation", "accommodation-climate-heading"], ["Climate", "climate-conditions-heading"], ["At a Glance", "key-facts-heading"], ["Scholarships", "scholarships-heading"], ["Education Loan", "education-loan-heading"], ["Career Opportunities", "career-opportunities-heading"], ["Why Taksheela", "why-taksheela-heading"], ["FAQs", "abroad-faq-section"],
].map(([label, id]) => ({ label, id }));

export default function AbroadSectionNav() {
  return <SectionNav label="MBBS country page sections" items={tabs} />;
}
