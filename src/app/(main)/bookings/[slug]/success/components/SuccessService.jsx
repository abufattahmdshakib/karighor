"use client";

import React from "react";
import { Check } from "lucide-react";
import { useRouter } from "next/navigation";
import { mockBookingsList } from "../../../data/bookingsMock";

export default function SuccessService({ slug }) {
  const router = useRouter();

  // Find matching booking details
  const booking = mockBookingsList.find((b) => b.slug === slug) || mockBookingsList[0];

  const handleBackToHome = () => {
    router.push("/dashboard");
  };

  const handleNextBooking = () => {
    router.push("/bookings");
  };

  const handleViewEarnings = () => {
    router.push("/earnings");
  };

  return (
    <div className="flex min-h-screen flex-col bg-white px-6 py-10 justify-center">
      {/* Check Icon Logo */}
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-black text-white shadow-md mx-auto">
        <Check size={36} strokeWidth={3} />
      </div>

      {/* Success Messages */}
      <h2 className="mt-8 text-center text-2xl font-black text-[#04112A] tracking-tight">
        Service Completed!
      </h2>
      <p className="mt-2.5 text-center text-sm font-semibold text-gray-500 max-w-xs mx-auto leading-relaxed">
        Great work, Rahim! Service has been recorded.
      </p>

      {/* Black Earning Banner details card */}
      <div className="rounded-[16px] bg-black p-5 mt-8 text-center text-white shadow-[0_4px_18px_rgba(0,0,0,0.08)]">
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
          You earned
        </span>
        <p className="text-[52px] font-black text-white mt-2 leading-none tracking-tight">
          ৳ {booking.earning}
        </p>
        <p className="text-xs font-semibold text-gray-400 mt-2.5">
          from {booking.services}
        </p>
      </div>

      {/* Interactive Actions Stack */}
      <div className="flex flex-col gap-3 mt-8">
        <button
          onClick={handleViewEarnings}
          type="button"
          className="w-full rounded-2xl border border-gray-200 bg-white py-4 text-center text-sm font-bold text-[#04112A] hover:bg-gray-50 active:scale-[0.98]"
        >
          View Earnings
        </button>

        <button
          onClick={handleNextBooking}
          type="button"
          className="w-full rounded-2xl bg-gray-100 py-4 text-center text-sm font-bold text-[#04112A] hover:bg-gray-200 active:scale-[0.98]"
        >
          Next Booking
        </button>

        <button
          onClick={handleBackToHome}
          type="button"
          className="w-full rounded-2xl bg-[#04112A] py-4 text-center text-sm font-extrabold text-white hover:bg-opacity-90 active:scale-[0.98]"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}
