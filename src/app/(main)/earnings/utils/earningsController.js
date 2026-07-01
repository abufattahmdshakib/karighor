"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function useEarningsController() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("Today");

  const tabs = ["Today", "This Week", "This Month"];

  const stats = {
    "Today": {
      total: "480",
      services: "6",
      commission: "240",
      due: "240",
    },
    "This Week": {
      total: "2,840",
      services: "34",
      commission: "1,420",
      due: "980",
    },
    "This Month": {
      total: "11,200",
      services: "128",
      commission: "5,600",
      due: "2,400",
    },
  };

  const recentEarnings = [
    {
      id: "e1",
      service: "Haircut + Beard Trim",
      date: "Jun 17, 11:30 AM",
      salon: "Star Barber",
      price: "80",
      status: "Paid",
    },
    {
      id: "e2",
      service: "Shave",
      date: "Jun 17, 12:15 PM",
      salon: "Star Barber",
      price: "30",
      status: "Paid",
    },
    {
      id: "e3",
      service: "Hair Color",
      date: "Jun 17, 1:30 PM",
      salon: "Star Barber",
      price: "175",
      status: "Due",
    },
    {
      id: "e4",
      service: "Haircut",
      date: "Jun 16, 9:00 AM",
      salon: "Star Barber",
      price: "50",
      status: "Paid",
    },
    {
      id: "e5",
      service: "Beard Trim",
      date: "Jun 16, 9:45 AM",
      salon: "Star Barber",
      price: "40",
      status: "Paid",
    },
    {
      id: "e6",
      service: "Beard Trim + Shave",
      date: "Jun 15, 2:30 PM",
      salon: "Star Barber",
      price: "50",
      status: "Paid",
    },
    {
      id: "e7",
      service: "Hair Color + Haircut",
      date: "Jun 15, 3:00 PM",
      salon: "Star Barber",
      price: "220",
      status: "Paid",
    },
    {
      id: "e8",
      service: "Hair Wash + Head Massage",
      date: "Jun 14, 4:15 PM",
      salon: "Star Barber",
      price: "60",
      status: "Paid",
    },
    {
      id: "e9",
      service: "Haircut + Face Massage",
      date: "Jun 14, 5:30 PM",
      salon: "Star Barber",
      price: "120",
      status: "Due",
    },
  ];

  const handleBack = () => {
    router.back();
  };

  return {
    activeTab,
    setActiveTab,
    tabs,
    currentStats: stats[activeTab],
    recentEarnings,
    handleBack,
  };
}
