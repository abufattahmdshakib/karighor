"use client";

import React from "react";
import { User, MapPin } from "lucide-react";

export default function MyProfileUserCard({ name, location, exp, salon, rating, rank, loyalCount, reviewsCount }) {
  const statItems = [
    { value: `${rating}★`, label: "Rating" },
    { value: rank, label: "Rank" },
    { value: loyalCount, label: "Loyal" },
    { value: reviewsCount, label: "Reviews" },
  ];

  return (
    <div className="border-b border-gray-100 pb-6 mt-4">
      {/* User top metadata row */}
      <div className="flex gap-4 items-center">
        {/* Avatar */}
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FAFAFA] border border-gray-100 text-gray-400 shrink-0">
          <User size={30} />
        </div>

        {/* Text */}
        <div className="flex flex-col">
          <h2 className="text-2xl font-black text-black leading-none">
            {name}
          </h2>
          <div className="flex items-center gap-1 text-[11px] font-semibold text-gray-400 mt-2">
            <MapPin size={11} className="text-[#E05370] fill-[#E05370]" />
            <span>{location} · {exp}</span>
          </div>
          <span className="text-[11px] font-bold text-gray-500 mt-1 pl-0.5">
            ✂️ {salon}
          </span>
        </div>
      </div>

      {/* Grid boxes stat items */}
      <div className="grid grid-cols-4 gap-3 mt-6">
        {statItems.map((item, idx) => (
          <div 
            key={`${item.label}-${idx}`}
            className="rounded-2xl border border-gray-100 bg-[#FAFAFA] py-3 text-center flex flex-col items-center justify-center shadow-[0_1px_3px_rgba(0,0,0,0.005)]"
          >
            <span className="text-sm font-extrabold text-[#04112A]">
              {item.value}
            </span>
            <span className="text-[9px] font-bold text-gray-400 mt-0.5 uppercase tracking-wider">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
