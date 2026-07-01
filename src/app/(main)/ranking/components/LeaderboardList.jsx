"use client";

import React from "react";
import LeaderboardItemCard from "./LeaderboardItemCard";

export default function LeaderboardList({ stylists, selectedRank, onSelectStylist }) {
  return (
    <div className="mt-6">
      <h3 className="text-[15px] font-extrabold text-[#04112A]">
        Leaderboard
      </h3>

      <div className="mt-3.5 flex flex-col gap-3">
        {stylists.map((stylist) => (
          <LeaderboardItemCard
            key={stylist.rank}
            stylist={stylist}
            isSelected={selectedRank === stylist.rank}
            onClick={() => onSelectStylist(stylist.rank)}
          />
        ))}
      </div>
    </div>
  );
}
