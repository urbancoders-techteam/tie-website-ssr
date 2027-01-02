import FAQSection from "@/components/FAQSection";

const faqs = [
  {
    question: "Q1. What is the minimum eligibility for Dubai universities?",
    answer:
      "Most programs require 55–60% in previous academics, depending on the course.",
  },
  {
    question: "Q2. Is IELTS mandatory?",
    answer:
      "Not always. Some universities offer internal English tests or waivers.",
  },
  {
    question: "Q3. Can students work part-time in Dubai?",
    answer: "Yes, eligible students can work part-time as per UAE regulations.",
  },
  {
    question: "Q4. What is the average tuition fee?",
    answer:
      "Starting from approximately ₹6–8 lakhs per year, depending on the program.",
  },
  {
    question: "Q5. How long does the admission process take?",
    answer: "Usually 2–4 weeks for offer letter and visa processing.",
  },
];

export default function FAQ() {
  return (
    <FAQSection
      items={faqs}
      description="Find answers to common questions about studying in Dubai."
    />
  );
}
