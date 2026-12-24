import { FiBookOpen, FiFolder, FiUser } from "react-icons/fi";
import CountryDocuments from "@/components/CountryDocuments";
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
    <CountryDocuments
      id="documents-required-abroad"
      titleId="documents-required-title"
      country={country.title}
      destination={`MBBS in ${country.title}`}
      description="Prepare your academic, identification and application documents for your chosen university. Requirements vary by university and destination; our counsellors can help you confirm the current checklist."
      groups={documentGroups}
    />
  );
}
