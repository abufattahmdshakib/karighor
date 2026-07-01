"use client";

import React from "react";
import { Bell, ChevronDown } from "lucide-react";
import AvailabilityBottomSheet from "./AvailabilityBottomSheet";

export default function DashboardHeader({
  status,
  notificationsCount,
  isStatusDropdownOpen,
  toggleStatusDropdown,
  closeStatusDropdown,
  handleStatusChange,
}) {
  // Status indicator colors
  const statusColors = {
    "Available Now": "bg-green-500",
    "Busy": "bg-red-500",
    "Taking Break": "bg-amber-500",
    "Off Today": "bg-gray-400",
  };

  return (
    <div className="flex items-center justify-between py-6">
      {/* Greetings & Status Selector */}
      <div className="flex flex-col items-start">
        <span className="text-[14px] font-medium text-gray-400 leading-tight">Good morning,</span>
        <h1 className="text-[26px] font-extrabold text-[#04112A] leading-tight flex items-center gap-1 mt-0.5">
          Rahim Uddin <span className="text-xl">✂️</span>
        </h1>
        <span className="text-xs font-bold text-gray-400 mt-1.5 pl-0.5">
          Star Barber & Salon
        </span>

        {/* Status Toggle Button */}
        <div className="relative mt-2.5">
          <button
            onClick={toggleStatusDropdown}
            type="button"
            className="flex items-center gap-2 rounded-full border border-gray-200 bg-white pl-3.5 pr-2.5 py-1.5 text-xs font-bold text-black shadow-[0_1px_3px_rgba(0,0,0,0.03)] outline-none hover:bg-gray-50 transition-colors"
          >
            <span className={`h-2 w-2 rounded-full ${statusColors[status] || "bg-green-500"}`} />
            <span>{status}</span>
            <ChevronDown size={14} className="text-gray-400" />
          </button>
        </div>
      </div>

      {/* Availability Bottom Sheet Modal */}
      {isStatusDropdownOpen && (
        <AvailabilityBottomSheet
          currentStatus={status}
          onClose={closeStatusDropdown}
          onUpdateStatus={handleStatusChange}
        />
      )}

      {/* Notifications Icon */}
      <button className="relative flex h-11 w-11 items-center justify-center rounded-full border border-gray-100 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.02)] transition-all hover:bg-gray-50 active:scale-95">
        <Bell size={20} className="text-black" />
        {notificationsCount > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-black text-white ring-2 ring-white">
            {notificationsCount}
          </span>
        )}
      </button>
    </div>
  );
}
