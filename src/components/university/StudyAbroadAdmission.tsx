import AdmissionJourney, {
  type AdmissionStep,
} from "@/components/study-abroad/AdmissionJourney";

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

export default function StudyAbroadAdmission({
  university,
}: {
  university: string;
}) {
  return (
    <AdmissionJourney
      id="admission"
      eyebrow={university}
      title={
        <>
          Your <span className="text-primary-button">admission process</span>
        </>
      }
      intro="Four checkpoints between your first conversation and your first day on campus."
      steps={steps}
      destination={university}
    />
  );
}
