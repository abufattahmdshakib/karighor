"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { mockBookingsList } from "../data/bookingsMock";

export default function useBookingsController() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("Today");

  const tabs = ["Today", "Upcoming", "Completed"];

  const handleSelectTab = (tab) => {
    setActiveTab(tab);
  };

  const getFilteredBookings = () => {
    switch (activeTab) {
      case "Upcoming":
        return mockBookingsList.filter((b) => b.status === "Upcoming");
      case "Completed":
        return mockBookingsList.filter((b) => b.status === "Completed");
      case "Today":
      default:
        return mockBookingsList; // Today includes all statuses
    }
  };

  const handleBookingCardClick = (slug) => {
    router.push(`/bookings/${slug}`);
  };

  const handleCalendarClick = () => {
    router.push("/bookings/schedule");
  };

  return {
    activeTab,
    tabs,
    filteredBookings: getFilteredBookings(),
    handleSelectTab,
    handleBookingCardClick,
    handleCalendarClick,
  };
}
