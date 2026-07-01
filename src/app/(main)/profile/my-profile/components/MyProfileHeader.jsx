"use client";

import React from "react";
import { ArrowLeft, Edit2, Share2 } from "lucide-react";

export default function MyProfileHeader({ onBack }) {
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
        <h1 className="text-[20px] font-extrabold text-[#04112A] ml-2">My Profile</h1>
      </div>

      <div className="flex items-center gap-2">
        <button className="flex h-9 w-9 items-center justify-center rounded-full text-gray-500 hover:bg-gray-50 active:scale-95">
          <Edit2 size={18} />
        </button>
        <button className="flex h-9 w-9 items-center justify-center rounded-full text-gray-500 hover:bg-gray-50 active:scale-95">
          <Share2 size={18} />
        </button>
      </div>
    </div>
  );
}
