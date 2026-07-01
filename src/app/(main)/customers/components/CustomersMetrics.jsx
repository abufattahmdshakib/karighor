"use client";

import React from "react";

export default function CustomersMetrics() {
  return (
    <div className="grid grid-cols-3 gap-3 px-6 mt-4 shrink-0 bg-white">
      <div className="rounded-lg border border-gray-100 bg-[#FAFAFA] p-4 flex flex-col items-center text-center">
        <span className="text-xl font-extrabold text-[#04112A]">47</span>
        <span className="text-[9px] font-bold text-gray-400 mt-1 uppercase tracking-wider">
          Total Loyal
        </span>
      </div>

      <div className="rounded-lg border border-gray-100 bg-[#FAFAFA] p-4 flex flex-col items-center text-center">
        <span className="text-xl font-extrabold text-[#04112A]">12</span>
        <span className="text-[9px] font-bold text-gray-400 mt-1 uppercase tracking-wider">
          Repeat Month
        </span>
      </div>

      <div className="rounded-lg border border-gray-100 bg-[#FAFAFA] p-4 flex flex-col items-center text-center">
        <span className="text-xl font-extrabold text-[#04112A]">4.7 ★</span>
        <span className="text-[9px] font-bold text-gray-400 mt-1 uppercase tracking-wider">
          Avg Rating
        </span>
      </div>
    </div>
  );
}
