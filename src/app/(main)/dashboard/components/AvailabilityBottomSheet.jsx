"use client";

import React, { useState } from "react";

export default function AvailabilityBottomSheet({
  currentStatus,
  onClose,
  onUpdateStatus,
}) {
  const [selectedStatus, setSelectedStatus] = useState(currentStatus);

  const statusOptions = [
    {
      name: "Available Now",
      description: "Ready for bookings",
    },
    {
      name: "Busy",
      description: "With a customer",
    },
    {
      name: "Taking Break",
      description: "Short break",
    },
    {
      name: "Off Today",
      description: "Not available today",
    },
  ];

  const handleUpdate = () => {
    onUpdateStatus(selectedStatus);
    onClose();
  };

  return (
    <div className="absolute inset-0 z-[100] overflow-hidden">
      {/* Backdrop overlay */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-black/40 transition-opacity animate-in fade-in duration-200" 
      />

      {/* Bottom Sheet Container (Screenshot) */}
      <div className="absolute bottom-0 left-1/2 w-full max-w-[430px] -translate-x-1/2 rounded-t-[32px] bg-white px-6 pb-8 pt-4 shadow-[0_-8px_32px_rgba(0,0,0,0.08)] z-[101] animate-in slide-in-from-bottom duration-250 ease-out">
        {/* Notch handle */}
        <div className="mx-auto mb-5 h-1.5 w-12 rounded-full bg-gray-200" />

        {/* Title */}
        <h3 className="text-xl font-extrabold text-[#04112A] mb-5">
          Update Availability
        </h3>

        {/* List of status options */}
        <div className="flex flex-col gap-3">
          {statusOptions.map((opt) => {
            const isSelected = selectedStatus === opt.name;

            return (
              <div
                key={opt.name}
                onClick={() => setSelectedStatus(opt.name)}
                className={`flex items-center justify-between rounded-[24px] border p-4 cursor-pointer transition-all ${
                  isSelected 
                    ? "border-[#04112A] bg-white shadow-sm" 
                    : "border-gray-100 bg-white hover:border-gray-200"
                }`}
              >
                {/* Text details */}
                <div className="flex flex-col">
                  <span className="text-[14px] font-extrabold text-[#04112A]">
                    {opt.name}
                  </span>
                  <span className="mt-0.5 text-[11px] font-semibold text-gray-400">
                    {opt.description}
                  </span>
                </div>

                {/* Custom Radio Button */}
                <div
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-all ${
                    isSelected ? "border-[#04112A]" : "border-gray-300"
                  }`}
                >
                  {isSelected && (
                    <div className="h-2.5 w-2.5 rounded-full bg-[#04112A] animate-in zoom-in-50 duration-100" />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Button at bottom */}
        <button
          onClick={handleUpdate}
          type="button"
          className="mt-6 w-full rounded-2xl bg-[#04112A] py-4 text-center text-sm font-extrabold text-white transition-all hover:bg-opacity-90 active:scale-[0.98]"
        >
          Update Status
        </button>
      </div>
    </div>
  );
}
