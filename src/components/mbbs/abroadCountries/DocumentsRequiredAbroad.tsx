import { FiFileText } from "react-icons/fi";
import { MdArrowForward } from "react-icons/md";
import ContainerWrapper from "@/components/ContainerWrapper";
import ModalTrigger from "@/components/ModalTrigger";
import type { AbroadCountry } from "./AbroadHeroSection";

const documentGroups = [
  {
    title: "Academic records",
    documents: ["10th & 12th mark sheets", "NEET score card, if applicable"],
  },
  {
    title: "Identity & photos",
    documents: ["Valid passport", "Passport-sized photographs"],
  },
  {
    title: "Application pack",
    documents: [
      "University application form",
      "Admission or offer letter",
      "Visa application documents",
      "Medical documents, if required",
    ],
  },
] as const;

export default function DocumentsRequiredAbroad({
  country,
}: {
  country: AbroadCountry;
}) {
  return (
    <section
      id="documents-required-abroad"
      aria-labelledby="documents-required-title"
      className="scroll-mt-36 bg-white py-10 text-[#102941] md:py-14"
    >
      <ContainerWrapper>
        <header className="max-w-3xl">
          <h2
            id="documents-required-title"
            className="text-3xl font-bold tracking-tight md:text-4xl"
          >
            Application documents for{" "}
            <span className="text-primary-button">MBBS in {country.title}</span>
          </h2>
          <p className="mt-3 leading-relaxed text-[#455e70]">
            Prepare your academic, identification and application documents for
            your chosen university. Requirements vary by university and
            destination; our counsellors can help you confirm the current
            checklist.
          </p>
        </header>
        <div className="mt-7 grid gap-6 border-y border-[#ccdfd9] py-6 md:grid-cols-[1fr_1fr_1.3fr] md:gap-0">
          {documentGroups.map(({ title, documents }) => (
            <div
              key={title}
              className="min-w-0 md:border-l md:border-[#ccdfd9] md:px-6 md:first:border-0 md:first:pl-0"
            >
              <h3 className="text-lg font-bold text-primary-button">{title}</h3>
              <ul className="mt-3 grid gap-3">
                {documents.map((document) => (
                  <li
                    key={document}
                    className="flex items-start gap-3 leading-relaxed text-[#354f60]"
                  >
                    <FiFileText
                      aria-hidden
                      className="mt-1 shrink-0 text-icon-accent"
                    />
                    {document}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <ModalTrigger
          variant="custom"
          aria-label={`Contact ${country.title} Admission Experts`}
          className="mt-5 inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-full bg-primary-button px-5 py-2.5 text-left font-semibold text-white hover:bg-primary-button-hover [overflow-wrap:anywhere]"
        >
          Contact {country.title} Admission Experts{" "}
          <MdArrowForward aria-hidden className="shrink-0" />
        </ModalTrigger>
      </ContainerWrapper>
    </section>
  );
}
