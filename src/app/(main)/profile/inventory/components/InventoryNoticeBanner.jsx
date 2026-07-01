"use client";

import React from "react";
import { Eye } from "lucide-react";

export default function InventoryNoticeBanner() {
  return (
    <div className="flex items-center gap-2 bg-[#F9FAFB] border-b border-gray-100 px-6 py-3.5 shrink-0 text-xs font-bold text-gray-500">
      <Eye size={14} className="text-gray-400" />
      <span>View only. Request products from the salon owner.</span>
    </div>
  );
}
