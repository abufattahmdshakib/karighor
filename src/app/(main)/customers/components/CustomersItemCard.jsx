"use client";

import React from "react";

export default function CustomersItemCard({ customer, onClick }) {
  const isLoyal = customer.type === "Loyal Customer";

  return (
    <div
      onClick={onClick}
      className="border border-gray-100 rounded-[16px] bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.01)] hover:border-gray-200 cursor-pointer transition-all active:scale-[0.99] flex flex-col"
    >
      {/* Header Row */}
      <div className="flex items-center justify-between">
        <h3 className="text-base font-extrabold text-[#04112A]">
          {customer.clientName}
        </h3>
        
        <span className={`rounded-full px-3 py-1 text-[9px] font-extrabold uppercase ${
          isLoyal 
            ? "bg-black text-white" 
            : "bg-[#475467] text-white"
        }`}>
          {customer.type}
        </span>
      </div>

      <p className="text-xs font-semibold text-gray-400 mt-1 pl-0.5">
        Fave: {customer.faveService}
      </p>

      <div className="border-t border-gray-50 my-3.5" />

      {/* Stats Line */}
      <div className="flex justify-between items-center text-xs font-bold text-black">
        <div className="flex items-center gap-1 font-semibold text-gray-500">
          <span>📋</span>
          <span>{customer.visits} visits</span>
        </div>

        <div className="flex items-center gap-1 font-bold text-[#D97706]">
          <span>⭐</span>
          <span>{customer.rating}</span>
        </div>

        <span className="text-gray-400 font-semibold">
          {customer.lastService}
        </span>
      </div>
    </div>
  );
}
