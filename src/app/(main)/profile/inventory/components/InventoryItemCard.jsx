"use client";

import React from "react";

export default function InventoryItemCard({ item, onOpenRequest }) {
  const isLowStock = item.status === "Low Stock";
  const isOutOfStock = item.status === "Out of Stock";
  const isAvailableToRequest = isLowStock || isOutOfStock;

  return (
    <div className="flex items-center justify-between border border-gray-100 bg-white rounded-[16px] p-5 shadow-[0_2px_8px_rgba(0,0,0,0.01)]">
      {/* Left detail */}
      <div className="flex flex-col">
        <span className="text-sm font-extrabold text-[#04112A]">
          {item.name}
        </span>
        <span className="text-[11px] font-semibold text-gray-400 mt-1">
          {item.stock}
        </span>
      </div>

      {/* Right status & action */}
      <div className="flex items-center gap-2.5">
        <span className={`inline-block rounded-full px-3 py-1 text-[9px] font-extrabold uppercase ${
          item.status === "In Stock"
            ? "bg-[#FAFAFA] text-gray-500 border border-gray-100"
            : isLowStock
            ? "bg-amber-50 text-amber-700 border border-amber-200"
            : "bg-red-50 text-red-700 border border-red-200"
        }`}>
          {item.status}
        </span>

        {isAvailableToRequest && (
          <button
            onClick={() => onOpenRequest(item)}
            type="button"
            className="rounded-xl border border-gray-200 bg-white px-3.5 py-1.5 text-xs font-extrabold text-[#04112A] hover:bg-gray-50 active:scale-95 transition-all cursor-pointer"
          >
            Request
          </button>
        )}
      </div>
    </div>
  );
}
