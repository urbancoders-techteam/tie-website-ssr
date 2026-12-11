type IntakeProps = {
  data?: { title: string; listitem: string[] }[];
};

export default function Intake({ data = [] }: IntakeProps) {
  const names = data.find(group => group.title.trim().toLowerCase() === "intake")?.listitem ?? [];
  const fields = data.filter(group => group.title.trim().toLowerCase() !== "intake");

  if (!names.length) return <p>Confirm available intakes with your university.</p>;

  return (
    <ul aria-label="Academic intake schedule" className="divide-y divide-[#ccdfd9] overflow-hidden rounded-2xl border border-[#ccdfd9] bg-white">
      {names.map((name, index) => (
        <li key={name} className="grid sm:grid-cols-[minmax(0,1fr)_minmax(0,1.65fr)]">
          <h3 className="flex items-center bg-[#103541] px-5 py-4 text-lg font-bold leading-snug text-white sm:px-7 sm:py-6">
            {name}
          </h3>
          <dl className="grid gap-4 px-5 py-4 sm:grid-cols-2 sm:px-7 sm:py-6">
            {fields.map(field => (
              <div key={field.title} className="min-w-0">
                <dt className="text-sm font-semibold text-[#35645f]">
                  {field.title.toLowerCase() === "duration" ? "Study period" : field.title}
                </dt>
                <dd className="mt-1 font-semibold leading-snug text-[#102941] [overflow-wrap:anywhere]">
                  {field.listitem[index]?.trim() || "Confirm with your university"}
                </dd>
              </div>
            ))}
          </dl>
        </li>
      ))}
    </ul>
  );
}
