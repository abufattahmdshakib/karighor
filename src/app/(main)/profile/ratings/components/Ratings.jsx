"use client";

import React from "react";
import useRatingsController from "../utils/ratingsController";
import RatingsHeader from "./RatingsHeader";
import RatingsSummary from "./RatingsSummary";
import RatingsFilter from "./RatingsFilter";
import RatingsList from "./RatingsList";

export default function Ratings() {
  const {
    activeFilter,
    setActiveFilter,
    filterOptions,
    stats,
    reviews,
    handleBack,
    handleBarClick,
  } = useRatingsController();

  const activeStars = activeFilter === "All" ? null : parseInt(activeFilter[0], 10);

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-white">
      {/* Header */}
      <RatingsHeader onBack={handleBack} />

      {/* Main scrollable body */}
      <div className="scrollbar-hide flex-1 overflow-y-auto px-6 py-5 bg-white">
        <div className="flex flex-col gap-5 pb-28">
          
          {/* Summary Distributions card */}
          <RatingsSummary 
            stats={stats} 
            onBarClick={handleBarClick}
            activeStars={activeStars}
          />

          {/* Timeframe Star filter pills */}
          <RatingsFilter
            options={filterOptions}
            activeFilter={activeFilter}
            onSelectFilter={setActiveFilter}
          />

          {/* Ratings feedback lists */}
          <RatingsList reviews={reviews} />

        </div>
      </div>
    </div>
  );
}
