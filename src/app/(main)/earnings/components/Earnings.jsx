"use client";

import React from "react";
import useEarningsController from "../utils/earningsController";
import EarningsHeader from "./EarningsHeader";
import EarningsTabs from "./EarningsTabs";
import TotalEarningCard from "./TotalEarningCard";
import RecentEarningsList from "./RecentEarningsList";

export default function Earnings() {
  const {
    activeTab,
    setActiveTab,
    tabs,
    currentStats,
    recentEarnings,
    handleBack,
  } = useEarningsController();

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-white">
      {/* Header */}
      <EarningsHeader onBack={handleBack} />

      {/* Tabs Menu */}
      <EarningsTabs
        tabs={tabs}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
      />

      {/* Main Body scrollable container */}
      <div className="scrollbar-hide flex-1 overflow-y-auto px-6 py-4">
        <div className="flex flex-col pb-24">
          
          {/* Main Total Earning Card */}
          <TotalEarningCard activeTab={activeTab} stats={currentStats} />

          {/* Recent Earnings List */}
          <RecentEarningsList earnings={recentEarnings} />

        </div>
      </div>
    </div>
  );
}
