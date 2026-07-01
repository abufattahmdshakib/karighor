"use client";

import React from "react";
import { Phone, User } from "lucide-react";
import useBookingDetailsController from "../utils/bookingDetailsController";
import BookingDetailsHeader from "./BookingDetailsHeader";
import BookingClientCard from "./BookingClientCard";
import BookingServiceRows from "./BookingServiceRows";
import BookingCustomerNote from "./BookingCustomerNote";
import BookingStartConfirmationSheet from "./BookingStartConfirmationSheet";

export default function BookingDetails({ slug }) {
  const {
    booking,
    serviceState,
    isConfirmStartOpen,
    handleBack,
    handleStartClick,
    handleStartConfirm,
    handleCancelStart,
    handleCallSalon,
    handleViewCustomer,
  } = useBookingDetailsController(slug);

  const isStarted = serviceState === "started";
  const isCompleted = serviceState === "completed";

  return (
    <div className="relative flex h-screen flex-col overflow-hidden bg-white">
      {/* Header */}
      <BookingDetailsHeader onBack={handleBack} />

      {/* Main scrollable body */}
      <div className="scrollbar-hide flex-1 overflow-y-auto px-6 py-6">
        <div className="flex flex-col gap-6.5 pb-24">
          
          {/* Main client card */}
          <BookingClientCard
            booking={booking}
            isCompleted={isCompleted}
            isStarted={isStarted}
          />

          {/* Service details section */}
          <BookingServiceRows booking={booking} />

          {/* Customer Note if exists */}
          <BookingCustomerNote note={booking.note} />

          {/* Action buttons stack */}
          <div className="flex flex-col gap-3 mt-2">
            {!isCompleted && (
              <button
                onClick={handleStartClick}
                type="button"
                className="w-full rounded-2xl bg-[#04112A] py-3 text-center text-sm font-extrabold text-white transition-all hover:bg-opacity-90 active:scale-[0.98]"
              >
                {isStarted ? "Mark as Completed" : "Start Service"}
              </button>
            )}

            <div className="flex gap-3 mt-0.5">
              <button
                onClick={handleCallSalon}
                type="button"
                className="flex-1 flex justify-center items-center gap-1.5 rounded-2xl border border-gray-200 bg-white py-3.5 text-xs font-bold text-[#475467] hover:bg-gray-50 active:scale-[0.97]"
              >
                <Phone size={14} className="text-[#475467]" />
                <span>Call Salon</span>
              </button>

              <button
                onClick={handleViewCustomer}
                type="button"
                className="flex-1 flex justify-center items-center gap-1.5 rounded-2xl border border-gray-200 bg-white py-3.5 text-xs font-bold text-[#475467] hover:bg-gray-50 active:scale-[0.97]"
              >
                <User size={14} className="text-[#475467]" />
                <span>View Customer</span>
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Start Service Confirmation Modal Sheet */}
      <BookingStartConfirmationSheet
        booking={booking}
        isOpen={isConfirmStartOpen}
        onCancel={handleCancelStart}
        onConfirm={handleStartConfirm}
      />
    </div>
  );
}
