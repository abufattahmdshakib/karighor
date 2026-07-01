"use client";

import React from "react";
import { User } from "lucide-react";

export default function ProfileCard({ name, salon, location, rating, rank, loyalCount, status, onClick }) {
  return (
    <div 
      onClick={onClick}
      className="rounded-[28px] border border-gray-100 bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.015)] flex flex-col items-center text-center cursor-pointer hover:border-gray-200 active:scale-[0.99] transition-all"
    >
      {/* Avatar Circle */}
      <div className="flex h-18 w-18 items-center justify-center rounded-full bg-gray-100 text-gray-400">
        <User size={36} />
      </div>

      <h2 className="text-[19px] font-black text-[#04112A] mt-3">
        {name}
      </h2>
      
      <p className="text-[11px] font-semibold text-gray-400 mt-1">
        ✂️ {salon} · {location}
      </p>

      <p className="text-[10px] font-bold text-gray-500 mt-1.5">
        ⭐ {rating} · Rank {rank} · {loyalCount} loyal customers
      </p>

      <div className="mt-3.5 inline-flex items-center gap-1.5 rounded-full border border-gray-100 bg-[#F9FAFB] pl-2.5 pr-3.5 py-1 text-[10px] font-extrabold text-[#04112A]">
        <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
        <span>{status}</span>
      </div>
    </div>
  );
}
