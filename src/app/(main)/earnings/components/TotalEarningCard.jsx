"use client";

import React from "react";

export default function TotalEarningCard({ activeTab, stats }) {
  return (
    <div className="rounded-[16px] bg-black p-5 text-white shadow-[0_4px_20px_rgba(0,0,0,0.06)]">
      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none">
        Total Earning · {activeTab}
      </span>
      <p className="text-[40px] font-black text-white mt-2 leading-none tracking-tight">
        ৳ {stats.total}
      </p>
      
      {/* Grid rows details */}
      <div className="grid grid-cols-3 gap-2 mt-7 border-t border-gray-800 pt-4">
        <div>
          <span className="text-[9px] font-bold text-gray-500 uppercase tracking-wider">
            Services
          </span>
          <p className="text-[15px] font-black text-white mt-1 leading-none">
            {stats.services}
          </p>
        </div>

        <div>
          <span className="text-[9px] font-bold text-gray-500 uppercase tracking-wider">
            Commission
          </span>
          <p className="text-[15px] font-black text-white mt-1 leading-none">
            ৳ {stats.commission}
          </p>
        </div>

        <div>
          <span className="text-[9px] font-bold text-gray-500 uppercase tracking-wider">
            Due / Unpaid
          </span>
          <p className="text-[15px] font-black text-white mt-1 leading-none">
            ৳ {stats.due}
          </p>
        </div>
      </div>
    </div>
  );
}
