"use client";

import React from "react";
import { ArrowLeft, Info } from "lucide-react";

export default function RankingDetailsHeader({ onBack }) {
  return (
    <div className="flex items-center justify-between px-6 pb-3 pt-10 border-b border-gray-50 bg-white shrink-0">
      <div className="flex items-center">
        <button
          onClick={onBack}
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-gray-50 active:scale-95"
        >
          <ArrowLeft size={20} className="text-[#04112A]" />
        </button>
        <span className="text-[17px] font-extrabold text-[#04112A] ml-2">Ranking Details</span>
      </div>

      <button className="flex h-9 w-9 items-center justify-center rounded-full text-gray-400 hover:bg-gray-50 active:scale-95">
        <Info size={18} />
      </button>
    </div>
  );
}
