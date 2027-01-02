import { FiBookOpen, FiCalendar } from "react-icons/fi";
import styles from "./Intake.module.css";
import IntakeCard, { type Season } from "./IntakeCard";

type IntakeProps = {
  data?: { title: string; listitem: string[] }[];
};

export default function Intake({ data = [] }: IntakeProps) {
  const names = data.find(group => group.title.trim().toLowerCase() === "intake")?.listitem ?? [];
  const fields = data.filter(group => group.title.trim().toLowerCase() !== "intake");

  if (!names.length) return <p>Confirm available intakes with your university.</p>;

  return (
    <ul aria-label="Academic intake schedule" className={styles.grid}>
      {names.map((name, index) => {
        const season = name.match(/\b(fall|spring|summer|winter)\b/i)?.[0];
        const splitSeason = season && name.includes("/");
        const title = splitSeason ? name.split("/")[0] : name;
        const label = title.trim().replace(/\s+intake$/i, "");
        return (
          <IntakeCard
            key={name}
            label={label}
            badge={splitSeason ? season : undefined}
            season={season?.toLowerCase() as Season | undefined}
            rows={fields.map(field => {
              const study = field.title.trim().toLowerCase() === "duration";
              return {
                label: study ? "Study period" : field.title,
                value: field.listitem[index]?.trim() || "Confirm with your university",
                icon: study ? FiBookOpen : FiCalendar,
              };
            })}
          />
        );
      })}
    </ul>
  );
}
