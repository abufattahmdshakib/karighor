"use client";

import React from "react";
import { Clock, CalendarClock } from "lucide-react";

export default function BookingStartConfirmationSheet({ booking, isOpen, onCancel, onConfirm }) {
  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 z-[100] overflow-hidden">
      {/* Backdrop overlay */}
      <div 
        onClick={onCancel}
        className="absolute inset-0 bg-black/40 transition-opacity animate-in fade-in duration-200" 
      />

      {/* Bottom Sheet Container */}
      <div className="absolute bottom-0 left-1/2 w-full max-w-[430px] -translate-x-1/2 rounded-t-[32px] bg-white px-6 pb-8 pt-4 shadow-[0_-8px_32px_rgba(0,0,0,0.08)] animate-in slide-in-from-bottom duration-250 ease-out">
        {/* Notch handle */}
        <div className="mx-auto mb-5 h-1.5 w-12 rounded-full bg-gray-200" />

        {/* Title */}
        <h3 className="text-xl font-extrabold text-[#04112A] mb-4">
          Start this service?
        </h3>

        {/* Small booking info card */}
        <div className="rounded-2xl bg-[#F9FAFB] border border-gray-100 p-4 mb-6">
          <span className="text-base font-extrabold text-[#04112A]">
            {booking.clientName}
          </span>
          <p className="text-xs font-semibold text-gray-400 mt-1">
            {booking.services}
          </p>
          
          <div className="mt-3 flex items-center gap-3 text-xs font-semibold text-gray-500">
            <div className="flex items-center gap-1">
              <Clock size={12} className="text-gray-400" />
              <span>{booking.time}</span>
            </div>
            <span>·</span>
            <div className="flex items-center gap-1">
              <CalendarClock size={12} className="text-gray-400" />
              <span>{booking.duration}</span>
            </div>
          </div>
        </div>

        {/* Action buttons row */}
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            type="button"
            className="flex-1 py-4 border border-gray-200 bg-white text-black font-extrabold rounded-2xl text-sm transition-all hover:bg-gray-50 active:scale-[0.98]"
          >
            Cancel
          </button>
          
          <button
            onClick={onConfirm}
            type="button"
            className="flex-1 py-4 bg-black text-white font-extrabold rounded-2xl text-sm transition-all hover:bg-gray-900 active:scale-[0.98]"
          >
            Start Now
          </button>
        </div>
      </div>
    </div>
  );
}
