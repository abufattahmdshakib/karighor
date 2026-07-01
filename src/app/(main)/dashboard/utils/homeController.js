"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function useHomeController() {
  const router = useRouter();
  const [status, setStatus] = useState("Available Now");
  const [isStatusDropdownOpen, setIsStatusDropdownOpen] = useState(false);
  const [notificationsCount] = useState(3);

  const statusOptions = ["Available Now", "Busy", "Off Duty"];

  const handleStatusChange = (newStatus) => {
    setStatus(newStatus);
    setIsStatusDropdownOpen(false);
  };

  const toggleStatusDropdown = () => {
    setIsStatusDropdownOpen((prev) => !prev);
  };

  const closeStatusDropdown = () => {
    setIsStatusDropdownOpen(false);
  };

  // Mock data for summary
  const summaryMetrics = [
    {
      id: "bookings",
      value: "6",
      label: "Today's Bookings",
      sublabel: "2 completed",
    },
    {
      id: "completed",
      value: "2",
      label: "Completed",
      sublabel: "services done",
    },
    {
      id: "earning",
      value: "৳480",
      label: "Est. Earning",
      sublabel: "today so far",
    },
    {
      id: "rating",
      value: "4.8★",
      label: "Avg Rating",
      sublabel: "overall",
    },
    {
      id: "rank",
      value: "#3",
      label: "Area Rank",
      sublabel: "in Mirpur",
    },
  ];


  // Mock next booking
  const nextBooking = {
    clientName: "Kamal Hossain",
    services: "Haircut + Beard Trim",
    status: "Upcoming",
    time: "11:00 AM",
    duration: "30 min",
    salon: "Star Salon",
  };

  // Mock current salon
  const currentSalon = {
    name: "Star Barber & Salon",
    location: "Mirpur-10, Dhaka",
    shift: "9:00 AM - 8:00 PM",
    status: "Available",
  };

  const handleViewBooking = () => {
    router.push("/bookings/kamal-hossain");
  };

  const handleViewTodaysWork = () => {
    router.push("/bookings");
  };

  const handleUpdateAvailability = () => {
    setIsStatusDropdownOpen(true);
  };

  return {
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
  };
}
