"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  FiBriefcase,
  FiCode,
  FiTool,
  FiSearch,
  FiTrendingUp,
} from "react-icons/fi";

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
}: {
  university: string;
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
              <p className="mb-3 text-sm font-semibold text-primary-button">
                {university}
              </p>
              <h2
                id="careers-heading"
                className="text-4xl font-bold leading-[1.05] tracking-tight text-white lg:text-5xl"
              >
                Career outcomes{" "}
                <span className="block text-primary-button">&amp; ROI</span>
              </h2>
            </div>
          </header>
          <div className="min-w-0 self-center">
            <h3 className="career-kicker mb-3 text-2xl font-bold tracking-tight">
              Example career paths
            </h3>
            <dl className="divide-y divide-[#c9dcd6] border-y border-[#c9dcd6]">
              {fields.map(({ name, roles, icon: Icon }, index) => (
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
          </div>
        </div>
        <aside className="career-note mt-6 flex items-start gap-4 rounded-xl bg-[#deeee8] p-5 sm:items-center sm:px-7">
          <FiTrendingUp
            aria-hidden
            className="mt-1 size-6 shrink-0 text-icon-accent sm:mt-0"
          />
          <div className="grid gap-x-6 gap-y-1 sm:grid-cols-[auto_1fr]">
            <h3 className="text-lg font-bold sm:row-span-2">Weigh the return</h3>
            <p className="text-base leading-relaxed text-[#294c52]">
              Compare tuition and living costs with typical starting pay for
              your chosen role in the city where you plan to work.
            </p>
            <p className="text-base leading-relaxed text-[#48635f]">
              University-specific salary and ROI figures are unavailable for
              this profile.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
