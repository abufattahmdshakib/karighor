"use client";

import React from "react";

export default function RatingsSummary({ stats, onBarClick, activeStars }) {
  const maxCount = Math.max(...stats.distribution.map((d) => d.count)) || 1;

  return (
    <div className="flex gap-6 items-center border-b border-gray-100 pb-6">
      {/* Left Average metrics */}
      <div className="flex flex-col items-start w-[120px] shrink-0">
        <span className="text-[52px] font-black text-black leading-none">
          {stats.average}
        </span>
        <div className="flex items-center gap-0.5 text-black mt-2 text-base">
          <span>★</span>
          <span>★</span>
          <span>★</span>
          <span>★</span>
          <span className="text-gray-300">★</span>
        </div>
        <span className="text-[11px] font-bold text-gray-400 mt-1">
          {stats.totalReviews} reviews
        </span>
      </div>

      {/* Right distribution bars */}
      <div className="flex-1 flex flex-col gap-1.5">
        {stats.distribution.map((row) => {
          const fillWidth = (row.count / maxCount) * 100;
          const isDimmed = activeStars !== null && activeStars !== row.stars;
          const isHighlighted = activeStars === row.stars;

          return (
            <div
              key={row.stars}
              onClick={() => onBarClick && onBarClick(row.stars)}
              className="flex items-center gap-3 text-[11px] font-bold cursor-pointer select-none transition-all duration-200 hover:translate-x-0.5"
            >
              <span className={`w-2 transition-colors ${
                isHighlighted ? "text-black font-extrabold" : isDimmed ? "text-gray-300 opacity-60" : "text-gray-400"
              }`}>
                {row.stars}
              </span>
              
              {/* Bar track wrapper */}
              <div className="flex-1 h-2 rounded-full bg-gray-100 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    isHighlighted ? "bg-black scale-y-110 shadow-sm" : isDimmed ? "bg-gray-300 opacity-40" : "bg-black"
                  }`}
                  style={{ width: `${fillWidth}%` }}
                />
              </div>

              <span className={`w-3 text-right transition-colors ${
                isHighlighted ? "text-black font-extrabold" : isDimmed ? "text-gray-300 opacity-60" : "text-gray-400"
              }`}>
                {row.count}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
