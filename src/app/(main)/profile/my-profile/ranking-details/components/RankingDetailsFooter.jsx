"use client";

import React from "react";

export default function RankingDetailsFooter({ onViewLoyal }) {
  return (
    <div className="px-6 py-4 bg-white border-t border-gray-50 shrink-0 pb-24">
      <button
        onClick={onViewLoyal}
        type="button"
        className="w-full rounded-2xl bg-black py-4 text-center text-sm font-extrabold text-white transition-all hover:bg-gray-900 active:scale-[0.98] shadow-[0_4px_16px_rgba(0,0,0,0.06)]"
      >
        View Loyal Customers
      </button>
    </div>
  );
}
