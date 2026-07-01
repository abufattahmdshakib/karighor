"use client";

import React from "react";

export default function EarningsTabs({ tabs, activeTab, onSelectTab }) {
  return (
    <div className="flex gap-2.5 px-6 pt-4 pb-2 bg-white shrink-0">
      {tabs.map((tab) => {
        const isActive = activeTab === tab;
        return (
          <button
            key={tab}
            onClick={() => onSelectTab(tab)}
            type="button"
            className={`flex-1 py-2.5 text-center text-xs font-bold rounded-full transition-all ${
              isActive 
                ? "bg-[#04112A] text-white shadow-sm font-extrabold" 
                : "bg-white text-gray-400 border border-gray-200 hover:text-gray-600"
            }`}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );
}
