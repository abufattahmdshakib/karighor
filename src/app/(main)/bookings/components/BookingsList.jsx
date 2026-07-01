"use client";

import React from "react";
import { Calendar } from "lucide-react";
import useBookingsController from "../utils/bookingsController";
import BookingItemCard from "./BookingItemCard";

export default function BookingsList() {
  const {
    activeTab,
    tabs,
    filteredBookings,
    handleSelectTab,
    handleBookingCardClick,
    handleCalendarClick,
  } = useBookingsController();

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-white">
      {/* Header */}
      <div className="flex items-center justify-between px-6 pb-3 pt-10 border-b border-gray-50 bg-white shrink-0">
        <h1 className="text-[26px] font-extrabold text-[#04112A]">Bookings</h1>
        <button 
          onClick={handleCalendarClick}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.01)] transition-colors hover:bg-gray-50 active:scale-95"
        >
          <Calendar size={18} className="text-black" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex shrink-0 px-6 border-b border-gray-100 bg-white">
        {tabs.map((tab) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => handleSelectTab(tab)}
              className={`flex-1 py-3 text-[14px] font-bold text-center border-b-2 transition-all duration-150 ${
                isActive 
                  ? "border-black text-black font-extrabold" 
                  : "border-transparent text-gray-400 hover:text-gray-600"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* List Container */}
      <div className="scrollbar-hide flex-1 overflow-y-auto bg-[#FAFAFA] px-6 py-5">
        <div className="flex flex-col gap-4 pb-28">
          {filteredBookings.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-gray-400">
              <p className="text-sm font-semibold">No bookings for {activeTab.toLowerCase()}</p>
            </div>
          ) : (
            filteredBookings.map((booking) => (
              <BookingItemCard
                key={booking.id}
                booking={booking}
                onClick={() => handleBookingCardClick(booking.slug)}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
