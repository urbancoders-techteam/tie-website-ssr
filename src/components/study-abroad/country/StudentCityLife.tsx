import {
  FiBookOpen,
  FiHome,
  FiUsers,
  FiMessageCircle,
  FiArrowUpRight,
  FiMapPin,
} from "react-icons/fi";
import ModalTrigger from "@/components/ModalTrigger";
import CityGallery, { type City } from "./CityGallery";
import styles from "./StudentCityLife.module.css";

const topics = [
  [
    FiBookOpen,
    "Academic life",
    "Compare teaching styles, campus facilities and the academic support available on your course.",
  ],
  [
    FiHome,
    "Daily life & independence",
    "Check rents near campus and map your commute before setting a monthly budget.",
  ],
  [
    FiUsers,
    "Community & culture",
    "Explore student societies, local festivals and campus events where you can meet people.",
  ],
  [
    FiMessageCircle,
    "Student support",
    "Find your international student office, wellbeing services and career advisers.",
  ],
] as const;

export default function StudentCityLife({
  id,
  country,
  cities,
  intro,
  items,
}: {
  id: string;
  country: string;
  cities: City[];
  intro?: string;
  items?: readonly { title: string; description: string }[];
}) {
  const list = items?.length
    ? items.map(
        ({ title, description }) =>
          [/support/i.test(title) ? FiMessageCircle : FiMapPin, title, description] as const,
      )
    : topics;
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="relative scroll-mt-36 bg-[#f3f8f7] py-8 text-[#102941] md:py-10"
    >
      <span id="study-guide-cities" className="absolute top-0 scroll-mt-36" />
      <span
        id="study-guide-student-life"
        className="absolute top-0 scroll-mt-36"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="flex items-center gap-3 type-eyebrow text-primary-button">
              <span aria-hidden className="h-px w-8 bg-current" />
              On campus & beyond
            </p>
            <h2 id={`${id}-heading`} className="mt-2 type-section-title">
              Student City Life{" "}
              <span className="text-primary-button">in&nbsp;{country}</span>
            </h2>
            {intro && (
              <p className="type-section-copy mt-3 max-w-3xl text-[#455e70]">
                {intro}
              </p>
            )}
          </div>
          <ModalTrigger
            variant="custom"
            aria-label="Register now"
            className="group inline-flex items-center gap-2 rounded-full bg-primary-button px-6 py-3 font-bold text-white transition-colors hover:bg-primary-button-hover"
          >
            Register Now{" "}
            <FiArrowUpRight
              aria-hidden
              className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
            />
          </ModalTrigger>
        </header>
        <div className={styles.spread}>
          <CityGallery key={country} cities={cities} country={country} />
          <ul className={styles.topics}>
            {list.map(([Icon, title, description]) => (
              <li key={title}>
                <span className={styles.icon}>
                  <Icon aria-hidden size={21} />
                </span>
                <div>
                  <h3 className="text-xl font-bold leading-tight">{title}</h3>
                  <p className="mt-1.5 leading-relaxed text-[#455e70]">
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
