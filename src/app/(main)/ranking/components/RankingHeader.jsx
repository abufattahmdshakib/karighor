"use client";

import React from "react";
import { MapPin } from "lucide-react";

export default function RankingHeader() {
  return (
    <>
      {/* Header */}
      <div className="pt-10 pb-2">
        <h1 className="text-[26px] font-extrabold text-[#04112A] tracking-tight leading-tight">
          Area Ranking
        </h1>
      </div>

      {/* Location Subheader */}
      <div className="flex items-center gap-1.5 pb-5 pt-1 border-b border-gray-50">
        <MapPin size={14} className="text-[#E05370] fill-[#E05370]" />
        <span className="text-[13px] font-extrabold text-[#04112A]">Mirpur, Dhaka</span>
        <span className="text-[11px] font-semibold text-gray-400">· Your area</span>
      </div>
    </>
  );
}
