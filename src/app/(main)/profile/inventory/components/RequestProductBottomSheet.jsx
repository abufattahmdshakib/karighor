"use client";

import React from "react";

export default function RequestProductBottomSheet({
  isOpen,
  onClose,
  items,
  selectedItem,
  onSelectItem,
  quantity,
  onChangeQuantity,
  note,
  onChangeNote,
  isSending,
  onSend,
}) {
  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 z-[100] overflow-hidden">
      {/* Backdrop overlay */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-black/40 transition-opacity animate-in fade-in duration-200" 
      />

      {/* Bottom Sheet Container */}
      <div className="absolute bottom-0 left-1/2 w-full max-w-[430px] -translate-x-1/2 rounded-t-[32px] bg-white px-6 pb-8 pt-4 shadow-[0_-8px_32px_rgba(0,0,0,0.08)] animate-in slide-in-from-bottom duration-250 ease-out">
        {/* Notch handle */}
        <div className="mx-auto mb-5 h-1.5 w-12 rounded-full bg-gray-200" />

        {/* Title */}
        <h3 className="text-xl font-extrabold text-[#04112A] mb-4 pl-1">
          Request Product
        </h3>

        {/* Form elements */}
        {selectedItem && selectedItem.id ? (
          <div className="rounded-2xl bg-[#FAFAFA] border border-gray-100 p-4 mb-4">
            <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest block mb-1">
              Selected Product
            </span>
            <span className="text-sm font-extrabold text-[#04112A]">
              {selectedItem.name}
            </span>
          </div>
        ) : (
          <div className="flex flex-col mb-4">
            <label className="block text-xs font-bold text-[#04112A] uppercase tracking-wider mb-2 pl-1">
              Choose Product
            </label>
            <select
              value={selectedItem ? selectedItem.id : ""}
              onChange={(e) => {
                const matched = items.find((item) => item.id === parseInt(e.target.value, 10));
                onSelectItem(matched);
              }}
              className="h-14 w-full rounded-2xl border border-gray-200 bg-[#FAFAFA] px-4 text-xs font-bold text-[#04112A] outline-none transition-all focus:border-black focus:bg-white"
            >
              <option value="" disabled>-- Select product --</option>
              {items
                .filter((item) => item.status !== "In Stock")
                .map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name} ({item.status})
                  </option>
                ))}
            </select>
          </div>
        )}

        {/* Quantity */}
        <div className="flex flex-col mb-4">
          <label className="block text-xs font-bold text-[#04112A] uppercase tracking-wider mb-2 pl-1">
            Quantity
          </label>
          <input
            type="number"
            min={1}
            value={quantity}
            onChange={(e) => onChangeQuantity(e.target.value)}
            placeholder="e.g. 2"
            className="h-14 w-full rounded-2xl border border-gray-200 bg-[#FAFAFA] px-4 text-sm font-bold text-[#04112A] outline-none transition-all focus:border-black focus:bg-white"
          />
        </div>

        {/* Optional Note */}
        <div className="flex flex-col mb-6">
          <label className="block text-xs font-bold text-[#04112A] uppercase tracking-wider mb-2 pl-1">
            Note (Optional)
          </label>
          <textarea
            value={note}
            onChange={(e) => onChangeNote(e.target.value)}
            placeholder="Reason for request..."
            rows={2}
            className="resize-none rounded-2xl border border-gray-200 bg-[#FAFAFA] px-4 py-3.5 text-xs font-bold text-[#04112A] outline-none transition-all focus:border-black focus:bg-white"
          />
        </div>

        {/* Actions Button */}
        <button
          onClick={onSend}
          disabled={isSending}
          type="button"
          className="w-full flex justify-center items-center rounded-lg bg-black py-4 text-center text-sm font-extrabold text-white transition-all hover:bg-gray-900 active:scale-[0.98] disabled:opacity-85 disabled:cursor-not-allowed shadow-[0_4px_16px_rgba(0,0,0,0.06)]"
        >
          {isSending && (
            <svg
              className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
          )}
          <span>{isSending ? "Send request to owner" : "Send Request"}</span>
        </button>
      </div>
    </div>
  );
}
