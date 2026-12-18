import { FiBookOpen, FiCheck, FiFolder, FiUser } from "react-icons/fi";
import { MdArrowForward } from "react-icons/md";
import ContainerWrapper from "@/components/ContainerWrapper";
import ModalTrigger from "@/components/ModalTrigger";
import type { AbroadCountry } from "./AbroadHeroSection";

const documentGroups = [
  {
    title: "Academic records",
    icon: FiBookOpen,
    documents: [
      "10th mark sheet",
      "12th mark sheet",
      "NEET score card, if applicable",
    ],
  },
  {
    title: "Identity & photos",
    icon: FiUser,
    documents: [
      "Valid passport",
      "Passport-sized photographs",
      "Medical documents, if required",
    ],
  },
  {
    title: "Application pack",
    icon: FiFolder,
    documents: [
      "University application form",
      "Admission or offer letter",
      "Visa application documents",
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
      className="scroll-mt-36 bg-[#f3f8f7] py-8 text-[#102941] md:py-10"
    >
      <ContainerWrapper>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <header className="max-w-3xl">
            <p className="flex items-center gap-3 type-eyebrow text-primary-button">
              <span aria-hidden className="h-px w-8 bg-current" />
              Documents
            </p>
            <h2 id="documents-required-title" className="mt-3 type-section-title">
              Application documents for{" "}
              <span className="text-primary-button">MBBS in {country.title}</span>
            </h2>
            <p className="type-section-copy mt-3 text-[#455e70]">
              Prepare your academic, identification and application documents for
              your chosen university. Requirements vary by university and
              destination; our counsellors can help you confirm the current
              checklist.
            </p>
          </header>
          <ModalTrigger
            variant="custom"
            aria-label={`Contact ${country.title} Admission Experts`}
            className="inline-flex min-h-11 max-w-full shrink-0 items-center justify-center gap-2 rounded-full bg-primary-button px-5 py-2.5 text-left font-semibold text-white hover:bg-primary-button-hover [overflow-wrap:anywhere]"
          >
            Contact {country.title} Admission Experts{" "}
            <MdArrowForward aria-hidden className="shrink-0" />
          </ModalTrigger>
        </div>

        <div className="mt-8 rounded-[2rem] bg-[radial-gradient(ellipse_at_top_left,rgba(0,178,184,0.42),transparent_46%),linear-gradient(155deg,#0e4c50_0%,#102941_58%)] p-4 shadow-[0_24px_50px_rgba(16,41,65,0.16)] sm:p-6 lg:p-8">
          <div className="grid items-stretch gap-4 md:grid-cols-3 md:gap-5">
            {documentGroups.map(({ title, icon: Icon, documents }, index) => (
              <div key={title} className="flex h-full flex-col">
                <span className="w-fit rounded-t-2xl bg-white px-4 pt-2 pb-1.5 text-sm font-bold tracking-[0.16em] text-primary-button">
                  0{index + 1}
                </span>
                <article className="flex flex-1 flex-col rounded-b-3xl rounded-tr-3xl bg-white px-5 pt-4 pb-5">
                  <div className="flex items-center gap-3">
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[#e7f7f4] text-xl text-primary-button">
                      <Icon aria-hidden />
                    </span>
                    <h3 className="text-[1.3125rem] font-bold leading-snug text-[#102941]">
                      {title}
                    </h3>
                  </div>
                  <ul className="mt-4 flex flex-1 flex-col">
                    {documents.map((document) => (
                      <li
                        key={document}
                        className="flex items-center gap-3 border-b border-dashed border-[#d5ebe6] py-3 text-base leading-snug text-[#455e70] last:border-b-0"
                      >
                        <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary-button text-white">
                          <FiCheck aria-hidden className="size-3.5" />
                        </span>
                        {document}
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            ))}
          </div>
        </div>
      </ContainerWrapper>
    </section>
  );
}
