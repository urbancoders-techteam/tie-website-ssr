"use client";

import { useState, type ReactNode } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import styles from "./GuidePathways.module.css";

function Landmark({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 240 126" className={styles.scene} aria-hidden="true">
      <circle cx="158" cy="53" r="33" fill="#ffc861" className={styles.sun} />
      <g fill="white" className={styles.cloud}>
        <path d="M26 43q2-9 13-8a14 14 0 0 1 26 0q12-2 15 8Z" />
        <path d="M165 31q3-7 10-6a11 11 0 0 1 21 0q9-1 12 6Z" />
      </g>
      <path fill="currentColor" opacity=".15" d="M8 113Q34 68 74 86T154 77Q201 52 232 113Z"/>
      <path fill="currentColor" opacity=".27" d="M12 113Q70 60 130 94T225 99L235 113Z" />
      <g className={styles.building}>
        {index === 0 && (
          <>
            <path fill="#268883" d="M58 70h124v42H58Z" />
            <path fill="#183d54" d="M52 70l9-11h118l9 11Z" />
            {[66, 78, 155, 167].map(x => <path key={x} fill="#fff4cc" d={`M${x} 76h7v11h-7Zm0 16h7v11h-7Z`} />)}
            <path stroke="#193f54" strokeWidth="2" d="M120 15v33" />
            <path fill="#ff8456" d="M121 15h22l-5 6 5 6h-22Z"/>
            <path fill="#17384f" d="M76 65l44-27 44 27Z M89 67h62v43H89Z" />
            <circle cx="120" cy="55" r="5" fill="#ffda86"/>
            <path stroke="#fff9e6" strokeWidth="6" d="M81 67h78M95 68v40m16-40v40m18-40v40m16-40v40m-61 0h72" />
          </>
        )}
        {index === 1 && (
          <>
            <path fill="#335d88" d="M71 112V51l46-13v74Z" />
            <path fill="#173e61" d="M107 112V23h53v89Z" />
            <path fill="#5896c7" d="M145 23h15v89h-15Z" />
            {[35,48,61,74,87].map(y => <path key={y} stroke="#abe7e3" strokeWidth="6" strokeDasharray="10 5" d={`M114 ${y}h26`} />)}
            <path stroke="#ffdb8f" strokeWidth="20" strokeDasharray="6 7" d="M90 58v48" />
            <path fill="#fdf2d9" d="M135 77h42v35h-42Z" />
            <path fill="#376389" d="M142 84h28v11h-28Zm7 16h14v12h-14Z"/>
          </>
        )}
        {index === 2 && (
          <>
            <path stroke="#243954" strokeWidth="2" d="M121 8v25" />
            <path fill="#4c548a" d="M100 111V44h8V32h7V21h12v11h7v12h8v67Z" />
            <path stroke="#ffdfab" strokeWidth="4" d="M111 51v46m10-58v58m10-46v46" />
            <path fill="#897ab3" d="M58 112V65h27V51h12v61Zm87 0V47l30 10v55Z" />
            <path stroke="#fff2d8" strokeWidth="20" strokeDasharray="5 6" d="M73 73v36m86-45v39" />
            <path fill="#243954" d="M85 112V83h25v29Zm63 0V75h34v37Z" />
            <path stroke="#abcef4" strokeWidth="13" strokeDasharray="5 5" d="M97 89v20m66-26v24" />
          </>
        )}
        {index === 3 && (
          <>
            <path fill="#ffeec9" d="M65 112V69l38-31 35 31v43Z" />
            <path fill="#efa865" d="M136 71h44v41h-44Z" />
            <path fill="#bb553b" d="M143 55V30h12v25Z" />
            <path fill="#d6613d" d="M55 73l48-42h51l36 42h-59l-28-27-31 27Z" />
            <path fill="#20475a" d="M99 31h8l43 42h-13l-34-30-34 30H56Z" />
            <path fill="#235766" d="M94 112V84a9 9 0 0 1 18 0v28Zm51-30h22v17h-22Z" />
            <circle fill="#398b94" cx="103" cy="61" r="6" />
            <path stroke="#fff4db" strokeWidth="2" d="M156 82v17m-11-9h22" />
          </>
        )}
      </g>
      {[44, 193].map(x => (
        <g key={x}>
          <ellipse cx={x} cy="87" rx="12" ry="20" fill="#36ac94"/>
          <path stroke="#13585b" strokeWidth="2" d={`M${x} 113V84m0 14 6-6`} />
        </g>
      ))}
      <path stroke="currentColor" strokeWidth="3" strokeLinecap="round" d="M10 113h220" />
    </svg>
  );
}

export default function GuidePathways({
  id,
  country,
  title,
  intro,
  stages: customStages,
}: {
  id: string;
  country: string;
  title?: ReactNode;
  intro?: ReactNode;
  stages?: readonly (readonly [string, string, string])[];
}) {
  const [active, setActive] = useState(0);
  const stages = customStages?.length ? customStages : [
    ["Study", "Choosing a programme", `Explore recognised programmes in ${country} and check the conditions attached to your student status.`],
    ["Post-study", "Options after graduation", "Review the official options available after your course, including eligibility, application deadlines and work permissions."],
    ["Long-term", "Longer-term work and residence", "Explore longer-term work or residence options and check their requirements with the relevant immigration authority."],
    ["Settlement", "Permanent residence (PR)", "Permanent residence depends on the destination’s current rules and your circumstances. Studying abroad does not automatically grant residence."],
  ];

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-36 bg-white py-8 text-[#102941] md:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 id={`${id}-title`} className="type-section-title">
          {title ?? <>PR and long-term career pathways <span className="text-primary-button">in {country}</span></>}
        </h2>
        <p className="type-section-copy mt-3 text-[#455e70]">
          {intro ?? "Explore each stage and confirm the latest requirements for your circumstances with the relevant authorities."}
        </p>
        <div role="group" aria-label="Explore pathway stages" className={styles.stages}>
          {stages.map(([name], index) => (
            <button type="button" key={name} aria-pressed={active === index} aria-controls={`${id}-detail`}
              onClick={() => setActive(index)}>
              <Landmark index={index} />
              <span><b aria-hidden>0{index + 1}</b>{name}</span>
            </button>
          ))}
        </div>
        <div className={styles.detail} id={`${id}-detail`}>
          <div className={styles.copy} aria-live="polite" aria-atomic="true">
            {stages.map(([name, title, description], index) => (
              <div key={name} aria-hidden={active !== index}>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
          <div className={styles.controls}>
            <button type="button" aria-label="Previous stage" disabled={active === 0} onClick={() => setActive(active - 1)}>
              <FiArrowLeft aria-hidden />
            </button>
            <span>{active + 1} / {stages.length}</span>
            <button type="button" aria-label="Next stage" disabled={active === stages.length - 1} onClick={() => setActive(active + 1)}>
              <FiArrowRight aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
