"use client";

import React from "react";
import { Clock, MapPin, CalendarClock } from "lucide-react";

export default function NextBookingCard({ booking, onViewClick }) {
  if (!booking) return null;

  return (
    <div className="flex flex-col">
      <h2 className="text-sm font-bold text-black uppercase tracking-wider pl-1 mb-3">
        Next Booking
      </h2>

      <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
        {/* Client Name + Status */}
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <h3 className="text-lg font-extrabold text-[#04112A]">{booking.clientName}</h3>
            <p className="mt-0.5 text-xs font-semibold text-gray-400">{booking.services}</p>
          </div>
          <span className="rounded-full border border-gray-200 bg-white px-3 py-1 text-[11px] font-bold text-gray-500">
            {booking.status}
          </span>
        </div>

        {/* Info Grid */}
        <div className="mt-4.5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-gray-50 pt-4 text-xs font-semibold text-[#475467]">
          {/* Time */}
          <div className="flex items-center gap-1.5">
            <Clock size={14} className="text-gray-400" />
            <span>{booking.time}</span>
          </div>

          {/* Duration */}
          <div className="flex items-center gap-1.5">
            <CalendarClock size={14} className="text-gray-400" />
            <span>{booking.duration}</span>
          </div>

          {/* Salon */}
          <div className="flex items-center gap-1.5">
            <MapPin size={14} className="text-gray-400" />
            <span>{booking.salon}</span>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={onViewClick}
          type="button"
          className="mt-5 w-full rounded-2xl bg-[#04112A] py-4 text-center text-sm font-extrabold text-white transition-all hover:bg-opacity-90 active:scale-[0.98]"
        >
          View Booking
        </button>
      </div>
    </div>
  );
}
