"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { mockDays, mockScheduleSlots } from "../data/scheduleMock";

export default function useScheduleController() {
  const router = useRouter();
  const [selectedDay, setSelectedDay] = useState(17);

  const handleBack = () => {
    router.push("/bookings");
  };

  const handleCardClick = (slug) => {
    router.push(`/bookings/${slug}`);
  };

  return {
    selectedDay,
    setSelectedDay,
    days: mockDays,
    scheduleSlots: mockScheduleSlots,
    handleBack,
    handleCardClick,
  };
}
