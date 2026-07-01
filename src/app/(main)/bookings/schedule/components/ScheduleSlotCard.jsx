"use client";

import React from "react";

export default function ScheduleSlotCard({ slot, onClickCard }) {
  if (slot.type === "booking") {
    const isCompleted = slot.status === "Completed";
    return (
      <div
        onClick={() => onClickCard(slot.slug)}
        className="flex items-center gap-4 rounded-3xl border border-gray-100 bg-white p-5 cursor-pointer hover:border-gray-300 transition-all duration-150 active:scale-[0.99] shadow-[0_2px_8px_rgba(0,0,0,0.01)]"
      >
        <div className="text-sm font-extrabold text-[#04112A] w-[75px] shrink-0">
          {slot.time}
        </div>
        <div className="flex flex-col gap-1.5 flex-1">
          <span className="text-[15px] font-extrabold text-[#04112A] leading-tight">
            {slot.clientName}
          </span>
          {isCompleted ? (
            <span className="inline-block self-start rounded-full bg-black px-3.5 py-0.5 text-[9px] font-black text-white uppercase tracking-wider leading-none">
              Completed
            </span>
          ) : (
            <span className="inline-block self-start rounded-full border border-gray-200 bg-white px-3.5 py-0.5 text-[9px] font-black text-gray-400 uppercase tracking-wider leading-none">
              Upcoming
            </span>
          )}
        </div>
      </div>
    );
  }

  // Break or Available slots
  const isBreak = slot.type === "break";
  return (
    <div
      className={`flex items-center gap-4 rounded-3xl p-5 border transition-all duration-150 ${
        isBreak
          ? "bg-[#F2F4F7]/30 border-gray-100"
          : "bg-white border-dashed border-gray-200"
      }`}
    >
      <div className="text-sm font-extrabold text-gray-400 w-[75px] shrink-0">
        {slot.time}
      </div>
      <div className="text-[13px] font-bold text-gray-400 flex-1">
        — {slot.label}
      </div>
    </div>
  );
}
