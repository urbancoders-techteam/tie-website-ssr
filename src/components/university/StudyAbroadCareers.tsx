"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  FiActivity,
  FiBarChart2,
  FiBriefcase,
  FiCode,
  FiCpu,
  FiGlobe,
  FiTool,
  FiSearch,
  FiTrendingUp,
} from "react-icons/fi";
import type { IconType } from "react-icons";
import { GuideTable } from "@/components/study-abroad/country/guide/GuideTable";
import type { StudyUniversityContent } from "@/constants/study-abroad/universityProfiles";

type CareerData = NonNullable<StudyUniversityContent["careers"]>;

const fieldIcons: [RegExp, IconType][] = [
  [/artificial|machine learning|automation|\bai\b/i, FiCpu],
  [/health|clinic|medic|nurs/i, FiActivity],
  [/data|analytic/i, FiBarChart2],
  [/tech|software|comput/i, FiCode],
  [/trade|export|international/i, FiGlobe],
  [/financ|econom|business/i, FiBriefcase],
  [/engineer/i, FiTool],
  [/research/i, FiSearch],
];
const fieldIcon = (name: string) =>
  fieldIcons.find(([rule]) => rule.test(name))?.[1] ?? FiBriefcase;

const fields = [
  {
    name: "Business & Finance",
    roles: ["Financial analyst", "Operations analyst"],
    icon: FiBriefcase,
  },
  {
    name: "Technology",
    roles: ["Software developer", "Systems analyst"],
    icon: FiCode,
  },
  {
    name: "Engineering",
    roles: ["Design engineer", "Project engineer"],
    icon: FiTool,
  },
  {
    name: "Research",
    roles: ["Research assistant", "Laboratory technician"],
    icon: FiSearch,
  },
];

export default function StudyAbroadCareers({
  university,
  data,
}: {
  university: string;
  /** Real outcomes, salaries and budget; generic career paths show when absent. */
  data?: CareerData;
}) {
  const boardRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"idle" | "wait" | "play">("idle");

  useEffect(() => {
    const node = boardRef.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPhase("play");
          observer.disconnect();
          return;
        }
        setPhase((current) => (current === "play" ? current : "wait"));
      },
      { threshold: 0.3 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="roi"
      aria-labelledby="careers-heading"
      className="scroll-mt-36 bg-[#f2f7f5] py-9 text-[#102941] md:py-14"
    >
      <div
        ref={boardRef}
        data-phase={phase}
        className="career-board mx-auto max-w-7xl px-4 sm:px-6"
      >
        <div className="grid gap-7 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-12">
          <header className="career-panel relative isolate flex min-h-56 items-end overflow-hidden rounded-2xl bg-[#102e3c] p-6 sm:p-8">
            <Image
              src="/images/blog-hero-preview.jpg"
              alt=""
              fill
              sizes="(min-width: 1280px) 460px, (min-width: 1024px) 39vw, 100vw"
              className="career-photo -z-20 object-cover object-center"
            />
            <div
              aria-hidden
              className="absolute inset-0 -z-10 bg-gradient-to-t from-[#071e2e] via-[#0b293b]/75 to-transparent"
            />
            <div>
              {data?.stats?.length ? (
                <dl
                  className={`mb-5 grid gap-2.5 ${data.stats.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}
                >
                  {data.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl bg-white/10 px-3.5 py-3 ring-1 ring-white/20 backdrop-blur-sm transition duration-300 motion-safe:hover:-translate-y-0.5 motion-safe:hover:bg-white/15"
                    >
                      <dd className="text-3xl font-bold leading-none tracking-tight text-[#8ce3d9]">
                        {stat.value}
                      </dd>
                      <dt className="mt-1.5 text-xs leading-snug text-[#d9eeeb] sm:text-sm">
                        {stat.label}
                      </dt>
                    </div>
                  ))}
                </dl>
              ) : null}
              <p className="mb-3 text-sm font-semibold text-primary-button">
                {university}
              </p>
              <h2
                id="careers-heading"
                className="text-4xl font-bold leading-[1.05] tracking-tight text-white lg:text-5xl"
              >
                {data?.title ? (
                  /\(.+\)$/.test(data.title) ? (
                    <>
                      {data.title.replace(/\s*\(.+\)$/, "")}{" "}
                      <span className="block text-primary-button">
                        {data.title.match(/\(.+\)$/)?.[0]}
                      </span>
                    </>
                  ) : (
                    data.title
                  )
                ) : (
                  <>
                    Career outcomes{" "}
                    <span className="block text-primary-button">&amp; ROI</span>
                  </>
                )}
              </h2>
            </div>
          </header>
          <div className="min-w-0 self-center">
            <h3 className="career-kicker mb-3 text-2xl font-bold tracking-tight">
              {data
                ? (data.outcomesTitle ?? "Graduate outcomes & typical salaries")
                : "Example career paths"}
            </h3>
            {data?.outcomesIntro && (
              <p className="mb-4 text-base leading-relaxed text-[#455e70]">
                {data.outcomesIntro}
              </p>
            )}
            <dl className="divide-y divide-[#c9dcd6] border-y border-[#c9dcd6]">
              {data?.roles.length
                ? data.roles.map(({ field, role, salary }, index) => {
                    const Icon = fieldIcon(field);
                    return (
                      <div
                        key={field}
                        className="career-row grid gap-2 rounded-xl py-3.5 sm:grid-cols-[minmax(0,.85fr)_minmax(0,1fr)] sm:items-center"
                        style={{ ["--i" as string]: index }}
                      >
                        <dt className="career-name flex items-center gap-3 font-bold">
                          <span className="career-icon grid size-9 shrink-0 place-items-center rounded-lg border border-[#c3dcd4] bg-white text-icon-accent">
                            <Icon aria-hidden />
                          </span>
                          {field}
                        </dt>
                        <dd className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 pl-12 text-base sm:pl-0">
                          <span className="text-[#355563]">{role}</span>
                          <span className="rounded-full bg-white px-3 py-1 text-sm font-bold whitespace-nowrap text-[#07585c] ring-1 ring-[#c3dcd4]">
                            {salary}
                            <span className="sr-only"> gross per year</span>
                          </span>
                        </dd>
                      </div>
                    );
                  })
                : fields.map(({ name, roles, icon: Icon }, index) => (
                    <div
                      key={name}
                      className="career-row grid gap-2 rounded-xl py-3.5 sm:grid-cols-[minmax(0,.85fr)_minmax(0,1fr)] sm:items-center"
                      style={{ ["--i" as string]: index }}
                    >
                      <dt className="career-name flex items-center gap-3 font-bold">
                        <span className="career-icon grid size-9 shrink-0 place-items-center rounded-lg border border-[#c3dcd4] bg-white text-icon-accent">
                          <Icon aria-hidden />
                        </span>
                        {name}
                      </dt>
                      <dd className="pl-12 sm:pl-0">
                        <ul className="relative space-y-1 border-l border-[#80b6ac] pl-4 text-base leading-6 text-[#355563]">
                          {roles.map((role) => (
                            <li
                              key={role}
                              className="relative before:absolute before:-left-4 before:top-2.5 before:h-px before:w-2.5 before:bg-[#80b6ac]"
                            >
                              {role}
                            </li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                  ))}
            </dl>
            {data?.rolesNote && (
              <p className="mt-3 text-sm leading-relaxed text-[#48635f]">
                {data.rolesNote}
              </p>
            )}
          </div>
        </div>
        <aside className="career-note mt-6 flex items-start gap-4 rounded-xl bg-[#deeee8] p-5 sm:items-center sm:px-7">
          <FiTrendingUp
            aria-hidden
            className="mt-1 size-6 shrink-0 text-icon-accent sm:mt-0"
          />
          <div className="grid gap-x-6 gap-y-1 sm:grid-cols-[auto_1fr]">
            <h3 className="text-lg font-bold sm:row-span-2">
              Weigh the return
            </h3>
            <p className="text-base leading-relaxed text-[#294c52]">
              {data?.intro ??
                "Compare tuition and living costs with typical starting pay for your chosen role in the city where you plan to work."}
            </p>
            {!data && (
              <p className="text-base leading-relaxed text-[#48635f]">
                University-specific salary and ROI figures are unavailable for
                this profile.
              </p>
            )}
          </div>
        </aside>
        {data?.budget && (
          <div className="mt-8">
            {data.budget.title && (
              <h3 className="text-2xl font-bold tracking-tight">
                {data.budget.title}
              </h3>
            )}
            {data.budgetIntro && (
              <p className="mb-4 mt-2 max-w-4xl text-base leading-relaxed text-[#455e70]">
                {data.budgetIntro}
              </p>
            )}
            <GuideTable table={{ ...data.budget, title: undefined }} />
            {data.budgetSummary && (
              <p className="mt-4 rounded-xl bg-[#deeee8] px-5 py-4 text-base leading-relaxed font-semibold text-[#294c52]">
                {data.budgetSummary}
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
