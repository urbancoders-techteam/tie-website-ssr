import {
  FiBookOpen,
  FiCalendar,
  FiClock,
  FiGlobe,
  FiMail,
  FiMapPin,
  FiSend,
  FiUnlock,
  FiZap,
} from "react-icons/fi";
import type { IconType } from "react-icons";
import ContainerWrapper from "@/components/ContainerWrapper";
import IntakeCard, {
  monthOf,
  seasonOf,
} from "@/components/study-abroad/country/IntakeCard";
import intakeStyles from "@/components/study-abroad/country/Intake.module.css";
import type { AbroadFullPageCopy } from "@/constants/abroad/abroadFullPageRegistry";

type IntakeContent = AbroadFullPageCopy["intake"];
type IntakeCardContent = IntakeContent["primaryCard"];

const rowIcons: [RegExp, IconType][] = [
  [/deadline/i, FiClock],
  [/open|window/i, FiUnlock],
  [/letter|offer|admission/i, FiMail],
  [/visa/i, FiGlobe],
  [/class|begin/i, FiBookOpen],
  [/depart/i, FiSend],
  [/availab/i, FiMapPin],
  [/tip/i, FiZap],
];
const iconFor = (label: string) =>
  rowIcons.find(([pattern]) => pattern.test(label))?.[1] ?? FiCalendar;

const capitalise = (text: string) =>
  text.charAt(0).toUpperCase() + text.slice(1);

/** Adapts an MBBS intake card ("September Intake (Primary)", "Secondary intake — limited", …) to the shared IntakeCard. */
function toCardProps(card: IntakeCardContent, role: "Primary" | "Secondary") {
  const valueOf = (pattern: RegExp) =>
    card.rows.find((row) => pattern.test(row.label))?.value ?? "";
  const month =
    monthOf(card.title) ??
    monthOf(valueOf(/intake period/i)) ??
    monthOf(valueOf(/class|begin/i));

  const qualifier = (
    card.title.match(/\(([^)]+)\)/)?.[1] ??
    card.title.split(/\s[—–-]\s/)[1] ??
    ""
  ).trim();
  const extra =
    qualifier && qualifier.toLowerCase() !== role.toLowerCase()
      ? capitalise(qualifier)
      : "";

  return {
    label: month ?? card.title.replace(/\s*intake.*$/i, ""),
    badge: extra ? `${role} · ${extra}` : role,
    season: seasonOf(qualifier) ?? (month ? seasonOf(month) : undefined),
    intro: card.rows.find((row) => /overview/i.test(row.label))?.value,
    rows: card.rows
      .filter((row) => !/overview/i.test(row.label))
      .map((row) => ({
        label: row.label,
        value: row.value,
        icon: iconFor(row.label),
      })),
    note: card.footerNote,
  };
}

export default function IntakePeriodAbroad({
  content,
}: {
  content: IntakeContent;
}) {
  return (
    <section
      aria-labelledby="intake-period-heading"
      className="scroll-mt-36 bg-[#f2f7f5] py-10 text-[#102941] md:py-14"
    >
      <ContainerWrapper>
        <div className="mx-auto max-w-7xl">
          <header className="mb-6">
            <p className="flex items-center gap-3 type-eyebrow text-primary-button">
              <span aria-hidden className="h-px w-8 bg-current" />
              {content.eyebrow}
            </p>
            <h2 id="intake-period-heading" className="mt-3 type-section-title">
              {content.titlePrimary}{" "}
              <span className="text-primary-button">{content.titleAccent}</span>
            </h2>
            <p className="type-section-copy mt-3 max-w-prose text-[#455e70]">
              Explore the available intake periods and application milestones.
              Dates and availability may vary by university.
            </p>
          </header>
          <ul aria-label="MBBS intake schedule" className={intakeStyles.grid}>
            <IntakeCard {...toCardProps(content.primaryCard, "Primary")} />
            <IntakeCard {...toCardProps(content.secondaryCard, "Secondary")} />
          </ul>
        </div>
      </ContainerWrapper>
    </section>
  );
}
