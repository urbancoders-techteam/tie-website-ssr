import { FiCornerDownRight, FiMinus, FiPlus } from "react-icons/fi";
import styles from "./StudyAbroadFaqs.module.css";

type Props = {
  university: string;
  items: readonly { question: string; answer: string }[];
};

export default function StudyAbroadFaqs({ university, items }: Props) {
  if (!items.length) return null;

  return (
    <section
      id="faq"
      aria-labelledby="university-faq-title"
      className="scroll-mt-36 bg-white py-9 text-[#102941] md:py-14"
    >
      <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.6fr)] lg:gap-16">
        <header className="min-w-0 self-start lg:pt-4">
          <h2
            id="university-faq-title"
            className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]"
          >
            Frequently asked{" "}
            <span className="font-serif font-normal italic text-[#007479] lg:block">
              questions
            </span>
          </h2>
          <p className="mt-2 flex items-center gap-3 text-sm font-semibold text-[#48626b] lg:mt-5">
            <span aria-hidden className="h-px w-6 shrink-0 bg-[#4c9892]" />
            {university}
          </p>
        </header>

        <div className="min-w-0 border-t-2 border-[#183c49]">
          {items.map(({ question, answer }, index) => (
            <details
              key={question}
              name="university-faq"
              open={index === 0}
              className="group border-b border-[#cbded9]"
            >
              <summary className="flex min-h-14 w-full cursor-pointer list-none items-center justify-between gap-5 py-4 text-left text-lg font-bold leading-snug hover:text-[#006d70] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00777b] group-open:text-[#006d70] sm:py-5 sm:text-xl [&::-webkit-details-marker]:hidden">
                <span className="min-w-0 [overflow-wrap:anywhere]">
                  {question}
                </span>
                <span aria-hidden className="mr-1 shrink-0 text-[#007479]">
                  <FiPlus className="size-5 group-open:hidden" />
                  <FiMinus className="hidden size-5 group-open:block" />
                </span>
              </summary>
              <div className={styles.answer}>
                <div className="min-h-0 overflow-hidden">
                  <div className="flex items-start gap-3 pb-5 sm:gap-4 sm:pb-7">
                    <FiCornerDownRight
                      aria-hidden
                      className="mt-0.5 size-5 shrink-0 text-[#548f88]"
                    />
                    <p className="min-w-0 max-w-prose text-base leading-relaxed text-[#405764] [overflow-wrap:anywhere]">
                      {answer}
                    </p>
                  </div>
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
