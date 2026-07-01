"use client";

import React from "react";
import { ArrowLeft } from "lucide-react";

export default function RatingsHeader({ onBack }) {
  return (
    <div className="flex items-center px-6 py-4.5 border-b border-gray-50 bg-white shrink-0 pt-10">
      <button 
        onClick={onBack}
        type="button"
        className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-gray-50 active:scale-95"
      >
        <ArrowLeft size={20} className="text-[#04112A]" />
      </button>
      <span className="text-[17px] font-extrabold text-[#04112A] ml-2.5">
        Ratings & Reviews
      </span>
    </div>
  );
}
