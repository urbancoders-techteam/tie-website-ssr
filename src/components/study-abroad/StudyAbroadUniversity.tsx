"use client";

import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import React, { useState } from "react";
import SafeImage from "@/components/SafeImage";
import { webIconsUrl } from "@/utils/config";

interface FeeStructureOption {
  englishProficiencyTest: string;
  approximateAnnualFees: string;
  eligibilityCriteria: string;
  courses: string;
  file?: string | null;
}

interface Props {
  data?: FeeStructureOption[] | null;
}

const CARD_ICONS = {
  eligibility: `${webIconsUrl}university_2.png`,
  english: `${webIconsUrl}global_commuication.png`,
  fees: `${webIconsUrl}money-transfer.png`,
} as const;

const StudyAbroadFeeStructure: React.FC<Props> = ({ data }) => {
  const courseOptions = Array.isArray(data) ? data : [];
  const [selected, setSelected] = useState<FeeStructureOption | null>(null);

  return (
    <div className="px-4 py-12 text-center">
      <select
        className="w-[400px] max-w-full rounded-md border border-[#00999e] p-3 focus:outline-none focus:ring-2 focus:ring-[#00999e]"
        onChange={(e) => {
          const selectedOption =
            courseOptions.find((opt) => opt.courses === e.target.value) ?? null;
          setSelected(selectedOption);
        }}
        value={selected?.courses || ""}
      >
        <option value="">Select a course</option>
        {courseOptions.map((option, idx) => (
          <option key={`${option.courses}-${idx}`} value={option.courses}>
            {option.courses}
          </option>
        ))}
      </select>

      {selected && (
        <>
          <div className="relative my-6 flex h-10 items-center justify-center">
            <div
              className="absolute h-full w-px bg-repeat-y"
              style={{
                backgroundImage:
                  "linear-gradient(to bottom, #00999E 50%, transparent 50%)",
                backgroundSize: "1px 8px",
              }}
            />
            <ArrowDownwardIcon
              className="absolute bottom-[-18px] rounded-full bg-white p-1 text-icon-accent"
              style={{ fontSize: "28px" }}
            />
          </div>

          <div className="flex flex-wrap gap-4">
            <div className="mx-auto flex w-[380px] max-w-full flex-col items-center justify-center gap-10 rounded-xl border-2 border-[#00999e] bg-white p-6 shadow-xl transition-all duration-300">
              <div className="relative h-[100px] w-[100px] shrink-0">
                <SafeImage
                  src={CARD_ICONS.eligibility}
                  alt="Eligibility criteria"
                  fill
                  className="object-contain"
                  sizes="100px"
                />
              </div>
              <div>
                <h3 className="mb-2 text-xl font-semibold text-[#00999e]">
                  Eligibility Criteria
                </h3>
                <p className="mb-4 text-sm text-gray-600">
                  {selected.eligibilityCriteria}
                </p>
              </div>
            </div>

            <div className="mx-auto flex w-[380px] max-w-full flex-col items-center justify-center gap-10 rounded-xl border-2 border-[#00999e] bg-white p-6 shadow-xl transition-all duration-300">
              <div className="relative h-[100px] w-[100px] shrink-0">
                <SafeImage
                  src={CARD_ICONS.english}
                  alt="English proficiency test"
                  fill
                  className="object-contain"
                  sizes="100px"
                />
              </div>
              <div>
                <h3 className="mb-2 text-xl font-semibold text-[#00999e]">
                  English Proficiency Test
                </h3>
                <p className="mb-4 text-sm text-gray-600">
                  {selected.englishProficiencyTest}
                </p>
              </div>
            </div>

            <div className="mx-auto flex w-[380px] max-w-full flex-col items-center justify-center gap-10 rounded-xl border-2 border-[#00999e] bg-white p-6 shadow-xl transition-all duration-300">
              <div className="relative h-[100px] w-[100px] shrink-0">
                <SafeImage
                  src={CARD_ICONS.fees}
                  alt="Approximate annual fees"
                  fill
                  className="object-contain"
                  sizes="100px"
                />
              </div>
              <div>
                <h3 className="mb-2 text-xl font-semibold text-[#00999e]">
                  Approximate Annual Fees (INR)
                </h3>
                <p className="mb-4 text-sm text-gray-600">
                  {selected.approximateAnnualFees}
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default StudyAbroadFeeStructure;
