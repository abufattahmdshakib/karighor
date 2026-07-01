"use client";

import React from "react";

export default function RankingDetailsHeaderScore({ rank, prevRank, location }) {
  return (
    <div className="border-b border-gray-100 pb-6">
      <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest block mb-2">
        Your Rank · {location}
      </span>
      
      <div className="flex items-center gap-3.5">
        <span className="text-[52px] font-black text-black leading-none">
          {rank}
        </span>
        
        <div className="inline-flex items-center gap-1 rounded-full bg-green-50 px-3.5 py-1 text-[10px] font-extrabold text-green-700 border border-green-100">
          <span>▲ Up 2 places</span>
        </div>
      </div>

      <p className="text-[11px] font-bold text-gray-400 mt-3">
        Previous rank: {prevRank} · Updated today
      </p>
    </div>
  );
}
