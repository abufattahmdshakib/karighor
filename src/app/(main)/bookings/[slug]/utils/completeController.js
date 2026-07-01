"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { mockBookingsList } from "../../data/bookingsMock";

export default function useCompleteController(slug) {
  const router = useRouter();

  // Find matching booking details by slug
  const booking = mockBookingsList.find((b) => b.slug === slug) || mockBookingsList[0];

  const [notes, setNotes] = useState("");
  const [isConfirmCompleteOpen, setIsConfirmCompleteOpen] = useState(false);

  const handleBack = () => {
    router.back();
  };

  const handleCompleteClick = (e) => {
    if (e) e.preventDefault();
    setIsConfirmCompleteOpen(true);
  };

  const handleConfirmComplete = () => {
    if (typeof window !== "undefined") {
      localStorage.setItem(`service-state-${slug}`, "completed");
    }
    setIsConfirmCompleteOpen(false);
    router.push(`/bookings/${slug}/success`);
  };

  const handleCancelComplete = () => {
    setIsConfirmCompleteOpen(false);
  };

  return {
    booking,
    notes,
    setNotes,
    isConfirmCompleteOpen,
    handleBack,
    handleCompleteClick,
    handleConfirmComplete,
    handleCancelComplete,
  };
}
