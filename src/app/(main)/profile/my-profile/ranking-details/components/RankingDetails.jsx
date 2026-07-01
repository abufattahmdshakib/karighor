"use client";

import React from "react";
import useRankingDetailsController from "../utils/rankingDetailsController";
import RankingDetailsHeader from "./RankingDetailsHeader";
import RankingDetailsHeaderScore from "./RankingDetailsHeaderScore";
import RankingDetailsStatsGrid from "./RankingDetailsStatsGrid";
import RankingDetailsAdviceList from "./RankingDetailsAdviceList";
import RankingDetailsFooter from "./RankingDetailsFooter";

export default function RankingDetails() {
  const {
    handleBack,
    handleViewLoyalCustomers,
  } = useRankingDetailsController();

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-white">
      {/* Header */}
      <RankingDetailsHeader onBack={handleBack} />

      {/* Main scrollable body */}
      <div className="scrollbar-hide flex-1 overflow-y-auto px-6 py-5 bg-white">
        <div className="flex flex-col pb-6">
          
          {/* Header score rating details */}
          <RankingDetailsHeaderScore
            rank="#3"
            prevRank="#5"
            location="MIRPUR, DHAKA"
          />

          {/* Statistics grid boxes */}
          <RankingDetailsStatsGrid
            rating="4.8"
            bookings="215"
            loyalCount="47"
            reviewsCount="89"
          />

          {/* Advice checklist tips */}
          <RankingDetailsAdviceList />

        </div>
      </div>

      {/* Sticky Bottom Actions footer */}
      <RankingDetailsFooter onViewLoyal={handleViewLoyalCustomers} />
    </div>
  );
}
