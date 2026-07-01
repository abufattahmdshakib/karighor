"use client";

import React from "react";

export default function RatingsFilter({ options, activeFilter, onSelectFilter }) {
  // Format options with stars symbols for display
  const getDisplayLabel = (opt) => {
    if (opt === "All") return "All";
    const starsCount = parseInt(opt[0], 10);
    const countPart = opt.split("(")[1] ? `(${opt.split("(")[1]}` : "";
    const starsStr = "★".repeat(starsCount);
    return `${starsStr} ${countPart}`;
  };

  return (
    <div className="flex gap-2 overflow-x-auto scrollbar-hide py-1">
      {options.map((opt) => {
        const isSelected = activeFilter === opt;
        return isSelected ? (
          <div
            key={opt}
            className="rounded-[20px] bg-black px-4 py-2 text-[12px] font-extrabold text-white shadow-sm shrink-0 select-none cursor-default"
          >
            {getDisplayLabel(opt)}
          </div>
        ) : (
          <button
            key={opt}
            onClick={() => onSelectFilter(opt)}
            type="button"
            className="rounded-[20px] border border-gray-200 bg-white px-4 py-2 text-[12px] font-extrabold text-[#04112A] hover:bg-gray-50 active:scale-95 shrink-0 transition-all cursor-pointer"
          >
            {getDisplayLabel(opt)}
          </button>
        );
      })}
    </div>
  );
}
