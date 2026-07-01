"use client";

import React from "react";

export default function CompleteServiceConfirmationDialog({ isOpen, onCancel, onConfirm }) {
  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 z-[100] overflow-hidden flex items-center justify-center p-6">
      {/* Backdrop overlay */}
      <div 
        onClick={onCancel}
        className="absolute inset-0 bg-black/40 transition-opacity animate-in fade-in duration-200" 
      />

      {/* Dialog Container */}
      <div className="relative bg-white rounded-[28px] p-6 shadow-2xl max-w-xs w-full text-center z-[101] animate-in zoom-in-95 duration-150">
        <h4 className="text-base font-extrabold text-[#04112A] mb-2 leading-tight">
          Complete this service?
        </h4>
        <p className="text-xs font-semibold text-gray-400 mb-6 leading-relaxed px-1">
          This will mark the service as done and update your earnings.
        </p>

        {/* Action buttons side by side */}
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            type="button"
            className="flex-1 py-3 border border-gray-200 bg-white text-black font-extrabold rounded-xl text-xs transition-all hover:bg-gray-50 active:scale-[0.98]"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            type="button"
            className="flex-1 py-3 bg-[#04112A] text-white font-extrabold rounded-xl text-xs transition-all hover:bg-opacity-90 active:scale-[0.98]"
          >
            Yes, Complete
          </button>
        </div>
      </div>
    </div>
  );
}
