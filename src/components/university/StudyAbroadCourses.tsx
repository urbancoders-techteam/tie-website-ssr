"use client";

import { useState } from "react";
import {
  FiActivity,
  FiArrowUpRight,
  FiBookOpen,
  FiBriefcase,
  FiCode,
  FiCompass,
  FiGlobe,
  FiHeart,
  FiUsers,
} from "react-icons/fi";
import type { IconType } from "react-icons";
import CourseSection from "@/components/study-abroad/CourseSection";
import ModalTrigger from "@/components/ModalTrigger";
import UniversityLinks from "./UniversityLinks";
import { GuideTable } from "@/components/study-abroad/country/guide/GuideTable";
import type { StudyUniversityContent } from "@/constants/study-abroad/universityProfiles";

type CourseData = NonNullable<StudyUniversityContent["courses"]>;

const iconRules: [RegExp, IconType][] = [
  [/medic|surgery|biotech|bioinf|health/i, FiActivity],
  [/nurs/i, FiHeart],
  [/data|comput|software|digital|engineer/i, FiCode],
  [/language|linguist|literat/i, FiGlobe],
  [/econom|business|management|trade|market|financ/i, FiBriefcase],
  [/art|histor|humanit/i, FiBookOpen],
];
const courseIcon = (name: string) =>
  iconRules.find(([rule]) => rule.test(name))?.[1] ?? FiCompass;

const subjects = [
  {
    name: "Business & Management",
    icon: FiBriefcase,
    bachelor: "Accounting, marketing and finance",
    master: "Strategy, analytics and leadership",
  },
  {
    name: "Engineering & Technology",
    icon: FiCompass,
    bachelor: "Civil, mechanical and electrical engineering",
    master: "Robotics, energy and systems engineering",
  },
  {
    name: "Computer Science & IT",
    icon: FiCode,
    bachelor: "Programming, networks and computing",
    master: "Machine learning, security and data science",
  },
  {
    name: "Health & Life Sciences",
    icon: FiActivity,
    bachelor: "Biology, nutrition and human physiology",
    master: "Biotechnology, epidemiology and public health",
  },
  {
    name: "Arts & Humanities",
    icon: FiBookOpen,
    bachelor: "History, literature and visual arts",
    master: "Art history, criticism and cultural studies",
  },
  {
    name: "Social Sciences",
    icon: FiUsers,
    bachelor: "Psychology, economics and sociology",
    master: "Public policy, development and social research",
  },
];

export default function StudyAbroadCourses({
  universityName,
  data,
}: {
  universityName: string;
  /** Real programme list; the generic subject areas show when absent. */
  data?: CourseData;
}) {
  const [level, setLevel] = useState<"Bachelor’s" | "Master’s">("Bachelor’s");
  const programmes = data
    ? (level === "Bachelor’s" ? data.bachelor : data.master).map((course) => ({
        name: course.name,
        icon: courseIcon(course.name),
        description: `${course.duration} · ${course.detail}`,
        enquiryLabel: `Enquire about ${course.name} at ${universityName}`,
      }))
    : null;

  const levelNote =
    level === "Bachelor’s" ? data?.bachelorNote : data?.masterNote;
  const levelTitle = data
    ? ((level === "Bachelor’s" ? data.bachelorTitle : data.masterTitle) ??
      `${level} programmes`)
    : null;

  return (
    <>
      <CourseSection
        id="courses"
        context={universityName}
        title={data?.title ?? "Courses"}
        intro={
          data?.intro ??
          "Explore example subjects by degree level. Check programme availability with the university."
        }
        listLabel={levelTitle ?? `${level} subject areas`}
        animated
        comfortable
        fitContent={Boolean(data)}
        subjects={
          programmes ??
          subjects.map(({ name, icon, bachelor, master }) => ({
            name,
            icon,
            description: level === "Bachelor’s" ? bachelor : master,
            enquiryLabel: `Enquire about ${level} programmes in ${name}`,
          }))
        }
        controls={
          <>
            {levelTitle && (
              <p
                aria-live="polite"
                className="mb-3 text-base font-bold text-[#8ce3d9]"
              >
                {levelTitle}
              </p>
            )}
            {levelNote && (
              <p className="mb-4 rounded-2xl bg-white/10 px-4 py-3 text-sm leading-relaxed text-[#deeeef] ring-1 ring-white/15">
                {levelNote}
              </p>
            )}
            <div
              role="group"
              aria-label="Degree level"
              className="grid w-full grid-cols-2 rounded-full border border-white/25 bg-black/15 p-1.5"
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none col-start-1 row-start-1 rounded-full bg-primary-button motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out ${level === "Master’s" ? "translate-x-full" : "translate-x-0"}`}
              />
              {(["Bachelor’s", "Master’s"] as const).map((option, index) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={level === option}
                  onClick={() => setLevel(option)}
                  className={`relative row-start-1 cursor-pointer rounded-full px-5 py-2.5 text-base font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${index === 0 ? "col-start-1" : "col-start-2"} ${level === option ? "text-white hover:bg-primary-button-hover" : "text-white hover:bg-white/10"}`}
                >
                  {option}
                </button>
              ))}
            </div>
          </>
        }
      />
      {data?.links?.length ? (
        <div className={`bg-white ${data.fees ? "pb-4" : "pb-8 md:pb-12"}`}>
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <UniversityLinks title="Course references" links={data.links} />
          </div>
        </div>
      ) : null}
      {data?.fees && (
        <div className="bg-white pb-8 md:pb-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h3 className="text-2xl font-bold tracking-tight text-[#102941]">
              {data.fees.title}
            </h3>
            {data.fees.intro && (
              <p className="mb-4 mt-2 max-w-4xl text-base leading-relaxed text-[#455e70]">
                {data.fees.intro}
              </p>
            )}
            <GuideTable table={data.fees.table} />
            {data.fees.links?.length ? (
              <UniversityLinks links={data.fees.links} />
            ) : null}
            {data.fees.cta && (
              <ModalTrigger
                variant="custom"
                aria-label={data.fees.cta}
                className="group mt-6 inline-flex min-h-12 items-center gap-3 rounded-full bg-primary-button py-2 pr-2 pl-6 text-base font-bold text-white shadow-[0_12px_26px_-14px_#00999e] transition duration-300 hover:bg-primary-button-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-button motion-safe:hover:-translate-y-0.5"
              >
                {data.fees.cta}
                <span
                  aria-hidden
                  className="grid size-9 place-items-center rounded-full bg-white text-primary-button transition-transform duration-300 group-hover:rotate-45"
                >
                  <FiArrowUpRight />
                </span>
              </ModalTrigger>
            )}
          </div>
        </div>
      )}
    </>
  );
}
