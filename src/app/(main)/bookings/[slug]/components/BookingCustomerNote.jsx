"use client";

import React from "react";

export default function BookingCustomerNote({ note }) {
  if (!note) return null;
  return (
    <div>
      <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 pl-1">
        Customer Note
      </h3>
      <div className="rounded-3xl border border-gray-100 bg-[#F9FAFB] p-5 shadow-[0_2px_8px_rgba(0,0,0,0.005)]">
        <p className="text-[13px] font-bold text-gray-700 leading-relaxed">
          {note}
        </p>
      </div>
    </div>
  );
}
