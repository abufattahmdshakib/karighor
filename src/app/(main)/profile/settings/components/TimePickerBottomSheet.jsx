"use client";

import React from "react";

export default function TimePickerBottomSheet({
  isOpen,
  title,
  selectedValue,
  options,
  onSelect,
  onClose,
}) {
  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 z-[100] overflow-hidden">
      {/* Backdrop overlay */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/40 transition-opacity animate-in fade-in duration-200"
      />

      {/* Bottom Sheet container */}
      <div className="absolute bottom-0 left-1/2 w-full max-w-[430px] -translate-x-1/2 rounded-t-[32px] bg-white px-6 pb-8 pt-4 shadow-[0_-8px_32px_rgba(0,0,0,0.08)] animate-in slide-in-from-bottom duration-250 ease-out flex flex-col max-h-[60%]">
        {/* Notch handle */}
        <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-gray-200 shrink-0" />

        {/* Title */}
        <h3 className="text-lg font-extrabold text-[#04112A] mb-3.5 shrink-0 pl-1">
          {title}
        </h3>

        {/* Scrollable list options */}
        <div className="scrollbar-hide flex-1 overflow-y-auto divide-y divide-gray-50 pr-1">
          {options.map((time) => {
            const isSelected = selectedValue === time;
            return (
              <div
                key={time}
                onClick={() => {
                  onSelect(time);
                  onClose();
                }}
                className="flex items-center justify-between py-4 cursor-pointer hover:bg-gray-50/50 select-none px-1"
              >
                <span className={`text-sm font-extrabold ${
                  isSelected ? "text-[#04112A]" : "text-gray-500"
                }`}>
                  {time}
                </span>
                
                {isSelected && (
                  <span className="text-[#04112A] font-extrabold text-sm">
                    ✓
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
