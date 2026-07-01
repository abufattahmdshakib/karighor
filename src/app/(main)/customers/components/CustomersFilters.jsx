"use client";

import React from "react";

export default function CustomersFilters({ tabs, activeFilter, onSelectFilter }) {
  return (
    <div className="flex gap-2 px-6 mt-4 shrink-0 bg-white">
      {tabs.map((filter) => {
        const isActive = activeFilter === filter;
        return (
          <button
            key={filter}
            onClick={() => onSelectFilter(filter)}
            type="button"
            className={`px-4 py-2 rounded-full font-bold text-xs transition-all ${
              isActive 
                ? "bg-[#04112A] text-white shadow-sm font-extrabold" 
                : "bg-white text-gray-400 border border-gray-100 hover:text-gray-600"
            }`}
          >
            {filter}
          </button>
        );
      })}
    </div>
  );
}
