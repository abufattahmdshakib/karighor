"use client";

import React from "react";
import { ClipboardList, Star, Heart, CheckSquare } from "lucide-react";

export default function RankingDetailsAdviceList() {
  const advices = [
    {
      icon: <ClipboardList size={18} className="text-amber-600" />,
      bg: "bg-amber-50",
      title: "Complete more bookings",
      desc: "You need 15 more this month to move to #2",
    },
    {
      icon: <Star size={18} className="text-amber-500 fill-amber-500" />,
      bg: "bg-amber-50/55",
      title: "Get better ratings",
      desc: "Ask customers for 5-star reviews after service",
    },
    {
      icon: <Heart size={18} className="text-rose-500 fill-rose-500" />,
      bg: "bg-rose-50",
      title: "Build loyal customers",
      desc: "You need 5 more loyal customers to rank higher",
    },
    {
      icon: <CheckSquare size={18} className="text-emerald-500" />,
      bg: "bg-emerald-50",
      title: "Reduce cancellations",
      desc: "You have 0 cancellations this month — keep it up!",
    },
  ];

  return (
    <div className="pb-8 mt-6">
      <h3 className="text-sm font-extrabold text-[#04112A] mb-4">
        How to Improve Your Rank
      </h3>
      <div className="flex flex-col gap-5">
        {advices.map((adv, idx) => (
          <div key={`${adv.title}-${idx}`} className="flex gap-4 items-start">
            {/* Left Icon box */}
            <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${adv.bg} shrink-0`}>
              {adv.icon}
            </div>

            {/* Right advice body */}
            <div className="flex flex-col">
              <h4 className="text-xs font-extrabold text-[#04112A] leading-tight">
                {adv.title}
              </h4>
              <p className="text-[10px] font-semibold text-gray-400 mt-1">
                {adv.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
