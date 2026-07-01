"use client";

import React from "react";

export default function CurrentRankCard({ metrics, stylistName, isCurrentUser }) {
  return (
    <div className="mt-5 rounded-[12px] bg-[#04112A] p-5 text-white shadow-md">
      <div className="flex justify-between items-center text-xs font-semibold text-gray-400">
        <span>
          {isCurrentUser ? "Your Current Rank" : `${stylistName}'s Rank`}
        </span>
        <button className="text-gray-300 hover:text-white transition-colors flex items-center gap-0.5">
          Details →
        </button>
      </div>

      <div className="mt-4 grid grid-cols-5 items-center">
        {/* Rank Number */}
        <div className="col-span-2 flex flex-col justify-center">
          <span className="text-[52px] font-black text-white leading-none">
            {metrics.rank}
          </span>
          <span className="text-[11px] font-bold text-gray-300 mt-2 flex items-center gap-1">
            <span>{metrics.trendDirection === "up" ? "▲" : "▼"}</span>
            <span>{metrics.trend}</span>
          </span>
        </div>

        {/* Metrics List with horizontal dividers */}
        <div className="col-span-3 flex flex-col pl-5.5 border-l border-white/10 w-full">
          <div className="flex justify-between items-center text-xs font-bold leading-tight pb-2 border-b border-white/10">
            <span className="text-gray-400 font-medium">Rating</span>
            <span className="text-white flex items-center gap-0.5">
              {metrics.rating} <span className="text-[10px] text-white">★</span>
            </span>
          </div>
          <div className="flex justify-between items-center text-xs font-bold leading-tight py-2 border-b border-white/10">
            <span className="text-gray-400 font-medium">Bookings</span>
            <span className="text-white">{metrics.bookings}</span>
          </div>
          <div className="flex justify-between items-center text-xs font-bold leading-tight py-2 border-b border-white/10">
            <span className="text-gray-400 font-medium">Loyal Customers</span>
            <span className="text-white">{metrics.loyalCustomers}</span>
          </div>
          <div className="flex justify-between items-center text-xs font-bold leading-tight pt-2">
            <span className="text-gray-400 font-medium">Reviews</span>
            <span className="text-white">{metrics.reviews}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
