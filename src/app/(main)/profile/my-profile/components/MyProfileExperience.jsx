"use client";

import React from "react";

export default function MyProfileExperience({ experiences }) {
  return (
    <div className="border-b border-gray-100 pb-6 mt-6">
      <h3 className="text-sm font-extrabold text-[#04112A] mb-4">
        Work Experience
      </h3>
      <div className="flex flex-col gap-4">
        {experiences.map((exp, idx) => (
          <div key={`${exp.company}-${idx}`} className="flex gap-4 items-start">
            {/* Left Icon box */}
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F4F5F7]/30 border border-gray-100 text-[#04112A] shrink-0 font-extrabold text-sm">
              ✂️
            </div>

            {/* Right text detail */}
            <div className="flex flex-col">
              <h4 className="text-sm font-extrabold text-[#04112A] leading-tight">
                {exp.company}
              </h4>
              <span className="text-[10px] font-semibold text-gray-400 mt-1">
                {exp.period}
              </span>
              <span className="text-[10px] font-bold text-gray-500 mt-0.5">
                {exp.location}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
