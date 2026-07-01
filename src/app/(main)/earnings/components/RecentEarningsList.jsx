"use client";

import React from "react";
import RecentEarningItemCard from "./RecentEarningItemCard";

export default function RecentEarningsList({ earnings }) {
  return (
    <>
      {/* List Title */}
      <h3 className="text-[13px] font-bold text-black uppercase tracking-widest mt-7 mb-3 pl-1">
        Recent Earnings
      </h3>

      {/* Service items list */}
      <div className="flex flex-col divide-y divide-gray-50 border border-gray-100 rounded-[16px] bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.01)]">
        {earnings.map((item) => (
          <RecentEarningItemCard key={item.id} item={item} />
        ))}
      </div>
    </>
  );
}
