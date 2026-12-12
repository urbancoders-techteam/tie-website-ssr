import FAQSection from "../FAQSection";
import { faqHome } from "@/constants/home";

export default function FAQHome() {
  return (
    <FAQSection {...faqHome} heading={faqHome.title} initialVisibleCount={0} />
  );
}
