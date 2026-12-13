"use client";

import { FiArrowRight } from "react-icons/fi";
import GlanceSection, { glanceEnquiryClass } from "@/components/GlanceSection";
import ModalTrigger from "@/components/ModalTrigger";
import type { AbroadCountry } from "./AbroadHeroSection";
import {
  abroadDefaultQuickFactsContent,
  type AbroadQuickFactItem,
  type AbroadQuickFactsSectionContent,
} from "@/constants/abroad/russiaAbroadConstent";

export type { AbroadQuickFactItem };

export default function QuickFactsAbroad({
  country,
  facts,
  section,
}: {
  country: AbroadCountry;
  facts?: AbroadQuickFactItem[];
  section?: AbroadQuickFactsSectionContent;
}) {
  const items = facts?.length ? facts : abroadDefaultQuickFactsContent;
  const highlights = items.slice(0, 2).map((fact) => ({
    label: fact.label,
    value: fact.value,
    icon: (
      <span aria-hidden className="text-lg leading-none">
        {fact.icon}
      </span>
    ),
  }));
  const rows = items.slice(2).map((fact) => ({ parameter: fact.label, details: fact.value }));

  return (
    <GlanceSection
      id="quick-facts-abroad"
      titleId="quick-facts-abroad-title"
      className="scroll-mt-36"
      title={
        <>
          {section?.titleLead ?? `MBBS in ${country.title} —`}{" "}
          <span className="text-primary-button">{section?.titleAccent ?? "Quick Facts"}</span>
        </>
      }
      description={
        section?.subtitle ??
        `Explore key information about studying MBBS in ${country.title}.`
      }
      highlights={highlights}
      rows={rows}
      tableCaption={`MBBS in ${country.title} quick facts`}
      action={
        <ModalTrigger variant="custom" className={glanceEnquiryClass}>
          Talk to our Counsellor <FiArrowRight aria-hidden />
        </ModalTrigger>
      }
    />
  );
}
