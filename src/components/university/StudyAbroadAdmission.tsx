import AdmissionSection from "@/components/study-abroad/AdmissionSection";

const steps = [
  {
    title: "Plan your application",
    description:
      "Discuss your academic background, preferred programme and budget with a counsellor.",
  },
  {
    title: "Prepare your documents",
    description:
      "Gather your transcripts and passport. Check which language scores and supporting documents your programme requires.",
  },
  {
    title: "Submit your application",
    description:
      "Apply through the university’s designated channel and send the required documents before the deadline.",
  },
  {
    title: "Review your offer",
    description:
      "Read the offer conditions and acceptance deadline before arranging enrolment and travel.",
  },
];

export default function StudyAbroadAdmission({
  university,
}: {
  university: string;
}) {
  return (
    <AdmissionSection
      id="admission"
      context={university}
      title="Your admission process"
      steps={steps}
      animated
    />
  );
}
