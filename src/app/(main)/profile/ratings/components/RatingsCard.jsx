"use client";

import React from "react";

export default function RatingsCard({ review }) {
  const starsStr = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);

  return (
    <div className="rounded-[16px] border border-gray-100 bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.01)] flex flex-col">
      {/* Header Info */}
      <div className="flex justify-between items-start">
        <h4 className="text-sm font-extrabold text-[#04112A]">
          {review.clientName}
        </h4>
        <span className="text-[13px] font-bold text-black tracking-wide">
          {starsStr}
        </span>
      </div>

      <span className="text-[10px] font-semibold text-gray-400 mt-1">
        {review.service} · {review.date}
      </span>

      <p className="text-xs font-bold text-gray-500 mt-3 leading-relaxed">
        {review.text}
      </p>
    </div>
  );
}
