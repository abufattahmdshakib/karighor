"use client";

import React from "react";
import { MapPin } from "lucide-react";

export default function CurrentSalonCard({ salon }) {
  if (!salon) return null;

  return (
    <div className="flex flex-col">
      <h2 className="text-sm font-bold text-black uppercase tracking-wider pl-1 mb-3">
        Current Salon
      </h2>

      <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.02)] flex justify-between items-start">
        <div className="flex flex-col">
          <h3 className="text-base font-extrabold text-[#04112A]">{salon.name}</h3>
          
          <div className="mt-1 flex items-center gap-1 text-xs font-semibold text-gray-400">
            <MapPin size={12} className="text-gray-300" />
            <span>{salon.location}</span>
          </div>

          <p className="mt-2.5 text-xs font-bold text-[#475467]">
            {salon.shift}
          </p>
        </div>

        {/* Status Badge */}
        <span className="rounded-full border-2 border-black bg-white px-3.5 py-0.5 text-[11px] font-black text-black">
          {salon.status}
        </span>
      </div>
    </div>
  );
}
