"use client";

import React from "react";

export default function ProfileCompletionBar({ percentage }) {
  return (
    <div className="border-b border-gray-100 pb-5">
      <div className="flex justify-between items-center text-xs font-bold text-gray-500">
        <span>Profile completion</span>
        <span className="text-black font-extrabold">{percentage}%</span>
      </div>
      <div className="mt-2.5 h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-black rounded-full"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <p className="text-[10px] font-semibold text-gray-400 mt-2">
        Add bio and work experience to complete your profile
      </p>
    </div>
  );
}
