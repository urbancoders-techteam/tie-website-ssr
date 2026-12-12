import FAQSection, { type FAQItem } from "@/components/FAQSection";

type BlogArticleFaqSectionProps = {
  items: FAQItem[];
};

export default function BlogArticleFaqSection({ items }: BlogArticleFaqSectionProps) {
  if (!items.length) return null;

  return (
    <FAQSection
      items={items}
      initialVisibleCount={0}
      sectionId="blog-article-faq"
      headingId="blog-article-faq-heading"
    />
  );
}
