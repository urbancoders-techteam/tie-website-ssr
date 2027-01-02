import ContainerWrapper from "@/components/ContainerWrapper";
import DocumentChecklist from "@/components/DocumentChecklist";
import styles from "./CountryDocuments.module.css";
import type { IconType } from "react-icons";

type CountryDocumentsProps = {
  id: string;
  titleId: string;
  country: string;
  destination: string;
  description: string;
  groups: readonly {
    title: string;
    icon: IconType;
    documents: readonly string[];
  }[];
};

/**
 * Shared "Application documents" section (study-abroad country, MBBS country
 * and MBBS university pages). Stays a server component so callers can keep
 * passing icon components; the interactive checklist lives in the client
 * child, which receives rendered icon elements.
 */
export default function CountryDocuments({
  id,
  titleId,
  country,
  destination,
  description,
  groups,
}: CountryDocumentsProps) {
  const total = groups.reduce((sum, group) => sum + group.documents.length, 0);

  return (
    <section id={id} aria-labelledby={titleId} className={styles.section}>
      <ContainerWrapper>
        <header className={styles.header}>
          <p className="flex items-center gap-3 type-eyebrow text-primary-button">
            <span aria-hidden className="h-px w-8 bg-current" />
            Documents
          </p>
          <h2 id={titleId} className="mt-3 type-section-title">
            Application documents for{" "}
            <span className="text-primary-button">{destination}</span>
          </h2>
          <p className="type-section-copy mt-3 text-[#455e70]">{description}</p>
        </header>

        <DocumentChecklist
          storageKey={`tie-docs:${id}:${destination}`}
          country={country}
          total={total}
          groups={groups.map(({ title, icon: Icon, documents }) => ({
            title,
            icon: <Icon aria-hidden />,
            documents: [...documents],
          }))}
        />
      </ContainerWrapper>
    </section>
  );
}
