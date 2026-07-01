"use client";

import React from "react";

export default function TodaySummary({ metrics }) {
  return (
    <div className="flex flex-col">
      <h2 className="text-sm font-bold text-black uppercase tracking-wider pl-1 mb-3.5">
        Today's Summary
      </h2>

      {/* Horizontally scrollable flex container */}
      <div className="scrollbar-hide -mx-6 flex gap-3 overflow-x-auto px-6 py-1">
        {metrics.map((item) => (
          <div
            key={item.id}
            className="flex min-w-[136px] flex-1 flex-col rounded-3xl border border-gray-100 bg-[#F9FAFB] p-4.5 shadow-[0_2px_8px_rgba(0,0,0,0.01)]"
          >
            {/* Value */}
            <span className="text-[26px] font-black text-black leading-tight tracking-tight">
              {item.value}
            </span>
            
            {/* Label */}
            <span className="mt-2 text-xs font-bold text-black leading-snug">
              {item.label}
            </span>

            {/* Sublabel */}
            <span className="mt-0.5 text-[10px] font-medium text-gray-400 leading-tight">
              {item.sublabel}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
