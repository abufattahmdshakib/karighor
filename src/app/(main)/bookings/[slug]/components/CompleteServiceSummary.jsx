"use client";

import React from "react";

export default function CompleteServiceSummary({ booking }) {
  const summaryRows = [
    { label: "Customer", value: booking.clientName },
    { label: "Service", value: booking.services },
    { label: "Service Price", value: `৳ ${booking.price}` },
    { label: "Your Earning", value: `৳ ${booking.earning} (50%)` },
    { label: "Time Spent", value: "~28 minutes", isHighlighted: true },
  ];

  return (
    <div className="rounded-[28px] border border-gray-100 bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.015)]">
      <h3 className="text-xs font-bold text-black uppercase tracking-widest mb-3.5 pl-1">
        Service Summary
      </h3>
      
      <div className="divide-y divide-gray-50">
        {summaryRows.map((row) => (
          <div key={row.label} className="flex justify-between py-3.5 first:pt-0 last:pb-3.5">
            <span className="text-xs font-semibold text-gray-400">{row.label}</span>
            <span className={`text-xs font-bold leading-tight ${row.isHighlighted ? "text-gray-500" : "text-[#04112A]"} text-right`}>
              {row.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
