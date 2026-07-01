"use client";

import React from "react";
import { Star } from "lucide-react";

export default function LeaderboardItemCard({ stylist, isSelected, onClick }) {
  if (stylist.isCurrentUser) {
    return (
      <div
        onClick={onClick}
        className="flex items-center justify-between rounded-[16px] bg-black p-5 border border-black shadow-sm cursor-pointer select-none hover:opacity-95 transition-all duration-100"
      >
        <div className="flex items-center gap-3">
          <span className="text-[15px] font-black text-white w-6">
            #{stylist.rank}
          </span>
          <div className="flex flex-col">
            <span className="text-[14px] font-extrabold text-white">
              {stylist.name}
            </span>
            <span className="text-[11px] font-medium text-gray-400 mt-0.5">
              {stylist.salon}
            </span>
          </div>
        </div>
        <div className="flex flex-col items-end gap-0.5">
          <span className="text-[13px] font-extrabold text-white flex items-center justify-end">
            <Star size={13} className="fill-[#FDB022] text-[#FDB022] inline shrink-0 mr-1" />
            {stylist.rating}
          </span>
          <span className="text-[10px] font-bold text-gray-400 mt-0.5">
            {stylist.loyalCount}
          </span>
        </div>
      </div>
    );
  }

  const isRankOneOrTwo = stylist.rank === 1 || stylist.rank === 2;
  return (
    <div
      onClick={onClick}
      className={`flex items-center justify-between rounded-[16px] border p-5 cursor-pointer select-none transition-all duration-150 ${
        isSelected
          ? "border-[#04112A] border-2 bg-white shadow-md"
          : "border-gray-100 bg-white hover:border-gray-300 shadow-[0_2px_8px_rgba(0,0,0,0.015)]"
      }`}
    >
      <div className="flex items-center gap-3">
        <span className={`text-[15px] font-black w-6 ${
          isRankOneOrTwo ? "text-[#04112A]" : "text-gray-300"
        }`}>
          #{stylist.rank}
        </span>
        <div className="flex flex-col">
          <span className="text-[14px] font-extrabold text-[#04112A]">
            {stylist.name}
          </span>
          <span className="text-[11px] font-medium text-gray-400 mt-0.5">
            {stylist.salon}
          </span>
        </div>
      </div>
      <div className="flex flex-col items-end gap-0.5">
        <span className="text-[13px] font-extrabold text-[#04112A] flex items-center justify-end">
          <Star size={13} className="fill-[#FDB022] text-[#FDB022] inline shrink-0 mr-1" />
          {stylist.rating}
        </span>
        <span className="text-[10px] font-bold text-gray-400 mt-0.5">
          {stylist.loyalCount}
        </span>
      </div>
    </div>
  );
}
