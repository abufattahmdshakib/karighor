"use client";

import React from "react";

export default function WorkingHours({
  workingDays,
  toggleWorkingDay,
  startTime,
  endTime,
  slotDuration,
  setSlotDuration,
  onClickStartTime,
  onClickEndTime,
  isSaving,
  saveStatus,
  onSave,
}) {
  const daysList = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const durationOptions = ["15min", "30min", "45min", "60min"];

  return (
    <div className="flex-1 flex flex-col justify-between bg-white px-6 py-6 overflow-y-auto">
      <div className="flex flex-col">
        {/* Title */}
        <h2 className="text-2xl font-black text-black leading-tight">
          Set your working time
        </h2>
        <p className="text-sm font-semibold text-gray-400 mt-2">
          Customers will book within this schedule
        </p>

        {/* Working Days */}
        <div className="mt-8">
          <label className="block text-xs font-bold text-[#04112A] uppercase tracking-wider mb-3">
            Working Days
          </label>
          <div className="flex gap-2 overflow-x-auto scrollbar-hide py-1">
            {daysList.map((day) => {
              const isSelected = workingDays.includes(day);
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => toggleWorkingDay(day)}
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xs font-bold transition-all ${
                    isSelected
                      ? "bg-black text-white font-extrabold shadow-sm"
                      : "bg-white text-gray-500 border border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>

        {/* Time slots inputs */}
        <div className="mt-6 grid grid-cols-2 gap-4">
          {/* Start Time */}
          <div>
            <label className="block text-xs font-bold text-[#04112A] uppercase tracking-wider mb-2">
              Start Time
            </label>
            <div
              onClick={onClickStartTime}
              className="flex h-14 w-full items-center justify-between rounded-2xl border border-gray-100 bg-[#FAFAFA] px-4 text-sm font-bold text-[#04112A] cursor-pointer hover:border-gray-200 transition-colors select-none"
            >
              <span>{startTime}</span>
            </div>
          </div>

          {/* End Time */}
          <div>
            <label className="block text-xs font-bold text-[#04112A] uppercase tracking-wider mb-2">
              End Time
            </label>
            <div
              onClick={onClickEndTime}
              className="flex h-14 w-full items-center justify-between rounded-2xl border border-gray-100 bg-[#FAFAFA] px-4 text-sm font-bold text-[#04112A] cursor-pointer hover:border-gray-200 transition-colors select-none"
            >
              <span>{endTime}</span>
            </div>
          </div>
        </div>

        {/* Slot Duration */}
        <div className="mt-8">
          <label className="block text-xs font-bold text-[#04112A] uppercase tracking-wider mb-3">
            Booking Slot Duration
          </label>
          <div className="grid grid-cols-4 gap-2">
            {durationOptions.map((dur) => {
              const isSelected = slotDuration === dur;
              return (
                <button
                  key={dur}
                  type="button"
                  onClick={() => setSlotDuration(dur)}
                  className={`py-3.5 rounded-xl text-xs font-bold text-center transition-all ${
                    isSelected
                      ? "bg-black text-white font-extrabold shadow-sm"
                      : "bg-white text-gray-500 border border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  {dur}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Sticky Bottom Actions Button */}
      <div className="mt-8 pb-24">
        <button
          onClick={onSave}
          disabled={isSaving}
          type="button"
          className="w-full flex justify-center items-center rounded-2xl bg-black py-4 text-center text-sm font-extrabold text-white transition-all hover:bg-gray-900 active:scale-[0.98] disabled:opacity-85 disabled:cursor-not-allowed shadow-[0_4px_16px_rgba(0,0,0,0.06)]"
        >
          {isSaving && (
            <svg
              className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
          )}
          <span>
            {isSaving ? "Saving..." : "Save Availability"}
          </span>
        </button>
      </div>
    </div>
  );
}
