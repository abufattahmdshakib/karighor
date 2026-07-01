"use client";

import React from "react";
import { ChevronRight, Trophy, Star } from "lucide-react";

export default function MyProfileNavigationLinks({ onRankingClick, onRatingsClick }) {
  const links = [
    {
      icon: <Trophy size={16} className="text-amber-500 fill-amber-500" />,
      title: "#3 in Mirpur Area",
      subtitle: "Tap to see ranking details",
      onClick: onRankingClick,
    },
    {
      icon: <Star size={16} className="text-amber-500 fill-amber-500" />,
      title: "Ratings & Reviews",
      subtitle: "4.8 average · 89 reviews",
      onClick: onRatingsClick,
    },
  ];

  return (
    <div className="flex flex-col gap-4 mt-6">
      {links.map((link, idx) => (
        <div
          key={`${link.title}-${idx}`}
          onClick={link.onClick}
          className="flex items-center justify-between border-b border-gray-50 pb-4 cursor-pointer group active:scale-[0.99] transition-all"
        >
          <div className="flex gap-4 items-center">
            {/* Icon box */}
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFFDF5] border border-amber-100/50 shrink-0">
              {link.icon}
            </div>

            {/* Labels */}
            <div className="flex flex-col">
              <span className="text-sm font-extrabold text-[#04112A]">
                {link.title}
              </span>
              <span className="text-[10px] font-semibold text-gray-400 mt-0.5">
                {link.subtitle}
              </span>
            </div>
          </div>

          <ChevronRight size={16} className="text-gray-400 group-hover:text-black transition-colors" />
        </div>
      ))}
    </div>
  );
}
