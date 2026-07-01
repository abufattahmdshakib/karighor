"use client";

import React from "react";
import useHomeController from "../utils/homeController";
import DashboardHeader from "./DashboardHeader";
import TodaySummary from "./TodaySummary";
import NextBookingCard from "./NextBookingCard";
import CurrentSalonCard from "./CurrentSalonCard";
import ActionButtons from "./ActionButtons";

export default function Dashboard() {
  const {
    status,
    statusOptions,
    isStatusDropdownOpen,
    notificationsCount,
    summaryMetrics,
    nextBooking,
    currentSalon,
    toggleStatusDropdown,
    closeStatusDropdown,
    handleStatusChange,
    handleViewBooking,
    handleViewTodaysWork,
    handleUpdateAvailability,
  } = useHomeController();

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-white">
      {/* Scrollable Container */}
      <div className="scrollbar-hide flex-1 overflow-y-auto px-6 pb-28">
        {/* Header */}
        <DashboardHeader
          status={status}
          statusOptions={statusOptions}
          isStatusDropdownOpen={isStatusDropdownOpen}
          notificationsCount={notificationsCount}
          toggleStatusDropdown={toggleStatusDropdown}
          closeStatusDropdown={closeStatusDropdown}
          handleStatusChange={handleStatusChange}
        />

        {/* Content stack with gap-y-7 spacing */}
        <div className="flex flex-col gap-y-7 mt-2">
          {/* Today's Summary */}
          <TodaySummary metrics={summaryMetrics} />

          {/* Next Booking */}
          <NextBookingCard booking={nextBooking} onViewClick={handleViewBooking} />

          {/* Current Salon */}
          <CurrentSalonCard salon={currentSalon} />

          {/* Quick Actions */}
          <ActionButtons
            onViewWorkClick={handleViewTodaysWork}
            onUpdateAvailabilityClick={handleUpdateAvailability}
          />
        </div>
      </div>
    </div>
  );
}
