"use client";

import React from "react";

export default function BookingClientCard({ booking, isCompleted, isStarted }) {
  return (
    <div className="rounded-[28px] border border-gray-100 bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.015)]">
      <span className="inline-block rounded-full border border-gray-200 bg-white px-3.5 py-0.5 text-[10px] font-black text-gray-500 uppercase tracking-wider mb-2.5">
        {isCompleted ? "Completed" : isStarted ? "In Progress" : booking.status}
      </span>
      <h2 className="text-[22px] font-black text-[#04112A] tracking-tight leading-tight">
        {booking.clientName}
      </h2>
      {booking.isLoyal && (
        <span className="inline-block mt-1.5 rounded-full bg-[#04112A] px-3 py-0.5 text-[10px] font-extrabold text-white uppercase tracking-wider">
          Loyal Customer
        </span>
      )}
      
      <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-gray-400">
        <span>📱</span>
        <span>{booking.phone}</span>
      </div>
    </div>
  );
}
