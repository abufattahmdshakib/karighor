"use client";

import React from "react";
import { ChevronRight } from "lucide-react";

export default function ProfileMenuItem({ option, onClick }) {
  const Icon = option.icon;
  return (
    <div
      onClick={onClick}
      className="flex items-center justify-between border border-gray-50 bg-white rounded-2xl p-4 shadow-[0_1px_3px_rgba(0,0,0,0.005)] cursor-pointer hover:border-gray-200 hover:shadow-[0_2px_8px_rgba(0,0,0,0.01)] transition-all"
    >
      <div className="flex items-center gap-3.5">
        {/* Icon container */}
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${option.iconColor}`}>
          <Icon size={20} />
        </div>
        <span className="text-sm font-extrabold text-[#04112A]">
          {option.name}
        </span>
      </div>

      <div className="flex items-center gap-2">
        {option.badge && (
          <span className="flex h-5 items-center justify-center rounded-full bg-black px-2 text-[9px] font-black text-white">
            {option.badge}
          </span>
        )}
        <ChevronRight size={16} className="text-gray-300" />
      </div>
    </div>
  );
}
