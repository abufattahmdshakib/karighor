"use client";

import React from "react";

export default function RecentEarningItemCard({ item }) {
  const isPaid = item.status === "Paid";
  return (
    <div className="flex justify-between items-center py-3 first:pt-0 last:pb-0">
      {/* Left layout detail */}
      <div className="flex flex-col">
        <span className="text-xs font-bold text-[#04112A]">
          {item.service}
        </span>
        <span className="text-[10px] font-semibold text-gray-400 mt-0.5">
          {item.date}
        </span>
        <span className="text-[9px] font-bold text-gray-400">
          {item.salon}
        </span>
      </div>

      {/* Right layout value & tag */}
      <div className="flex flex-col items-end">
        <span className="text-sm font-extrabold text-[#04112A]">
          ৳ {item.price}
        </span>
        
        <span className={`inline-block rounded-[12px] px-2 py-1 text-[9px] font-extrabold uppercase mt-1 ${
          isPaid 
            ? "bg-black text-white" 
            : "border border-gray-300 text-gray-400"
        }`}>
          {item.status}
        </span>
      </div>
    </div>
  );
}
