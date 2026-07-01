"use client";

import React from "react";

export default function BookingServiceRows({ booking }) {
  const serviceRows = [
    { label: "Service", value: booking.services },
    { label: "Booking Time", value: `${booking.time}, Today` },
    { label: "Duration", value: `${booking.duration}utes` },
    { label: "Salon", value: booking.salon },
    { label: "Service Price", value: `৳ ${booking.price}` },
  ];

  return (
    <div>
      <h3 className="text-xs font-bold text-black uppercase tracking-widest mb-3.5 pl-1">
        Service Details
      </h3>

      <div className="rounded-[28px] border border-gray-100 bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.015)] divide-y divide-gray-50">
        {serviceRows.map((row) => (
          <div key={row.label} className="flex justify-between py-3 first:pt-0 last:pb-3">
            <span className="text-xs font-semibold text-gray-400">{row.label}</span>
            <span className="text-xs font-bold text-[#04112A] text-right max-w-[60%] leading-tight">
              {row.value}
            </span>
          </div>
        ))}
        
        {/* Highlighted Earning Row */}
        <div className="flex justify-between pt-3.5 pb-0">
          <span className="text-xs font-semibold text-gray-400">Your Earning</span>
          <span className="text-sm font-black text-[#04112A]">
            ৳ {booking.earning} (50%)
          </span>
        </div>
      </div>
    </div>
  );
}
