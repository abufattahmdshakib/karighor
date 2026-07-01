"use client";

import { useState, useEffect } from "react";
import { mockRankingData } from "../data/rankingMock";

export default function useRankingController() {
  const [activeFilter, setActiveFilter] = useState("This Month");
  const [selectedRank, setSelectedRank] = useState(null);
  
  const filterOptions = ["This Week", "This Month", "All Time", "My Area"];

  const currentLeaderboard = mockRankingData[activeFilter].leaderboard;
  const currentUserStylist = currentLeaderboard.find((s) => s.isCurrentUser);

  // If the filter changes, default the active stats to the current user's rank
  useEffect(() => {
    if (currentUserStylist) {
      setSelectedRank(currentUserStylist.rank);
    }
  }, [activeFilter, currentUserStylist]);

  const activeStylist = currentLeaderboard.find((s) => s.rank === selectedRank) || currentUserStylist;
  const currentMetrics = activeStylist ? activeStylist.metrics : mockRankingData[activeFilter].metrics;

  const handleSelectStylist = (rank) => {
    setSelectedRank(rank);
  };

  return {
    activeFilter,
    setActiveFilter,
    filterOptions,
    currentMetrics,
    currentLeaderboard,
    activeStylist,
    selectedRank,
    handleSelectStylist,
  };
}
