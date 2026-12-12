"use client";

import { useState } from "react";
import {
  FiActivity,
  FiBookOpen,
  FiBriefcase,
  FiCode,
  FiCompass,
  FiUsers,
} from "react-icons/fi";
import CourseSection from "@/components/study-abroad/CourseSection";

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
}: {
  universityName: string;
}) {
  const [level, setLevel] = useState<"Bachelor’s" | "Master’s">("Bachelor’s");

  return (
    <CourseSection
      id="courses"
      context={universityName}
      title="Courses & fees"
      intro="Explore example subjects by degree level. Check programme availability with the university."
      tuitionNote="Choose a subject to enquire about current fees and course length."
      listLabel={`${level} subject areas`}
      subjects={subjects.map(({ name, icon, bachelor, master }) => ({
        name,
        icon,
        description: level === "Bachelor’s" ? bachelor : master,
        enquiryLabel: `Enquire about ${level} programmes in ${name}`,
      }))}
      controls={
        <div
          role="group"
          aria-label="Degree level"
          className="mt-6 grid w-fit max-w-full grid-cols-2 rounded-full border border-white/25 bg-black/15 p-1"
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
              className={`relative row-start-1 cursor-pointer rounded-full px-4 py-2 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${index === 0 ? "col-start-1" : "col-start-2"} ${level === option ? "text-white hover:bg-primary-button-hover" : "text-white hover:bg-white/10"}`}
            >
              {option}
            </button>
          ))}
        </div>
      }
    />
  );
}
