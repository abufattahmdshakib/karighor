"use client";

import React from "react";

export default function ActionButtons({ onViewWorkClick, onUpdateAvailabilityClick }) {
  return (
    <div className="flex flex-col gap-3 py-4">
      <button
        onClick={onViewWorkClick}
        type="button"
        className="w-full rounded-2xl bg-[#04112A] py-4 text-center text-sm font-extrabold text-white transition-all hover:bg-opacity-90 active:scale-[0.98]"
      >
        View Today's Work
      </button>

      <button
        onClick={onUpdateAvailabilityClick}
        type="button"
        className="w-full rounded-2xl border border-gray-200 bg-white py-4 text-center text-sm font-extrabold text-[#04112A] transition-all hover:bg-gray-50 active:scale-[0.98]"
      >
        Update Availability
      </button>
    </div>
  );
}
