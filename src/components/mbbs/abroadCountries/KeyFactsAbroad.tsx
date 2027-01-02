import GlanceSection from "@/components/GlanceSection";
import type { AbroadFullPageCopy } from "@/constants/abroad/abroadFullPageRegistry";

export default function KeyFactsAbroad({
  content,
  sectionSlug,
}: {
  content: AbroadFullPageCopy["keyFacts"];
  sectionSlug?: string;
}) {
  const highlights = content.items.slice(0, 2).map((item) => ({
    label: item.label,
    value: item.value,
    icon: (
      <span aria-hidden className="text-lg leading-none">
        {item.icon}
      </span>
    ),
  }));
  const rows = content.items.slice(2).map((item) => ({
    parameter: item.label,
    details: item.value,
  }));

  return (
    <GlanceSection
      id={sectionSlug ? `key-facts-${sectionSlug}` : "key-facts-abroad"}
      titleId="key-facts-heading"
      className="scroll-mt-36"
      title={
        <>
          {content.titlePrimary}{" "}
          <span className="text-primary-button">{content.titleAccent}</span>
        </>
      }
      description={
        content.eyebrow
          ? `${content.eyebrow}. Key details every student should review before applying.`
          : "Key details every student should review before applying."
      }
      highlights={highlights}
      rows={rows}
      tableCaption={`${content.titlePrimary} ${content.titleAccent}`}
    />
  );
}
