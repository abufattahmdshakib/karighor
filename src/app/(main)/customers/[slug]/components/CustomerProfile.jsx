"use client";

import React from "react";
import { ArrowLeft, User, ShieldAlert } from "lucide-react";
import useCustomerProfileController from "../utils/customerProfileController";

export default function CustomerProfile({ slug }) {
  const {
    customer,
    handleBack,
    handleBookingRowClick,
    handleEditNote,
  } = useCustomerProfileController(slug);

  const isLoyal = customer.type === "Loyal Customer";

  // Helper to render rating stars string
  const renderStars = (ratingCount) => {
    const fullStar = "★";
    const emptyStar = "☆";
    return fullStar.repeat(ratingCount) + emptyStar.repeat(5 - ratingCount);
  };

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-white">
      {/* Header */}
      <div className="flex items-center px-6 py-4.5 border-b border-gray-50 bg-white shrink-0 pt-10">
        <button 
          onClick={handleBack}
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-gray-50"
        >
          <ArrowLeft size={20} className="text-[#04112A]" />
        </button>
        <span className="text-[17px] font-extrabold text-[#04112A] ml-2.5">
          Customer Profile
        </span>
      </div>

      {/* Main Body scrollable content */}
      <div className="scrollbar-hide flex-1 overflow-y-auto px-6 py-6 bg-[#FAFAFA]">
        <div className="flex flex-col pb-28">

          {/* User profile top card summary block */}
          <div className="rounded-[28px] border border-gray-100 bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.015)] flex flex-col items-center text-center">
            {/* Avatar Circle */}
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 text-gray-400">
              <User size={32} />
            </div>

            <h2 className="text-[20px] font-black text-[#04112A] mt-3 tracking-tight">
              {customer.clientName}
            </h2>

            <span className={`inline-block mt-1.5 rounded-full px-3 py-0.5 text-[9px] font-extrabold uppercase tracking-wider ${
              isLoyal ? "bg-black text-white" : "bg-[#475467] text-white"
            }`}>
              {customer.type}
            </span>

            <div className="mt-3.5 flex items-center gap-1.5 text-xs font-bold text-gray-400">
              <span>📱</span>
              <span>{customer.phone}</span>
              <span className="text-gray-400">🔒</span>
            </div>
          </div>

          {/* Metrics cards row */}
          <div className="grid grid-cols-3 gap-3 mt-4">
            <div className="rounded-2xl border border-gray-100 bg-white p-4 flex flex-col items-center text-center shadow-[0_1px_3px_rgba(0,0,0,0.005)]">
              <span className="text-[15px] font-extrabold text-[#04112A]">{customer.visits}</span>
              <span className="text-[8px] font-bold text-gray-400 mt-1 uppercase tracking-wider">
                Total Visits
              </span>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-4 flex flex-col items-center text-center shadow-[0_1px_3px_rgba(0,0,0,0.005)]">
              <span className="text-[15px] font-extrabold text-[#04112A]">{customer.rating}.0 ★</span>
              <span className="text-[8px] font-bold text-gray-400 mt-1 uppercase tracking-wider">
                Avg Rating
              </span>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-4 flex flex-col items-center text-center shadow-[0_1px_3px_rgba(0,0,0,0.005)]">
              <span className="text-[14px] font-extrabold text-[#04112A]">{customer.lastService.split(",")[0]}</span>
              <span className="text-[8px] font-bold text-gray-400 mt-1 uppercase tracking-wider">
                Last Service
              </span>
            </div>
          </div>

          {/* Customer Details list table */}
          <div className="mt-6">
            <h3 className="text-[11px] font-bold text-black uppercase tracking-widest pl-1 mb-2.5">
              Customer Details
            </h3>

            <div className="rounded-[28px] border border-gray-100 bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.01)] divide-y divide-gray-50">
              {[
                { label: "Favorite Service", value: customer.faveService },
                { label: "Average Spend", value: `৳ ${customer.avgSpend} per visit` },
                { label: "Loyalty Since", value: customer.loyaltySince },
                { label: "Total Spend with You", value: `৳ ${customer.totalSpend}` },
              ].map((row) => (
                <div key={row.label} className="flex justify-between py-3.5 first:pt-0 last:pb-0">
                  <span className="text-xs font-semibold text-gray-400">{row.label}</span>
                  <span className="text-xs font-bold text-[#04112A] text-right">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Notes section if content exists */}
          <div className="mt-6">
            <div className="flex justify-between items-center px-1 mb-2">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                Notes
              </span>
              <button
                onClick={handleEditNote}
                type="button"
                className="text-[10px] font-extrabold text-[#04112A] hover:underline"
              >
                Edit Note
              </button>
            </div>

            <div className="rounded-3xl border border-gray-100 bg-[#F9FAFB] p-5 shadow-[0_2px_8px_rgba(0,0,0,0.005)]">
              <p className="text-[13px] font-bold text-gray-700 leading-relaxed">
                {customer.note || "No customer notes recorded yet."}
              </p>
            </div>
          </div>

          {/* Booking History logs list */}
          <div className="mt-7">
            <h3 className="text-[11px] font-bold text-black uppercase tracking-widest pl-1 mb-2.5">
              Booking History
            </h3>

            <div className="rounded-[28px] border border-gray-100 bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.01)] divide-y divide-gray-50">
              {customer.history.length === 0 ? (
                <div className="py-6 text-center text-xs font-bold text-gray-400">
                  No booking history logs found.
                </div>
              ) : (
                customer.history.map((hist, idx) => (
                  <div
                    key={idx}
                    onClick={() => handleBookingRowClick(hist.bookingSlug)}
                    className="flex justify-between items-center py-3.5 first:pt-0 last:pb-0 cursor-pointer hover:bg-gray-50/50 transition-colors"
                  >
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-[#04112A]">
                        {hist.service}
                      </span>
                      <span className="text-[10px] font-semibold text-gray-400 mt-0.5">
                        {hist.date}
                      </span>
                    </div>

                    <div className="flex flex-col items-end">
                      <span className="text-xs font-extrabold text-[#04112A]">
                        ৳ {hist.price}
                      </span>
                      <span className="text-[10px] text-[#D97706] tracking-wider mt-0.5">
                        {renderStars(hist.rating)}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
