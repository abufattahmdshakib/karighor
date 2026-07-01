"use client";

import React from "react";
import { ChevronRight } from "lucide-react";

function Toggle({ checked, onChange }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      type="button"
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
        checked ? "bg-black" : "bg-gray-200"
      }`}
    >
      <span
        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
          checked ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );
}

export default function SettingsMenu({
  pushNotifications,
  setPushNotifications,
  newBookingAlerts,
  setNewBookingAlerts,
  ratingReceived,
  setRatingReceived,
  availabilityReminders,
  setAvailabilityReminders,
  startTime,
  endTime,
  workingDays,
  onNavigateToWorkingHours,
}) {
  
  // Dynamic time formatter
  const formatTime = (timeStr) => {
    if (!timeStr) return "";
    const [hour, minute] = timeStr.split(":");
    const h = parseInt(hour, 10);
    const ampm = h >= 12 ? "PM" : "AM";
    const displayHour = h % 12 || 12;
    return `${displayHour}:${minute} ${ampm}`;
  };

  // Dynamic days summary helper
  const getDaysSummary = (days) => {
    if (days.length === 0) return "No days set";
    if (days.length === 7) return "Every day";
    if (days.includes("Mon") && days.includes("Sat") && days.length === 6 && !days.includes("Sun")) {
      return "Mon–Sat";
    }
    return days.join(", ");
  };

  return (
    <div className="flex flex-col pb-24">
      {/* Notifications Group */}
      <div className="px-6 pt-5">
        <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">
          Notifications
        </h3>
        
        <div className="flex flex-col divide-y divide-gray-50 border border-gray-100 rounded-[16px] bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.01)]">
          {/* Push Notifications */}
          <div className="flex justify-between items-center py-3.5 first:pt-0 last:pb-0">
            <div className="flex flex-col">
              <span className="text-sm font-extrabold text-[#04112A]">Push Notifications</span>
              <span className="text-[11px] font-semibold text-gray-400 mt-0.5">All app notifications</span>
            </div>
            <Toggle checked={pushNotifications} onChange={setPushNotifications} />
          </div>

          {/* New Booking Alerts */}
          <div className="flex justify-between items-center py-3.5 first:pt-0 last:pb-0">
            <div className="flex flex-col">
              <span className="text-sm font-extrabold text-[#04112A]">New Booking Alerts</span>
              <span className="text-[11px] font-semibold text-gray-400 mt-0.5">When a booking is assigned to you</span>
            </div>
            <Toggle checked={newBookingAlerts} onChange={setNewBookingAlerts} />
          </div>

          {/* Rating Received */}
          <div className="flex justify-between items-center py-3.5 first:pt-0 last:pb-0">
            <div className="flex flex-col">
              <span className="text-sm font-extrabold text-[#04112A]">Rating Received</span>
              <span className="text-[11px] font-semibold text-gray-400 mt-0.5">When a customer rates your service</span>
            </div>
            <Toggle checked={ratingReceived} onChange={setRatingReceived} />
          </div>

          {/* Availability Reminders */}
          <div className="flex justify-between items-center py-3.5 first:pt-0 last:pb-0">
            <div className="flex flex-col">
              <span className="text-sm font-extrabold text-[#04112A]">Availability Reminders</span>
              <span className="text-[11px] font-semibold text-gray-400 mt-0.5">Daily availability update reminder</span>
            </div>
            <Toggle checked={availabilityReminders} onChange={setAvailabilityReminders} />
          </div>
        </div>
      </div>

      {/* Availability Group */}
      <div className="px-6 pt-6">
        <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">
          Availability
        </h3>
        
        <div className="flex flex-col divide-y divide-gray-50 border border-gray-100 rounded-[16px] bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.01)]">
          <div
            onClick={onNavigateToWorkingHours}
            className="flex justify-between items-center py-1 cursor-pointer hover:opacity-95 select-none"
          >
            <div className="flex flex-col">
              <span className="text-sm font-extrabold text-[#04112A]">Working Hours</span>
              <span className="text-[11px] font-semibold text-gray-400 mt-1">
                {formatTime(startTime)} – {formatTime(endTime)} · {getDaysSummary(workingDays)}
              </span>
            </div>
            <ChevronRight size={16} className="text-gray-300" />
          </div>
        </div>
      </div>

      {/* Account Group */}
      <div className="px-6 pt-6">
        <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">
          Account
        </h3>
        
        <div className="flex flex-col divide-y divide-gray-50 border border-gray-100 rounded-[16px] bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.01)]">
          {/* Language */}
          <div className="flex justify-between items-center py-3 first:pt-0 border-b border-gray-50">
            <div className="flex flex-col">
              <span className="text-sm font-extrabold text-[#04112A]">Language</span>
              <span className="text-[11px] font-semibold text-gray-400 mt-0.5">English</span>
            </div>
            <ChevronRight size={16} className="text-gray-300" />
          </div>

          {/* Privacy */}
          <div className="flex justify-between items-center py-3 border-b border-gray-50">
            <div className="flex flex-col">
              <span className="text-sm font-extrabold text-[#04112A]">Privacy</span>
              <span className="text-[11px] font-semibold text-gray-400 mt-0.5">Profile & contact privacy settings</span>
            </div>
            <ChevronRight size={16} className="text-gray-300" />
          </div>

          {/* Help & Support */}
          <div className="flex justify-between items-center py-3 last:pb-0">
            <div className="flex flex-col">
              <span className="text-sm font-extrabold text-[#04112A]">Help & Support</span>
              <span className="text-[11px] font-semibold text-gray-400 mt-0.5">FAQs and contact support</span>
            </div>
            <ChevronRight size={16} className="text-gray-300" />
          </div>
        </div>
      </div>

      {/* Logout Row */}
      <div className="px-6 pt-6">
        <button
          type="button"
          className="w-full text-left border border-gray-100 rounded-[16px] bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.01)] text-sm font-extrabold text-[#B45309] hover:bg-amber-50/10 active:scale-[0.99] transition-all"
        >
          Logout
        </button>
      </div>

    </div>
  );
}
