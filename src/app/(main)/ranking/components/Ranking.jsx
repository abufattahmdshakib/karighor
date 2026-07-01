"use client";

import React from "react";
import useRankingController from "../utils/rankingController";
import RankingHeader from "./RankingHeader";
import CurrentRankCard from "./CurrentRankCard";
import FilterPills from "./FilterPills";
import LeaderboardList from "./LeaderboardList";

export default function Ranking() {
  const {
    activeFilter,
    setActiveFilter,
    filterOptions,
    currentMetrics,
    currentLeaderboard,
    activeStylist,
    selectedRank,
    handleSelectStylist,
  } = useRankingController();

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-white">
      {/* Scrollable Container */}
      <div className="scrollbar-hide flex-1 overflow-y-auto px-6 pb-28">
        
        {/* Header & Location */}
        <RankingHeader />

        {/* Current Selected Stats Card */}
        <CurrentRankCard
          metrics={currentMetrics}
          stylistName={activeStylist?.name}
          isCurrentUser={activeStylist?.isCurrentUser}
        />

        {/* Dynamic Filter pills */}
        <FilterPills
          options={filterOptions}
          activeOption={activeFilter}
          onSelect={setActiveFilter}
        />

        {/* Leaderboard Competitor List */}
        <LeaderboardList
          stylists={currentLeaderboard}
          selectedRank={selectedRank}
          onSelectStylist={handleSelectStylist}
        />

      </div>
    </div>
  );
}
