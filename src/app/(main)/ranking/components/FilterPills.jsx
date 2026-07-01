"use client";

import React from "react";

export default function FilterPills({ options, activeOption, onSelect }) {
  return (
    <div className="mt-6 flex gap-2 overflow-x-auto scrollbar-hide px-4 py-2">
      {options.map((opt) => {
        const isSelected = activeOption === opt;
        return isSelected ? (
          <div
            key={opt}
            className="rounded-[20px] bg-black px-4 py-2 text-[12px] font-extrabold text-white shadow-sm shrink-0 select-none"
          >
            {opt}
          </div>
        ) : (
          <button
            key={opt}
            onClick={() => onSelect(opt)}
            className="rounded-[20px] border border-gray-200 bg-white px-4 py-2 text-[12px] font-extrabold text-[#04112A] hover:bg-gray-50 active:scale-95 shrink-0 transition-all cursor-pointer"
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}
