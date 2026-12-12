import type { ReactNode } from "react";
import FAQSection, { type FAQItem } from "./FAQSection";

type LegacyQuestion = {
  title: string;
  Desc: ReactNode;
  fees?: FAQItem["fees"];
};

export default function FAQ({
  faqData = [],
  heading,
}: {
  faqData?: LegacyQuestion[];
  heading?: string;
}) {
  return (
    <FAQSection
      heading={heading}
      items={faqData.map(({ title, Desc, fees }) => ({
        question: title,
        answerContent: Desc,
        fees,
      }))}
    />
  );
}
