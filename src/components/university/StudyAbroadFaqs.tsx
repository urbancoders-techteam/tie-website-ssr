import FAQSection, { type FAQItem } from "../FAQSection";

export default function StudyAbroadFaqs({
  university,
  items,
}: {
  university: string;
  items: readonly FAQItem[];
}) {
  return (
    <FAQSection
      items={items}
      headingId="university-faq-title"
      description={`Find answers to common questions about studying at ${university}.`}
      initialVisibleCount={0}
    />
  );
}
