"use client";

import React from "react";
import { Clock, CalendarClock } from "lucide-react";

export default function BookingItemCard({ booking, onClick }) {
  const isCompleted = booking.status === "Completed";

  return (
    <div
      onClick={onClick}
      className="w-full border border-gray-100 rounded-[28px] bg-white p-5 shadow-[0_2px_8px_rgba(0,0,0,0.015)] transition-all hover:border-gray-200 active:scale-[0.99] cursor-pointer"
    >
      {/* Name and Status Pill */}
      <div className="flex items-center justify-between">
        <h3 className="text-base font-extrabold text-[#04112A]">
          {booking.clientName}
        </h3>
        
        <span
          className={`rounded-full px-3.5 py-1 text-[11px] font-bold ${
            isCompleted 
              ? "bg-black text-white" 
              : "border border-gray-200 bg-white text-gray-500"
          }`}
        >
          {booking.status}
        </span>
      </div>

      {/* Services label */}
      <p className="mt-1 text-xs font-semibold text-gray-400">
        {booking.services}
      </p>

      {/* Slot Time and Duration */}
      <div className="mt-3 flex items-center gap-4 text-xs font-bold text-black">
        <div className="flex items-center gap-1.5">
          <Clock size={14} className="text-gray-400" />
          <span>{booking.time}</span>
        </div>

        <div className="flex items-center gap-1.5 font-semibold text-gray-400">
          <CalendarClock size={14} className="text-gray-400" />
          <span>{booking.duration}</span>
        </div>
      </div>

      {/* Earning Row */}
      <div className="mt-4 flex items-center justify-between border-t border-gray-50 pt-3.5">
        <span className="text-xs font-semibold text-gray-400">
          Your earning
        </span>
        <span className="text-base font-extrabold text-black">
          ৳ {booking.earning}
        </span>
      </div>
    </div>
  );
}
