import { FiInfo } from "react-icons/fi";
import AdmissionJourney, {
  type AdmissionScene,
  type AdmissionStep,
} from "@/components/study-abroad/AdmissionJourney";
import { GuideEligibility } from "@/components/study-abroad/country/guide/GuideTable";
import type { StudyUniversityContent } from "@/constants/study-abroad/universityProfiles";

type AdmissionData = NonNullable<StudyUniversityContent["admission"]>;

const steps: AdmissionStep[] = [
  {
    title: "Plan your application",
    description:
      "Discuss your academic background, preferred programme and budget with a counsellor.",
    scene: "plan",
    tags: ["Profile", "Programme", "Budget"],
  },
  {
    title: "Prepare your documents",
    description:
      "Gather your transcripts and passport. Check which language scores and supporting documents your programme requires.",
    scene: "docs",
    tags: ["Transcripts", "Passport", "Test scores"],
  },
  {
    title: "Submit your application",
    description:
      "Apply through the university’s designated channel and send the required documents before the deadline.",
    scene: "submit",
    tags: ["Official channel", "Before deadline"],
  },
  {
    title: "Review your offer",
    description:
      "Read the offer conditions and acceptance deadline before arranging enrolment and travel.",
    scene: "offer",
    tags: ["Conditions", "Acceptance", "Travel"],
  },
];

/** Picks an illustration for a content step from its title. */
const sceneRules: [RegExp, AdmissionScene][] = [
  [/counsel|expert|talk/i, "talk"],
  [/document|prepare/i, "docs"],
  [/submit|apply|application/i, "submit"],
  [/assess|exam|test|eligib/i, "check"],
  [/offer/i, "offer"],
  [/fee|pay/i, "pay"],
  [/visa/i, "visa"],
  [/travel|arriv|enrol/i, "travel"],
];
const sceneFor = (title: string): AdmissionScene =>
  sceneRules.find(([rule]) => rule.test(title))?.[1] ?? "plan";

/** Colours the given trailing words of a content heading in the accent colour. */
function accentTail(title: string, tail: string) {
  const at = title.toLowerCase().lastIndexOf(tail.toLowerCase());
  if (at < 0) return title;
  return (
    <>
      {title.slice(0, at)}
      <span className="text-primary-button">{title.slice(at)}</span>
    </>
  );
}

export default function StudyAbroadAdmission({
  university,
  data,
}: {
  university: string;
  /** Real admission steps; the generic four checkpoints show when absent. */
  data?: AdmissionData;
}) {
  const journey: readonly AdmissionStep[] = data?.steps.length
    ? data.steps.map((step) => ({
        title: step.title,
        description: step.description,
        scene: sceneFor(step.title),
      }))
    : steps;

  return (
    <AdmissionJourney
      id="admission"
      eyebrow={university}
      title={
        data?.title ? (
          accentTail(data.title, "Admission Process")
        ) : (
          <>
            Your <span className="text-primary-button">admission process</span>
          </>
        )
      }
      intro={
        data?.intro ??
        "Four checkpoints between your first conversation and your first day on campus."
      }
      steps={journey}
      destination={university}
    >
      {data?.documents?.length ? (
        <GuideEligibility
          heading={data.documentsTitle ?? "Documents you will need"}
          groups={data.documents}
        />
      ) : null}
      {data?.documentsNote && (
        <p className="mt-4 flex gap-3 rounded-2xl border border-[#c9deda] bg-[#dff5f1] p-4 text-base leading-relaxed text-[#102941] transition duration-300 hover:border-primary-button hover:shadow-[0_12px_26px_-18px_#00999e]">
          <FiInfo
            aria-hidden
            className="mt-1 size-5 shrink-0 text-primary-button"
          />
          {data.documentsNote}
        </p>
      )}
    </AdmissionJourney>
  );
}
