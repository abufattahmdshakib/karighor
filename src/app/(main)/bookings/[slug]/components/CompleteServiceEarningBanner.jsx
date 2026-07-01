"use client";

import React from "react";

export default function CompleteServiceEarningBanner({ earning }) {
  return (
    <div className="rounded-[28px] bg-black p-5 mt-4 flex items-center justify-between text-white shadow-[0_4px_16px_rgba(0,0,0,0.08)]">
      <div>
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none">
          Your earning from this service
        </span>
        <p className="text-3xl font-black text-white mt-1 leading-none">
          ৳ {earning}
        </p>
      </div>
      <span className="text-3xl">💰</span>
    </div>
  );
}
