"use client";

import React from "react";

export default function MyProfileSkills({ skills }) {
  return (
    <div className="border-b border-gray-100 pb-6 mt-6">
      <h3 className="text-sm font-extrabold text-[#04112A] mb-3">
        Skills
      </h3>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="rounded-[20px] border border-gray-200 bg-white px-4 py-1.5 text-xs font-bold text-gray-500 hover:bg-gray-50 transition-all cursor-default select-none"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}
