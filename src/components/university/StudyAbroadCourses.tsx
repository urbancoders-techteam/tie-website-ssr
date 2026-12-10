"use client";

import { useState } from "react";
import {
  FiActivity,
  FiArrowUpRight,
  FiBookOpen,
  FiBriefcase,
  FiCode,
  FiCompass,
  FiCreditCard,
  FiUsers,
} from "react-icons/fi";
import ModalTrigger from "@/components/ModalTrigger";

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
    <section
      id="courses"
      aria-labelledby="courses-heading"
      className="scroll-mt-36 bg-white py-8 md:py-12"
    >
      <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.7fr)]">
        <div className="relative isolate flex flex-col overflow-hidden rounded-3xl bg-gradient-to-br from-[#102941] via-[#103847] to-[#07545a] p-6 text-white sm:p-8">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-28 -z-10 h-56 w-56 rounded-full border border-white/10 ring-8 ring-white/5"
          />
          <p className="text-sm font-semibold text-[#9ee4d8]">
            {universityName}
          </p>
          <h2
            id="courses-heading"
            className="mt-2 text-4xl font-bold tracking-tight"
          >
            Courses &amp; fees
          </h2>
          <p className="mt-4 leading-relaxed text-[#deeeef]">
            Explore example subjects by degree level. Check programme
            availability with the university.
          </p>
          <div
            role="group"
            aria-label="Degree level"
            className="mt-6 grid w-fit max-w-full grid-cols-2 rounded-full border border-white/25 bg-black/15 p-1"
          >
            <span
              aria-hidden="true"
              className={`pointer-events-none col-start-1 row-start-1 rounded-full bg-[#bceee3] motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out ${level === "Master’s" ? "translate-x-full" : "translate-x-0"}`}
            />
            {(["Bachelor’s", "Master’s"] as const).map((option, index) => (
              <button
                key={option}
                type="button"
                aria-pressed={level === option}
                onClick={() => setLevel(option)}
                className={`relative row-start-1 cursor-pointer rounded-full px-4 py-2 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${index === 0 ? "col-start-1" : "col-start-2"} ${level === option ? "text-[#123a41]" : "text-white hover:bg-white/10"}`}
              >
                {option}
              </button>
            ))}
          </div>
          <div className="mt-auto pt-8">
            <div className="border-t border-white/20 pt-4">
              <p className="flex items-center gap-2 font-bold">
                <FiCreditCard aria-hidden /> Tuition &amp; duration
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#deeeef]">
                Choose a subject to enquire about current fees and course
                length.
              </p>
            </div>
          </div>
        </div>
        <ul
          aria-label={`${level} subject areas`}
          className="grid gap-3 sm:grid-cols-2"
        >
          {subjects.map(({ name, icon: Icon, bachelor, master }) => (
            <li key={name}>
              <ModalTrigger
                variant="custom"
                aria-label={`Enquire about ${level} programmes in ${name}`}
                className="group flex h-full w-full flex-col items-start rounded-2xl border border-[#cfe2df] bg-[#f6faf9] p-5 text-left transition-colors hover:border-[#549d96] hover:bg-[#edf7f4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00777b]"
              >
                <span className="mb-4 flex w-full items-center justify-between">
                  <Icon aria-hidden className="text-2xl text-[#08757a]" />
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#08696d]">
                    Enquire <FiArrowUpRight aria-hidden />
                  </span>
                </span>
                <span className="text-lg font-bold leading-snug text-[#102941]">
                  {name}
                </span>
                <span className="mt-1 text-sm leading-relaxed text-[#516772]">
                  {level === "Bachelor’s" ? bachelor : master}
                </span>
              </ModalTrigger>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
