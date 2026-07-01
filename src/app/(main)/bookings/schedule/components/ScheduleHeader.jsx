"use client";

import React from "react";
import { ArrowLeft } from "lucide-react";

export default function ScheduleHeader({ onBack }) {
  return (
    <div className="flex items-center px-6 pb-3 pt-10 border-b border-gray-50 bg-white shrink-0">
      <button
        onClick={onBack}
        className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-gray-50 active:scale-95"
      >
        <ArrowLeft size={20} className="text-[#04112A]" />
      </button>
      <h1 className="text-[20px] font-extrabold text-[#04112A] ml-2">My Schedule</h1>
    </div>
  );
}
