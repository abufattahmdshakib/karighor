"use client";

import React from "react";

export default function RankingDetailsStatsGrid({ rating, bookings, loyalCount, reviewsCount }) {
  const statItems = [
    { value: rating, label: "Rating", sublabel: "★ stars" },
    { value: bookings, label: "Completed Bookings", sublabel: "all time" },
    { value: loyalCount, label: "Loyal Customers", sublabel: "customers" },
    { value: reviewsCount, label: "Reviews", sublabel: "received" },
  ];

  return (
    <div className="border-b border-gray-100 pb-6 mt-6">
      <div className="grid grid-cols-2 gap-4">
        {statItems.map((item, idx) => (
          <div
            key={`${item.label}-${idx}`}
            className="rounded-[16px] border border-gray-100 bg-[#FAFAFA] p-5 flex flex-col justify-center min-h-[100px] shadow-[0_1px_3px_rgba(0,0,0,0.005)]"
          >
            <span className="text-3xl font-black text-[#04112A]">
              {item.value}
            </span>
            <span className="text-[11px] font-extrabold text-[#04112A] mt-2">
              {item.label}
            </span>
            <span className="text-[9px] font-semibold text-gray-400 mt-0.5">
              {item.sublabel}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
