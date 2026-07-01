"use client";

import React from "react";
import { Search } from "lucide-react";

export default function CustomersSearch({ value, onChange }) {
  return (
    <div className="px-6 mt-4 relative shrink-0 bg-white">
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search customers..."
        type="text"
        className="w-full rounded-2xl bg-[#FAFAFA] border border-gray-100 pl-11 pr-4 py-3.5 text-xs font-bold text-[#04112A] placeholder-gray-400 outline-none focus:border-gray-200 transition-all"
      />
      <Search size={16} className="absolute left-10 top-1/2 -translate-y-1/2 text-gray-400" />
    </div>
  );
}
