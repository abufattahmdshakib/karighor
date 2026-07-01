"use client";

import React from "react";

export default function ScheduleDateSlider({ days, selectedDay, onSelectDay }) {
  return (
    <div className="px-6 py-4 border-b border-gray-100 bg-white shrink-0">
      <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none block mb-3">
        June 2026
      </span>
      <div className="flex justify-between items-center">
        {days.map((day, idx) => {
          const isSelected = selectedDay === day.date;
          return isSelected ? (
            <div
              key={`${day.date}-${idx}`}
              className="flex flex-col items-center justify-center rounded-[20px] bg-black text-white w-11 py-2.5 shadow-sm transition-all"
            >
              <span className="text-[11px] font-bold opacity-90">{day.name}</span>
              <span className="text-base font-black mt-1 leading-none">{day.date}</span>
            </div>
          ) : (
            <button
              key={`${day.date}-${idx}`}
              onClick={() => onSelectDay(day.date)}
              className="flex flex-col items-center justify-center w-11 py-2.5 rounded-[20px] hover:bg-gray-50 active:scale-95 transition-all"
            >
              <span className="text-[11px] font-bold text-gray-400">{day.name}</span>
              <span className="text-base font-extrabold text-[#04112A] mt-1 leading-none">{day.date}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
